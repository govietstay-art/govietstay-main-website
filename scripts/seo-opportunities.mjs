#!/usr/bin/env node
// Builds the SEO opportunity report from Search Console rows already stored in Supabase (read-only).
// Env: SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SEO_BOT_EMAIL, SEO_BOT_PASSWORD; optional OUT_DIR (default ./seo-report)
import { mkdirSync, writeFileSync, appendFileSync } from "node:fs";
import { computeOpportunities, toMarkdown } from "./lib/opportunities.mjs";
const e = process.env;
for (const k of ["SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "SEO_BOT_EMAIL", "SEO_BOT_PASSWORD"]) if (!e[k]) { console.error(`Missing env ${k}`); process.exit(2); }
const SB = e.SUPABASE_URL.replace(/\/$/, ""), KEY = e.SUPABASE_PUBLISHABLE_KEY;
const auth = await fetch(`${SB}/auth/v1/token?grant_type=password`, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" },
  body: JSON.stringify({ email: e.SEO_BOT_EMAIL, password: e.SEO_BOT_PASSWORD }) });
const jwt = (await auth.json().catch(() => ({}))).access_token;
if (!auth.ok || !jwt) { console.error(`Login failed (HTTP ${auth.status})`); process.exit(1); }
console.log(`::add-mask::${jwt}`);
const H = { apikey: KEY, Authorization: `Bearer ${jwt}` };
const newestRes = await fetch(`${SB}/rest/v1/search_console_daily?select=date&order=date.desc&limit=1`, { headers: H });
const endDate = (await newestRes.json())[0]?.date;
if (!endDate) { console.error("No data"); process.exit(1); }
const from = new Date(Date.parse(`${endDate}T00:00:00Z`) - 56 * 86400000).toISOString().slice(0, 10);
const rows = [];
for (let off = 0; off < 400000; off += 1000) { // PostgREST caps pages at 1000 rows
  const r = await fetch(`${SB}/rest/v1/search_console_daily?select=date,query,page,clicks,impressions,position&date=gte.${from}&order=date.asc,query.asc,page.asc`,
    { headers: { ...H, Range: `${off}-${off + 999}` } });
  if (!r.ok) { console.error(`REST HTTP ${r.status}`); process.exit(1); }
  const chunk = await r.json(); rows.push(...chunk); if (chunk.length < 1000) break;
}
const res = computeOpportunities(rows, { endDate });
// Yandex: latest query snapshot (read-only) + completeness of the daily series.
let ymd = "";
try {
  const snap = await (await fetch(`${SB}/rest/v1/yandex_query_snapshots?select=date_from,date_to,query_text,impressions,clicks,avg_show_position&order=date_to.desc,impressions.desc&limit=1000`, { headers: H })).json();
  const latest = Array.isArray(snap) && snap[0] ? snap.filter((x) => x.date_to === snap[0].date_to && x.date_from === snap[0].date_from) : [];
  const daily = await (await fetch(`${SB}/rest/v1/yandex_webmaster_daily?select=date,impressions&device=eq.ALL&order=date.desc&limit=60`, { headers: H })).json();
  const have = Array.isArray(daily) ? daily.length : 0;
  const yrows = latest.map((x) => ({ key: x.query_text, impressions: x.impressions, clicks: x.clicks, ctr: x.impressions ? x.clicks / x.impressions : 0, position: x.avg_show_position }));
  const y = {
    snapshot: latest[0] ? `${latest[0].date_from} → ${latest[0].date_to}` : "none", queries: yrows.length, dailyDaysAvailable: have,
    lowCtr: yrows.filter((x) => x.impressions >= 10 && x.position > 0 && x.position <= 12 && x.ctr < 0.02).slice(0, 20),
    position9to30: yrows.filter((x) => x.impressions >= 10 && x.position >= 9 && x.position <= 30).slice(0, 20),
    warning: yrows.length === 0 ? "Yandex returned no query rows for the latest snapshot — no conclusions drawn." : (have < 50 ? `Only ${have}/56 daily Yandex days available — no growth/decline claimed.` : ""),
  };
  res.yandex = y;
  const row = (x) => `| ${String(x.key).replace(/\|/g, "/")} | ${x.impressions} | ${x.clicks} | ${(x.ctr * 100).toFixed(2)} | ${Number(x.position).toFixed(1)} |`;
  const t2 = (a) => a.length ? ["| Query | Impr | Clicks | CTR % | Pos |", "|---|---|---|---|---|", ...a.map(row)].join("\n") : "_none_";
  ymd = `\n\n# Yandex Webmaster (snapshot ${y.snapshot}, ${y.queries} queries)\n${y.warning ? "> ⚠️ " + y.warning + "\n" : ""}\n## Low CTR (pos ≤ 12)\n${t2(y.lowCtr)}\n\n## Positions 9–30\n${t2(y.position9to30)}`;
} catch (err) { ymd = `\n\n> Yandex section unavailable: ${String(err.message).slice(0, 100)}`; }
const out = e.OUT_DIR || "seo-report"; mkdirSync(out, { recursive: true });
const md = toMarkdown(res, `SEO opportunities (Google Search Console, data to ${endDate})`) + ymd;
writeFileSync(`${out}/seo-opportunities.md`, md); writeFileSync(`${out}/seo-opportunities.json`, JSON.stringify(res, null, 2));
if (e.GITHUB_STEP_SUMMARY) appendFileSync(e.GITHUB_STEP_SUMMARY, md + "\n");
console.log(`Report written to ${out} (${rows.length} rows read)`);
