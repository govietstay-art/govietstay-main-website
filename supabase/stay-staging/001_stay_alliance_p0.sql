-- Stay Alliance 2027 P0 · STAGING ONLY (project govietstay-wa-staging, chzwudzcocljcadlayus).
-- Never apply to the live project. Everything is prefixed stay_ and can be removed with 001_down.sql.

create table if not exists public.stay_orgs (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Đối tác',
  created_at timestamptz not null default now()
);
create table if not exists public.stay_members (
  org_id uuid not null references public.stay_orgs(id) on delete cascade,
  user_id uuid not null,
  role text not null default 'owner' check (role in ('owner','editor','viewer')),
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);
create index if not exists stay_members_user on public.stay_members(user_id);
create table if not exists public.stay_admins (user_id uuid primary key, created_at timestamptz not null default now());

create table if not exists public.stay_submissions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.stay_orgs(id) on delete cascade,
  created_by uuid not null,
  status text not null default 'draft' check (status in ('draft','submitted','returned','approved','rejected')),
  revision int not null default 0,
  payload jsonb not null default '{}'::jsonb,
  returned jsonb not null default '{}'::jsonb,
  review_note text not null default '',
  approved jsonb,
  approved_version int not null default 0,
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists stay_submissions_org on public.stay_submissions(org_id);

create table if not exists public.stay_availability (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.stay_submissions(id) on delete cascade,
  unit_id text not null,
  day_from date not null,
  day_to date not null,
  kind text not null check (kind in ('open','blocked')),
  note text not null default '',
  updated_by uuid not null,
  updated_at timestamptz not null default now(),
  check (day_to >= day_from and day_to - day_from <= 731)
);
create index if not exists stay_availability_sub on public.stay_availability(submission_id, unit_id);

create table if not exists public.stay_history (
  id bigint generated always as identity primary key,
  submission_id uuid not null references public.stay_submissions(id) on delete cascade,
  at timestamptz not null default now(),
  actor uuid,
  action text not null,
  note text
);

-- ---------- helpers ----------
create or replace function public.stay_is_admin() returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select exists(select 1 from public.stay_admins where user_id = auth.uid());
$$;
create or replace function public.stay_can_read(p_org uuid) returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select public.stay_is_admin() or exists(select 1 from public.stay_members where org_id = p_org and user_id = auth.uid());
$$;
create or replace function public.stay_can_edit(p_org uuid) returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select exists(select 1 from public.stay_members where org_id = p_org and user_id = auth.uid() and role in ('owner','editor'));
$$;

-- ---------- row-level security: reads only; all writes go through the functions below ----------
alter table public.stay_orgs enable row level security;
alter table public.stay_members enable row level security;
alter table public.stay_admins enable row level security;
alter table public.stay_submissions enable row level security;
alter table public.stay_availability enable row level security;
alter table public.stay_history enable row level security;

drop policy if exists stay_orgs_read on public.stay_orgs;
create policy stay_orgs_read on public.stay_orgs for select to authenticated using (public.stay_can_read(id));
drop policy if exists stay_members_read on public.stay_members;
create policy stay_members_read on public.stay_members for select to authenticated using (user_id = auth.uid() or public.stay_is_admin());
drop policy if exists stay_admins_read on public.stay_admins;
create policy stay_admins_read on public.stay_admins for select to authenticated using (user_id = auth.uid());
drop policy if exists stay_submissions_read on public.stay_submissions;
create policy stay_submissions_read on public.stay_submissions for select to authenticated using (public.stay_can_read(org_id));
drop policy if exists stay_availability_read on public.stay_availability;
create policy stay_availability_read on public.stay_availability for select to authenticated
  using (exists(select 1 from public.stay_submissions s where s.id = submission_id and public.stay_can_read(s.org_id)));
drop policy if exists stay_history_read on public.stay_history;
create policy stay_history_read on public.stay_history for select to authenticated
  using (exists(select 1 from public.stay_submissions s where s.id = submission_id and public.stay_can_read(s.org_id)));

revoke all on public.stay_orgs, public.stay_members, public.stay_admins, public.stay_submissions, public.stay_availability, public.stay_history from anon;
revoke insert, update, delete on public.stay_orgs, public.stay_members, public.stay_admins, public.stay_submissions, public.stay_availability, public.stay_history from authenticated;
grant select on public.stay_orgs, public.stay_members, public.stay_admins, public.stay_submissions, public.stay_availability, public.stay_history to authenticated;

