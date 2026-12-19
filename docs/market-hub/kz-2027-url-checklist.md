# KZ 2027 — 31-URL checklist (local build vs live production baseline, 2026-12-19)

Method: `scripts/market-qa/freeze.mjs` captured the live site before changes and the preview build after. Compare result: **0 failures** (title, description, canonical, hreflang, robots, OG, Twitter, JSON-LD identical; every baseline heading, text block and link still present).
Responsive: `scripts/market-qa/qa-all.mjs` at 360/390/1440 — status 200, one H1, no horizontal overflow, no JS errors, no broken images on all 31 URLs.

| # | URL | HTTP | title | canonical | H1 | links before→after | added headings / text blocks |
|---|---|---|---|---|---|---|---|
| 1 | `/kz` | 200 | = | = | 1→1 | 41→45 | 37 / 94 |
| 2 | `/kz/danang-tours-russian` | 200 | = | = | 1→1 | 18→19 | 2 / 20 |
| 3 | `/kz/ba-na-hills-golden-bridge` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 4 | `/kz/cham-island-tour` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 5 | `/kz/hoi-an-coconut-forest` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 6 | `/kz/hoi-an-memories-show` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 7 | `/kz/hue-from-danang` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 8 | `/kz/son-tra-marble-mountains` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 9 | `/kz/private-tours-danang` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 10 | `/kz/family-tours-danang` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 11 | `/kz/danang-airport-transfer` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 12 | `/kz/phu-quoc-tours-russian` | 200 | = | = | 1→1 | 18→19 | 2 / 20 |
| 13 | `/kz/phu-quoc-island-discovery` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 14 | `/kz/phu-quoc-north-snorkeling` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 15 | `/kz/phu-quoc-sunset-boat` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 16 | `/kz/phu-quoc-squid-fishing` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 17 | `/kz/phu-quoc-three-islands` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 18 | `/kz/phu-quoc-four-islands-hon-thom` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 19 | `/kz/phu-quoc-hon-thom-kiss-show` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 20 | `/kz/phu-quoc-private-sailing` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 21 | `/kz/phu-quoc-nemo-yacht` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 22 | `/kz/vietnam-from-kazakhstan` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 23 | `/kz/danang-from-almaty` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 24 | `/kz/danang-from-astana` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 25 | `/kz/phu-quoc-from-almaty` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 26 | `/kz/phu-quoc-from-astana` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 27 | `/kz/vietnam-visa-free-kazakhstan` | 200 | = | = | 1→1 | 20→21 | 2 / 20 |
| 28 | `/kz/danang-first-time-kazakhstan` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 29 | `/kz/vietnam-with-kids-kazakhstan` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 30 | `/kz/halal-vietnam-danang-phu-quoc` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
| 31 | `/kz/danang-or-phu-quoc` | 200 | = | = | 1→1 | 17→18 | 2 / 20 |
