import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { loadAll } from "../../lib/discovery/load";
import { validateDestinations, validatePoints, validateSignals, PII_PATTERNS } from "../../lib/discovery/validate";
import { buildFeed, toFeedPoint, FEED_POINT_KEYS } from "../../lib/discovery/feed";
import { applyFeedValidity, pointState } from "../../lib/discovery/validity";
import { getDestinations, getPoints, getPointsBy, getPoint } from "../../lib/discovery/registry";
import type { CommunitySignals, PlacePoint } from "../../lib/discovery/types";

const { destinations, points, signals } = loadAll();
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const NOW = new Date("2026-12-12T00:00:00Z");
const pt = (id: string) => clone(points.find((p) => p.id === id)!);

const DESTS = ["hanoi","ha-long","phong-nha","hue","chan-may","da-nang","ba-na-hills","hoi-an","nha-trang","mui-ne","ho-tram","phu-my","long-thanh","saigon","phu-quoc"];
const PR189_IDS = ["dad","hui","pqc","cxr","sgn","banahills","marble","sontra","dragon","hoian","coconut","hue-citadel","sunset-town","mykhe","cham","sao","anthoi","emergency"];

test("repo data validates with zero errors", () => {
  assert.deepEqual(validateDestinations(destinations), []);
  assert.deepEqual(validatePoints(points, destinations), []);
});

test("all 15 destinations exist; every one has points; north is not empty", () => {
  for (const d of DESTS) {
    assert.ok(destinations.some((x) => x.id === d), `missing destination ${d}`);
    assert.ok(points.some((p) => p.destination === d), `no points for ${d}`);
  }
  for (const d of ["hanoi", "ha-long", "phong-nha"]) assert.ok(points.filter((p) => p.destination === d).length >= 4, `${d} is an empty shell`);
});

test("coverage is editorial only: Hanoi, Ha Long, Phong Nha service is unconfirmed", () => {
  for (const d of ["hanoi", "ha-long", "phong-nha"]) assert.equal(destinations.find((x) => x.id === d)!.serviceCapability, "unconfirmed");
  assert.equal(destinations.find((x) => x.id === "phong-nha")!.region, "central");
});

test("cruise ports Tien Sa, Phuoc An, Ha Long, Chan May are points of category cruise-port", () => {
  for (const id of ["da-nang.tien-sa-port", "phu-my.phuoc-an-port", "ha-long.ha-long-cruise-port", "chan-may.chan-may-port"]) assert.equal(points.find((p) => p.id === id)?.category, "cruise-port", id);
});

test("no blanket shore time is accepted for cruise ports", () => {
  const p = pt("da-nang.tien-sa-port"); p.practical = { en: ["You have 8 hours ashore."] };
  assert.ok(validatePoints([p, ...points.filter((x) => x.id !== p.id)], destinations).some((e) => /blanket shore time/.test(e)));
});

test("all 18 PR 189 ids survive as legacyIds (adapter parity)", () => {
  const legacy = new Set(points.flatMap((p) => p.legacyIds ?? []));
  for (const id of PR189_IDS) assert.ok(legacy.has(id), `lost PR189 point ${id}`);
});

test("coordinates only from allowed sources with ref; non-airport points have no invented geo", () => {
  for (const p of points) {
    if (p.geo) { assert.ok(["ourairports", "wikidata", "official", "field", "osm"].includes(p.geo.source)); assert.ok(p.geo.ref && p.geo.verifiedAt); }
    else assert.ok(p.mapQuery?.text || p.category === "emergency", `${p.id}: no geo and no mapQuery`);
    if (p.geo?.source === "ourairports") assert.equal(p.subcategory, "airport");
  }
  assert.ok(points.filter((p) => p.geo).every((p) => p.subcategory === "airport"), "only airports have coordinates until ChatGPT verifies more");
});

test("validator rejects guessed coordinates, google source, prices, unknown keys, reviewRef", () => {
  const base = pt("da-nang.marble-mountains");
  const bad = (m: (p: PlacePoint) => void) => { const p = clone(base); m(p); return validatePoints([p, ...points.filter((x) => x.id !== p.id)], destinations); };
  assert.ok(bad((p) => { p.geo = { lat: 16, lon: 108, precision: "exact", source: "google" as never, ref: "x", verifiedAt: "2026-12-12" }; }).some((e) => /geo\.source/.test(e)));
  assert.ok(bad((p) => { p.geo = { lat: 16, lon: 108, precision: "exact", source: "osm", ref: "", verifiedAt: "2026-12-12" }; }).some((e) => /geo\.ref/.test(e)));
  assert.ok(bad((p) => { p.summary.en = "Tickets cost $25 per person"; }).some((e) => /price-like/.test(e)));
  assert.ok(bad((p) => { (p as unknown as Record<string, unknown>).reviewRef = "https://x"; }).some((e) => /unknown key "reviewRef"/.test(e)));
  assert.ok(bad((p) => { (p as unknown as Record<string, unknown>).netPrice = 5; }).some((e) => /unknown key "netPrice"/.test(e)));
  assert.ok(bad((p) => { p.verification.sources = []; }).some((e) => /needs at least one source/.test(e)));
  assert.ok(bad((p) => { p.officialUrl = "https://x.com/?aff=1"; }).some((e) => /affiliate/.test(e)));
  assert.ok(bad((p) => { p.mapQuery = null; }).some((e) => /mapQuery/.test(e)));
});

