-- Staging review only. No production migration is authorized by this file.
-- Encrypted snapshot archive. No booking/payment tables are modified.
begin;
create table public.intelligence_encrypted_snapshots (
  id uuid primary key default gen_random_uuid(),
  owner_uid uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  envelope jsonb not null,
  check (jsonb_typeof(envelope)='object' and envelope ?& array['format','salt','iv','ciphertext']),
  check (jsonb_typeof(envelope->'format')='string' and envelope->>'format'='gvs-intelligence-encrypted-v1'),
  check (jsonb_typeof(envelope->'salt')='string' and envelope->>'salt' ~ '^[0-9a-f]{32}$'),
  check (jsonb_typeof(envelope->'iv')='string' and envelope->>'iv' ~ '^[0-9a-f]{24}$'),
  check (jsonb_typeof(envelope->'ciphertext')='string' and length(envelope->>'ciphertext') between 32 and 4000032 and length(envelope->>'ciphertext')%2=0 and envelope->>'ciphertext' ~ '^[0-9a-f]+$'),
  check (envelope - array['format','salt','iv','ciphertext'] = '{}'::jsonb)
);
create index intelligence_snapshot_owner_created on public.intelligence_encrypted_snapshots(owner_uid,created_at desc);
alter table public.intelligence_encrypted_snapshots enable row level security;
alter table public.intelligence_encrypted_snapshots force row level security;
revoke all on public.intelligence_encrypted_snapshots from public,anon,authenticated,service_role;
grant select,delete on public.intelligence_encrypted_snapshots to authenticated;
grant insert(envelope) on public.intelligence_encrypted_snapshots to authenticated;
create policy intelligence_snapshot_owner_select on public.intelligence_encrypted_snapshots for select to authenticated
using (owner_uid=(select auth.uid()) and exists(select 1 from public.staff_profiles s where s.auth_user_id=(select auth.uid()) and s.active=true and s.role='owner'));
create policy intelligence_snapshot_owner_insert on public.intelligence_encrypted_snapshots for insert to authenticated
with check (owner_uid=(select auth.uid()) and exists(select 1 from public.staff_profiles s where s.auth_user_id=(select auth.uid()) and s.active=true and s.role='owner'));
create policy intelligence_snapshot_owner_delete on public.intelligence_encrypted_snapshots for delete to authenticated
using (owner_uid=(select auth.uid()) and exists(select 1 from public.staff_profiles s where s.auth_user_id=(select auth.uid()) and s.active=true and s.role='owner'));
commit;
