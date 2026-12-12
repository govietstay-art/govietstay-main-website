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

## Logic added 2026-12-12 (contract 2026-12-12.2)
- Price status vocabulary = Phase C registry (`verified / published_unverified / conflict / missing`); `fromSmartTourStatus()` maps Smart Tour Intelligence statuses (only `verified_rate` is usable).
- Quoting OFF: items carry `price: "not_quoted"` and no figure; no totals. ON: estimate only from verified, dated (<=90d) PUBLIC sell prices. Supplier NET never belongs in the catalog (repo is public).
- Child price 0 or missing = unconfirmed, never free; unknown child age rule = no estimate.
- VND/USD: native totals; USD conversion only with an FX rate <=7 days old passed by the caller (no hard-coded rate).
- Budget: selection respects budget only when quoting is on; otherwise status "unknown".
- Duration + transfer time per pace (6/9/12 h); unknown travel time and missing service conditions go to "needs confirmation".
- Compatible with ops-hub Smart Tour: same read contract later, no code copy.

## Logic added (contract 2026-12-12.3)
- Price bases: per person, per group, per vehicle (units = ceil(party/capacity)), per service. Child policy by age or height tiers; tier price 0 = unconfirmed (never free); missing height/policy = no estimate.
- `tripCost`: quotes/budget are `tours_only`; hotel, flights, meals, local transport, tickets, excluded services are listed as NOT included. Budget status can only be `tours_within_budget` or `unknown`.
- Day time: activity + 2x transfer + meal (1h) + rest (0.5-1.5h by pace) + 0.5h buffer per stop, capped by pace (9/12/14h).
- Cruise: port-day window = all-aboard minus arrival (default 08:00) minus 1.5h return margin; `mustLeaveLastStopBy` is output; the all-aboard time must be confirmed against the ship (`ship_return_time`).
- Weather: each weather-sensitive stop has an alternative or `needs_alternative`.
- Unverified costs are never filled in; they appear as `needs_confirmation` / `notIncluded`.
- Smart Tour Intelligence (ops-hub pilot) not reachable from this session; integration is through the shared price statuses and the child-0 rule. Needs a line-level adapter once its price-line schema is readable.

## Not done / gated
- Catalog is empty until Phase C Product Registry (needs owner approval for any migration).
- Quote + auto advice stay OFF until C/D data verified and owner approves.
- Telegram/Mini App/Admin adapters: reuse `buildPlan` + `handoffText`; not wired.
- Any AI-generated text: needs engine/quota decision (miniapp quota broker) first.

## Rollback
Revert the PR. No DB, env, or route outside `/ru/planner` is touched.
