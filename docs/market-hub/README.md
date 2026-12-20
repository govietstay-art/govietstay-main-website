# Market Hub 2027 — reusable market landing blocks

First consumer: `/it` (GVS-IT-2027, ops-hub #34). Built once to be reused by EN, TW, KO, JA, DE hubs without cloning pages.

## Files and ownership

| Path | Role | Rule |
|---|---|---|
| `components/market-hub/types.ts` | Typed contract v1 (HubLink, JourneyStage, HelpTopic, FinderItem, FinderCopy, FounderStory) | Change only additively; bump "v2" in the header if a field changes meaning. |
| `components/market-hub/HubBlocks.tsx` | Server blocks: `HubHero`, `HelpTopics`, `JourneyStages`, `SupportTimeline`, `PhotoStrip`, `FounderBlock` | No market text. All links are plain server-rendered `<a>`. |
| `components/market-hub/ExperienceFinder.tsx` | Client finder: filter region/format, compare up to 3, prefilled WhatsApp | SSR renders every card and link; JS only filters/compares. No storage, no tracking, no price logic. |
| `components/market-hub/finder.ts` | Pure logic (filter, selection cap, message) | Unit tested. |
| `components/market-hub/MarketHub.module.css` | Scoped styles; tokens = accepted `/ru` 2027 family (ivory, forest, champagne, serif display) | Scoped module: cannot affect RU/EN/other pages. |
| `lib/markets/<market>/hub.ts` | Market adapter: copy, journey grouping, finder items | Reads existing registry/price/visual sources; never copies prices. |

## Add a new market (example: German `/de`)

1. Create `lib/markets/germany/hub.ts` exporting the same shapes as `lib/markets/italy/hub.ts`:
   `hero`, `helpTopics`, `journey` (group the market's existing landing routes), `regions`, `formats`, `finderItems`, `finderCopy`, `support`, `founder`, `gallery`.
2. Build `finderItems` from the market's existing landing registry and its verified price source. No price → quote wording, never an estimate.
3. Write copy natively for the market (customer questions, not SEO labels). Facts must already be published on GoVietStay policy/social pages or come from an authoritative source.
4. In the hub `page.tsx`, keep the existing `metadata` (title, description, canonical, hreflang, OG) and compose the blocks. Wrap in `<main className={s.page} lang="…">`.
5. Add a coverage test like `tests/market-hub/finder.test.ts` (every landing linked once, prices match source) and extend the market's SEO check script.

## South satellites (static HTML: saigon / muine / phumy / longthanh)

| Path (south repo) | Role |
|---|---|
| `market-signature.css` | Signature 2027 layer, class-scoped (`html.gvs-signature`). Same look as `ru-signature.css`, reusable by any market. |
| `market-signature.js` | Floating Telegram/WhatsApp bar fades out while an inline WhatsApp/Telegram link is on screen (no overlap at 360/390). |

Opt a market's pages in: add `class="gvs-signature"` to `<html>`, link `/market-signature.css` + `<script src="/market-signature.js" defer>` before `</head>`, and add `<p class="gvs-market-hub"><a href="https://www.govietstay.com/<market>">…</a></p>` before `</footer>`. No URL, robots, sitemap or schema change.

## Acceptance procedure for any market (Build once – reuse)

1. **Inventory**: all sitemaps (`/sitemap.xml`, `/visa-`, `/stays-`, `/free-esim-`, `/travel-kit-sitemap.xml`, `/local-experiences/sitemap.xml`), South `sitemaps/*.xml` **and** `vercel.json` rewrites (noindex routes are often outside sitemaps).
2. **Baseline** before changes: `node scripts/market-qa/snaplist.mjs <origin> urls.txt base.json` (Main, on `next start`); South static audit of the HTML files.
3. Implement with the shared blocks above; market text only in the adapter.
4. **Verify**: snaplist again and diff (must be 0 metadata diffs, 0 links lost); `CHROME_PATH=… node scripts/market-qa/qa-all.mjs` (360/390/1440); `node scripts/market-qa/contact-overlap.mjs`; existing CI scripts; previews must send `X-Robots-Tag: noindex`.
5. **Data**: compare displayed prices with Admin (Supabase `tours`, read-only) and Product Registry; list conflicts for CEO instead of changing them (template: `docs/market-hub/it-2027-data-reconciliation.md`).
6. **Report**: per-URL checklist (template: `docs/market-hub/it-2027-url-checklist.md`) in ops-hub #36 + market issue.

## Guarantees encoded for /it

- All 30 registry landings appear exactly once in the journey (test), plus eSIM, social, wedding, villas and the four policy pages.
- Title, description, canonical, hreflang, robots, OG, H1 wording and JSON-LD unchanged on `/it` and all 39 other Italian routes (snapshot diff).
- Finder prices come from `italyMarketConfig.prices` (VND, EUR indicative with FX date); private services show "Preventivo privato".
- `ItalySupport` floating bar and its contextual WhatsApp message unchanged.

## Known gaps (next phase, needs data)

- Product Registry (`data/products`) has no `it` locale, so the comparison does not yet show duration/inclusions; adding `it` text to registry products would let `FinderItem` carry them without new logic.
- Map/Favorites/Planner (RU modules) are not used on `/it` yet: `Atlas.tsx`/`RuTourDiscovery.tsx` contain Russian strings and must be localized through an adapter first.
- Telegram link has no `start=` attribution on Main /it (South Saigon IT uses `it_saigon`); pending owner decision.
- Travel Kit (shared EN/RU/IT app) keeps its own bottom navigation; no Italian Telegram bar added there.

## Second consumer: `/kz` (GVS-KZ-2027, ops-hub #37)

Adapter `lib/markets/kazakhstan/hub.ts`; hub `app/kz/page.tsx`; satellites `app/kz/_seo/KazakhstanPage.tsx`; contact bar `app/kz/_seo/KazakhstanSupport.tsx`. Reports: `kz-2027-report.md`, `kz-2027-url-checklist.md`. Language standard for every market: `native-voice-standard.md`. New QA helpers: `scripts/market-qa/freeze.mjs` (SEO freeze capture/compare against live production) and `shots.mjs` (desktop/mobile screenshots). `HubHero` gained an additive `leadAs="h2"` for markets whose indexed H2 sits under the H1.

## Image uniqueness (mandatory)
See [image-uniqueness-standard.md](image-uniqueness-standard.md): one product, one photo; no repeats or look-alikes per page/group; verify visually; run scripts/market-qa/image-dups.mjs before release.

## Third consumer: `/de` (GVS-DE-2027, ops-hub #39)

Adapter `lib/markets/germany/hub.ts`; photos `lib/germanVisuals.ts`; verified prices `lib/germanMarketConfig.ts`;
one renderer for hub and landings `app/de/_shared/GermanLanding.tsx` with `GermanHub.module.css`,
`GermanBooking.tsx` (reuses the existing `/api/phu-quoc-booking-request` flow, 30 % deposit) and
`GermanSupport.tsx`. Reports: `de-2027-report.md`, `de-2027-url-checklist.md`.
The German pages keep their indexed copy in each `app/de/<route>/page.tsx` `config`; the adapter is additive only.
New for every market: `freeze.mjs` no longer mistakes `<link>` for `<li>` or `<path>` for `<p>`, and a
Vietnamese `unicode-range` `@font-face` fixes Georgia's missing `ố`/`ế` glyphs in serif headings.
