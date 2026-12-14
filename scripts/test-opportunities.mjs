import assert from "node:assert/strict";
import { computeOpportunities } from "./lib/opportunities.mjs";
const d = (n) => new Date(Date.parse("2026-12-05T00:00:00Z") - n * 86400000).toISOString().slice(0, 10);
const rows = [
  { date: d(1), query: "low ctr", page: "/a", clicks: 0, impressions: 100, position: 5 },
  { date: d(2), query: "p15", page: "/b", clicks: 1, impressions: 60, position: 15 },
  { date: d(3), query: "new q", page: "/c", clicks: 0, impressions: 10, position: 20 },
  { date: d(1), query: "old q", page: "/d", clicks: 5, impressions: 100, position: 3 },
  { date: d(40), query: "old q", page: "/d", clicks: 9, impressions: 300, position: 3 },
  { date: d(40), query: "gone", page: "/e", clicks: 1, impressions: 50, position: 4 },
];
for (let i = 0; i < 56; i++) rows.push({ date: d(i), query: "filler", page: "/filler", clicks: 0, impressions: 1, position: 50 }); // complete periods
const r = computeOpportunities(rows, { endDate: d(0), windowDays: 28, minImpr: 20 });
assert.deepEqual(r.lowCtr.map((x) => x.key), ["low ctr"]);
assert.ok(r.position9to30.some((x) => x.key === "p15"));
assert.ok(r.newQueries.some((x) => x.key === "new q") && !r.newQueries.some((x) => x.key === "old q"));
assert.deepEqual(r.decliningPages.map((x) => x.key), ["/d"]);
assert.equal(r.decliningPages[0].deltaImpressionsPct, -67);
assert.ok(r.demandNoClicks.some((x) => x.key === "low ctr"));
assert.deepEqual(r.lostPages.map((x) => x.key), ["/e"]);
const full = []; for (let i = 0; i < 56; i++) full.push({ date: d(i), query: "q", page: "/z", clicks: 1, impressions: 10, position: 5 });
assert.equal(computeOpportunities(full, { endDate: d(0) }).window.complete, true);
const gap = computeOpportunities(rows.filter((x) => x.query !== "filler"), { endDate: d(0) }); // only 5 distinct dates
assert.equal(gap.window.complete, false); assert.equal(gap.decliningPages.length, 0); assert.equal(gap.lostPages.length, 0);
console.log("opportunities: all assertions passed");
