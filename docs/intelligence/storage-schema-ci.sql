-- Run only on disposable PostgreSQL initialized for CI.
\set ON_ERROR_STOP on
do $$
declare role_name text;
begin
  foreach role_name in array array['anon','authenticated','service_role'] loop
    if has_schema_privilege(role_name,'govietstay_intelligence','USAGE') then raise exception 'Unexpected schema access: %',role_name; end if;
    if has_table_privilege(role_name,'govietstay_intelligence.aeo_reviews','SELECT') then raise exception 'Unexpected AEO read: %',role_name; end if;
    if has_table_privilege(role_name,'govietstay_intelligence.results','INSERT') then raise exception 'Unexpected result write: %',role_name; end if;
  end loop;
  if (select count(*) from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='govietstay_intelligence' and c.relkind='r' and c.relrowsecurity)<>6 then raise exception 'RLS coverage incorrect'; end if;
end $$;
begin;
insert into govietstay_intelligence.runs(run_id,registry_version,provider,model,market,language,surface,search_mode,sampling_protocol) values ('test','1.0','fixture','fixture','US','en','manual','fixture','fixture');
insert into govietstay_intelligence.planned_observations values ('test:LT-001:en:1','test','LT-001','1.0','long-thanh','airport-status','blind',1);
insert into govietstay_intelligence.results(observation_id,status,observed_at,failure_code) values ('test:LT-001:en:1','failed',now(),'timeout');
insert into govietstay_intelligence.aeo_reviews values ('audit-test','LT-001','1.0','en','missing','fixture',now(),null,'fixture only');
do $$ begin
  begin
    insert into govietstay_intelligence.aeo_reviews values ('audit-test','LT-002','1.0','en','covered','fixture',now(),'https://govietstay.com.example.org','invalid');
    raise exception 'Invalid AEO URL accepted';
  exception when check_violation then null; end;
  begin
    insert into govietstay_intelligence.results(observation_id,status,observed_at,failure_code) values ('test:LT-001:en:1','failed',now(),'duplicate');
    raise exception 'Duplicate result accepted';
  exception when unique_violation then null; end;
end $$;
rollback;
