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
