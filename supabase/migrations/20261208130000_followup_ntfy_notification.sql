-- Follow-up Center: admin push notification through the EXISTING ntfy outbox.
-- Only change to an existing object: one new allowed value ('followup_draft') in the
-- source_kind check of gvs_booking_push_outbox. All existing values stay allowed, so
-- existing rows and the D-7/3/1 staff reminders are unaffected.
-- The push carries no personal data (the delivery route sends a fixed generic message).

alter table public.gvs_booking_push_outbox
  drop constraint gvs_booking_push_outbox_source_kind_check,
  add constraint gvs_booking_push_outbox_source_kind_check check (
    source_kind in (
      'staff_intake', 'partner_booking', 'staff_direct_booking', 'direct_booking',
      'public_inquiry', 'system_test', 'hotel_partner_review', 'hotel_partner_access',
      'booking_reminder_7', 'booking_reminder_3', 'booking_reminder_1',
      'supplier_registration', 'followup_draft'
    )
  );

alter table public.gvs_followup_reminders add column notify_event_id uuid;

-- Scanner: identical to the first release plus ONE notification per scan batch.
-- A push failure can never fail or roll back the scan itself.
create or replace function gvs_private.followup_scan(p_today date default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_today date := coalesce(p_today, (now() at time zone 'Asia/Ho_Chi_Minh')::date);
  r record; v_snap jsonb; v_hash text; v_id uuid; v_event uuid;
  v_ids uuid[] := '{}';
  v_created int := 0; v_obsolete int := 0; v_changed int := 0;
begin
  for r in
    select s.booking_id, s.service_ref, s.service_date, st.stage
    from gvs_private.followup_services() s
    join public.gvs_followup_stages st on st.enabled and not st.internal_only
     and s.service_date = v_today + st.days_offset
  loop
    v_snap := gvs_private.followup_snapshot(r.booking_id, r.service_ref, r.service_date);
    v_hash := md5(v_snap::text);
    insert into public.gvs_followup_reminders(reminder_key,booking_id,service_ref,service_date,stage,snapshot,snapshot_hash,due_at)
    values (r.booking_id||'|'||r.service_ref||'|'||r.service_date||'|'||r.stage, r.booking_id, r.service_ref,
            r.service_date, r.stage, v_snap, v_hash,
            ((r.service_date - (select days_offset from public.gvs_followup_stages where stage=r.stage))::timestamp at time zone 'Asia/Ho_Chi_Minh'))
    on conflict (reminder_key) do nothing
    returning id into v_id;
    if v_id is not null then
      v_created := v_created + 1;
      v_ids := v_ids || v_id;
      insert into public.gvs_followup_log(reminder_id,action,detail) values (v_id,'created',jsonb_build_object('scan_date',v_today));
    end if;
    v_id := null;
  end loop;

  with gone as (
    update public.gvs_followup_reminders f
       set status='obsolete', updated_at=now(),
           obsolete_reason = case when not exists (select 1 from public.bookings b where b.id=f.booking_id and b.status in ('confirmed','ready'))
                                  then 'booking_not_confirmed' else 'service_date_changed' end
     where f.status in ('needs_draft','draft','snoozed')
       and not exists (select 1 from gvs_private.followup_services() s
                       where s.booking_id=f.booking_id and s.service_ref=f.service_ref and s.service_date=f.service_date)
    returning f.id, f.obsolete_reason)
  insert into public.gvs_followup_log(reminder_id,action,detail)
  select id,'obsolete',jsonb_build_object('reason',obsolete_reason) from gone;
  get diagnostics v_obsolete = row_count;

  for r in select id, booking_id, service_ref, service_date, snapshot_hash from public.gvs_followup_reminders
           where status in ('needs_draft','draft','snoozed') loop
    v_hash := md5(gvs_private.followup_snapshot(r.booking_id,r.service_ref,r.service_date)::text);
    if v_hash is distinct from r.snapshot_hash then
      update public.gvs_followup_reminders set booking_changed=true, updated_at=now() where id=r.id and not booking_changed;
      if found then
        v_changed := v_changed + 1;
        insert into public.gvs_followup_log(reminder_id,action,detail) values (r.id,'booking_changed','{}');
      end if;
    end if;
  end loop;

  -- One push for the whole batch. source_id = first new reminder id, so a repeated run cannot duplicate it.
  if cardinality(v_ids) > 0 then
    begin
      insert into public.gvs_booking_push_outbox(source_kind, source_id)
      values ('followup_draft', v_ids[1])
      on conflict (source_kind, source_id) do nothing
      returning id into v_event;
      if v_event is not null then
        update public.gvs_followup_reminders set notify_event_id = v_event, notify_status = 'sent' where id = any(v_ids);
        perform public.gvs_booking_push_dispatch(v_event);
      end if;
    exception when others then
      -- inner work rolled back; record the failure so it shows in "Failed Notifications"
      update public.gvs_followup_reminders
         set notify_status = 'failed', last_error = 'notification enqueue failed', notify_attempts = notify_attempts + 1
       where id = any(v_ids);
    end;
  end if;

  return jsonb_build_object('today',v_today,'created',v_created,'obsolete',v_obsolete,'flagged_changed',v_changed);
end $$;

-- "Failed Notifications" also covers pushes that exhausted the shared retry limit (9 attempts).
create or replace function public.followup_list(p_view text default 'upcoming')
returns setof public.gvs_followup_reminders
language plpgsql stable security definer set search_path = '' as $$
begin
  perform gvs_private.followup_actor();
  return query select f.* from public.gvs_followup_reminders f
   where case p_view
     when 'upcoming' then f.status in ('needs_draft','draft','snoozed') and f.service_date >= (now() at time zone 'Asia/Ho_Chi_Minh')::date
     when 'drafts'   then f.status = 'draft'
     when 'sent'     then f.status = 'sent'
     when 'overdue'  then f.status in ('needs_draft','draft') and (f.service_date < (now() at time zone 'Asia/Ho_Chi_Minh')::date)
     when 'failed'   then f.notify_status = 'failed' or exists (
                            select 1 from public.gvs_booking_push_outbox o
                             where o.id = f.notify_event_id and o.status = 'queued' and o.attempts >= 9)
     when 'changes'  then f.booking_changed or f.status = 'obsolete'
     else false end
   order by f.service_date, f.created_at;
end $$;
