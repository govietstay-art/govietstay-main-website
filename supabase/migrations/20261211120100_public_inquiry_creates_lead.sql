-- OPTIONAL, needs owner decision (ops-hub #12): every website inquiry also creates one row in the
-- existing public.leads table, so the existing Marketing Dashboard RPCs
-- (admin_marketing_content / admin_marketing_funnel) count website leads per channel and campaign
-- without any dashboard change. No new tracking system, no contact/PII copied into leads
-- (contact_id stays NULL; name/phone remain only in gvs_public_inquiries).
-- Requires 20261211120000 first. Rollback: re-apply the function from 20261211120000.

alter table public.gvs_public_inquiries
  add column if not exists lead_id uuid references public.leads(id) on delete set null;

create or replace function public.gvs_public_inquiry_create_lead()
returns trigger
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
declare v_lead uuid;
begin
  if new.lead_id is not null then return new; end if;
  insert into public.leads(status,source,source_detail,landing_path,ref_code,
    utm_source,utm_medium,utm_campaign,utm_content,utm_term,message)
  values('new', coalesce(new.utm_source,'website'), 'website_inquiry', new.landing_path, new.ref_code,
    new.utm_source, new.utm_medium, new.utm_campaign, new.utm_content, new.utm_term,
    'Website inquiry '||new.inquiry_code)
  returning id into v_lead;
  new.lead_id := v_lead;
  return new;
end;
$function$;

revoke all on function public.gvs_public_inquiry_create_lead() from public, anon, authenticated;

drop trigger if exists gvs_public_inquiries_create_lead on public.gvs_public_inquiries;
create trigger gvs_public_inquiries_create_lead
  before insert on public.gvs_public_inquiries
  for each row execute function public.gvs_public_inquiry_create_lead();
