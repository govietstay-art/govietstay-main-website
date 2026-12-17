# Discovery data core (B1, B2, C1, C3)

Contract: `lib/discovery/types.ts`. Architecture: `SMART-TRAVEL-MAP-ARCHITECTURE.md`.

## Files
- `data/discovery/destinations.json` — destination registry (data, not a closed union; add a record to add a destination).
- `data/discovery/points/*.json` — `{defaults, points[]}`; per-file defaults merged by `lib/discovery/load.ts`. Files `00-*` are verified; `10/20/30-*-drafts.json` are all `pending` and never public.
- `data/discovery/signals/*.json` — community signals, separate type and folder. Empty until ChatGPT supplies an aggregated, PII-free file.
- Generated (do not edit): `lib/discovery/registry.generated.ts`, `public/data/discovery/v1/*`. Regenerate with `npx tsx scripts/build-discovery.ts`; CI runs `--check`.

## Read API (`lib/discovery/registry.ts`, safe in client bundles)
`getDestinations()`, `getDestination(id)`, `getPoints(opts)`, `getPointsBy(destinationId, opts)`, `getPoint(id, opts)`, `getSignals(pointId, now)`. `opts = {now?, includeDrafts?}`. Gated by status, reviewed locale, lapsed review, expired time-sensitive facts (at read time).

## Rules enforced by `lib/discovery/validate.ts`
Unknown keys are errors (blocks reviewRef, prices, private fields). Coordinates only from ourairports / wikidata / official / field / osm with ref and date; otherwise `geo: null` and `mapQuery` (open by name). No price-like text. Cruise ports must not state a blanket shore time. Verified/partially-verified need sources. Signals: PII scan (usernames, URLs, phones, emails, long quotes), lawful basis, max 90 days life.

## Shared feed v1 (`/data/discovery/v1/`)
`feed.json`, `<destination>.json`, `manifest.json`, `consumer.mjs`. Explicit allowlist projection (`lib/discovery/feed.ts`). Consumers (bot, Mini App, Planner, Central Intelligence) must call `applyFeedValidity(feed, new Date())` from `consumer.mjs` at READ time; build-time filtering alone is not enough. Freshness: a point is `stale` after `validUntil` and dropped 90 days later; time-sensitive facts and community signals carry their own `expiresAt`.
