# GoVietStay Russia & CIS 2027: Phase 00 audit and Phase 01 (/ru home)

Owner: David Tran · Strategy/content review: ChatGPT · Design/dev/tests: Claude
Status 2026-12-11: Phase 00 done, Phase 01 on preview (PR), not live.

No "Task Registry" or ChatGPT–Claude coordination file existed in the repo
(AGENTS.md only holds a Next.js note). This file is the coordination record
for the RU/CIS track until the owner names another one.

## Phase 00 audit (local production build of main 8cb365f = live /ru, title + hero checked on www.govietstay.com)

- 82 /ru URLs on www.govietstay.com: 70 in sitemaps, plus noindex helpers
  (/ru/Tommy, /ru/Vlad, /ru/partner/cham-island, 4 travel-kit tools),
  /ru/morskaya-rybalka-danang-phu-quoc (indexable, NOT in sitemap) and one
  308 (/ru/kruiznye-ekskursii-chan-may-tien-sa -> /ru/cruise-port-shore-excursions).
- 55 more /ru URLs on south subdomains (muine 7, phumy 10, longthanh 37, saigon 1).
- Full registry: project files russia/ru-url-registry-2026-12-11.csv (137 rows,
  classification + phase). Raw crawl: russia/ru-crawl-raw-2026-12-11.json.

Key findings
1. /ru home linked to none of: visa, free eSIM, /ru/social, travel kit,
   /ru/phu-quoc-help, Mui Ne / Phu My / Saigon / Long Thanh RU pages.
2. /ru home CTA was WhatsApp-first; Telegram bot only in the footer.
3. A client-only block (components/ru/RuYandexPreArrivalWeapon) was injected
   into /ru after hydration: not in server HTML, so invisible to crawlers.
4. 13 /ru/travel-kit pages have no Telegram bot link; several <250 words.
5. /ru/local-point has 2 H1s; 5 titles >70 chars; 19 pages with no hreflang.
6. No /ru pages for Nha Trang, Mui Ne (lives on muine subdomain), Hanoi, Da Lat, Ho Tram (RU noindex).
7. Visa page covers RU/KZ only; MOFA list (2025-06-30) also has BY, KG, UZ, AM, AZ, MN.

## Phase 01 (this PR)

- app/ru/page.tsx: new server-rendered home, 14 sections of the brief
  (hero, trust bar, help, destinations P0/P1/P2, knowledge center with
  sources + verified date, Telegram assistant, eSIM, personalised trips +
  existing catalogue, cruise, reviews, David, community, booking/payment, FAQ, final CTA).
- Existing tour catalogue + booking modal kept unchanged (RussianTourCatalog
  export in RussianHomeClient.tsx). Prices, URLs and policies unchanged.
- lib/russia/channels.ts: Telegram deep link `?start=ru_<placement>`; the bot
  parses it (api/telegram.js, `/start <source>`), opens in Russian and keeps the source.
- RuYandexPreArrivalWeapon skips the new home (`data-ru-home-2027`).

Rollback: revert the PR commit, or in app/ru/page.tsx render the default export
of ./RussianHomeClient (old page is untouched in that file).

## Open questions for the owner
- Founder experience: site uses "15+ лет" (owner 2026-12-11); brief says "gần 20 năm".
- Free eSIM: exact conditions (booking required? data size? validity?).
- Dzen / VK / Pikabu official accounts: URLs to verify before showing.
- Google Business Profile: confirm maps.app.goo.gl/znWBmL8zPKEJqnoW6 is the official one.
- Real consented photos/videos of Russian-speaking guests and cruise guests.
