import test from 'node:test';
import assert from 'node:assert/strict';
import {PGlite} from '@electric-sql/pglite';
import {readFile} from 'node:fs/promises';

const ADMIN='11111111-1111-4111-8111-111111111111', SALES='22222222-2222-4222-8222-222222222222';
async function setup(){
 const db=new PGlite(); await db.waitReady;
 await db.exec(`create role anon; create role authenticated; create schema auth;
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid',true),'')::uuid $$;
  create table public.staff_profiles(id uuid primary key default gen_random_uuid(), auth_user_id uuid, role text, active boolean default true);
  create table public.contacts(id uuid primary key default gen_random_uuid(), full_name text, phone text, whatsapp text, email text, country text, preferred_language text, notes text);
  create table public.tours(id uuid primary key default gen_random_uuid(), name text, destination text);
  create table public.bookings(id uuid primary key default gen_random_uuid(), booking_code text, contact_id uuid, tour_id uuid, tour_date date, status text, payment_status text,
    pickup_time text, start_time time, end_time time, hotel text, hotel_address text, room text, adults int, children int, notes text, guide_language text,
    custom_tour_name text, custom_destination text, custom_itinerary text, internal_itinerary_vi text, requires_guide boolean, requires_transport boolean, deposit_required_vnd bigint);
  grant usage on schema public, auth to authenticated, anon;
  insert into staff_profiles(id,auth_user_id,role) values ('${ADMIN}','${ADMIN}','owner'),('${SALES}','${SALES}','sales');`);
 await db.exec(await readFile(new URL('../../supabase/migrations/20261208120000_booking_followup_center.sql',import.meta.url),'utf8'));
 // Stand-in for the live outbox: same check constraint, uniqueness and statuses as production.
 await db.exec(`create table public.gvs_booking_push_outbox(id uuid primary key default gen_random_uuid(), event_token uuid default gen_random_uuid(),
   source_kind text not null, source_id uuid not null, status text not null default 'queued' check (status in ('queued','sent','cancelled')),
   attempts int not null default 0 check (attempts>=0), unique(source_kind,source_id),
   constraint gvs_booking_push_outbox_source_kind_check check (source_kind in ('staff_intake','partner_booking','staff_direct_booking','direct_booking','public_inquiry','system_test','hotel_partner_review','hotel_partner_access','booking_reminder_7','booking_reminder_3','booking_reminder_1','supplier_registration')));
  insert into public.gvs_booking_push_outbox(source_kind,source_id) values ('booking_reminder_7',gen_random_uuid());
  create function public.gvs_booking_push_dispatch(p_event_id uuid) returns boolean language plpgsql as $f$
  begin if current_setting('test.dispatch_fail',true)='true' then raise exception 'net down'; end if;
    update public.gvs_booking_push_outbox set attempts=attempts+1 where id=p_event_id; return found; end $f$;`);
 await db.exec(await readFile(new URL('../../supabase/migrations/20261208130000_followup_ntfy_notification.sql',import.meta.url),'utf8'));
 return db;
}
async function booking(db,{date,status='confirmed',lang='en',code='B'}={}){
 const c=(await db.query(`insert into contacts(full_name,whatsapp,preferred_language) values('Guest ${code}','+393331234567',$1) returning id`,[lang])).rows[0].id;
 return (await db.query(`insert into bookings(booking_code,contact_id,tour_date,status,pickup_time,hotel,adults,children,custom_tour_name,custom_itinerary)
   values($1,$2,$3,$4,'07:30','Hotel X',2,0,'Tour X','Stop A') returning id`,[code,c,date,status])).rows[0].id;
}
const scan=async(db,d)=>(await db.query(`select gvs_private.followup_scan($1::date) r`,[d])).rows[0].r;
const count=async(db,w='true')=>(await db.query(`select count(*)::int n from gvs_followup_reminders where ${w}`)).rows[0].n;
const asUser=async(db,uid,fn)=>{await db.exec(`set role authenticated; select set_config('test.uid','${uid}',false)`);try{return await fn()}finally{await db.exec('reset role')}};

