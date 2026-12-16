# Central Intelligence — aggregate-only read contract (review candidate)
16 Dec 2026 ICT. Continues Ops Hub #8 and PR210. NOT a migration. NOT enabled in production.
 
## Observed source and trust boundary
- Canonical relation: gvs_knowledge_private.research_records. RLS enabled; authenticated/anon lack both schema USAGE and SELECT.
- Existing learning_pilot_projection and gvs_learning_projection_owner policy permit only the two explicitly allowlisted approved public records. Do not modify that role, policy, view or bot export.
- Production Owner identity: public.govietstay_can_admin_override() uses auth.uid() and active owner staff profile. It must be rechecked server-side with the caller's verified session for every request.
- Staging uses separate existing project and signed-in staff_profiles self-read. No production fallback. Do not use service_role to bypass restrictions.

## Verified read-only query
The following statement ran against the canonical store via an authorized administrative read connection on 16 Dec 2026. It returns one JSON aggregate, not record text, IDs, customer or booking data. Query result was 176 total, 174 pending, 2 approved, 0 other. This query is NOT a publicly accessible endpoint and must not be run as an unrestricted production app role.
 
```sql
with counts as (
  select count(*) as total,
         count(*) filter (where review_status='pending') as pending,
         count(*) filter (where review_status='approved') as approved,
         count(*) filter (where review_status is distinct from 'pending'
                          and review_status is distinct from 'approved') as other,
         max(imported_at) as latest_import
  from gvs_knowledge_private.research_records
), days as (
  select (imported_at at time zone 'Asia/Ho_Chi_Minh')::date as import_day,
         count(*) as imported,
         count(*) filter (where review_status='pending') as current_pending,
         count(*) filter (where review_status='approved') as current_approved
  from gvs_knowledge_private.research_records
  where imported_at >= (((now() at time zone 'Asia/Ho_Chi_Minh')::date - 29)::timestamp at time zone 'Asia/Ho_Chi_Minh')
    and imported_at < (((now() at time zone 'Asia/Ho_Chi_Minh')::date + 1)::timestamp at time zone 'Asia/Ho_Chi_Minh')
  group by 1
)
select jsonb_build_object(
  'source','knowledge-store','asOf',statement_timestamp(),
  'total',total,'pending',pending,'approved',approved,'other',other,
  'latestImport',latest_import,
  'dailyImports30d',coalesce((
    select jsonb_agg(jsonb_build_object(
      'date',import_day,'imported',imported,'currentPending',current_pending,
      'currentApproved',current_approved) order by import_day) from days
  ),'[]'::jsonb)
) as aggregate
from counts;
```

## Implementation option for independent security review
Prefer a dedicated aggregate-only DB access path, using the existing private schema and a separate least-privilege non-login projection owner (no BYPASSRLS, no membership in privileged roles). Grant only SELECT on review_status/imported_at, with dedicated SELECT-only RLS policy for this projection owner. A restricted server-only reader can SELECT the fixed aggregate view but cannot read the underlying table, alter data or assume the projection owner. Do not broaden any existing public/authenticated/anon grant, and keep existing learning export role unchanged. New role, policy, view, connection credentials and driver are proposals, not authorized changes. Verify effective privileges and role inheritance before accepting. Alternatively evaluate a guarded RPC in a non-exposed schema with narrow invoker wrapper only if it does not require exposing the existing private schema. Choose one path, not both.

The existing API must verify the actual session (getUser) and active Owner gate before calling the aggregate reader; deny staff, anonymous, invalid, expired and cross-project credentials. Use no-store, fixed output schema, no caller-specified SQL, filters or arbitrary date ranges. Return 503 on upstream failure; do not convert errors into zero. Explicitly allowlist each output field, including each daily bucket. Never log tokens or raw DB credentials. No production API activation until approved and staging acceptance passes.

## Daily Learning semantics
Date buckets use Vietnam time. Current status of imported rows is not historical approval status. Imported records are not completed learning runs or bot-ready releases. The 30-day array contains only days with imports, not a proof of zero activity on absent days. Track learning-run/release evidence separately from the existing approved workflow when available. Do not invent a learning run log or backfill events from import timestamps.

## Required acceptance
- Staging synthetic records include pending, approved, unknown/null status and Vietnam midnight boundaries. Verify totals and bounded date buckets against expected counts.
- Signed Owner receives only approved aggregate fields. Staff, inactive Owner, anonymous, expired and cross-project token denied. Test direct underlying read and write denial for the dedicated reader; verify it cannot assume any privileged role.
- Existing two-record public pilot remains unchanged; compare before/after approved projection count and payload hash without exporting content.
- Unavailable backend, invalid counts, malformed dates, inconsistent bucket totals, unknown source and injected private fields handled safely.
- Review SQL grants/RLS, native Node24 build, staging browser, security advisors, rollback plan; no production DDL or permission changes without CEO approval.
