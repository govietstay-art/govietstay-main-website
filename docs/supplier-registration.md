# Supplier registration — local acceptance build

## Existing system inspected

Repository: govietstay-art/govietstay-main-website, base c5784263e27bd939965398b5f3938168ac9f4fda.

The current service directory is `public.suppliers` (86 records at the read-only inspection on 2026-12-07), rendered by AdminV5's `supplier_directory` tab and shared with OperationsCenter/OperatorPayables. The separate `partners` table is for referral/QR partners. This change keeps service suppliers in `suppliers`; it does not introduce a second business directory or auto-enroll suppliers into the 12% referral program.

No hosted schema, production data, deployment, or supplier contact was changed. The owner selected local database testing instead of a paid Supabase development branch.

## Routes

- Public form: `/cooperate`
- Private self-edit: `/cooperate/update#<256-bit-secret>`
- Existing Admin: `/admin?view=supplier_directory`
- Local test-only Admin harness: `/supplier-local-admin` (synthetic Admin session; generated only in an isolated temporary copy by the test runner).

The local test runner uses `http://localhost:3200`. These are local-machine addresses, not publicly accessible partner links. Do not distribute localhost links. Public online preview remains a separate deployment step.

## Run checks

```sh
npm ci
node --test tests/supplier-registration/database.test.mjs
node --import tsx --test tests/supplier-registration/validation.test.ts
npx playwright install chromium
node tests/supplier-registration/run-browser.mjs
npx tsc --noEmit
npm run build -- --webpack
```

The browser runner copies application source into a fresh temporary directory, starts Next and a local HTTP adapter in one process group, and drives the actual form and SupplierDirectory component using Chromium. It runs the actual migration/functions/RLS in PostgreSQL 17 via PGlite. Auth and Storage HTTP endpoints are synthetic test adapters; this does **not** verify hosted Supabase Auth, PostgREST schema exposure, Storage upload/signing, production proxy headers, or deployed secrets. No development authentication bypass is added to the application routes.

The normalizer/validation tests cover required fields, unknown service keys, phone/email/URL checks, stripping privileged properties, channel links, signed timing challenge, origin checks, PDFs and streaming limits.

## Data and review

Existing suppliers retain their IDs, fields and approval state. A newly submitted application uses the same suppliers table, `registration_status='pending'`, `active=false`, and `proposed_profile`. Approved details are kept in `registration_profile` and existing supplier columns; partner edits only replace `proposed_profile` until Admin approval. Internal notes, settlement days, IDs, activity and approval state cannot be set by the public form.

Review actions use a revision number and a row lock. A stale tab must reload instead of approving an older profile. Rejecting a proposed change preserves the last approved supplier. Rejecting a new application deactivates its edit secret. Merging is limited to inactive, unapproved applications into an existing profile without a pending update. The source row is retained as merged, its secret revoked, and candidate information staged at the target; approval is still required. No financial ID or booking is rewritten. Audit records retain the source snapshot.

Duplicate detection compares normalized legacy/approved/proposed phone numbers and normalized approved/proposed emails. Public submissions do not reveal whether contact information already exists. Admin must review a possible duplicate before merging; shared business contact numbers may be legitimate.

Public research import uses JSON through this same directory. It marks every imported row `researched`, `active=false`, source `public_research:<source_url>`, and notes `Nguồn công khai — chưa liên hệ`. Reimport skips existing source URLs and reports partial failures. Existing sources should be reviewed for duplicate contacts before approval. No production import was performed.

## Configuration for hosted preview, after local review

Apply `supabase/migrations/20261207022952_supplier_registration.sql`, then `supabase/migrations/20261207071520_supplier_merge_preserve_profile.sql` to an isolated hosted staging database first. The script is additive but not idempotent; apply once through the normal migration process. Keep a schema snapshot before deployment. The live Admin client currently points at the established production project; use staging configuration for a true hosted Admin preview rather than pointing test submissions at live data.

Server-only variables:

- `SUPPLIER_REGISTRATION_ENABLED=true`
- `SUPPLIER_SUPABASE_URL`
- `SUPPLIER_SUPABASE_SERVICE_KEY` (never NEXT_PUBLIC)
- `SUPPLIER_REGISTRATION_SECRET` (random high-entropy signing secret)
- `SUPPLIER_PUBLIC_ORIGIN` (exact HTTPS origin including custom preview domain; otherwise VERCEL_URL is used)