test('five days ahead only; cancelled/pending ignored; duplicates prevented', async()=>{
 const db=await setup();
 await booking(db,{date:'2026-12-13',code:'OK'}); await booking(db,{date:'2026-12-13',status:'cancelled',code:'CX'});
 await booking(db,{date:'2026-12-13',status:'pending',code:'PN'}); await booking(db,{date:'2026-12-14',code:'D6'}); await booking(db,{date:'2026-12-12',code:'D4'});
 assert.equal((await scan(db,'2026-12-08')).created,1);
 assert.equal((await scan(db,'2026-12-08')).created,0,'second run must not duplicate');
 assert.equal(await count(db),1);
 assert.equal((await db.query(`select stage,status from gvs_followup_reminders`)).rows[0].stage,'d_minus_5');
});
test('only d_minus_5 enabled in first release', async()=>{
 const db=await setup();
 assert.deepEqual((await db.query(`select stage from gvs_followup_stages where enabled`)).rows,[{stage:'d_minus_5'}]);
 await booking(db,{date:'2026-12-10'}); assert.equal((await scan(db,'2026-12-08')).created,0,'2-day stage inactive');
});
test('rescheduled booking: old reminder obsolete, new one created on its own date', async()=>{
 const db=await setup(); const id=await booking(db,{date:'2026-12-13'}); await scan(db,'2026-12-08');
 await db.query(`update bookings set tour_date='2026-12-20' where id=$1`,[id]);
 const r=await scan(db,'2026-12-08'); assert.equal(r.obsolete,1);
 assert.equal(await count(db,`status='obsolete' and obsolete_reason='service_date_changed'`),1);
 assert.equal((await scan(db,'2026-12-15')).created,1); assert.equal(await count(db),2);
});
test('booking cancelled after reminder created -> obsolete', async()=>{
 const db=await setup(); const id=await booking(db,{date:'2026-12-13'}); await scan(db,'2026-12-08');
 await db.query(`update bookings set status='cancelled' where id=$1`,[id]);
 await scan(db,'2026-12-08'); assert.equal(await count(db,`status='obsolete' and obsolete_reason='booking_not_confirmed'`),1);
});
test('sent reminder is never touched by later scans', async()=>{
 const db=await setup(); const id=await booking(db,{date:'2026-12-13'}); await scan(db,'2026-12-08');
 const rid=(await db.query(`select id from gvs_followup_reminders`)).rows[0].id;
 await asUser(db,ADMIN,async()=>{
  await db.query(`select followup_save_draft($1,'hello','en','booking',false,'{}')`,[rid]);
  await db.query(`select followup_mark_sent($1)`,[rid]);});
 await db.query(`update bookings set status='cancelled' where id=$1`,[id]); await scan(db,'2026-12-08');
 assert.equal(await count(db,`status='sent'`),1);
});
test('booking edits after drafting are flagged, draft preserved (no silent overwrite)', async()=>{
 const db=await setup(); const id=await booking(db,{date:'2026-12-13'}); await scan(db,'2026-12-08');
 const rid=(await db.query(`select id from gvs_followup_reminders`)).rows[0].id;
 await asUser(db,ADMIN,()=>db.query(`select followup_save_draft($1,'orig draft','en','booking',false,'{}')`,[rid]));
 await db.query(`update bookings set hotel='New Hotel' where id=$1`,[id]);
 assert.equal((await scan(db,'2026-12-08')).flagged_changed,1);
 const row=(await db.query(`select draft_message,booking_changed from gvs_followup_reminders`)).rows[0];
 assert.deepEqual(row,{draft_message:'orig draft',booking_changed:true});
});
test('timezone boundary: Vietnam date, not UTC date', async()=>{
 const db=await setup();
 // 2026-12-07 18:30 UTC is already 2026-12-08 01:30 in Asia/Ho_Chi_Minh.
 const d=(await db.query(`select (timestamptz '2026-12-07 18:30+00' at time zone 'Asia/Ho_Chi_Minh')::date d`)).rows[0].d;
 assert.equal(new Date(d).toISOString().slice(0,10),'2026-12-08');
 const vn=(await db.query(`select (now() at time zone 'Asia/Ho_Chi_Minh')::date d`)).rows[0].d;
 assert.equal((await scan(db,null)).today, new Date(vn).toISOString().slice(0,10),'default scan date is the Vietnam date');
 await booking(db,{date:'2026-12-13'}); await scan(db,'2026-12-08');
 const due=(await db.query(`select due_at at time zone 'UTC' u from gvs_followup_reminders`)).rows[0].u;
 assert.equal(new Date(due).toISOString(),'2026-12-07T17:00:00.000Z','due_at = 00:00 Vietnam on 2026-12-08');
});
test('mark sent needs a draft; snooze, not-required, history logged', async()=>{
 const db=await setup(); await booking(db,{date:'2026-12-13'}); await scan(db,'2026-12-08');
 const rid=(await db.query(`select id from gvs_followup_reminders`)).rows[0].id;
 await asUser(db,ADMIN,async()=>{
  await assert.rejects(()=>db.query(`select followup_mark_sent($1)`,[rid]),/only a draft/);
  await db.query(`select followup_snooze($1, now()+interval '1 day')`,[rid]);
  await db.query(`select followup_not_required($1,'guest cancelled by chat')`,[rid]);
  const h=(await db.query(`select action from followup_history($1)`,[rid])).rows.map(r=>r.action);
  assert.deepEqual(h,['created','snoozed','not_required']);});
});
test('permissions: sales and anonymous cannot read or act; tables closed to direct access', async()=>{
 const db=await setup(); await booking(db,{date:'2026-12-13'}); await scan(db,'2026-12-08');
 const rid=(await db.query(`select id from gvs_followup_reminders`)).rows[0].id;
 await asUser(db,SALES,async()=>{await assert.rejects(()=>db.query(`select * from followup_list('upcoming')`),/not authorized/);
  await assert.rejects(()=>db.query(`select followup_mark_sent($1)`,[rid]),/not authorized/);
  await assert.rejects(()=>db.query(`select * from gvs_followup_reminders`),/permission denied/);});
 await asUser(db,'33333333-3333-4333-8333-333333333333',()=>assert.rejects(()=>db.query(`select * from followup_list('upcoming')`),/not authorized/));
 await asUser(db,ADMIN,async()=>{assert.equal((await db.query(`select * from followup_list('upcoming')`)).rows.length,1);
  await assert.rejects(()=>db.query(`select gvs_private.followup_scan()`),/permission denied/);});
});