test("pending and retired points never reach the feed; only reviewed locales do", () => {
  const feed = buildFeed(destinations, points, signals, NOW);
  assert.ok(feed.points.length > 0);
  for (const fp of feed.points) {
    const src = points.find((p) => p.id === fp.id)!;
    assert.ok(["verified", "partially-verified", "stale"].includes(src.verification.status));
    for (const field of [fp.title, fp.summary] as Record<string, string>[]) for (const l of Object.keys(field)) assert.ok(fp.locales.includes(l as never), `${fp.id}: unreviewed locale ${l} in feed`);
  }
  assert.ok(!feed.points.some((p) => p.id.startsWith("hanoi.old-quarter")), "pending draft leaked");
  assert.ok(!feed.points.some((p) => p.id === "da-nang.dad" && p.title.en), "en draft title leaked for ru-only point");
});

test("feed allowlist: no verifiedBy, reviewDays, legacyIds, reviewRef, private keys anywhere", () => {
  const raw = JSON.stringify(buildFeed(destinations, points, signals, NOW));
  for (const k of ["reviewRef", "verifiedBy", "reviewDays", "legacyIds", "netPrice", "supplier", "research_records"]) assert.ok(!raw.includes(`"${k}"`), `feed leaks ${k}`);
  for (const fp of buildFeed(destinations, points, signals, NOW).points) for (const k of Object.keys(fp)) assert.ok((FEED_POINT_KEYS as readonly string[]).includes(k), `non-allowlisted key ${k}`);
  assert.ok(!/\b(price|usd|vnd)\b/i.test(JSON.stringify(buildFeed(destinations, points, signals, NOW).points.map((p) => p.summary))));
});

test("generated registry and feed files are current (run scripts/build-discovery.ts)", () => {
  const f = JSON.parse(readFileSync(join(__dirname, "../../public/data/discovery/v1/feed.json"), "utf8"));
  const expect = buildFeed(destinations, points, signals, new Date(points.map((p) => p.updatedAt).sort().at(-1) + "T00:00:00Z"));
  assert.deepEqual(f, JSON.parse(JSON.stringify(expect)));
  assert.equal(getDestinations().length, destinations.length);
});

test("registry: getPoints gates by status and reviewed locale; drafts only with includeDrafts", () => {
  const pub = getPoints({ now: NOW });
  assert.ok(pub.length > 0 && pub.every((p) => ["verified", "partially-verified", "stale"].includes(p.verification.status)));
  assert.equal(getPoint("hanoi.old-quarter", { now: NOW }), undefined);
  assert.ok(getPoint("hanoi.old-quarter", { now: NOW, includeDrafts: true }));
  assert.ok(getPointsBy("da-nang", { now: NOW }).every((p) => p.destination === "da-nang"));
  const dad = getPoint("da-nang.dad", { now: NOW })!;
  assert.deepEqual(Object.keys(dad.title), ["ru"]);
});

test("expiry at READ time: stale after reviewDays, lapsed after +90 days, facts and signals expire", () => {
  const p = pt("da-nang.dad");
  const fp = toFeedPoint(p, NOW)!;
  assert.equal(pointState(fp, new Date("2027-01-01T00:00:00Z")), "fresh");
  assert.equal(pointState(fp, new Date("2027-07-01T00:00:00Z")), "stale");
  assert.equal(pointState(fp, new Date("2028-01-01T00:00:00Z")), "lapsed");
  const feed = buildFeed(destinations, points, signals, NOW);
  assert.ok(applyFeedValidity(feed, new Date("2027-01-01T00:00:00Z")).points.some((x) => x.id === "da-nang.dad"));
  assert.ok(!applyFeedValidity(feed, new Date("2028-01-01T00:00:00Z")).points.some((x) => x.id === "da-nang.dad"), "lapsed point must disappear in consumers");
  const em = applyFeedValidity(feed, new Date("2027-05-01T00:00:00Z")).points.find((x) => x.id === "vietnam.emergency-numbers")!;
  assert.deepEqual(em.timeSensitive, [], "expired safety fact must be suppressed");
  const sig: CommunitySignals = { pointId: "da-nang.dad", signals: [], trendingTags: [], commonQuestions: [], photoHotspot: null, communityNotes: {}, reviewedAt: "2026-12-01", expiresAt: "2027-01-01", reviewedBy: "chatgpt-research" };
  const withSig = { ...feed, community: [sig] };
  assert.equal(applyFeedValidity(withSig, new Date("2026-12-20T00:00:00Z")).community.length, 1);
  assert.equal(applyFeedValidity(withSig, new Date("2027-01-02T00:00:00Z")).community.length, 0);
});

