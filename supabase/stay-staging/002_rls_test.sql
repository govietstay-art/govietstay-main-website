-- RLS / permission test on STAGING with fake users (no auth.users rows, no emails). Cleans up at the end.
do $t$
declare
  A uuid := 'aaaaaaaa-0000-4000-8000-00000000000a';
  B uuid := 'bbbbbbbb-0000-4000-8000-00000000000b';
  ADM uuid := 'cccccccc-0000-4000-8000-00000000000c';
  sa uuid; sb uuid; n int; res text := ''; v int; base jsonb; p jsonb;
begin
  create temp table if not exists stay_t(step text, result text) on commit drop;
  insert into public.stay_admins(user_id) values (ADM) on conflict do nothing;
  base := '{"listing":{"type":"villa","name":"Villa giả A","city":"Hồ Tràm","contactName":"Chủ giả","contactPhone":"0900000001","authority":"owner","authorityConfirmed":true},"units":[{"id":"u1","name":"Nguyên căn"}],"photos":[],"rates":[]}';

  -- helper: act as a user
  perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true); execute 'set local role authenticated';
  sa := public.stay_create_submission(base);
  execute 'reset role';
  perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true); execute 'set local role authenticated';
  sb := public.stay_create_submission(jsonb_set(base,'{listing,name}','"Villa giả B"'));
  select count(*) into n from public.stay_submissions; res := res || E'\n' || ('B sees submissions: '||n);
  select count(*) into n from public.stay_submissions where id = sa; res := res || E'\n' || ('B sees A by id: '||n);
  select count(*) into n from public.stay_orgs; res := res || E'\n' || ('B sees orgs: '||n);
  begin perform public.stay_save_draft(sa, base, null); res := res || E'\n' || 'B save A draft: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || ('B save A draft: refused ('||sqlerrm||')'); end;
  begin perform public.stay_submit(sa); res := res || E'\n' || 'B submit A: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || ('B submit A: refused'); end;
  begin perform public.stay_set_availability(sa,'u1','[{"from":"2027-02-01","to":"2027-02-05","kind":"open"}]'); res := res || E'\n' || 'B calendar A: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || 'B calendar A: refused'; end;
  begin insert into public.stay_members(org_id,user_id) select org_id, B from public.stay_submissions where id = sb; res := res || E'\n' || 'B insert membership: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || 'B insert membership: refused'; end;
  begin update public.stay_submissions set status='approved' where id = sb; get diagnostics n = row_count; res := res || E'\n' || ('B direct update own row: '||case when n=0 then 'no rows' else 'UPDATED (FAIL)' end); exception when others then res := res || E'\n' || 'B direct update own row: refused'; end;
  begin perform public.stay_approve(sb,''); res := res || E'\n' || 'B approve: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || 'B approve: refused'; end;
  -- photos
  begin insert into storage.objects(bucket_id,name,owner_id) values ('stay-alliance-private',(select org_id::text from public.stay_submissions where id=sb)||'/'||sb||'/b1.webp', B::text); res := res || E'\n' || 'B upload own photo: ok'; exception when others then res := res || E'\n' || ('B upload own photo: FAILED '||sqlerrm); end;
  execute 'reset role';
  perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true); execute 'set local role authenticated';
  begin insert into storage.objects(bucket_id,name,owner_id) values ('stay-alliance-private',(select org_id::text from public.stay_submissions where id=sa)||'/'||sa||'/a1.webp', A::text); res := res || E'\n' || 'A upload own photo: ok'; exception when others then res := res || E'\n' || ('A upload own photo: FAILED '||sqlerrm); end;
  select count(*) into n from storage.objects where bucket_id='stay-alliance-private'; res := res || E'\n' || ('A sees photos: '||n);
  execute 'reset role';
  perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true); execute 'set local role authenticated';
  select count(*) into n from storage.objects where bucket_id='stay-alliance-private' and name like '%/'||sa||'/%'; res := res || E'\n' || ('B sees A photos: '||n);
  execute 'reset role';
  -- B guesses A's real org folder
  perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
  select org_id::text into p from (select to_jsonb(org_id) org_id from public.stay_submissions where id=sa) q;
  execute 'set local role authenticated';
  begin insert into storage.objects(bucket_id,name,owner_id) values ('stay-alliance-private', (p #>> '{}')||'/'||sa||'/evil.webp', B::text); res := res || E'\n' || 'B upload into A real folder: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || 'B upload into A real folder: refused'; end;
  begin delete from storage.objects where bucket_id='stay-alliance-private' and name like '%/'||sa||'/%'; get diagnostics n = row_count; res := res || E'\n' || ('B delete A photos: '||n||' rows'); exception when others then res := res || E'\n' || 'B delete A photos: refused'; end;
  execute 'reset role';
  -- anon
  perform set_config('request.jwt.claims', '{"role":"anon"}', true); execute 'set local role anon';
  begin select count(*) into n from public.stay_submissions; res := res || E'\n' || ('anon sees submissions: '||n||' (FAIL)'); exception when others then res := res || E'\n' || 'anon read submissions: refused'; end;
  begin select count(*) into n from storage.objects where bucket_id='stay-alliance-private'; res := res || E'\n' || ('anon sees photos: '||n); exception when others then res := res || E'\n' || 'anon read photos: refused'; end;
  begin perform public.stay_create_submission(base); res := res || E'\n' || 'anon create: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || 'anon create: refused'; end;
  execute 'reset role';
  -- review cycle: A submits, admin returns contact, A may change only contact, admin approves, A updates calendar after approval
  perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true); execute 'set local role authenticated';
  perform public.stay_submit(sa);
  begin perform public.stay_save_draft(sa, base, null); res := res || E'\n' || 'A edit while submitted: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || ('A edit while submitted: refused ('||sqlerrm||')'); end;
  begin perform public.stay_return(sa,'{"listing.contact":"x"}'); res := res || E'\n' || 'A return own: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || 'A return own: refused'; end;
  execute 'reset role';
  perform set_config('request.jwt.claims', json_build_object('sub',ADM,'role','authenticated')::text, true); execute 'set local role authenticated';
  select count(*) into n from public.stay_submissions where id in (sa,sb); res := res || E'\n' || ('admin sees: '||n);
  perform public.stay_return(sa,'{"listing.contact":"Số điện thoại không gọi được","bogus":"x"}');
  execute 'reset role';
  perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true); execute 'set local role authenticated';
  select payload, revision into p, v from public.stay_submissions where id = sa;
  begin perform public.stay_save_draft(sa, jsonb_set(p,'{listing,name}','"Đổi tên lén"'), v); res := res || E'\n' || 'A change name when only contact returned: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || ('A change name when only contact returned: refused ('||sqlerrm||')'); end;
  begin v := public.stay_save_draft(sa, jsonb_set(p,'{listing,contactPhone}','"0900000009"'), v); res := res || E'\n' || 'A change returned contact: ok'; exception when others then res := res || E'\n' || ('A change returned contact: FAILED '||sqlerrm); end;
  begin perform public.stay_save_draft(sa, p, 0); res := res || E'\n' || 'stale revision save: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || 'stale revision save: refused'; end;
  perform public.stay_submit(sa);
  execute 'reset role';
  perform set_config('request.jwt.claims', json_build_object('sub',ADM,'role','authenticated')::text, true); execute 'set local role authenticated';
  v := public.stay_approve(sa,'ok'); res := res || E'\n' || ('admin approve version: '||v);
  execute 'reset role';
  perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true); execute 'set local role authenticated';
  begin n := public.stay_set_availability(sa,'u1','[{"from":"2027-02-01","to":"2027-02-05","kind":"open"},{"from":"2027-02-03","to":"2027-02-03","kind":"blocked"}]'); res := res || E'\n' || ('A calendar after approval: ok, rows '||n); exception when others then res := res || E'\n' || ('A calendar after approval: FAILED '||sqlerrm); end;
  begin perform public.stay_set_availability(sa,'u1','[{"from":"2027-02-01","to":"2027-02-05","kind":"open"},{"from":"2027-02-04","to":"2027-02-09","kind":"open"}]'); res := res || E'\n' || 'overlapping open ranges: ALLOWED (FAIL)'; exception when others then res := res || E'\n' || 'overlapping open ranges: refused'; end;
  select approved_version, status into v, p from (select approved_version, to_jsonb(status) status from public.stay_submissions where id=sa) q;
  res := res || E'\n' || ('after calendar: version '||v||', status '||(p #>> '{}'));
  select count(*) into n from public.stay_availability; res := res || E'\n' || ('A sees availability rows: '||n);
  execute 'reset role';
  perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true); execute 'set local role authenticated';
  select count(*) into n from public.stay_availability; res := res || E'\n' || ('B sees availability rows: '||n);
  select count(*) into n from public.stay_history where submission_id = sa; res := res || E'\n' || ('B sees A history: '||n);
  execute 'reset role';
  -- cleanup fake data
  perform set_config('storage.allow_delete_query','true',true);
  begin delete from storage.objects where bucket_id='stay-alliance-private'; exception when others then res := res || E'\n' || ('cleanup photos: '||sqlerrm); end;
  delete from public.stay_orgs where id in (select org_id from public.stay_members where user_id in (A,B));
  delete from public.stay_admins where user_id = ADM;
  insert into stay_t select 'r', x from unnest(string_to_array(trim(both E'\n' from res), E'\n')) x;
end $t$;
select result from stay_t;
