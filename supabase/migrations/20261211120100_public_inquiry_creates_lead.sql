-- Website inquiry -> lead (ops-hub #12). Approved direction: Thang/ChatGPT 2026-12-11 (auto-create
-- leads). Still applied only by the owner after David's approval (AGENTS.md section 3).
--
-- Every accepted website inquiry is linked to one row in the existing public.leads table, so the
-- existing Marketing Dashboard RPCs (admin_marketing_content / admin_marketing_funnel) count website
-- leads per channel and campaign. No new tracking system; no contact/PII copied into leads
-- (contact_id stays NULL until staff create the booking; name/phone stay in gvs_public_inquiries).
--
-- Safety:
--   * Spam: runs only after gvs_submit_public_inquiry has passed the honeypot (Edge Function),
--     validation and the IP/phone/global quotas; rejected requests never reach the insert.
--   * Duplicates: the same phone (digits only) within 30 days reuses the open lead of the earlier
--     inquiry instead of creating another (statuses new/contacted/quoted/follow_up). The RPC already
--     holds the transaction advisory lock 'gvs_public_inquiries_quota', so concurrent submissions
--     are serialised and cannot race.
--   * Never blocks the form: any error in lead creation is caught; the inquiry is still saved with
--     lead_id NULL and a WARNING is logged.
-- Requires 20261211120000 first.
-- Rollback: drop trigger gvs_public_inquiries_create_lead on public.gvs_public_inquiries;
--           drop function public.gvs_public_inquiry_create_lead();
--           (lead_id column and created leads can stay; they are ordinary leads.)

alter table public.gvs_public_inquiries
  add column if not exists lead_id uuid references public.leads(id) on delete set null;

create index if not exists gvs_public_inquiries_lead_id_idx
  on public.gvs_public_inquiries (lead_id);
create index if not exists gvs_public_inquiries_phone_digits_created_idx
  on public.gvs_public_inquiries ((regexp_replace(whatsapp, '[^0-9]', '', 'g')), created_at desc);

create or replace function public.gvs_public_inquiry_create_lead()
returns trigger
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
declare
  v_lead uuid;
  v_phone text := regexp_replace(coalesce(new.whatsapp, ''), '[^0-9]', '', 'g');
begin
  if new.lead_id is not null then return new; end if;
  begin
    if length(v_phone) >= 6 then
      select i.lead_id into v_lead
      from public.gvs_public_inquiries i
      join public.leads l on l.id = i.lead_id
      where regexp_replace(i.whatsapp, '[^0-9]', '', 'g') = v_phone
        and i.created_at > now() - interval '30 days'
        and l.status in ('new', 'contacted', 'quoted', 'follow_up')
      order by i.created_at desc
      limit 1;
    end if;

    if v_lead is null then
      insert into public.leads(status, source, source_detail, landing_path, ref_code,
        utm_source, utm_medium, utm_campaign, utm_content, utm_term, message)
      values ('new', coalesce(new.utm_source, 'website'), 'website_inquiry', new.landing_path, new.ref_code,
        new.utm_source, new.utm_medium, new.utm_campaign, new.utm_content, new.utm_term,
        'Website inquiry ' || new.inquiry_code)
      returning id into v_lead;
    end if;

    new.lead_id := v_lead;
  exception when others then
    -- The guest's request must be saved even if lead creation fails.
    raise warning 'gvs_public_inquiry_create_lead skipped for %: %', new.inquiry_code, sqlerrm;
    new.lead_id := null;
  end;
  return new;
end;
$function$;

revoke all on function public.gvs_public_inquiry_create_lead() from public, anon, authenticated;

drop trigger if exists gvs_public_inquiries_create_lead on public.gvs_public_inquiries;
create trigger gvs_public_inquiries_create_lead
  before insert on public.gvs_public_inquiries
  for each row execute function public.gvs_public_inquiry_create_lead();
