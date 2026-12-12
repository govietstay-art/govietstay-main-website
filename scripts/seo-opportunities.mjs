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
const out = e.OUT_DIR || "seo-report"; mkdirSync(out, { recursive: true });
const md = toMarkdown(res, `SEO opportunities (Google Search Console, data to ${endDate})`);
writeFileSync(`${out}/seo-opportunities.md`, md); writeFileSync(`${out}/seo-opportunities.json`, JSON.stringify(res, null, 2));
if (e.GITHUB_STEP_SUMMARY) appendFileSync(e.GITHUB_STEP_SUMMARY, md + "\n");
console.log(`Report written to ${out} (${rows.length} rows read)`);