-- ---------- functions (security definer; each checks the caller) ----------
create or replace function public.stay_bootstrap() returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare v_org uuid;
begin
  if auth.uid() is null then raise exception 'Cần đăng nhập' using errcode = '42501'; end if;
  select org_id into v_org from public.stay_members where user_id = auth.uid() order by created_at limit 1;
  if v_org is null then
    insert into public.stay_orgs default values returning id into v_org;
    insert into public.stay_members(org_id, user_id, role) values (v_org, auth.uid(), 'owner');
  end if;
  return v_org;
end $$;

create or replace function public.stay_create_submission(p_payload jsonb default '{}'::jsonb) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare v_org uuid := public.stay_bootstrap(); v_id uuid;
begin
  if jsonb_typeof(coalesce(p_payload,'{}'::jsonb)) <> 'object' or octet_length(p_payload::text) > 200000 then raise exception 'Dữ liệu không hợp lệ'; end if;
  insert into public.stay_submissions(org_id, created_by, payload) values (v_org, auth.uid(), coalesce(p_payload,'{}'::jsonb)) returning id into v_id;
  insert into public.stay_history(submission_id, actor, action) values (v_id, auth.uid(), 'created');
  return v_id;
end $$;

-- Which payload parts each review key unlocks (mirrors lib/stay-alliance/logic.ts).
create or replace function public.stay_key_paths(p_key text) returns text[]
language sql immutable set search_path = public, pg_temp as $$
  select case p_key
    when 'listing.type' then array['listing.type']
    when 'listing.name' then array['listing.name']
    when 'listing.location' then array['listing.city','listing.address','listing.mapsUrl']
    when 'listing.contact' then array['listing.contactName','listing.contactPhone']
    when 'listing.authority' then array['listing.authority','listing.authorityConfirmed']
    when 'listing.description' then array['listing.description']
    when 'units' then array['units','rates','photos']
    when 'photos' then array['photos','listing.photoRightsConfirmed']
    when 'rates' then array['rates']
    when 'terms' then array['listing.pool','listing.bathrooms','listing.houseRules','listing.cleaningFeeVnd','listing.extraGuestFeeVnd','listing.vatIncluded','listing.cancellation','listing.photoRightsConfirmed']
    else array[]::text[] end;
$$;

