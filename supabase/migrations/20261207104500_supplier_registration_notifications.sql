alter table public.gvs_booking_push_outbox
  drop constraint gvs_booking_push_outbox_source_kind_check,
  add constraint gvs_booking_push_outbox_source_kind_check check (
    source_kind in (
      'staff_intake', 'partner_booking', 'staff_direct_booking', 'direct_booking',
      'public_inquiry', 'system_test', 'hotel_partner_review', 'hotel_partner_access',
      'booking_reminder_7', 'booking_reminder_3', 'booking_reminder_1',
      'supplier_registration'
    )
  );

create function public.enqueue_supplier_registration_notification()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  event_id uuid;
begin
  insert into public.gvs_booking_push_outbox(source_kind, source_id)
  values ('supplier_registration', new.id)
  on conflict (source_kind, source_id) do nothing
  returning id into event_id;

  if event_id is not null then
    begin
      perform public.gvs_booking_push_dispatch(event_id);
    exception when others then
      -- The existing retry job will pick up the committed outbox event.
      raise warning 'GoVietStay supplier registration notification remains queued';
    end;
  end if;
  return new;
end;
$$;

revoke all on function public.enqueue_supplier_registration_notification() from public, anon, authenticated, service_role;

create trigger supplier_registration_notification
after insert on public.suppliers
for each row
when (new.registration_status = 'pending' and new.registration_source = 'public_form' and not new.active)
execute function public.enqueue_supplier_registration_notification();
