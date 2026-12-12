# Phase F — AI Travel Planner (foundation)

Status 2026-12-12: foundation on preview. No quoting, no AI API, not indexed, not linked.

## Existing engine check (no duplicate)
- `govietstay-telegram-miniapp`: `ai-first-core.js` (conversation rules), `ai-consultant.mjs` (OpenAI call, preview/owner-pilot only, atomic quota `ai-quota*.mjs`, answers contain no prices). It is a *chat consultant*, not an itinerary/quote engine. The planner reuses its rules (no price/availability claims) and does NOT call it.
- Main site: Travel Kit "family planner" is a separate client tool. No planner engine existed.
- "Smart Tour Intelligence" / Task Registry #14 / ops-hub: not reachable from this session (repo not attached). To reconcile with owner before wiring.

## What is here
- `lib/planner/contract.ts` — request, catalog interface (Phase C plugs in), three stages (suggested itinerary / estimated quote / confirmed booking; engine can only output the first, `confirmedBooking` is always `null`).
- `lib/planner/validate.ts` — input validation (dates, party, budget, interests).
- `lib/planner/engine.ts` — pure deterministic engine, no network, no paid API. Prices only from `verified` + dated + fresh (<=90d) + USD catalog entries; otherwise "needs confirmation". Quote is behind `quotingEnabled` (default off).
- `app/ru/planner` — form UI (noindex). Output = request brief + confirmation checklist + Telegram (`ru_planner`) / WhatsApp / copy.
- `tests/planner/planner.test.ts` — run: `node --import tsx --test tests/planner/planner.test.ts`.

## Not done / gated
- Catalog is empty until Phase C Product Registry (needs owner approval for any migration).
- Quote + auto advice stay OFF until C/D data verified and owner approves.
- Telegram/Mini App/Admin adapters: reuse `buildPlan` + `handoffText`; not wired.
- Any AI-generated text: needs engine/quota decision (miniapp quota broker) first.

## Rollback
Revert the PR. No DB, env, or route outside `/ru/planner` is touched.
