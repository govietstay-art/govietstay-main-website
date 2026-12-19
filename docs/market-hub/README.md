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

## Guarantees encoded for /it

- All 30 registry landings appear exactly once in the journey (test), plus eSIM, social, wedding, villas and the four policy pages.
- Title, description, canonical, hreflang, robots, OG, H1 wording and JSON-LD unchanged on `/it` and all 39 other Italian routes (snapshot diff).
- Finder prices come from `italyMarketConfig.prices` (VND, EUR indicative with FX date); private services show "Preventivo privato".
- `ItalySupport` floating bar and its contextual WhatsApp message unchanged.

## Known gaps (next phase, needs data)

- Product Registry (`data/products`) has no `it` locale, so the comparison does not yet show duration/inclusions; adding `it` text to registry products would let `FinderItem` carry them without new logic.
- Map/Favorites/Planner (RU modules) are not used on `/it` yet: `Atlas.tsx`/`RuTourDiscovery.tsx` contain Russian strings and must be localized through an adapter first.
- Telegram link has no `start=` attribution (pending owner decision on bot allowlist).
