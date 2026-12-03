-- Disposable CI database only. Minimal Supabase-compatible auth/staff fixtures.
create schema auth;
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
grant usage on schema auth to authenticated,anon;
grant execute on function auth.uid() to authenticated,anon;
create table public.staff_profiles(auth_user_id uuid primary key,role text not null,active boolean not null);
insert into public.staff_profiles values
('00000000-0000-0000-0000-000000000001','owner',true),
('00000000-0000-0000-0000-000000000002','owner',true),
('00000000-0000-0000-0000-000000000003','admin',true),
('00000000-0000-0000-0000-000000000004','owner',false);
alter table public.staff_profiles enable row level security;
grant select on public.staff_profiles to authenticated;
create policy self_staff on public.staff_profiles for select to authenticated using(auth_user_id=auth.uid());
