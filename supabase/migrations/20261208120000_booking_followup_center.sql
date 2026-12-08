-- GoVietStay Booking Follow-up Center (guest reminder drafts).
-- Additive only: new tables/functions, no change to existing tables or workflows.
-- The scanner NEVER sends anything to guests. It only creates draft rows that an
-- admin reviews, copies/sends manually (WhatsApp click-to-chat), then marks sent.

create schema if not exists gvs_private;

-- 1. Configurable stages. Only d_minus_5 is enabled in the first release.
create table public.gvs_followup_stages (
  stage text primary key,
  label text not null,
  days_offset integer not null,            -- service_date - today (negative = after service)
  enabled boolean not null default false,
  internal_only boolean not null default false,
  sort_order integer not null default 0
);
insert into public.gvs_followup_stages(stage,label,days_offset,enabled,internal_only,sort_order) values
 ('d_minus_5','Main reminder (5 days before)',5,true,false,10),
 ('d_minus_2','Pickup verification (2 days before)',2,false,false,20),
 ('d_minus_1','Final reminder (1 day before)',1,false,false,30),
 ('d_0','Service day internal notification',0,false,true,40),
 ('d_plus_1','Thank-you / review request (1 day after)',-1,false,false,50),
 ('d_plus_3','Review follow-up (3 days after)',-3,false,false,60);

