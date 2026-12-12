#!/usr/bin/env node
// Daily search-data sync runner. Reuses the EXISTING Admin sync routes (no new API, no schema change).
// Auth: a dedicated non-owner staff account (role admin) logs in via Supabase Auth; only env secrets are read.
// Required env: APP_URL, SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SEO_BOT_EMAIL, SEO_BOT_PASSWORD
// Optional: SYNC_DAYS (default 14), DRY_RUN=1 (login + status only, no sync), GITHUB_STEP_SUMMARY
import { appendFileSync } from "node:fs";
import { MAX_LAG } from "./lib/thresholds.mjs";

const env = (k, d) => process.env[k] ?? d;
const need = ["APP_URL", "SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "SEO_BOT_EMAIL", "SEO_BOT_PASSWORD"];
const missing = need.filter((k) => !env(k));
if (missing.length) { console.error(`Missing env: ${missing.join(", ")}`); process.exit(2); }
const APP = env("APP_URL").replace(/\/$/, ""), SB = env("SUPABASE_URL").replace(/\/$/, ""), KEY = env("SUPABASE_PUBLISHABLE_KEY");
const DAYS = Math.min(Math.max(Number(env("SYNC_DAYS", "14")) || 14, 7), 30);
const DRY = env("DRY_RUN") === "1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lines = [];
const log = (s) => { console.log(s); lines.push(s); };

async function login() {
  const r = await fetch(`${SB}/auth/v1/token?grant_type=password`, { method: "POST",
    headers: { apikey: KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email: env("SEO_BOT_EMAIL"), password: env("SEO_BOT_PASSWORD") }) });
  const b = await r.json().catch(() => ({}));
  if (!r.ok || !b.access_token) throw new Error(`Login failed (HTTP ${r.status})`); // never print body
  console.log(`::add-mask::${b.access_token}`);
  return b.access_token;
}
const rest = async (jwt, path) => {
  const r = await fetch(`${SB}/rest/v1/${path}`, { headers: { apikey: KEY, Authorization: `Bearer ${jwt}` } });
  if (!r.ok) throw new Error(`REST ${path.split("?")[0]} HTTP ${r.status}`);
  return r.json();
};

async function withRetry(label, fn, attempts = 3) {
  let last;
  for (let i = 1; i <= attempts; i++) {
    try { return await fn(); } catch (e) {
      last = e; console.log(`- ${label}: attempt ${i}/${attempts} failed: ${String(e.message).slice(0, 200)}`);
      if (e.fatal) break; // 4xx auth/permission errors are not retried
      if (i < attempts) await sleep(5000 * 3 ** (i - 1)); // 5s, 15s
    }
  }
  throw last;
}

async function callSync(jwt, path) {
  const r = await fetch(`${APP}${path}`, { method: "POST", headers: { Authorization: `Bearer ${jwt}`, "Content-Type": "application/json" },
    body: JSON.stringify({ days: DAYS }), signal: AbortSignal.timeout(280000) });
  const b = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(`HTTP ${r.status}: ${String(b.error || "").slice(0, 200)}`); e.fatal = r.status >= 400 && r.status < 500; e.busy = r.status === 409; throw e; }
  return b;
}

// Skip if the same provider already has a recent 'running' row (prevents overlapping/duplicate runs).
async function isRunning(jwt, table) {
  const since = new Date(Date.now() - 30 * 60000).toISOString();
  const rows = await rest(jwt, `${table}?select=id&status=eq.running&started_at=gte.${since}&limit=1`);
  return rows.length > 0;
}

async function newest(jwt, table) {
  const rows = await rest(jwt, `${table}?select=date&order=date.desc&limit=1`);
  return rows[0]?.date ?? null;
}
const lag = (d) => (d ? Math.floor((Date.now() - Date.parse(`${d}T00:00:00Z`)) / 86400000) : null);

const providers = [
  { name: "Google Search Console", route: "/api/admin/search-console/sync", runs: "search_console_sync_runs", daily: "search_console_daily", max: MAX_LAG.google },
  { name: "Yandex Webmaster", route: "/api/admin/yandex/sync", runs: "yandex_sync_runs", daily: "yandex_webmaster_daily", max: MAX_LAG.yandex },
];

let failed = false;
try {
  const jwt = await withRetry("login", login);
  log(`## Search sync ${new Date().toISOString()} (window ${DAYS}d${DRY ? ", DRY RUN" : ""})`);
  log("| Provider | Result | Rows | Newest data | Lag (d) | Threshold |\n|---|---|---|---|---|---|");
  for (const p of providers) {
    let result = "skipped", rows = "—";
    try {
      if (await isRunning(jwt, p.runs)) result = "skipped (run in progress)";
      else if (DRY) result = "dry-run";
      else {
        const b = await withRetry(p.name, () => callSync(jwt, p.route));
        result = b.waiting ? `waiting (${String(b.warning || "").slice(0, 80)})` : "ok";
        rows = String(b.rows_upserted ?? ((b.webmaster_rows ?? 0) + (b.query_rows ?? 0)));
      }
    } catch (e) { if (e.busy) result = "skipped (run in progress, 409)"; else { result = `FAILED: ${String(e.message).slice(0, 120)}`; failed = true; } }
    let n = null; try { n = await newest(jwt, p.daily); } catch { /* reported as stale below */ }
    const l = lag(n); const stale = l === null || l > p.max;
    if (stale && !DRY) failed = true;
    log(`| ${p.name} | ${result} | ${rows} | ${n ?? "—"} | ${l ?? "—"}${stale ? " ⚠️" : ""} | ≤ ${p.max} |`);
  }
} catch (e) { log(`FATAL: ${String(e.message).slice(0, 200)}`); failed = true; }

if (env("GITHUB_STEP_SUMMARY")) appendFileSync(env("GITHUB_STEP_SUMMARY"), lines.join("\n") + "\n");
process.exit(failed ? 1 : 0);
