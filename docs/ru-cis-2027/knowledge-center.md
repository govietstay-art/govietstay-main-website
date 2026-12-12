# Russian Knowledge Center «Вьетнам без забот» (Phase D)

Route: `/ru/vietnam-bez-zabot` · Index/export: `/ru/vietnam-bez-zabot/knowledge.json` (noindex).
Single source of truth: `lib/russia/knowledge.ts` (categories, entries, fact ledger, search).
UI: `components/ru/KnowledgeCenter.tsx` (+ `knowledge.module.css`). Tests: `tests/russia-knowledge/`.

## What it is and is not
- A map of EXISTING content by customer need (15 topics, 6 situations) with search. No articles are copied or rewritten.
- Aktualno entries are generated from `lib/aktualnoArticles.ts` (a new article must be mapped in `AKTUALNO_CATS`; the test fails if one is missing).
- Not a database, not a standalone KB, no new dashboard. The JSON export is read-only and generated from the same file, for the existing Learning Engine / Central Intelligence flow and the Telegram bot (ChatGPT relays it; Learning Engine is not in this repo).

## Connection to Central Intelligence / Learning Engine (honest status, 2026-12-12)
- Those are DESIGN ONLY (ops-hub issues #8, #9, decision 0003, PR #11 unmerged). Supabase has `gvs_knowledge_private.research_records` (154 rows, all pending) and empty `gvs_reply_*`; there is no `gvs-knowledge-read` function and no bot registry.
- What is connected today: `knowledge.json` (schema `govietstay.ru-knowledge-export/2`) is shaped like `research_records` (category, source_confidence, source_verified, recheck_by, review_status) with `review_status: "pending"`, no PII, so ChatGPT can hand it to the review queue. NOT ingested automatically; no DB write from this repo.
- Blocked: ingest + read API need the Learning Engine migration/Edge Function (owner applies, ChatGPT verdict on #8). Until then the site page is the only consumer; `shared-knowledge.js` in the bot stays hand-maintained.

## Update process for time-sensitive facts
1. ChatGPT researches and verifies a fact (public source, date). Claude/engineering does not decide facts.
2. Add/update the `FACTS` row: `text` (exactly as shown on the site), `source` (public URL or our own policy page), `verifiedAt` (YYYY-MM-DD), `reviewDays` (visa/entry 30, schedules/prices 30–60, weather season 180, own policies 90), `usedOn` (every page showing it).
3. Update the page text where the fact appears, in the same PR.
4. `npx tsx scripts/knowledge-check.ts` lists overdue facts (`--strict` exits 1). `.github/workflows/knowledge-review.yml` opens one issue with the overdue list; it is manual-only until the owner enables the cron.
5. A fact with no source or date is never added. Prices are never added unless confirmed in the product registry (Phase C).

## Rules for entries
- `verifiedAt` on an entry means "the facts on that page were checked on this date"; leave it empty if unknown.
- Categories flagged `state: "growing"` show a Telegram prompt instead of promising content that does not exist.

## Known gaps (queue for ChatGPT research; engineering will add pages after verification)
- flights: only Phu Quoc origins (Moscow, Almaty, Minsk, Tashkent) + south airports. Missing: Da Nang / Cam Ranh / Nha Trang from RU/CIS, baggage/connection rules.
- money: no ATM limits/fees, no verified exchange-point guidance beyond Travel Kit.
- health: no verified clinics/hospitals, insurance guidance, pharmacy rules. Only emergency numbers (GOV.UK, 2026-10-16: re-verify).
- budget: no cost guide. Needs verified prices from the Phase C product registry; do not invent.
- food/culture, long stay (outside Muine), family outside Phu Quoc.
- Visa for BY, KG, UZ, AM, AZ, MN passports is not published (only RU, KZ + e-visa).

## Rollback
Revert the PR (new files + 3 link additions: `app/ru/page.tsx`, `components/ru/RuShell.tsx`, `app/sitemap.ts`). No data, env or DB changes.
