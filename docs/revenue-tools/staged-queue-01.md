# Revenue Tool 01: Khách cần chốt hôm nay

Single reversible preview in the existing `/admin` entry; the Sales queue is read-only. No data pipeline, PII, commercial records, new API/RPC/table, scheduler, external messaging, booking, or payment flow. Not a release; do not merge as a live integration.

The dedicated branch `feature/astra/revenue-queue-preview` only selects the fixture view when `VERCEL_ENV=preview`. Other deploys retain the previous admin. On the dedicated preview, missing or mismatched staging configuration renders a closed state, never the legacy production-connected Admin. The proxy suppresses visitor telemetry and applies no-store/no-referrer there. Owner sign-in uses the pre-existing *isolated* GoVietStay staging Supabase URL and its branch-scoped publishable key, self-profile SELECT and an in-memory session only. No new credentials or public-access bypass. Static assets contain fictional fixtures only: this is not a security design for real customer data. Runtime authorization for a future live implementation must be server-side with the existing role/RLS review.

Run `node --import tsx --test tests/revenue-preview/queue.test.ts`. For the local browser check, start Next on 127.0.0.1 with the branch/preview env, existing approved staging URL and a **dummy** string `sb_publishable_fixture`; browser tests intercept every staging request and deny all remote access. `SELF_HOST=1 node tests/revenue-preview/browser.mjs` starts its own local Next dev server; optionally set `CHROMIUM_PATH` or `PLAYWRIGHT_BROWSERS_PATH` to an installed Playwright-compatible Chromium. Do not use real credentials in fixture tests.

For the protected hosted preview, use the normal Vercel viewer gate followed by an existing active staging Owner. If its two branch-scoped staging values are not present, the expected state is “Bản thử chưa mở”. Do not connect production, share temporary public bypass links, or copy secrets. Stop/snooze/taken-over/confirmed cases are suppressed; unknowns are review-only. Verified duplicate case ID is a specific opportunity, not a shared name, language or contact. Synthetic item details stay in this view. Future signed live CRM handover and actual quote evidence are a separate approval.

`node tests/revenue-preview/entry.mjs` smoke-tests the actual route via HTTP in two local environments: closed preview without keys, original Admin when tier is production. It does not sign into production or hydrate a production client.

The existing production Admin page is untouched: the exact feature preview internally rewrites its Admin entry to a separate module graph. The test-only route returns 404 on other tiers. The staging login is disabled until hydrated and never serializes named credentials into a native form request.

## Marketing & lead handoff

The second tab on the same isolated workspace is an editable draft desk. The default Russian Phú Quốc sample uses Ops #18 / BOS §23.3 and linked product page. Dzen is a proposed choice, not a confirmation that posting rights exist. Editing never changes the Sales queue. Drafts can be validated, copied as plain text, and marked ready locally to unlock the internal handoff package. “Ready” is not approved, published, delivered or a CRM lead; edits return the item to Draft. No platform/CRM/production endpoint is called. Do not enter customer records.

Up to eight drafts are stored in this browser tab's sessionStorage; they survive tab switches and reloads (sign back into staging to reopen), and explicit logout clears them. If browser storage is denied, edits are in memory only. There is no shared queue or server sync. Tests: `node --import tsx --test tests/revenue-preview/*.test.ts` plus the existing real /admin Chromium script on desktop and mobile, including validation, clipboard, internal handoff, reload and logout.

### Explicit demo inquiry → Sales

After marking a marketing draft Ready, use **Ghi khách hỏi mẫu** to carry its campaign ID, market and channel into the existing Sales tab. Clicking, views and Ready by themselves create nothing. A confirmed sample inquiry, its synthetic DEMO reference, request/need, one sample owner, next action and ICT due date are required before saving. Duplicate references are blocked even across campaigns. The stored attribution is a captured snapshot, not real evidence of channel conversion. Filter by owner/due or copy the internal summary; these records do not enter the read-only fixture queue or alter bookings, payments or metrics.

Up to 30 handoffs persist only in the current tab session, survive reload/re-auth, and clear on logout. Nothing reaches a server, other agents or customers. No shared assignment, posted state, actual booking or reminders.
