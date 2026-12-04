\set ON_ERROR_STOP on
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',true);
insert into public.intelligence_encrypted_snapshots(envelope) values (jsonb_build_object('format','gvs-intelligence-encrypted-v1','salt',repeat('a',32),'iv',repeat('b',24),'ciphertext',repeat('c',32)));
do $$begin
if (select count(*) from public.intelligence_encrypted_snapshots)<>1 then raise exception 'owner read failed';end if;
begin
insert into public.intelligence_encrypted_snapshots(envelope) values ('{"format":"gvs-intelligence-encrypted-v1","salt":null,"iv":null,"ciphertext":"garbage"}');
raise exception 'invalid envelope accepted';
exception when check_violation then null;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',true);
do $$begin
if (select count(*) from public.intelligence_encrypted_snapshots)<>0 then raise exception 'cross-owner read';end if;
delete from public.intelligence_encrypted_snapshots;
if found then raise exception 'cross-owner deletion';end if;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',true);
do $$begin
begin
insert into public.intelligence_encrypted_snapshots(envelope) values (jsonb_build_object('format','gvs-intelligence-encrypted-v1','salt',repeat('a',32),'iv',repeat('b',24),'ciphertext',repeat('c',32)));
raise exception 'admin write accepted';
exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000004',true);
do $$begin
begin
insert into public.intelligence_encrypted_snapshots(envelope) values (jsonb_build_object('format','gvs-intelligence-encrypted-v1','salt',repeat('a',32),'iv',repeat('b',24),'ciphertext',repeat('c',32)));
raise exception 'inactive owner write accepted';
exception when insufficient_privilege then null;end;
end$$;
reset role;
do $$begin
if has_table_privilege('anon','public.intelligence_encrypted_snapshots','SELECT') then raise exception 'anonymous read';end if;
end$$;
rollback;