-- 2. Reminders. One row per booking + service + stage (unique key).
create table public.gvs_followup_reminders (
  id uuid primary key default gen_random_uuid(),
  reminder_key text not null unique,        -- booking_id|service_ref|service_date|stage
  booking_id uuid not null references public.bookings(id) on delete cascade,
  service_ref text not null default 'main', -- distinguishes multiple services of one booking
  service_date date not null,
  stage text not null references public.gvs_followup_stages(stage),
  status text not null default 'needs_draft' check (status in
    ('needs_draft','draft','sent','snoozed','not_required','obsolete')),
  obsolete_reason text,
  language text,
  language_source text,                     -- booking | notes | phone_hint | manual
  needs_manual_review boolean not null default false,
  review_reasons text[] not null default '{}',
  draft_message text,
  edited_message text,
  snapshot jsonb not null,                  -- booking data the draft was based on
  snapshot_hash text not null,
  booking_changed boolean not null default false, -- booking data changed after draft
  snooze_until timestamptz,
  due_at timestamptz not null,              -- start of service_date - offset, Asia/Ho_Chi_Minh
  sent_at timestamptz,
  sent_by uuid references public.staff_profiles(id),
  notify_status text not null default 'pending' check (notify_status in ('pending','sent','failed','skipped')),
  notify_attempts integer not null default 0,
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index gvs_followup_reminders_status_idx on public.gvs_followup_reminders(status, service_date);
create index gvs_followup_reminders_booking_idx on public.gvs_followup_reminders(booking_id);

-- 3. Append-only action log (never holds message bodies of other bookings; no secrets).
create table public.gvs_followup_log (
  id bigint generated always as identity primary key,
  reminder_id uuid references public.gvs_followup_reminders(id) on delete cascade,
  action text not null,
  actor uuid references public.staff_profiles(id),
  detail jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index gvs_followup_log_reminder_idx on public.gvs_followup_log(reminder_id, created_at);

alter table public.gvs_followup_stages enable row level security;
alter table public.gvs_followup_reminders enable row level security;
alter table public.gvs_followup_log enable row level security;
-- No policies: tables hold guest PII and are reachable only through the SECURITY DEFINER RPCs below.
revoke all on public.gvs_followup_stages, public.gvs_followup_reminders, public.gvs_followup_log from anon, authenticated;

-- 4. Authorization helper: owner/admin/desk only (sales cannot read other guests' data).
create function gvs_private.followup_actor() returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare v uuid;
begin
  select id into v from public.staff_profiles
   where auth_user_id = auth.uid() and active = true and role in ('owner','admin','desk') limit 1;
  if v is null then raise exception 'not authorized'; end if;
  return v;
end $$;
revoke all on function gvs_private.followup_actor() from public, anon;

-- 5. Source of services. Today a booking has one service date (bookings.tour_date).
--    Multiple services per booking plug in here by returning more rows with distinct service_ref.
create function gvs_private.followup_services()
returns table(booking_id uuid, service_ref text, service_date date)
language sql stable set search_path = '' as $$
  select b.id, 'main', b.tour_date
  from public.bookings b
  where b.status in ('confirmed','ready') and b.tour_date is not null;
$$;

-- 6. Snapshot of everything saved in the booking that a message may use.
create function gvs_private.followup_snapshot(p_booking uuid, p_service_ref text, p_service_date date)
returns jsonb language sql stable set search_path = '' as $$
  select jsonb_strip_nulls(jsonb_build_object(
    'booking_code', b.booking_code, 'status', b.status, 'payment_status', b.payment_status,
    'service_ref', p_service_ref, 'service_date', p_service_date,
    'pickup_time', b.pickup_time, 'start_time', b.start_time, 'end_time', b.end_time,
    'hotel', b.hotel, 'hotel_address', b.hotel_address, 'room', b.room,
    'adults', b.adults, 'children', b.children,
    'tour_name', coalesce(nullif(b.custom_tour_name,''), t.name),
    'destination', coalesce(nullif(b.custom_destination,''), t.destination),
    'itinerary', nullif(b.custom_itinerary,''),
    'internal_itinerary_vi', nullif(b.internal_itinerary_vi,''),
    'booking_notes', nullif(b.notes,''),
    'guide_language', nullif(b.guide_language,''),
    'requires_guide', b.requires_guide, 'requires_transport', b.requires_transport,
    'deposit_required_vnd', b.deposit_required_vnd,
    'customer_name', c.full_name, 'customer_phone', c.phone, 'customer_whatsapp', c.whatsapp,
    'customer_email', c.email, 'customer_country', c.country,
    'customer_language', nullif(c.preferred_language,''), 'customer_notes', nullif(c.notes,'')
  ))
  from public.bookings b
  left join public.contacts c on c.id = b.contact_id
  left join public.tours t on t.id = b.tour_id
  where b.id = p_booking;
$$;

-- 7. Daily scanner. Run ONLY by pg_cron / service role. Timezone Asia/Ho_Chi_Minh.
create function gvs_private.followup_scan(p_today date default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_today date := coalesce(p_today, (now() at time zone 'Asia/Ho_Chi_Minh')::date);
  r record; v_snap jsonb; v_hash text; v_id uuid;
  v_created int := 0; v_obsolete int := 0; v_changed int := 0;
begin
  -- a) create missing reminders exactly <offset> days ahead, for enabled stages only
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
      insert into public.gvs_followup_log(reminder_id,action,detail) values (v_id,'created',jsonb_build_object('scan_date',v_today));
    end if;
    v_id := null;
  end loop;

  -- b) obsolete: open reminders whose service is no longer confirmed or whose date moved/was removed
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

  -- c) booking data changed since draft: flag, keep existing draft, never overwrite silently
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

  return jsonb_build_object('today',v_today,'created',v_created,'obsolete',v_obsolete,'flagged_changed',v_changed);
end $$;
revoke all on function gvs_private.followup_scan(date), gvs_private.followup_services(),
  gvs_private.followup_snapshot(uuid,text,date) from public, anon, authenticated;

-- 8. Admin RPCs. Admin users call these; each re-checks role and logs the action.
create function public.followup_list(p_view text default 'upcoming')
returns setof public.gvs_followup_reminders
language plpgsql stable security definer set search_path = '' as $$
begin
  perform gvs_private.followup_actor();
  return query select * from public.gvs_followup_reminders f
   where case p_view
     when 'upcoming' then f.status in ('needs_draft','draft','snoozed') and f.service_date >= (now() at time zone 'Asia/Ho_Chi_Minh')::date
     when 'drafts'   then f.status = 'draft'
     when 'sent'     then f.status = 'sent'
     when 'overdue'  then f.status in ('needs_draft','draft') and (f.service_date < (now() at time zone 'Asia/Ho_Chi_Minh')::date)
     when 'failed'   then f.notify_status = 'failed'
     when 'changes'  then f.booking_changed or f.status = 'obsolete'
     else false end
   order by f.service_date, f.created_at;
end $$;

create function public.followup_save_draft(p_id uuid, p_message text, p_language text, p_language_source text,
                                           p_needs_review boolean, p_reasons text[])
returns void language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := gvs_private.followup_actor();
begin
  perform 1 from public.gvs_followup_reminders where id=p_id and status in ('needs_draft','draft','snoozed') for update;
  if not found then raise exception 'reminder not editable'; end if;
  update public.gvs_followup_reminders f set
     draft_message = p_message, edited_message = null, language = p_language, language_source = p_language_source,
     needs_manual_review = p_needs_review, review_reasons = coalesce(p_reasons,'{}'),
     status = case when f.status='snoozed' then f.status else 'draft' end,
     snapshot = gvs_private.followup_snapshot(f.booking_id,f.service_ref,f.service_date),
     snapshot_hash = md5(gvs_private.followup_snapshot(f.booking_id,f.service_ref,f.service_date)::text),
     booking_changed = false, updated_at = now()
   where f.id = p_id;
  insert into public.gvs_followup_log(reminder_id,action,actor,detail)
  values (p_id,'draft_generated',v_actor,jsonb_build_object('language',p_language,'source',p_language_source));
end $$;

create function public.followup_edit(p_id uuid, p_message text)
returns void language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := gvs_private.followup_actor();
begin
  update public.gvs_followup_reminders set edited_message=p_message, updated_at=now()
   where id=p_id and status in ('draft','snoozed');
  if not found then raise exception 'reminder not editable'; end if;
  insert into public.gvs_followup_log(reminder_id,action,actor) values (p_id,'edited',v_actor);
end $$;

create function public.followup_mark_sent(p_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := gvs_private.followup_actor();
begin
  update public.gvs_followup_reminders set status='sent', sent_at=now(), sent_by=v_actor, updated_at=now()
   where id=p_id and status='draft' and draft_message is not null;
  if not found then raise exception 'only a draft can be marked sent'; end if;
  insert into public.gvs_followup_log(reminder_id,action,actor,detail)
  values (p_id,'marked_sent',v_actor,jsonb_build_object('note','admin confirmed actual sending'));
end $$;

create function public.followup_snooze(p_id uuid, p_until timestamptz)
returns void language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := gvs_private.followup_actor();
begin
  if p_until <= now() then raise exception 'snooze must be in the future'; end if;
  update public.gvs_followup_reminders set status='snoozed', snooze_until=p_until, updated_at=now()
   where id=p_id and status in ('needs_draft','draft','snoozed');
  if not found then raise exception 'reminder not snoozable'; end if;
  insert into public.gvs_followup_log(reminder_id,action,actor,detail) values (p_id,'snoozed',v_actor,jsonb_build_object('until',p_until));
end $$;

create function public.followup_unsnooze_due() returns integer
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  perform gvs_private.followup_actor();
  update public.gvs_followup_reminders set status = case when draft_message is null then 'needs_draft' else 'draft' end,
         snooze_until=null, updated_at=now()
   where status='snoozed' and snooze_until <= now();
  get diagnostics n = row_count; return n;
end $$;

create function public.followup_not_required(p_id uuid, p_reason text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := gvs_private.followup_actor();
begin
  update public.gvs_followup_reminders set status='not_required', updated_at=now()
   where id=p_id and status in ('needs_draft','draft','snoozed');
  if not found then raise exception 'reminder not changeable'; end if;
  insert into public.gvs_followup_log(reminder_id,action,actor,detail) values (p_id,'not_required',v_actor,jsonb_build_object('reason',p_reason));
end $$;

create function public.followup_history(p_id uuid)
returns setof public.gvs_followup_log language plpgsql stable security definer set search_path = '' as $$
begin perform gvs_private.followup_actor();
  return query select * from public.gvs_followup_log where reminder_id=p_id order by id; end $$;

revoke all on function public.followup_list(text), public.followup_save_draft(uuid,text,text,text,boolean,text[]),
  public.followup_edit(uuid,text), public.followup_mark_sent(uuid), public.followup_snooze(uuid,timestamptz),
  public.followup_unsnooze_due(), public.followup_not_required(uuid,text), public.followup_history(uuid) from public, anon;
grant execute on function public.followup_list(text), public.followup_save_draft(uuid,text,text,text,boolean,text[]),
  public.followup_edit(uuid,text), public.followup_mark_sent(uuid), public.followup_snooze(uuid,timestamptz),
  public.followup_unsnooze_due(), public.followup_not_required(uuid,text), public.followup_history(uuid) to authenticated;

-- NOTE: the daily pg_cron job is intentionally NOT created here. Schedule it only after
-- end-to-end verification:  select cron.schedule('gvs-followup-scan-0800-vietnam','0 1 * * *',
--   $$select gvs_private.followup_scan();$$);   -- 01:00 UTC = 08:00 Asia/Ho_Chi_Minh
