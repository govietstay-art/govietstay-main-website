// Pure SEO-opportunity computation over daily search rows (any engine, any language).
// row: { date:'YYYY-MM-DD', query, page, clicks, impressions, position }
const day = 86400000;
const t = (d) => Date.parse(`${d}T00:00:00Z`);

function agg(rows, key) {
  const m = new Map();
  for (const r of rows) {
    const k = r[key]; if (!k) continue;
    const a = m.get(k) || { key: k, clicks: 0, impressions: 0, posW: 0 };
    const imp = Number(r.impressions) || 0;
    a.clicks += Number(r.clicks) || 0; a.impressions += imp; a.posW += (Number(r.position) || 0) * imp;
    m.set(k, a);
  }
  return [...m.values()].map((a) => ({ key: a.key, clicks: a.clicks, impressions: a.impressions,
    ctr: a.impressions ? a.clicks / a.impressions : 0, position: a.impressions ? a.posW / a.impressions : null }));
}

export function computeOpportunities(rows, { endDate, windowDays = 28, minImpr = 20, limit = 50 } = {}) {
  const end = t(endDate);
  const curFrom = end - (windowDays - 1) * day, prevFrom = curFrom - windowDays * day;
  const cur = rows.filter((r) => t(r.date) >= curFrom && t(r.date) <= end);
  const prev = rows.filter((r) => t(r.date) >= prevFrom && t(r.date) < curFrom);
  // Period completeness: never call growth/decline when a window has missing days.
  const dates = (rs) => new Set(rs.map((r) => r.date)).size;
  const curDays = dates(cur), prevDays = dates(prev);
  const complete = curDays >= windowDays * 0.9 && prevDays >= windowDays * 0.9;
  const warnings = complete ? [] : [`Incomplete period: current ${curDays}/${windowDays} days, previous ${prevDays}/${windowDays} days with data. Trend sections suppressed.`];
  const top = (a) => a.sort((x, y) => y.impressions - x.impressions).slice(0, limit);

  const q = agg(cur, "query"), qPrev = new Map(agg(prev, "query").map((x) => [x.key, x]));
  const p = agg(cur, "page"), pPrev = new Map(agg(prev, "page").map((x) => [x.key, x]));

  return {
    window: { from: new Date(curFrom).toISOString().slice(0, 10), to: endDate, windowDays, curDays, prevDays, complete },
    warnings,
    // many impressions, near-zero CTR, already ranking on page 1-2
    lowCtr: top(q.filter((x) => x.impressions >= minImpr && x.position != null && x.position <= 12 && x.ctr < 0.02)),
    // page 1 bottom to page 3: small push can win clicks
    position9to30: top(q.filter((x) => x.impressions >= minImpr && x.position != null && x.position >= 9 && x.position <= 30)),
    // queries with impressions now and none in the previous window
    newQueries: !complete ? [] : top(q.filter((x) => x.impressions >= Math.max(5, minImpr / 4) && !qPrev.has(x.key))),
    // pages losing >=30% impressions or clicks vs previous window
    // pages that had impressions before and have NONE now (only meaningful on complete periods)
    lostPages: !complete ? [] : top([...pPrev.values()].filter((x) => x.impressions >= minImpr && !p.some((c) => c.key === x.key))
      .map((x) => ({ key: x.key, clicks: 0, impressions: 0, prevClicks: x.clicks, prevImpressions: x.impressions, deltaImpressionsPct: -100 }))),
    decliningPages: !complete ? [] : top(p.map((x) => ({ ...x, prev: pPrev.get(x.key) })).filter((x) => x.prev && x.prev.impressions >= minImpr
      && (x.impressions <= x.prev.impressions * 0.7 || (x.prev.clicks >= 3 && x.clicks <= x.prev.clicks * 0.7)))
      .map((x) => ({ key: x.key, clicks: x.clicks, impressions: x.impressions, prevClicks: x.prev.clicks, prevImpressions: x.prev.impressions,
        deltaImpressionsPct: Math.round((x.impressions / x.prev.impressions - 1) * 100) }))),
    // demand without a landing page of its own: query shown on pages whose path language differs from the query script is a separate check; here: high impressions, zero clicks
    demandNoClicks: top(q.filter((x) => x.impressions >= minImpr * 2 && x.clicks === 0)),
  };
}

export function toMarkdown(res, title = "SEO opportunities") {
  const tbl = (rows, cols) => rows.length
    ? ["| " + cols.map((c) => c[0]).join(" | ") + " |", "|" + cols.map(() => "---").join("|") + "|",
      ...rows.slice(0, 20).map((r) => "| " + cols.map((c) => c[1](r)).join(" | ") + " |")].join("\n") : "_none_";
  const f = (n) => (n == null ? "—" : Number(n).toFixed(1));
  const std = [["Query", (r) => String(r.key).replace(/\|/g, "/")], ["Impr", (r) => r.impressions], ["Clicks", (r) => r.clicks],
    ["CTR %", (r) => (r.ctr * 100).toFixed(2)], ["Pos", (r) => f(r.position)]];
  return [`# ${title}`, `Window ${res.window.from} → ${res.window.to} (${res.window.windowDays} days)`,
    "## Low CTR (pos ≤ 12, CTR < 2%)", tbl(res.lowCtr, std),
    "## Positions 9–30", tbl(res.position9to30, std),
    "## New queries", tbl(res.newQueries, std),
    ...(res.warnings.length ? ["> ⚠️ " + res.warnings.join(" ")] : []),
    "## Pages that lost ALL impressions", tbl(res.lostPages, [["Page", (r) => r.key], ["Prev impr", (r) => r.prevImpressions], ["Prev clicks", (r) => r.prevClicks]]),
    "## Declining pages", tbl(res.decliningPages, [["Page", (r) => r.key], ["Impr", (r) => r.impressions], ["Prev impr", (r) => r.prevImpressions],
      ["Δ%", (r) => r.deltaImpressionsPct], ["Clicks", (r) => r.clicks], ["Prev clicks", (r) => r.prevClicks]]),
    "## Demand without clicks", tbl(res.demandNoClicks, std)].join("\n\n");
}