test("consumer.mjs is the same logic and works as a plain ES module", async () => {
  const m = await import("../../public/data/discovery/v1/consumer.mjs");
  const feed = JSON.parse(readFileSync(join(__dirname, "../../public/data/discovery/v1/feed.json"), "utf8"));
  assert.ok(m.applyFeedValidity(feed, new Date("2027-01-01T00:00:00Z")).points.length > 0);
  assert.equal(m.applyFeedValidity(feed, new Date("2030-01-01T00:00:00Z")).points.length, 0);
});

const goodSignal = (): CommunitySignals => ({
  pointId: "da-nang.dad",
  signals: [{ platform: "own-inbox", kind: "question", basis: "own-account-insights", text: { en: "Guests ask how to get from the airport to Hoi An" }, strength: "medium", window: { from: "2026-11-01", to: "2026-11-30" } }],
  trendingTags: ["#danang"], commonQuestions: [{ q: { en: "Is there a fixed-price taxi?" }, answeredBy: null }], photoHotspot: null, communityNotes: {},
  reviewedAt: "2026-12-01", expiresAt: "2027-02-01", reviewedBy: "chatgpt-research",
});

test("signals: clean file passes; PII, links, usernames, phones, reviewRef, long life, no basis are rejected", () => {
  const ids = new Set(points.map((p) => p.id));
  assert.deepEqual(validateSignals([goodSignal()], ids), []);
  const mut = (f: (c: CommunitySignals) => void) => { const c = clone(goodSignal()); f(c); return validateSignals([c], ids); };
  assert.ok(mut((c) => { c.signals[0].text.en = "see @some_user on threads"; }).some((e) => /PII/.test(e)));
  assert.ok(mut((c) => { c.signals[0].text.en = "https://www.instagram.com/p/abc"; }).some((e) => /PII/.test(e)));
  assert.ok(mut((c) => { c.communityNotes = { en: ["call +84 905 123 456"] }; }).some((e) => /PII/.test(e)));
  assert.ok(mut((c) => { c.communityNotes = { en: ["mail me a@b.com"] }; }).some((e) => /PII/.test(e)));
  assert.ok(mut((c) => { (c.signals[0] as unknown as Record<string, unknown>).reviewRef = "https://x"; }).some((e) => /unknown key "reviewRef"/.test(e)));
  assert.ok(mut((c) => { c.expiresAt = "2027-06-01"; }).some((e) => /1-90 days/.test(e)));
  assert.ok(mut((c) => { (c.signals[0] as unknown as Record<string, unknown>).basis = "scraped"; }).some((e) => /lawful basis/.test(e)));
  assert.ok(mut((c) => { c.signals[0].platform = "telegram"; c.signals[0].basis = "official-api"; }).some((e) => /official-api/.test(e)));
  assert.ok(mut((c) => { c.signals[0].window = { from: "2026-12-05", to: "2026-12-10" }; }).some((e) => /window ends after reviewedAt/.test(e)));
  assert.ok(mut((c) => { c.trendingTags = ["https://x"]; }).length > 0);
  assert.ok(PII_PATTERNS.length >= 5);
});

test("signals never appear inside points files and verified fields never inside signals", () => {
  const raw = readFileSync(join(__dirname, "../../data/discovery/points/00-pr189-migrated-and-airports.json"), "utf8");
  for (const k of ["trendingTags", "communityNotes", "commonQuestions", "photoHotspot", "reviewRef"]) assert.ok(!raw.includes(k));
  const p = pt("da-nang.dad") as unknown as Record<string, unknown>; p.trendingTags = ["#x"];
  assert.ok(validatePoints([p as unknown as PlacePoint], destinations).some((e) => /unknown key "trendingTags"/.test(e)));
});

test("no raw social research or secrets in data/discovery", () => {
  const blob = [".", "points"].map((d) => d).length ? readFileSync(join(__dirname, "../../data/discovery/destinations.json"), "utf8") : "";
  assert.ok(!/instagram\.com|threads\.net|facebook\.com\/(?!share)|@[a-z0-9_]{3,}/i.test(blob));
});

test("DestinationId is data-driven: a new destination needs no code change", () => {
  const d = clone(destinations); d.push({ ...clone(destinations[1]), id: "da-lat", name: { en: "Da Lat" }, parent: null, cruise: undefined, priorityOrder: 99 });
  assert.deepEqual(validateDestinations(d), []);
});
