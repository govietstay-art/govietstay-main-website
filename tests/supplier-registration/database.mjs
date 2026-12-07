import {PGlite} from '@electric-sql/pglite';
import {readFile} from 'node:fs/promises';
export async function createDatabase(){
 const db=new PGlite();await db.waitReady;
 await db.exec(`create role anon;create role authenticated;create role service_role bypassrls;
 create schema auth; create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid',true),'')::uuid $$;
 create function public.is_govietstay_admin() returns boolean language sql stable as $$ select coalesce(current_setting('test.admin',true),'false')='true' $$;
 create schema storage;create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
 create table public.suppliers(id uuid primary key default gen_random_uuid(),name text not null,contact_name text,phone text,whatsapp text,service_area text,payment_terms_days integer not null default 0 check(payment_terms_days>=0),active boolean not null default true,notes text,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),supplier_type text not null default 'general',settlement_mode text not null default 'after_tour');
 alter table suppliers enable row level security;
 create policy admin_all_suppliers on suppliers for all to authenticated using(public.is_govietstay_admin()) with check(public.is_govietstay_admin());
 grant usage on schema public,auth to anon,authenticated,service_role;
 grant select,insert,update,delete on suppliers to anon,authenticated,service_role;`);
 await db.exec(await readFile(new URL('../../supabase/migrations/20261207022952_supplier_registration.sql',import.meta.url),'utf8'));
 await db.exec(await readFile(new URL('../../supabase/migrations/20261207071520_supplier_merge_preserve_profile.sql',import.meta.url),'utf8'));
 await db.exec(`create table public.gvs_booking_push_outbox (
   id uuid primary key default gen_random_uuid(), source_kind text not null check (source_kind = 'direct_booking'),
   source_id uuid not null, attempts integer not null default 0, unique (source_kind, source_id)
 );
 create function public.gvs_booking_push_dispatch(p_event_id uuid) returns boolean language plpgsql as $$
 begin update public.gvs_booking_push_outbox set attempts=attempts+1 where id=p_event_id; return found; end $$;`);
 await db.exec(await readFile(new URL('../../supabase/migrations/20261207104500_supplier_registration_notifications.sql',import.meta.url),'utf8'));
 return db;
}
export async function asRole(db,role,admin,fn){
 await db.exec(`set role ${role};select set_config('test.admin','${admin}',false); select set_config('test.uid','${admin?'11111111-1111-4111-8111-111111111111':''}',false);`);
 try{return await fn();}finally{await db.exec('reset role');}
}
