# GVS-IT-2027 — Data reconciliation for CEO confirmation

Checked 19/12/2026 ICT. Sources: **Admin** = Supabase `tours` (read-only query, project `vscffgnxaexestnayvae`, rows updated 11/12/2026); **Registry** = `data/products/*.json`; **John's tariff** = `lib/phuQuocPublishedRates.ts` (2026–2027 set); **IT pages** = `lib/italyMarketConfig.ts`, `lib/italySeoPages.ts`, policy pages v1.1.
No price, product or policy was changed. Items marked **CEO** need a decision; until then pages keep the current wording.

| # | Item | IT pages show | Admin | Registry | Status |
|---|---|---|---|---|---|
| 1 | Ba Na Hills adult | 1.550.000 VND | 1,550,000 | 1,550,000 | ✅ match |
| 2 | Ba Na Hills child | not shown ("tariffa bimbi da verificare") | null | conflict (KZ/Mini App candidates) | **CEO**: confirm child price before showing |
| 3 | Cham Island adult | 950.000 VND | 950,000 | 950,000 | ✅ match |
| 4 | Cham Island child | not shown | 750,000 | conflict | **CEO**: confirm 750,000 for all channels |
| 5 | Hoi An + coconut forest adult | 1.250.000 VND | 1,250,000 | 1,250,000 | ✅ match |
| 6 | Hue day tour adult | 1.450.000 VND | 1,450,000 | null (conflict: Mini App 2,750,000) | ✅ IT = Admin · **CEO**: is Mini App "hue-city" 2,750,000 a different product? |
| 7 | Phu Quoc TRIP 3 (3 isole) | 820.000 / bimbo 570.000 | null | needs_confirmation | IT = John's tariff · **CEO**: confirm and record in Admin |
| 8 | Phu Quoc CABLE CAR TRIP (4 isole + Hon Thom) | 1.700.000 / bimbo 1.190.000 | null | needs_confirmation | IT = John's tariff. Admin product "3 Islands + Hon Thom Cable Car" = John's **TRIP 4** (1,600,000), a different product · **CEO**: confirm product mapping |
| 9 | Airport transfer, private car, private tours | "Preventivo privato" | null | quote_only | ✅ consistent (quote) |
| 10 | Deposit | 30% / saldo 70% (payment policy v1.1) | deposit_percent 0.30 on all tours | policy `standard-30` | ✅ match |
| 11 | Cancellation day tours | free ≥24h; 50% 12–24h; 100% <12h (v1.1) | — | links policy | ✅ single source (policy page) |
| 12 | Italian-speaking guide | "su disponibilità, confermata per data"; local experiences: "guida standard in inglese" | — | `guideLanguages: []` on all IT products | ✅ wording safe · **CEO**: is any Italian guide actually available, and supplement price? |
| 13 | Duration / schedule | not stated as fixed times on IT pages | — | Ba Na 08:00–17:00 or 11:30–19:00; Cham 07:30–15:30; others empty; EN/RU text only | Gap: no Italian product text in Registry. Nothing conflicting shown |
| 14 | EUR display rate | "27/08/2026: 1.000.000 VND ≈ €32,85" | — | — | **CEO**: rate is older than 3 months; approve refresh (display only, booking stays VND) |
| 15 | Google Maps review link | /it hub: `maps.app.goo.gl/znWBmL8zPKEJqnoW6` · South IT: `maps.app.goo.gl/FuJf1UzT8MRegC8j9` | — | — | **CEO**: which is the official GoVietStay profile? |
| 16 | Guest-visible internal wording | removed "derivata dalla pagina russa" (Ba Na, Cham notes) | — | — | ✅ fixed in PR #217 |

## Images (19/12/2026)
- Main Italian hub and 30 registry pages: only GoVietStay assets (`/tour`, `/travelers`, `/social`), already declared real in `lib/italyVisuals.ts`.
- 4 Main local experiences: Wikimedia Commons hotlinks with author/licence records (`lib/daNangSignatureExperiences.ts`) and on-page "immagini illustrative" notice. Loaded on production in a real browser (19/12).
- South Italian pages: 28 external images/videos (Pexels 14 pages, Pexels video 7, Wikimedia 9) with on-page captions and "Image credits / CC licenses"; loaded on production in a real browser (Long Thanh family-farm sample). Recommendation: when GoVietStay has its own photos for these places, replace hotlinks (performance and dependency), not required for release.

## Release decisions applied (ChatGPT delegated by CEO, ops-hub #34 comment 7859541066, 19/12/2026)
- Prices: approved adult standard prices kept; no child price published for Ba Na/Cham (guest gives ages/heights, exact price confirmed before payment). Hue Mini App product not treated as identical. Phu Quoc: John's TRIP 3 and CABLE CAR TRIP kept as named; TRIP 4 not merged.
- Italian guide: on availability, supplement quoted separately (existing wording).
- **EUR**: no approved current dated rate in code → numeric EUR estimates removed from IT display; VND is the official price with an Italian note that the euro amount depends on the day's rate or quoted currency (row 14 closed).
- **Google Maps**: official profile `maps.app.goo.gl/znWBmL8zPKEJqnoW6` now used for the general brand review link on all 47 South Italian pages that had it (row 15 closed). Other languages untouched.
- Deposit/payment/cancellation unchanged; no Telegram payload change; Long Thanh guides stay noindex.