Before turning on the form: verify the signed-in owner/admin predicate, table/function privileges, private bucket, real upload/sign/download, proxy-supplied client IP, and secret revocation end to end on the hosted preview. Verify `suppliers` RLS and no public directory listing. Only then consider production deployment. Do not use the synthetic local Auth adapter on a network shared with untrusted users.

Public API is disabled unless explicitly configured. Service-only submit/read/rate RPCs are not executable by anon/authenticated clients. Admin review/link/merge routines enforce the existing `is_govietstay_admin()` predicate. Tokens are stored as SHA-256 hashes in an unexposed schema, expire after 90 days, and are rotated/revoked by Admin. The raw token stays in the URL fragment rather than request URLs. Registration/edit pages omit analytics and use no-referrer metadata.

Uploads: static PDFs only, 5 MB maximum, MIME/extension/magic/EOF/active-content checks; private bucket, no public storage policy, authorized Admin gets a 60-second download URL. These checks are not a full malware scanner. Old file versions retained for audit need an operational retention policy; no destructive cleanup was added. Prefer a private price-sheet link if a file is not accepted.

## Owner workflow

Open Admin → Đối tác / Nhà cung cấp. Copy the public form link after the online preview is ready. New suppliers appear as Chờ duyệt; research entries appear as Nguồn công khai — chưa liên hệ. Filter by service, area and status, then open a profile. Review contact details and possible duplicates, add internal notes and settlement days, and approve explicitly. For updates, compare the official profile with proposed details before approving or rejecting. Use Cấp lại link riêng to rotate a 90-day link and Thu hồi link riêng to revoke it. Send that link only to the intended partner after verifying the contact.

## Hosted acceptance extension

A dedicated `/admin/suppliers` entry renders the same SupplierDirectory component and queries the same suppliers table. It uses real Supabase password authentication; staging URL/key are supplied only to this preview branch via NEXT_PUBLIC_SUPPLIER_ADMIN_URL/KEY. Production defaults continue to use the established project.

The server can use a scoped Edge gateway instead of a service-role key in Vercel: SUPPLIER_GATEWAY_URL and SUPPLIER_GATEWAY_SECRET. Its random secret is stored in the preview environment; only its SHA-256 hash is deployed in ignored gateway-config.json. The Edge function accepts only the three supplier registration RPCs and the private supplier-rate-cards storage operations. It has no general SQL or table proxy. The Supabase privileged key remains inside the Edge runtime.

Static PDF limit is 3 MB, below the Vercel request limit. Test real hosted behavior with tests/supplier-registration/hosted-acceptance.mjs and a private synthetic-credentials manifest. Do not commit that manifest, raw tokens or signed downloads. The existing WhatsApp staging project is reused without modifying its functions or production.

## Hosted acceptance result — 7 December 2026

All 14 checks in docs/supplier-hosted-acceptance-20261207.json passed on the immutable Vercel preview of application commit f2da358fd7be0b64c40745008af6d6434d15e3c5. This run used real Supabase Auth, PostgREST, RPC/RLS and private Storage; no adapters. Browser requests were restricted to the exact preview origin and staging Supabase origin before the first navigation; telemetry and all other third parties were denied.

Twelve researched suppliers were imported into staging only through the existing import UI as researched/inactive, not as confirmed partners. Synthetic supplier fixtures were subsequently removed. Production still has its original 86 supplier records and no registration migration was applied there. No supplier contact or outreach occurred.

The security advisor flags SECURITY DEFINER routines callable by authenticated users; the Admin routines intentionally need private-token/audit access and all enforce the existing database-backed owner/admin predicate. A real non-admin account was denied reading, approval and file signing. Private token/rate tables intentionally have no user-access policy. Staging password-breach protection remains an account-level setting; only generated, high-entropy synthetic passwords were used.

Production release requires owner approval after reviewing the concrete preview. The release must apply the additive registration migration to the existing production suppliers table, deploy the scoped gateway to production with a separate secret, configure production server variables and release the reviewed commit. Never copy staging test accounts into production. Research import remains inactive/uncontacted and requires duplicate review against the existing 86 records.

The merge follow-up also retains existing rate-card files and nonempty fields when the incoming duplicate has no values, combines service categories without changing the primary order, and retains legacy group_tour_operator/ticket/general classifications used by Finance. Both migration files are required for production. The local regression suite now has 16 passing database checks, including file/data preservation and legacy Finance compatibility.
