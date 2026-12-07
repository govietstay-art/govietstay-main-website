-- Add supplier self-registration to the EXISTING suppliers directory.
-- Do not apply to production until the staging acceptance checks are complete.
create schema if not exists supplier_private;
revoke all on schema supplier_private from public, anon, authenticated;
alter table public.suppliers
 add column registration_status text not null default 'approved' check (registration_status in ('pending','approved','researched','rejected','merged')),
 add column registration_profile jsonb,
 add column proposed_profile jsonb,
 add column registration_source text not null default 'existing_admin',
 add column registration_revision bigint not null default 0,
 add column merged_into uuid references public.suppliers(id);
alter table public.suppliers enable row level security;
create index suppliers_registration_status_idx on public.suppliers(registration_status);
create index suppliers_registration_email_idx on public.suppliers(lower(registration_profile->>'email'));
create table supplier_private.edit_tokens (
 token_hash text primary key check(length(token_hash)=64), supplier_id uuid not null references public.suppliers(id),
 expires_at timestamptz not null default now()+interval '90 days'
);
create table supplier_private.rate_limits (key text primary key, starts_at timestamptz not null, hits int not null);
alter table supplier_private.edit_tokens enable row level security;
alter table supplier_private.rate_limits enable row level security;
create table public.supplier_registration_audit (
 id bigint generated always as identity primary key, supplier_id uuid not null references public.suppliers(id),
 action text not null, actor uuid, happened_at timestamptz not null default now(), snapshot jsonb
);
alter table public.supplier_registration_audit enable row level security;
create policy supplier_audit_admin_read on public.supplier_registration_audit for select to authenticated using(public.is_govietstay_admin());
grant select on public.supplier_registration_audit to authenticated;
revoke all on public.supplier_registration_audit from anon;

-- Same normalization as the validated public form, also covers legacy phone values.
create or replace function supplier_private.phone(v text) returns text language sql immutable set search_path='' as $$
 select case when s ~ '^0[0-9]{8,10}$' then '+84'||substr(s,2)
 when s ~ '^84[0-9]{8,10}$' then '+'||s else s end
 from (select regexp_replace(regexp_replace(coalesce(v,''),'[[:space:]().-]','','g'),'^00','+') s) x
$$;

-- A server-only gateway; no public table or token access is granted.
create or replace function public.supplier_registration_rate(p_key text) returns boolean
 language plpgsql security definer set search_path='' as $$
 declare n int;
 begin
 delete from supplier_private.rate_limits where starts_at<now()-interval '2 hours';
 insert into supplier_private.rate_limits as r values(p_key,now(),1)
 on conflict(key) do update set
 hits=case when r.starts_at<now()-interval '1 hour' then 1 else r.hits+1 end,
 starts_at=case when r.starts_at<now()-interval '1 hour' then now() else r.starts_at end
 returning hits into n;
 return n<=12;
 end $$;

create or replace function public.supplier_registration_read(p_hash text) returns jsonb
 language plpgsql security definer set search_path='' as $$
 declare p jsonb;
 begin
 select coalesce(s.proposed_profile,s.registration_profile,jsonb_build_object('name',s.name,'contact_name',coalesce(s.contact_name,''),'phone',coalesce(s.phone,''),'service_area',coalesce(s.service_area,''),'channel',case when s.whatsapp is not null then 'WhatsApp' else 'Zalo' end,'handle',coalesce(s.whatsapp,s.phone,''),'services',jsonb_build_array(case when s.supplier_type in ('transport','guide','jeep','cruise','tour','hotel','other') then s.supplier_type else 'other' end))) into p
 from public.suppliers s join supplier_private.edit_tokens t on t.supplier_id=s.id
 where t.token_hash=p_hash and t.expires_at>now() and s.registration_status not in ('rejected','merged');
 if p is null then raise exception 'Invalid or expired link'; end if;
 return p - 'file_path';
 end $$;

create or replace function public.supplier_registration_submit(p_profile jsonb,p_hash text,p_existing_hash text default null)
 returns uuid language plpgsql security definer set search_path='' as $$
 declare sid uuid; old public.suppliers; p jsonb:=p_profile;
 begin
 if jsonb_typeof(p)<>'object' or length(p::text)>16000 or coalesce(p->>'name','')='' or coalesce(p->>'phone','')='' or coalesce(p->>'contact_name','')='' or coalesce(p->>'service_area','')='' or jsonb_array_length(p->'services')<1 then raise exception 'Invalid profile'; end if;
 if p_existing_hash is null then
  -- Idempotency for retries using the same freshly generated edit secret.
  select supplier_id into sid from supplier_private.edit_tokens where token_hash=p_hash;
  if sid is not null then return sid; end if;
  insert into public.suppliers(name,contact_name,phone,service_area,supplier_type,active,registration_status,proposed_profile,registration_source)
  values(p->>'name',p->>'contact_name',p->>'phone',p->>'service_area',p->'services'->>0,false,'pending',p,'public_form') returning id into sid;
  insert into supplier_private.edit_tokens(token_hash,supplier_id) values(p_hash,sid);
 else
  select s.* into old from public.suppliers s join supplier_private.edit_tokens t on t.supplier_id=s.id
  where t.token_hash=p_existing_hash and t.expires_at>now() and s.registration_status not in ('rejected','merged') for update of s,t;
  if old.id is null then raise exception 'Invalid or expired link'; end if;
  sid:=old.id;
  if not (p ? 'file_path') then p:=p||jsonb_strip_nulls(jsonb_build_object('file_path',coalesce(old.proposed_profile,old.registration_profile)->>'file_path','file_name',coalesce(old.proposed_profile,old.registration_profile)->>'file_name')); end if;
  update public.suppliers set proposed_profile=p,registration_revision=registration_revision+1,updated_at=now() where id=sid;
 end if;
 insert into public.supplier_registration_audit(supplier_id,action,snapshot) values(sid,'public_submit',p);
 return sid;
 end $$;

