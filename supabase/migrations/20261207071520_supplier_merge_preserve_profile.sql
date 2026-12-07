-- Preserve approved data and services when merging incomplete applications.
create or replace function public.admin_supplier_merge(p_source uuid,p_target uuid,p_revision bigint) returns void
 language plpgsql security definer set search_path='' as $$
 declare s public.suppliers; t public.suppliers; incoming jsonb; combined jsonb; services jsonb;
 begin
 if not public.is_govietstay_admin() then raise exception 'Forbidden'; end if;
 if p_source=p_target then raise exception 'Choose different profiles'; end if;
 -- Stable lock order prevents opposite-direction merge deadlocks.
 perform 1 from public.suppliers where id in(p_source,p_target) order by id for update;
 select * into s from public.suppliers where id=p_source;
 select * into t from public.suppliers where id=p_target;
 if s.id is null or t.id is null or s.registration_revision<>p_revision or s.registration_status not in ('pending','researched') or s.active or t.registration_status in ('merged','rejected') then raise exception 'Only an unapproved inactive application can be merged'; end if;
 if t.proposed_profile is not null then raise exception 'Review the target application before merging'; end if;
 -- Preserve official fields when the duplicate omits them; never discard an old file.
 select coalesce(jsonb_object_agg(e.key,e.value),'{}'::jsonb) into incoming
 from jsonb_each(coalesce(s.proposed_profile,s.registration_profile,'{}'::jsonb)) e
 where e.value not in ('null'::jsonb,'""'::jsonb,'[]'::jsonb);
 combined:=coalesce(t.registration_profile,jsonb_build_object(
  'name',t.name,'contact_name',t.contact_name,'phone',t.phone,'handle',coalesce(t.whatsapp,t.phone),
  'channel',case when t.whatsapp is not null then 'WhatsApp' else '' end,'service_area',t.service_area,
  'services',jsonb_build_array(case when t.supplier_type in ('transport','guide','jeep','cruise','tour','hotel','other') then t.supplier_type when t.supplier_type='group_tour_operator' then 'tour' else 'other' end)))||incoming;
 select jsonb_agg(v order by first_pos) into services from (
  select v,min(n) first_pos from jsonb_array_elements_text(coalesce(t.registration_profile->'services',jsonb_build_array(case when t.supplier_type in ('transport','guide','jeep','cruise','tour','hotel','other') then t.supplier_type when t.supplier_type='group_tour_operator' then 'tour' else 'other' end))||coalesce(incoming->'services','[]'::jsonb)) with ordinality as x(v,n) group by v
 ) all_services;
 combined:=combined||jsonb_build_object('services',services);
 update public.suppliers set proposed_profile=combined,registration_revision=registration_revision+1,updated_at=now() where id=p_target;
 update public.suppliers set active=false,registration_status='merged',merged_into=p_target,proposed_profile=null,registration_revision=registration_revision+1,updated_at=now() where id=p_source;
 delete from supplier_private.edit_tokens where supplier_id=p_source;
 insert into public.supplier_registration_audit(supplier_id,action,actor,snapshot) values(p_target,'merge',auth.uid(),to_jsonb(s));
 -- Retain original IDs and financial references. No booking or payable is rewritten.
 end $$;

-- Keep legacy operator/ticket classifications used by Finance.
create or replace function public.admin_supplier_review(p_id uuid,p_action text,p_revision bigint,p_note text default '',p_profile jsonb default null,p_payment_terms_days integer default null)
 returns void language plpgsql security definer set search_path='' as $$
 declare s public.suppliers; p jsonb;
 begin
 if not public.is_govietstay_admin() then raise exception 'Forbidden'; end if;
 select * into s from public.suppliers where id=p_id for update;
 if s.id is null or s.registration_revision<>p_revision then raise exception 'Profile changed; reload before reviewing'; end if;
 if s.registration_status='merged' then raise exception 'Merged record is read only'; end if;
 p:=coalesce(p_profile,s.proposed_profile,s.registration_profile);
 if p_action='approve' then
  if p is null then raise exception 'No profile to approve'; end if;
  update public.suppliers set name=p->>'name',contact_name=p->>'contact_name',phone=p->>'phone',service_area=p->>'service_area',
   supplier_type=case when s.supplier_type in ('group_tour_operator','ticket','general') then s.supplier_type else p->'services'->>0 end,whatsapp=case when p->>'channel'='WhatsApp' then p->>'handle' else null end,
   registration_profile=p,proposed_profile=null,registration_status='approved',active=true where id=p_id;
 elsif p_action='reject' then
  -- Rejecting a change keeps the previously approved supplier active.
  update public.suppliers set proposed_profile=null,registration_status=case when s.registration_status='approved' then 'approved' else 'rejected' end,
   active=case when s.registration_status='approved' then s.active else false end where id=p_id;
  if s.registration_status<>'approved' then delete from supplier_private.edit_tokens where supplier_id=p_id; end if;
 elsif p_action='note' then null;
 elsif p_action='edit' then
  if p is null or coalesce(p->>'name','')='' then raise exception 'Invalid profile'; end if;
  -- Admin edits are staged too and need an explicit approve click.
  update public.suppliers set proposed_profile=p where id=p_id;
 else raise exception 'Unknown action'; end if;
 if p_payment_terms_days is not null and (p_payment_terms_days<0 or p_payment_terms_days>365) then raise exception 'Invalid payment terms'; end if;
 update public.suppliers set notes=p_note,payment_terms_days=coalesce(p_payment_terms_days,payment_terms_days),registration_revision=registration_revision+1,updated_at=now() where id=p_id;
 insert into public.supplier_registration_audit(supplier_id,action,actor,snapshot) values(p_id,p_action,auth.uid(),to_jsonb(s));
 end $$;

create or replace function public.supplier_registration_read(p_hash text) returns jsonb
 language plpgsql security definer set search_path='' as $$
 declare p jsonb;
 begin
 select coalesce(s.proposed_profile,s.registration_profile,jsonb_build_object('name',s.name,'contact_name',coalesce(s.contact_name,''),'phone',coalesce(s.phone,''),'service_area',coalesce(s.service_area,''),'channel',case when s.whatsapp is not null then 'WhatsApp' else 'Zalo' end,'handle',coalesce(s.whatsapp,s.phone,''),'services',jsonb_build_array(case when s.supplier_type in ('transport','guide','jeep','cruise','tour','hotel','other') then s.supplier_type when s.supplier_type='group_tour_operator' then 'tour' else 'other' end))) into p
 from public.suppliers s join supplier_private.edit_tokens t on t.supplier_id=s.id
 where t.token_hash=p_hash and t.expires_at>now() and s.registration_status not in ('rejected','merged');
 if p is null then raise exception 'Invalid or expired link'; end if;
 return p - 'file_path';
 end $$;