test('ntfy: one push per scan batch, never duplicated, existing outbox rows untouched', async()=>{
 const db=await setup(); await booking(db,{date:'2026-12-13',code:'A'}); await booking(db,{date:'2026-12-13',code:'B'});
 const before=(await db.query(`select md5(string_agg(id::text||status||attempts::text,',' order by id)) h from gvs_booking_push_outbox`)).rows[0].h;
 assert.equal((await scan(db,'2026-12-08')).created,2);
 const ob=(await db.query(`select source_kind,attempts from gvs_booking_push_outbox where source_kind='followup_draft'`)).rows;
 assert.deepEqual(ob,[{source_kind:'followup_draft',attempts:1}],'exactly one push for two reminders, dispatched once');
 assert.equal(await count(db,`notify_status='sent' and notify_event_id is not null`),2);
 await scan(db,'2026-12-08'); assert.equal((await db.query(`select count(*)::int n from gvs_booking_push_outbox where source_kind='followup_draft'`)).rows[0].n,1);
 const after=(await db.query(`select md5(string_agg(id::text||status||attempts::text,',' order by id)) h from gvs_booking_push_outbox where source_kind<>'followup_draft'`)).rows[0].h;
 assert.equal(after,before,'pre-existing outbox rows unchanged');
 await assert.rejects(()=>db.query(`insert into gvs_booking_push_outbox(source_kind,source_id) values('bogus',gen_random_uuid())`),/check constraint/);
});
test('ntfy: no push when nothing new; push failure never breaks the scan and shows as failed', async()=>{
 const db=await setup(); assert.equal((await scan(db,'2026-12-08')).created,0);
 assert.equal((await db.query(`select count(*)::int n from gvs_booking_push_outbox where source_kind='followup_draft'`)).rows[0].n,0);
 await booking(db,{date:'2026-12-13'}); await db.exec(`select set_config('test.dispatch_fail','true',false)`);
 const r=await scan(db,'2026-12-08'); assert.equal(r.created,1,'scan still completes');
 assert.equal(await count(db,`notify_status='failed'`),1);
 assert.equal((await db.query(`select count(*)::int n from gvs_booking_push_outbox where source_kind='followup_draft'`)).rows[0].n,0,'failed enqueue rolled back, no half-written event');
 await asUser(db,ADMIN,async()=>assert.equal((await db.query(`select * from followup_list('failed')`)).rows.length,1));
});
test('ntfy: exhausted retries (9 attempts) appear under Failed Notifications', async()=>{
 const db=await setup(); await booking(db,{date:'2026-12-13'}); await scan(db,'2026-12-08');
 await asUser(db,ADMIN,async()=>assert.equal((await db.query(`select * from followup_list('failed')`)).rows.length,0));
 await db.query(`update gvs_booking_push_outbox set attempts=9 where source_kind='followup_draft'`);
 await asUser(db,ADMIN,async()=>assert.equal((await db.query(`select * from followup_list('failed')`)).rows.length,1));
});

test('enabling the 2-day stage: independent reminder per stage, no duplicates, other stages stay off', async()=>{
 const db=await setup(); await booking(db,{date:'2026-12-21',code:'S'});
 await db.query(`update gvs_followup_stages set enabled=true where stage='d_minus_2'`);
 assert.deepEqual((await db.query(`select stage from gvs_followup_stages where enabled order by days_offset desc`)).rows.map(r=>r.stage),['d_minus_5','d_minus_2']);
 assert.equal((await scan(db,'2026-12-16')).created,1,'5 days before');
 assert.equal((await scan(db,'2026-12-17')).created,0,'4 days before: nothing');
 assert.equal((await scan(db,'2026-12-19')).created,1,'2 days before');
 assert.equal((await scan(db,'2026-12-19')).created,0,'repeat run: no duplicate');
 assert.equal((await scan(db,'2026-12-20')).created,0,'1 day before stays off');
 assert.deepEqual((await db.query(`select stage,status from gvs_followup_reminders order by service_date, stage`)).rows.map(r=>r.stage).sort(),['d_minus_2','d_minus_5']);
 assert.equal(await count(db,`reminder_key like '%|d_minus_2'`),1);
});
