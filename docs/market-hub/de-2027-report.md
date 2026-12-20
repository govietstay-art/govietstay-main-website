# GVS-DE-2027 — delivery report (preview only, not Go Live)

Branch `feat/de-2027-market-upgrade` · base `origin/main` @ 848fa61 · ops-hub #39.
Third market on Market Hub 2027 after Italy (#217) and Kazakhstan (#219/#221).

Nothing here is live. Go Live needs the owner's explicit approval in #39.

---

## 1. What changed

| Area | Change |
|---|---|
| `/de` hub | Rebuilt on the shared Market Hub 2027 blocks: sticky header, hero with a real photo, eight short answers, destination chooser, "Zentralvietnam oder Phú Quốc" table, experience finder (filter, compare up to three, prefilled WhatsApp), "Standardtour oder privates Programm" table, support timeline, founder block, photo strip, full directory, closing CTA, contact bar. |
| 12 German landings | Same design system (one component, `GermanLanding.tsx`): hero photo + quick-facts box, gallery, the indexed content unchanged, a local-team tip, a "what to prepare" list, verified rates where they exist, a booking request where it is safe, official sources, related guides with photos, FAQ, sticky help card, contact bar. |
| Booking | `GermanBooking.tsx` reuses the **existing** `/api/phu-quoc-booking-request` flow: guest picks the tour and the number of people, sees the total and the 30 % deposit, and sends a request to Admin. No payment, no new backend, no DB change, no new dependency. |
| New files | `lib/markets/germany/hub.ts` (all new German copy), `lib/germanVisuals.ts`, `lib/germanMarketConfig.ts`, `app/de/_shared/{GermanHub.module.css,GermanBooking.tsx,GermanSupport.tsx}`, `tests/market-hub/germany.test.ts`, this report and the URL checklist. |
| Changed files | `app/de/_shared/GermanLanding.tsx` (rewritten on the shared blocks), `scripts/market-qa/freeze.mjs` (one regex fix, below). |
| Removed | `app/de/_shared/landing.module.css` (replaced by the shared design system). |
| Not touched | The 13 `page.tsx` files with their `metadata` and `config` (all indexed copy), `app/de/seo.ts`, `app/sitemap.ts`, `lib/seo/germanPairs.ts`, `/de/social` (shared `ConnectPage`), the `/de/danang-regenzeit` redirect, every other market, API, database, Admin, payments, prices. |

### QA-script fix (shared, additive)

`scripts/market-qa/freeze.mjs` built its tag regex as `<${tag}[^>]*>`, so `"li"` also matched `<link …>`
and `"p"` also matched `<path …>`. On every page the first `<link>` in `<head>` opened a pseudo
"list item" that swallowed the whole head plus the hero into a single text block, which made any hero
change look like lost text. The regex now requires a space or `>` after the tag name. The baseline was
re-captured from production with the fixed script, so baseline and comparison use the same rule.
This makes the gate more correct, not weaker: titles, meta, canonical, hreflang, robots, OG, Twitter,
JSON-LD, every real heading, every real `p/li/summary/dd/dt` and every link are still compared.

---

## 2. SEO freeze

Baseline captured from **live production** before any code change, compared against the preview build:
**14 URLs, 0 failures.** Identical: title, description, canonical, hreflang, robots, OG, Twitter, all
JSON-LD scripts, every H1–H4, every text block, every link. Additions only: **+90 headings, +548 text
blocks, +52 links**. No URL, sitemap, redirect or schema type added. Per-URL table: `de-2027-url-checklist.md`.

Nine URLs of other markets (`/`, `/it`, `/it/booking-policy`, `/kz`, `/kz/phu-quoc-three-islands`,
`/ru`, `/ja`, `/travel`, `/social`): **0 failures, 0 additions.**

---

## 3. German voice

Standard: `native-voice-standard.md`. The existing German copy is already natural and already uses
**Sie**; it is kept word for word, and every new sentence was written in the same register. Nothing was
machine-translated from `/ru`, `/it` or `/kz` — the Kazakh and Italian adapters were read as technical
references only, never as a text source.

What the new copy does:

- Concrete instead of promotional: "Legen Sie zuerst fest, wie viele Nächte …", "Sagen Sie uns, was Sie NICHT wollen."
- One unique local tip per URL (13 distinct, asserted in the test), plus a "what to prepare" list per page.
- Addresses what German-speaking travellers actually ask: how many days, rain plan, hotel region on the
  island, pacing with children and older relatives, what a private day really is, what a standard tour costs.
- Says plainly what we do **not** promise: "Eine deutschsprachige Begleitung ist nicht automatisch
  enthalten. Wir sagen Ihnen vor der Buchung ehrlich, ob sie für Ihr Datum verfügbar ist — und wenn
  nicht, dann sagen wir auch das." A regression test fails if any new sentence promises a German-speaking guide.

### Facts deliberately **not** published

No day counts for visa-free entry, no flight schedules or frequencies, no monthly weather figures, no
arrival statistics. These change, depend on the passport and the purpose of travel, and could not be
verified from an authoritative source inside this session. Instead the pages link the authorities and
say when the links were last checked (2026-12-20):

| Audience | Source |
|---|---|
| Deutschland | Auswärtiges Amt — Reise- und Sicherheitshinweise (country search) |
| Schweiz | EDA — `eda.admin.ch/de/land-vietnam` |
| Österreich | BMEIA — Reiseinformation Vietnam |
| Vietnam | `evisa.gov.vn` (official e-visa portal) |
| Vietnam | Außenministerium Vietnam — list of visa exemptions (same source the `/visa` page already uses) |

All five were opened and confirmed to resolve. The deep link of the Auswärtiges Amt country page is
unstable (it redirects to an unrelated record), so the stable index page with its country search is linked instead.

---

## 4. Images

Standard: `image-uniqueness-standard.md`. Before this PR the German pages had **no photo at all** except
the logo. Every photo added is an existing GoVietStay file from `public/`. No stock, no AI image, no new download.

- **One page, one hero.** All 13 German URLs have their own hero; a test fails if two share one.
- **Look-alikes handled by hand.** Of each repeated shot only one file is referenced anywhere in the German
  set: the Hải-Vân aerial exists three times in `public/` (`/taiwan/hai-van-pass.webp`, `/tour/haivan.jpg`,
  `/og/hai-van.jpg`) and only the first is used; the same for the Huế train, the Huế citadel, the Hội An
  lantern boats, the Mỹ Khê aerial, the leaning-palm sunset and the island cove.
- **Galleries never repeat.** Each landing fills its gallery from a regional pool and drops anything already
  used as its hero or as a related card's hero.
- **Hub.** On `/de` the "Passende Reiseguides" cards are text-only, because the finder already shows those
  pages with their photo — so no photo appears twice on the hub either.
- **No identifiable guests in any new placement.** Every added photo is scenery or an operations shot. Four
  candidate files were reviewed and dropped for this reason: `/tour/hoaphuthanh.jpg` (rafting group, faces
  visible), `/tour/ATV.jpg`, `/tour/hoi-an-coconut-forest/gallery/hoi-an-ancient-house.webp` (identifiable
  woman) and `/tour/cham.jpg`. Also not used: anything from `public/happy-travelers` or `public/travelers`.
  The only portrait is the founder's own (`/social/founder.webp`), already published on `/ru`, `/it` and `/kz`.
- **No nationality in alt text**, and a test asserts it. Alt text is German and describes the place.
- **Delivery.** All photos go through `next/image`: WebP/AVIF at responsive sizes, hero with `priority`,
  everything else lazy.
- **og:image / twitter:image unchanged** — the German pages keep the brand logo defined in their own `metadata`.
- **Gate.** `node scripts/market-qa/image-dups.mjs` on all 14 URLs: the 13 German pages are clean, no repeat
  and no look-alike (dHash ≤ 6) on any page.

### One known repeat, pre-existing and not ours

`/de/social` shows `/social/founder.webp` twice. That page is the shared `ConnectPage` used by `/social`,
`/it/social`, `/ru/social`, `/tw/social` and `/de/social`. The same repeat is on **live production today**
on `/social` as well. It was left alone on purpose: fixing it means editing a component that five markets
share. Listed for approval, not changed.

### Typography fix for Vietnamese

Georgia — the brand serif of Market Hub 2027 — has no precomposed Vietnamese glyphs, so Chrome drew
"Phú Quô´c" with a floating accent in every heading. A `@font-face` with `src: local(…)` and a Vietnamese
`unicode-range` now takes only those characters from a serif that covers them (Noto Serif / Constantia /
Cambria / Times New Roman). The rule is scoped to the German pages. If none of those fonts is installed the
character simply falls back as before. Other markets are untouched; they write place names in Cyrillic or
without diacritics, which is why this never surfaced before.

---

## 5. Booking and prices

VND is the booking currency. EUR appears only as an indicative figure, always marked "Richtwert", computed
from the one verified EUR/VND rate already in the repository (`lib/italyMarketConfig.ts`, last checked
2026-12-19 — the date is printed on the page). No second price store was created.

| Where | Source |
|---|---|
| Phú Quốc standard tours (TRIP 2, TRIP 3, TRIP 4, CABLE CAR TRIP, BBQ TRIP) | `lib/phuQuocPublishedRates.ts` — John's Tours published selling rates |
| Bà Nà Hills, Chàm-Inseln | `lib/tour-landing-data.ts` — the site's own standard rates |

- Tours with a published rate and a John's Tours code get the booking request: pick the tour and the number
  of people, see the total and the 30 % deposit, send to Admin. The deposit is computed server-side by the
  existing API, exactly as for `/ja` and `/ru`. The form states plainly that nothing is charged on the page.
- Private, personalised and non-standard trips get a quote card instead, never a number.
- Pages without a verified rate never show a figure — a test asserts it.
- Zentralvietnam tours are shown as rates with a WhatsApp enquiry; they are **not** wired into the Phú Quốc
  booking flow, because that flow files bookings under `p_region: "Phu Quoc"`.
- The form collects no passport, ID or card data, and says so in the placeholder.

---

## 6. GEO / AEO / AI search

- Everything is server-rendered; the content is in the HTML without JavaScript (verified by plain `fetch`
  in the freeze capture).
- Eight short answers on the hub, each two to three sentences, each linking the page that owns the topic.
- Real tables with `scope` headers for the two comparisons and for the rates.
- Structured data matches what is on the page: the existing Article / FAQPage / BreadcrumbList blocks are
  rendered byte-identically. **No schema was added**, because adding it would break the freeze and because
  nothing new on the page needs a type that is not already there.
- Sources carry a visible check date; the "updated" line equals the one already published.
- No invented FAQ, review, price or schedule. The FAQs are the indexed ones.

---

## 7. Accessibility and performance

- One `<h1>` per URL, heading order preserved, skip link, `aria-labelledby` on every section, `scope` on
  table headers, visible focus ring, 48 px minimum touch targets on controls, `prefers-reduced-motion` honoured.
- The contact bar fades out while an in-page WhatsApp link is on screen, so it never covers a contact button
  (gate: 14 URLs × 3 widths, 0 overlaps).
- Hero images use `priority` and responsive `sizes`; everything else is lazy.
- Lighthouse mobile was run (section 8a).

---

## 8. Verification

| Check | Result |
|---|---|
| `tsc --noEmit` | clean |
| `next build` | success |
| `npx tsx --test tests/market-hub/*.test.ts` | 23/23 pass (5 Italy/finder, 5 Kazakhstan, 13 Germany) |
| SEO freeze, 14 German URLs vs. production | **0 failures**, +90 headings / +548 text / +52 links |
| SEO freeze, 9 URLs of other markets | 0 failures, 0 additions |
| `qa-all.mjs` at 360 / 390 / 1440 (42 renders) | 200, exactly one H1, 0 horizontal overflow, 0 JS errors, 0 broken images |
| `contact-overlap.mjs` at 360 / 390 / 1440 | 0 overlaps |
| `image-dups.mjs` | 13 German pages clean; 1 pre-existing repeat on the shared `/de/social` |
| Visual review, phone and desktop | done by eye on the hub and on four landings, before and after |
| Lighthouse mobile (see 8a) | performance unchanged, accessibility 96 → **100** |
| German editorial review | independent AI review accepted by the owner in place of a native-speaker certificate (see 8b) |

Evidence screenshots (390 px and 1440 px, before from production and after from the preview build):
`docs/market-hub/evidence/de-2027/`.


### 8a. Lighthouse mobile

Lighthouse 13.9.1, mobile form factor, simulated throttling. "Before" is **live production**, "after" is the
preview build served by `next start` on the same machine. Performance was measured three times per target and
the median is reported; localhost has no CDN latency, so treat the performance column as indicative and the
Core Web Vitals as the useful signal.

| URL | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| `/de` before (production) | 70 | 96 | 77 | 100 | 1.1 s | 5.0 s | 0 | 713 KiB |
| `/de` after | 69 | **100** | 77 | 100 | 1.6 s | 5.2 s | 0 | 942 KiB |
| `/de/phu-quoc/3-oder-4-inseln` before | 70 | 96 | 77 | 100 | 1.1 s | 4.0 s | 0 | 714 KiB |
| `/de/phu-quoc/3-oder-4-inseln` after | 70 | **100** | 77 | 100 | 1.5 s | 4.5 s | 0 | 868 KiB |

Reading of the numbers:

- **Performance is unchanged** (70 → 69 / 70 → 70) although the pages are about three times longer and now
  carry real photography, a finder and a booking form. CLS stays 0.
- **LCP rises 1.1 s → 1.5–1.6 s** because the hero is now a real photo; before, the hero was a CSS gradient
  with text and there was no image at all. 1.6 s is still inside Google's "good" band (≤ 2.5 s). The hero is
  the only eager image, served as WebP/AVIF at a responsive size with `priority`.
- **TBT is ~4–5 s on both** before and after. It comes from GTM / GA / Yandex Metrica, which load on every
  page of the site in both versions; nothing in this PR adds third-party JavaScript. This is the single
  biggest performance item on govietstay.com and it is a site-wide decision, not a German one.
- **Best practices 77 on both**, from the same third-party cookies.
- **Accessibility went from 96 to 100.** Two real defects were found by Lighthouse and fixed:
  the support-timeline "when" label printed champagne gold on the forest-green card (4.31:1, below AA for
  11.5 px text) — lightened to `#dcbb87` (5.5:1), scoped to the German pages so no other market changes;
  and the brand link carried an `aria-label` that did not contain its own visible text
  (axe `label-content-name-mismatch`) — the label was removed so the visible brand text is the accessible name.
  Production still scores 96 with the same kind of contrast defect in its quick-facts box.


### 8b. Independent German editorial review (ops-hub #39, 20/12/2026)

The owner accepted an independent AI editorial review of head `96ba4ab` in place of a human native-speaker
certification (explicitly recorded as an AI review, not a native-speaker certificate). Verdict: idiomatic,
consistent Sie-form, 9/10. All corrections it asked for were applied to the **new** copy only — no indexed
title, description, H1, heading, body text or URL was touched, and no other market changed:

| # | Correction |
|---|---|
| 1 | Service promise no longer implies guaranteed German-speaking staff. Quick answer and closing CTA now read „Schreiben Sie uns gern auf Deutsch. Ob eine deutschsprachige Reiseleitung für Ihren Termin verfügbar ist, klären wir vor der Buchung.“ CTA „Wie private Routen laufen“ → „So planen wir Ihre private Tour“. |
| 2 | Removed the unsupported testimonial in the Hội An tip; removed the unverified „rund zwei Stunden Bootszeit“ on the 3/4-island tip; replaced the absolute „der einzige Weg, der … zuverlässig funktioniert“ with „So lassen sich Ausflüge besser an den Familienrhythmus anpassen.“ |
| 3 | Language polish: „Nennen Sie uns Ihre Reisedaten, Ihr Hotel und die Anzahl der Mitreisenden“; „wie viele Nächte Sie an welchem Ort verbringen möchten“; „Drei Reiseideen mit ganz unterschiedlichem Charakter“; „Für diese Auswahl wurden keine passenden Reiseinfos gefunden.“; „für Ihren Reisezeitraum“. |
| 4 | Trust and booking: „Wir helfen Ihnen dann gern weiter.“; the blanket „ohne Sprachzuschlag“ claim removed and the optional German guide separated out; „Kleinkinder (Anzahl)“ with an explicit note that age, height and seat rules are confirmed by the operator and are not optional; the family bullet now reads „Abhol- und Rückkehrzeiten vorab prüfen; bei privaten Ausflügen ist mehr Flexibilität möglich“. |
| 5 | CTA renamed to „Reiseroute durch Zentralvietnam ansehen →“ so the label matches its destination; the URL is unchanged. |

**Not changed on purpose:** the pre-existing phrase „oft längerer, mehr Komponenten“ on
`/de/phu-quoc/3-oder-4-inseln` is indexed, frozen copy. It is logged as a minor maintenance item, not a
launch blocker, and needs explicit approval before it is rewritten.

### 8c. Release checks on the amended head

| Check | Result |
|---|---|
| SEO freeze, 14 German URLs vs. production | 0 failures (+90 headings, +548 text, +52 links) |
| SEO freeze, 9 URLs of other markets | 0 failures, 0 additions |
| New internal links (9) | all 200, none points into another market; all 12 landings reachable from `/de` |
| Phú Quốc booking, 3 pages × 9 tour selections | VND total and 30 % deposit match `PHU_QUOC_PUBLISHED_RATES` exactly; payload carries `language: "German"`, `languageKey: "de"` |
| Booking side effects | none — the request was intercepted and aborted in the browser, so nothing reached the API, Supabase or Admin, and no test booking or test customer was created |
| Lighthouse mobile, amended head | `/de` 70 / **100** / 77 / 100, LCP 1.5 s, CLS 0 · `/de/phu-quoc/mit-kindern` 67 / **100** / 77 / 100, LCP 1.9 s, CLS 0 |
| 360 / 390 / 1440, image-dups, contact-overlap, tsc, build, 23/23 tests | all clean |

---

## 9. Open items for the owner

1. **Human native-speaker certification** is still worth doing some day; the review that cleared this release
   was an independent AI editorial review, accepted by the owner and recorded as such.
2. **Photos of guests.** Germany has no approved guest photo with documented consent, so the German pages
   show none. If you want real German-speaking guests on `/de`, please supply approved files; we will not
   infer nationality from a photo.
3. **`/de/social`** repeats the founder photo (shared `ConnectPage`, same on production `/social`). Fix it
   for all five markets, or leave it — your call.
4. **No German `/visa` page.** `/visa` exists in EN, TR, PL, NL, RO and UK but not in German, so the German
   pages link the authorities directly. A `/de/visa` would be a new URL and therefore needs approval in #39.
5. **Third-party JavaScript.** GTM / GA / Yandex cost ~4–5 s of blocking time on every page of the site,
   German or not. Reducing it would lift every market at once and is worth its own task.
6. **EUR rate.** One verified rate, dated 2026-12-19, shared with the Italian market. If you want it refreshed
   regularly, that is a separate small task.
7. **Zentralvietnam booking.** Bà Nà and Chàm have verified rates but no self-service booking, because the
   existing API only files Phú Quốc bookings. Extending it is possible but is a backend change and was out of scope.
8. **Local build note (not a site issue).** `scripts/prepare-admin-pi-split.mjs` fails on a Windows checkout
   with `core.autocrlf=true`: it compares against `\n` anchors while the working copy has `\r\n`.
   Vercel builds on Linux and is unaffected. Worth a `.gitattributes` or a CRLF-tolerant comparison some day.

---

## 10. Rollback

Everything is in one branch and one PR. Revert the merge commit (`git revert -m 1 <merge>`) or redeploy the
previous Vercel deployment. Only these paths change: `app/de/**` (except the 13 `page.tsx` and `seo.ts`),
`lib/markets/germany/**`, `lib/germanVisuals.ts`, `lib/germanMarketConfig.ts`, `tests/market-hub/germany.test.ts`,
`scripts/market-qa/freeze.mjs` and `docs/market-hub/**`. Reverting restores the indexed `/de` exactly.