-- Admin actions require the SAME owner/admin predicate as the existing directory.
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
   supplier_type=p->'services'->>0,whatsapp=case when p->>'channel'='WhatsApp' then p->>'handle' else null end,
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

create or replace function public.admin_supplier_link(p_id uuid,p_hash text default null) returns void
 language plpgsql security definer set search_path='' as $$
 begin
 if not public.is_govietstay_admin() then raise exception 'Forbidden'; end if;
 perform 1 from public.suppliers where id=p_id and registration_status not in ('rejected','merged') for update;
 if not found then raise exception 'Supplier unavailable'; end if;
 delete from supplier_private.edit_tokens where supplier_id=p_id;
 if p_hash is not null then insert into supplier_private.edit_tokens(token_hash,supplier_id) values(p_hash,p_id); end if;
 insert into public.supplier_registration_audit(supplier_id,action,actor) values(p_id,case when p_hash is null then 'revoke_link' else 'rotate_link' end,auth.uid());
 end $$;

create or replace function public.admin_supplier_merge(p_source uuid,p_target uuid,p_revision bigint) returns void
 language plpgsql security definer set search_path='' as $$
 declare s public.suppliers; t public.suppliers;
 begin
 if not public.is_govietstay_admin() then raise exception 'Forbidden'; end if;
 if p_source=p_target then raise exception 'Choose different profiles'; end if;
 -- Stable lock order prevents opposite-direction merge deadlocks.
 perform 1 from public.suppliers where id in(p_source,p_target) order by id for update;
 select * into s from public.suppliers where id=p_source;
 select * into t from public.suppliers where id=p_target;
 if s.id is null or t.id is null or s.registration_revision<>p_revision or s.registration_status not in ('pending','researched') or s.active or t.registration_status in ('merged','rejected') then raise exception 'Only an unapproved inactive application can be merged'; end if;
 if t.proposed_profile is not null then raise exception 'Review the target application before merging'; end if;
 update public.suppliers set proposed_profile=coalesce(s.proposed_profile,s.registration_profile),registration_revision=registration_revision+1,updated_at=now() where id=p_target;
 update public.suppliers set active=false,registration_status='merged',merged_into=p_target,proposed_profile=null,registration_revision=registration_revision+1,updated_at=now() where id=p_source;
 delete from supplier_private.edit_tokens where supplier_id=p_source;
 insert into public.supplier_registration_audit(supplier_id,action,actor,snapshot) values(p_target,'merge',auth.uid(),to_jsonb(s));
 -- Retain original IDs and financial references. No booking or payable is rewritten.
 end $$;

create or replace function public.admin_supplier_duplicates(p_id uuid) returns setof public.suppliers
 language sql stable security invoker set search_path='' as $$
 select t.* from public.suppliers t join public.suppliers s on s.id=p_id
 where public.is_govietstay_admin() and t.id<>s.id and t.registration_status<>'merged' and (
 exists(select 1 from (values(s.phone),(s.registration_profile->>'phone'),(s.proposed_profile->>'phone')) sp(v)
 join (values(t.phone),(t.registration_profile->>'phone'),(t.proposed_profile->>'phone')) tp(v)
 on supplier_private.phone(sp.v)=supplier_private.phone(tp.v)
 where supplier_private.phone(sp.v)<>'') or
 exists(select 1 from (values(s.registration_profile->>'email'),(s.proposed_profile->>'email')) se(v)
 join (values(t.registration_profile->>'email'),(t.proposed_profile->>'email')) te(v)
 on lower(trim(se.v))=lower(trim(te.v)) where coalesce(trim(se.v),'')<>''))
$$;
-- Only the normalizer is accessible for the RLS-protected duplicate query.
grant usage on schema supplier_private to authenticated;
grant execute on function supplier_private.phone(text) to authenticated;
revoke all on all tables in schema supplier_private from public,anon,authenticated;
revoke all on function public.supplier_registration_rate(text),public.supplier_registration_read(text),public.supplier_registration_submit(jsonb,text,text) from public,anon,authenticated;
grant execute on function public.supplier_registration_rate(text),public.supplier_registration_read(text),public.supplier_registration_submit(jsonb,text,text) to service_role;
revoke all on function public.admin_supplier_review(uuid,text,bigint,text,jsonb,integer),public.admin_supplier_link(uuid,text),public.admin_supplier_merge(uuid,uuid,bigint),public.admin_supplier_duplicates(uuid) from public,anon;
grant execute on function public.admin_supplier_review(uuid,text,bigint,text,jsonb,integer),public.admin_supplier_link(uuid,text),public.admin_supplier_merge(uuid,uuid,bigint),public.admin_supplier_duplicates(uuid) to authenticated;
-- Private, PDF-only rate cards. The gateway validates content before upload.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values('supplier-rate-cards','supplier-rate-cards',false,5242880,array['application/pdf']) on conflict(id) do nothing;
-- No anon/authenticated storage policies: gateway uploads, authorized Admin gets a short signed download.
