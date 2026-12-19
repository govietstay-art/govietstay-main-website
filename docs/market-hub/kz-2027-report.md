# GVS-KZ-2027 — delivery report (staging only, not Go Live)

Branch `feat/kz-2027-market-upgrade` · base `origin/main` @ 684012f (after the Italy PRs #217/#218) · ops-hub #37.

## What changed

| Area | Change |
|---|---|
| `/kz` hub | Rebuilt on the shared Market Hub 2027 blocks: header, hero, short answers, destination chooser (Phu Quoc first for winter), Danang-vs-Phu-Quoc and standard-vs-private tables, experience finder (compare up to 3, prefilled WhatsApp), real guest strip, local-support timeline, founder block, contact bar. |
| 30 satellites | Same design system as the hub (`KazakhstanPage.tsx`). Price card rendered as a table, "Local team advice" + "what to prepare" block, visible "updated" date, Google Maps link. |
| Shared code | `HubBlocks.tsx`: additive `leadAs="h2"` option (default unchanged, /it unaffected). `MarketHub.module.css`: one additive rule for it. |
| New files | `lib/markets/kazakhstan/hub.ts` (all ru-KZ copy), `app/kz/_seo/KazakhstanSupport.tsx`, `tests/market-hub/kazakhstan.test.ts`, `scripts/market-qa/freeze.mjs`, `scripts/market-qa/shots.mjs`, docs. |
| Removed | `app/kz/_seo/KazakhstanPage.module.css` (replaced by shared styles). |
| Not touched | Other markets' pages, registry (`kazakhstanSeoPages.ts`), prices (`kazakhstanPrices.ts`), API, DB, Admin, payments, booking. |

## SEO FREEZE result

`scripts/market-qa/freeze.mjs` live-production baseline vs preview build: **0 failures on 31 URLs**. Identical: title, description, canonical, hreflang, robots, OG, Twitter, JSON-LD (all scripts), every H1–H4, every text block, every link. Additions only: +94 headings, +694 text blocks, +34 links across 31 pages. No schema added, no URL/hreflang/sitemap change.

## New content added (all new, none copied from /ru)

- Hub: 8 short answers (visa wording already published on the visa page; Danang vs Phu Quoc; arrival from Almaty/Astana; halal without promises; kids; first day; transfer), destination chooser, two comparison tables, support timeline (before / arrival / during / after), founder block (facts already published on /ru and /it), guest strip, finder.
- Satellites: one unique, hedged local tip per URL (30 distinct, tested) + what-to-prepare list by trip type + visible update date (equals schema `dateModified`).
- Voice: `docs/market-hub/native-voice-standard.md`. Kazakh used only for *Вьетнамға қош келдіңіз*, *Қош келдіңіз*, *Рақмет*.

## Photo / source mapping (owner image standard)

All images are existing GoVietStay assets. No stock, no AI image, no new download. Alt text never states guest nationality.

| Where | Image | Source folder | Note |
|---|---|---|---|
| Hub hero | `/social/airport-welcome.webp` | `public/social` | Real arrival meet at Da Nang airport (webp, `fetchPriority=high`). |
| Hub destination cards | `/tour/phuquoc/tour-05-1.jpg`, `/tour/bana.jpg`, `/tour/coconut.jpg` | `public/tour` | Destination photos. |
| Hub finder + cards | `getKazakhstanVisual()` hero per page | `public/tour` | Unchanged mapping. |
| Hub guests strip | `/happy-travelers/Russian Banahill.jpg` (group with Kazakh-language banner at Golden Bridge), Cham, basket boats, Phu Quoc, family, `/social/group-old-town.webp` | `public/happy-travelers`, `public/tour`, `public/social` | See consent note. |
| Support / founder | `/social/beach-family.webp`, `/social/founder.webp` | `public/social` | Same as /it. |
| Final CTA | `/tour/cham-island/guest-pickup.jpg` | `public/tour` | Unchanged. |
| Ba Na Hills page | gallery now the real guest photo only | | **Removed** two third-party Google-review screenshots (`ba-na-hills/reviews/*-google.png`) from the gallery. |
| Hue / Marble pages | galleries trimmed | | **Removed** `Isreal Danang.jpg` (guests of another nationality) and the Ba Na photo that was shown on the Marble Mountains page. |

Per-URL hero/gallery paths are the output of `getKazakhstanVisual(slug)`; the checklist of all 31 URLs is in `kz-2027-url-checklist.md`.

### Open items for owner (images)

1. **Consent**: confirm written/recorded consent for identifiable guests in `Russian Banahill.jpg` (banner group) and `airport-welcome.webp` before Go Live. Not verifiable from the repo.
2. `public/social/snorkelling.webp` has a third-party watermark (Xiaohongshu ID). Not used by /kz; do not use elsewhere.
3. `public/travelers/kazakhstan.jpg` shows a mixed group in a van; nothing in the image says Kazakh. It is already used by other markets with a nationality label (home, China, Italy, Israel). Not used on /kz. Recommend a rename/audit.
4. Official Google Maps / Instagram / Facebook photos were **not** harvested: no authorised access in this session. Needs the owner to export approved images.
5. Images are the existing JPG/WebP files (not re-encoded); AVIF/responsive `srcset` not done (would need a build pipeline change). Hero is `fetchPriority=high`; every other image is lazy.

## Issues found — reported, NOT changed (need approval)

SEO / content (frozen):
- Hub H3 "Private & transfer" and H2 "Вся карта рынка Kazakhstan." mix English/Latin; proposed "Частные поездки и трансфер" / "…рынка Казахстана".
- Several indexed cards use "transfer", "private", "hotel", "resort" in Latin inside Russian text; native reviewers may prefer Cyrillic forms.
- Hreflang lists only `ru-KZ` self-reference; no cross-link to `/ru`. Deliberately left (Gemini advice: only 1-to-1 equivalents).
- Many satellites have thin base text (only the 6 guides have sections/FAQ). Extra depth was added as visible content, not by editing the indexed text.

Prices / data (not touched):
- Ba Na Hills child price missing/different in Supabase vs website; Cham child 750 000 (Supabase/bot) vs 800 000 (website/KZ/mini-app); Hue product mapping unconfirmed (Gemini report, PR #196).
- `/kz` shows `от 1,250,000 VND (~$48)` (comma format, with USD) for Coconut/Hue while other cards use space format: left as published.

Facts deliberately **not** published (need authoritative re-verification, per ChatGPT audit): direct-flight schedules and frequencies (Sun PhuQuoc Airways, Air Astana, Vietjet), "300k Kazakh tourists" figures, halal demand claims. No GSC/GA4/Admin data was available, so no traffic-based prioritisation.

Not done by decision (directive §9): automatic booking, deposits, Admin, DB, price changes, new API.

## Rollback

Everything is in one branch/PR. Revert the PR merge commit (`git revert -m 1 <merge>`) or redeploy the previous Vercel deployment. Only these paths change: `app/kz/**`, `lib/markets/kazakhstan/**`, `lib/kazakhstanVisuals.ts`, `components/market-hub/{HubBlocks.tsx,MarketHub.module.css}` (additive), tests, scripts, docs. Reverting restores the indexed `/kz` exactly.

## Verification status

| Check | Result |
|---|---|
| `tsc --noEmit` | clean |
| `next build` | success |
| `tests/market-hub/*.test.ts` | 10/10 pass (5 Italy/finder, 5 Kazakhstan) |
| SEO freeze (31 URLs) | 0 failures |
| 360/390/1440 (31 URLs) | 200, 1 H1, 0 overflow, 0 JS errors, 0 broken images |
| Preview noindex | confirmed: preview responds `X-Robots-Tag: noindex` (behind Vercel SSO); production `/kz` unchanged (200, branch not merged) |
| Native-speaker review of ru-KZ copy | **not done** — required before Go Live |
| Other markets | no file of /ru /en /it /tw /ko /south touched; shared-file edits are additive |

## Final acceptance addendum (2026-12-19)

- CI on PR #219: Vercel deployment, Vercel Preview Comments and build-and-check all pass.
- GEO/AEO/AI Search: content is server-rendered (verified by plain HTTP fetch, no JS), semantic h1-h3, real tables with scope headers, short Q&A answers, unchanged FAQPage/Article/WebPage JSON-LD, robots.txt allows all crawlers. No schema added (SEO freeze).
- Images: both identifiable-guest photos are already published by GoVietStay on its own /ru, /social and other pages (same files). Consent itself cannot be verified from the repo: CEO/owner confirmation still required.
- Not measured: Lighthouse/LCP. Hero is a 137 KB WebP with high fetch priority; all other images lazy.
- Evidence screenshots: docs/market-hub/evidence/kz-2027/.


## Release-gate addendum (final)

- Images: hero changed from the airport-welcome photo to the baseline /tour/bana.jpg landscape (no identifiable guests); support-timeline image changed from each-family.webp to /tour/phuquoc/tour-05-1.jpg (beach, no people); group-old-town.webp removed from the guest strip. Remaining people photos in /kz are the ones the indexed baseline page already used (guest strip, family block, final CTA, Ba Na gallery) plus the founder's own portrait. Consent for those baseline photos is not documented in the repo and is left unchanged on purpose (SEO freeze / not new placements); it is the owner's record to keep.
- Native voice: replaced "Private", "Private и семья", "resort" in new copy with Russian wording; Hue is planned as its own day, not combined with Hoi An; removed new visa figures from the short answer (links to the visa guide and its official sources); removed unverified seasonal-weather claims and the invented Kazakh phrase. Kazakh kept: *Қош келдіңіз*, *Рақмет*, checked against public phrasebooks (Glossika, Preply). No native human reviewer was available; this limitation stands.
- Gates re-run on the final head: tsc clean, build OK, 10/10 tests, freeze 31/31 = 0 failures, responsive 31x3 clean, contact overlap 0, other markets (IT hub + 2 landings, RU home + 2 pages, EN /travel, home) 0 diffs vs production.

## Image uniqueness fix (post go-live, owner directive 19/12/2026)

- Every one of the 30 satellites now has its own hero (see lib/kazakhstanVisuals.ts); previously all Da Nang pages shared the Golden Bridge and all Phu Quoc pages one beach.
- Hub finder/directory cards, destination chooser, private-sailing card, family block and final CTA no longer reuse another product's photo.
- Galleries are filled from a regional pool of real non-identifying scenery, and drop any photo already used as the page hero or a related-card hero.
- og:image / twitter:image are pinned to the original images (getKazakhstanOgImage), so the SEO freeze still compares 31/31 = 0 failures.
- Cartoon promo graphic and the airport/pickup guest photos removed from the new placements; kz-2027-images evidence = before (production) vs after for 6 pages.
- Gates: tsc clean, build OK, 10/10 tests, freeze 31/31, 31x3 responsive, contact overlap 0, image-dups clean on all 30 satellites (no repeated or look-alike photo per page). On the hub the same product appears in both finder and directory with the same photo (accepted); no two different products share a photo.
- Files touched: Kazakhstan only (lib/kazakhstanVisuals.ts, pp/kz/*, lib/markets/kazakhstan/hub.ts) plus docs and the QA script. No RU/EN/IT file changed.

## Performance (post go-live)
Production Lighthouse mobile before: /kz 41, /kz/private-tours-danang 39 (LCP 7.6 s), /kz/phu-quoc-three-islands 40 (LCP 7.8 s); RU 58, IT 56. Cause: full-size original JPGs via plain img. Fix: next/image (resized WebP/AVIF) on /kz and satellites; local re-measure 56-58, LCP about 3.4 s, page weight 1.65 -> 1.07 MB. Remaining TBT is GTM/GA, same as RU/IT.

