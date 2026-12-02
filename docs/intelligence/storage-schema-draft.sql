-- DESIGN ONLY. Not a migration; do not apply to production.
-- Review in an isolated Supabase/Postgres staging project first.
begin;
create schema govietstay_intelligence;
revoke all on schema govietstay_intelligence from public, anon, authenticated, service_role;

create table govietstay_intelligence.runs (
  run_id text primary key check (length(run_id) between 1 and 160),
  registry_version text not null,
  provider text not null,
  model text not null,
  market text not null,
  language text not null check(language in ('en','vi','ru','it','zh-Hant','zh-Hans')),
  surface text not null check(surface in ('ui','api','manual')),
  search_mode text not null,
  sampling_protocol text not null,
  created_at timestamptz not null default now()
);
create table govietstay_intelligence.planned_observations (
  observation_id text primary key,
  run_id text not null references govietstay_intelligence.runs(run_id),
  prompt_id text not null,
  prompt_version text not null,
  destination text not null,
  topic text not null,
  kind text not null check(kind in ('blind','branded')),
  replicate smallint not null check(replicate between 1 and 10),
  unique(run_id,prompt_id,prompt_version,replicate)
);
create table govietstay_intelligence.results (
  observation_id text primary key references govietstay_intelligence.planned_observations(observation_id),
  status text not null check(status in ('reviewed','failed')),
  observed_at timestamptz not null,
  reviewer_id text,
  evidence_reference text,
  answer_sha256 text check(answer_sha256 ~ '^[a-f0-9]{64}$'),
  failure_code text,
  mention boolean,
  recommendation boolean,
  own_citation boolean,
  accuracy boolean,
  relative_presence boolean,
  created_at timestamptz not null default now(),
  check (
    (status='reviewed' and reviewer_id is not null and evidence_reference is not null and answer_sha256 is not null and failure_code is null and mention is not null and recommendation is not null and own_citation is not null)
    or
    (status='failed' and failure_code is not null and reviewer_id is null and evidence_reference is null and answer_sha256 is null and mention is null and recommendation is null and own_citation is null and accuracy is null and relative_presence is null)
  ),
  check (not (recommendation is true or accuracy is not null or relative_presence is true) or mention is true)
);
create table govietstay_intelligence.citations (
  observation_id text not null references govietstay_intelligence.results(observation_id),
  verified_url text not null check (length(verified_url) between 1 and 2048),
  primary key(observation_id,verified_url)
);
create table govietstay_intelligence.competitors (
  observation_id text not null references govietstay_intelligence.results(observation_id),
  organization_name text not null check(length(organization_name) between 1 and 120),
  primary key(observation_id,organization_name)
);
create table govietstay_intelligence.aeo_reviews (
  audit_id text not null,
  prompt_id text not null,
  prompt_version text not null,
  language text not null check(language in ('en','vi','ru','it','zh-Hant','zh-Hans')),
  status text not null check(status in ('covered','partial','missing')),
  reviewer_id text not null,
  reviewed_at timestamptz not null,
  page_url text,
  reason text not null check(length(reason) between 1 and 500),
  primary key(audit_id,prompt_id,prompt_version,language),
  check ((status='missing' and page_url is null) or (status in ('covered','partial') and page_url is not null and page_url ~* '^https://([a-z0-9-]+\.)*govietstay\.com(/[^?#[:space:]]*)? on govietstay_intelligence.planned_observations(run_id,destination);
create index intelligence_result_time on govietstay_intelligence.results(observed_at);
alter table govietstay_intelligence.runs enable row level security;
alter table govietstay_intelligence.planned_observations enable row level security;
alter table govietstay_intelligence.results enable row level security;
alter table govietstay_intelligence.citations enable row level security;
alter table govietstay_intelligence.competitors enable row level security;
alter table govietstay_intelligence.aeo_reviews enable row level security;
revoke all on all tables in schema govietstay_intelligence from public,anon,authenticated,service_role;
-- No client grants or policies. Before deployment create a dedicated server writer and
-- reader with least privilege, verify schema is not exposed, and test role access.
-- Ingestion MUST validate with collect.mjs and commit result/citations/competitors atomically.
-- Cross-table evidence consistency needs transaction-level validation in the adapter.
commit;
))
);
create index intelligence_run_destination on govietstay_intelligence.planned_observations(run_id,destination);
create index intelligence_result_time on govietstay_intelligence.results(observed_at);
alter table govietstay_intelligence.runs enable row level security;
alter table govietstay_intelligence.planned_observations enable row level security;
alter table govietstay_intelligence.results enable row level security;
alter table govietstay_intelligence.citations enable row level security;
alter table govietstay_intelligence.competitors enable row level security;
revoke all on all tables in schema govietstay_intelligence from public,anon,authenticated,service_role;
-- No client grants or policies. Before deployment create a dedicated server writer and
-- reader with least privilege, verify schema is not exposed, and test role access.
-- Ingestion MUST validate with collect.mjs and commit result/citations/competitors atomically.
-- Cross-table evidence consistency needs transaction-level validation in the adapter.
commit;