create or replace function public.stay_save_draft(p_id uuid, p_payload jsonb, p_revision int) returns int
language plpgsql security definer set search_path = public, pg_temp as $$
declare s public.stay_submissions; allowed text[] := array[]::text[]; k text; f text;
begin
  select * into s from public.stay_submissions where id = p_id for update;
  if not found or not public.stay_can_edit(s.org_id) then raise exception 'Không có quyền' using errcode = '42501'; end if;
  if s.status not in ('draft','returned') then raise exception 'Hồ sơ đang khóa'; end if;
  if jsonb_typeof(p_payload) <> 'object' or octet_length(p_payload::text) > 200000 then raise exception 'Dữ liệu không hợp lệ'; end if;
  if p_revision is not null and p_revision <> s.revision then raise exception 'Có thay đổi mới hơn ở máy khác, hãy tải lại' using errcode = '40001'; end if;
  if s.status = 'returned' then
    for k in select jsonb_object_keys(s.returned) loop allowed := allowed || public.stay_key_paths(k); end loop;
    foreach f in array array['units','rates','photos'] loop
      if (s.payload -> f) is distinct from (p_payload -> f) and not (f = any(allowed)) then raise exception 'Mục % đang khóa', f; end if;
    end loop;
    for f in select jsonb_object_keys(coalesce(s.payload->'listing','{}'::jsonb) || coalesce(p_payload->'listing','{}'::jsonb)) loop
      if (s.payload #> array['listing',f]) is distinct from (p_payload #> array['listing',f]) and not (('listing.'||f) = any(allowed)) then
        raise exception 'Mục % đang khóa', f; end if;
    end loop;
  end if;
  update public.stay_submissions set payload = p_payload, revision = revision + 1, updated_at = now() where id = p_id;
  return s.revision + 1;
end $$;

create or replace function public.stay_submit(p_id uuid) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare s public.stay_submissions; l jsonb;
begin
  select * into s from public.stay_submissions where id = p_id for update;
  if not found or not public.stay_can_edit(s.org_id) then raise exception 'Không có quyền' using errcode = '42501'; end if;
  if s.status not in ('draft','returned') then raise exception 'Hồ sơ không gửi được ở trạng thái này'; end if;
  l := coalesce(s.payload->'listing','{}'::jsonb);
  if coalesce(l->>'type','') = '' or length(coalesce(l->>'name','')) < 2
     or coalesce(l->>'city','') not in ('Hồ Tràm','Vũng Tàu','Đà Nẵng','Hội An','Huế','Phú Quốc')
     or length(coalesce(l->>'contactName','')) < 2 or length(regexp_replace(coalesce(l->>'contactPhone',''),'\D','','g')) not between 9 and 15
     or coalesce(l->>'authority','') = '' or coalesce((l->>'authorityConfirmed')::boolean,false) is not true
  then raise exception 'Thiếu thông tin bắt buộc'; end if;
  update public.stay_submissions set status = 'submitted', returned = '{}'::jsonb, submitted_at = now(), updated_at = now() where id = p_id;
  insert into public.stay_history(submission_id, actor, action) values (p_id, auth.uid(), 'submitted');
end $$;

create or replace function public.stay_return(p_id uuid, p_notes jsonb) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare clean jsonb := '{}'::jsonb; k text;
begin
  if not public.stay_is_admin() then raise exception 'Chỉ GoVietStay' using errcode = '42501'; end if;
  for k in select jsonb_object_keys(coalesce(p_notes,'{}'::jsonb)) loop
    if cardinality(public.stay_key_paths(k)) > 0 and length(trim(p_notes->>k)) > 0 then clean := clean || jsonb_build_object(k, left(p_notes->>k, 500)); end if;
  end loop;
  if clean = '{}'::jsonb then raise exception 'Chọn ít nhất 1 mục và ghi lý do'; end if;
  update public.stay_submissions set status = 'returned', returned = clean, updated_at = now() where id = p_id and status = 'submitted';
  if not found then raise exception 'Chỉ trả lại hồ sơ đang chờ duyệt'; end if;
  insert into public.stay_history(submission_id, actor, action, note) values (p_id, auth.uid(), 'returned', (select string_agg(x,', ') from jsonb_object_keys(clean) x));
end $$;

create or replace function public.stay_approve(p_id uuid, p_note text default '') returns int
language plpgsql security definer set search_path = public, pg_temp as $$
declare v int;
begin
  if not public.stay_is_admin() then raise exception 'Chỉ GoVietStay' using errcode = '42501'; end if;
  update public.stay_submissions
     set status = 'approved', returned = '{}'::jsonb, review_note = coalesce(p_note,''), approved_version = approved_version + 1,
         approved = jsonb_build_object('version', approved_version + 1, 'at', now(), 'by', auth.uid(), 'data', payload), updated_at = now()
   where id = p_id and status = 'submitted' returning approved_version into v;
  if v is null then raise exception 'Chỉ duyệt hồ sơ đang chờ duyệt'; end if;
  insert into public.stay_history(submission_id, actor, action, note) values (p_id, auth.uid(), 'approved', 'v'||v);
  return v;
end $$;

create or replace function public.stay_reject(p_id uuid, p_note text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if not public.stay_is_admin() then raise exception 'Chỉ GoVietStay' using errcode = '42501'; end if;
  if length(trim(coalesce(p_note,''))) < 5 then raise exception 'Ghi lý do từ chối'; end if;
  update public.stay_submissions set status = 'rejected', review_note = left(p_note,1000), updated_at = now() where id = p_id and status = 'submitted';
  if not found then raise exception 'Chỉ từ chối hồ sơ đang chờ duyệt'; end if;
  insert into public.stay_history(submission_id, actor, action, note) values (p_id, auth.uid(), 'rejected', left(p_note,1000));
end $$;

create or replace function public.stay_start_revision(p_id uuid) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare s public.stay_submissions;
begin
  select * into s from public.stay_submissions where id = p_id for update;
  if not found or not public.stay_can_edit(s.org_id) then raise exception 'Không có quyền' using errcode = '42501'; end if;
  if s.status not in ('approved','rejected') then raise exception 'Hồ sơ đang sửa hoặc chờ duyệt'; end if;
  update public.stay_submissions set status = 'draft', updated_at = now() where id = p_id;
  insert into public.stay_history(submission_id, actor, action) values (p_id, auth.uid(), 'revision');
end $$;

-- Live empty-night calendar for one unit: replace its runs; any status except rejected; no new review.
create or replace function public.stay_set_availability(p_id uuid, p_unit text, p_ranges jsonb) returns int
language plpgsql security definer set search_path = public, pg_temp as $$
declare s public.stay_submissions; r jsonb; n int := 0;
begin
  select * into s from public.stay_submissions where id = p_id;
  if not found or not public.stay_can_edit(s.org_id) then raise exception 'Không có quyền' using errcode = '42501'; end if;
  if s.status = 'rejected' then raise exception 'Hồ sơ không được duyệt'; end if;
  if jsonb_typeof(p_ranges) <> 'array' or jsonb_array_length(p_ranges) > 400 then raise exception 'Dữ liệu không hợp lệ'; end if;
  delete from public.stay_availability where submission_id = p_id and unit_id = p_unit;
  for r in select * from jsonb_array_elements(p_ranges) loop
    insert into public.stay_availability(submission_id, unit_id, day_from, day_to, kind, note, updated_by)
    values (p_id, p_unit, (r->>'from')::date, (r->>'to')::date, r->>'kind', left(coalesce(r->>'note',''),200), auth.uid());
    n := n + 1;
  end loop;
  if exists(select 1 from public.stay_availability a join public.stay_availability b on a.submission_id=b.submission_id and a.unit_id=b.unit_id and a.kind=b.kind and a.id<>b.id
            where a.submission_id=p_id and a.unit_id=p_unit and a.day_from<=b.day_to and b.day_from<=a.day_to)
  then raise exception 'Khoảng ngày bị trùng'; end if;
  return n;
end $$;

revoke all on function public.stay_is_admin(), public.stay_can_read(uuid), public.stay_can_edit(uuid), public.stay_bootstrap(),
  public.stay_create_submission(jsonb), public.stay_key_paths(text), public.stay_save_draft(uuid,jsonb,int), public.stay_submit(uuid),
  public.stay_return(uuid,jsonb), public.stay_approve(uuid,text), public.stay_reject(uuid,text), public.stay_start_revision(uuid),
  public.stay_set_availability(uuid,text,jsonb) from public, anon;
grant execute on function public.stay_is_admin(), public.stay_can_read(uuid), public.stay_can_edit(uuid), public.stay_bootstrap(),
  public.stay_create_submission(jsonb), public.stay_key_paths(text), public.stay_save_draft(uuid,jsonb,int), public.stay_submit(uuid),
  public.stay_return(uuid,jsonb), public.stay_approve(uuid,text), public.stay_reject(uuid,text), public.stay_start_revision(uuid),
  public.stay_set_availability(uuid,text,jsonb) to authenticated;

-- ---------- private photos: stay-alliance-private/<org_id>/<submission_id>/<file> ----------
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('stay-alliance-private','stay-alliance-private', false, 2097152, array['image/webp','image/jpeg'])
on conflict (id) do nothing;

-- Folder names are compared as text and only inside the stay bucket (CASE keeps other buckets safe).
create or replace function public.stay_photo_ok(p_name text, p_write boolean) returns boolean
language sql stable security definer set search_path = public, storage, pg_temp as $$
  select exists(
    select 1 from public.stay_submissions s
    where s.org_id::text = (storage.foldername(p_name))[1]
      and s.id::text = (storage.foldername(p_name))[2]
      and (case when p_write then public.stay_can_edit(s.org_id) and s.status in ('draft','returned') else public.stay_can_read(s.org_id) end));
$$;
revoke all on function public.stay_photo_ok(text,boolean) from public, anon;
grant execute on function public.stay_photo_ok(text,boolean) to authenticated;

drop policy if exists stay_photos_read on storage.objects;
create policy stay_photos_read on storage.objects for select to authenticated
  using (case when bucket_id = 'stay-alliance-private' then public.stay_photo_ok(name, false) else false end);
drop policy if exists stay_photos_insert on storage.objects;
create policy stay_photos_insert on storage.objects for insert to authenticated
  with check (case when bucket_id = 'stay-alliance-private' then public.stay_photo_ok(name, true) else false end);
drop policy if exists stay_photos_delete on storage.objects;
create policy stay_photos_delete on storage.objects for delete to authenticated
  using (case when bucket_id = 'stay-alliance-private' then public.stay_photo_ok(name, true) else false end);
