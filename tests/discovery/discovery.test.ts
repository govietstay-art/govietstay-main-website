import { test } from "node:test";
import assert from "node:assert/strict";
import { adapterDestinations, adapterPoints } from "../../lib/discovery/adapter-189";
import { applyFilters, filtersToQuery, NO_FILTERS, queryToFilters } from "../../lib/discovery/filter";
import { canShowPractical, freshness } from "../../lib/discovery/freshness";
import { mapLinksFor } from "../../lib/discovery/links";
import { norm } from "../../lib/discovery/l10n";
import { cruiseWindow, matchesPreset, PRESET_ORDER } from "../../lib/discovery/presets";
import { ATLAS_ANCHORS } from "../../components/discovery/anchors";

const pts = adapterPoints();
const dests = adapterDestinations();
const NOW = Date.parse("2026-12-13");

test("norm folds diacritics, yo and punctuation", () => {
  assert.equal(norm("Đà Nẵng"), "da nang");
  assert.equal(norm("Фукуок!"), "фукуок");
  assert.equal(norm("Берёза"), "береза");
});

test("map links: coordinates only when verified, else name search, never a guess", () => {
  const dad = pts.find((p) => p.id === "da-nang.dad")!;
  assert.match(mapLinksFor(dad, "ru")[0].href, /pt=108\.198997,16\.0439/);
  const marble = pts.find((p) => p.id === "da-nang.marble")!;
  assert.equal(marble.geo, null);
  assert.match(mapLinksFor(marble, "en")[0].href, /query=Marble/);
  assert.equal(mapLinksFor({ geo: null, mapQuery: null, title: {} }, "en").length, 0);
  // area precision never pins a door
  const area = { ...marble, geo: { lat: 1, lon: 2, precision: "area" as const, source: "official" as const, ref: "x", verifiedAt: "2026-12-01" } };
  assert.doesNotMatch(mapLinksFor(area, "en")[0].href, /1,2/);
});

test("freshness is evaluated at runtime and hides stale safety facts", () => {
  const emergency = pts.find((p) => p.category === "emergency")!;
  assert.equal(freshness(emergency, Date.parse("2026-12-13")), "fresh");
  assert.equal(freshness(emergency, Date.parse("2027-06-01")), "stale");
  assert.equal(canShowPractical(emergency, Date.parse("2027-06-01")), false);
  const sight = pts.find((p) => p.category === "attraction")!;
  assert.equal(canShowPractical(sight, Date.parse("2027-04-01")), true);
  assert.equal(freshness({ verification: { ...sight.verification, status: "pending" } }, NOW), "hidden");
});

test("presets and filters", () => {
  assert.ok(PRESET_ORDER.length === 9);
  const arrival = applyFilters(pts, dests, { ...NO_FILTERS, preset: "arrival" }, "ru", NOW);
  assert.ok(arrival.length >= 5 && arrival.every((p) => matchesPreset(p, "arrival")));
  const help = applyFilters(pts, dests, { ...NO_FILTERS, preset: "help-now" }, "ru", NOW);
  assert.equal(help[0].emergencyRelevance, "critical");
  // unknown rainy/family never qualifies
  assert.equal(applyFilters(pts, dests, { ...NO_FILTERS, preset: "rainy-day" }, "ru", NOW).length, 0);
  // alias-free search by title and destination name, any language
  assert.ok(applyFilters(pts, dests, { ...NO_FILTERS, q: "дананг" }, "ru", NOW).length > 3);
  // a locale without reviewed text shows nothing rather than machine text
  assert.equal(applyFilters(pts, dests, NO_FILTERS, "zh-Hant", NOW).length, 0);
});

test("cruise window uses real ship times with a safety buffer", () => {
  assert.deepEqual(cruiseWindow("08:00", "17:00"), { ashoreMinutes: 540, usableMinutes: 480 });
  assert.equal(cruiseWindow("17:00", "08:00"), null);
  assert.equal(cruiseWindow("25:00", "26:00"), null);
  assert.equal(cruiseWindow("", "17:00"), null);
});

test("URL state: unknown values are dropped", () => {
  const { filters, view } = queryToFilters("?d=evil&need=arrival&cat=beach&q=abc&view=map", ["da-nang"], PRESET_ORDER, ["beach"]);
  assert.equal(filters.destination, null);
  assert.equal(filters.preset, "arrival");
  assert.equal(view, "map");
  assert.equal(filtersToQuery({ ...NO_FILTERS, destination: "da-nang" }, "list"), "?d=da-nang");
});

test("atlas anchors exist for known destinations and stay inside the drawing", () => {
  for (const d of dests) assert.ok(ATLAS_ANCHORS[d.id as string], d.id as string);
  for (const [id, a] of Object.entries(ATLAS_ANCHORS)) assert.ok(a.x > 20 && a.x < 490 && a.y > 50 && a.y < 870, id);
});

test("adapter invents no coordinates: only airports carry geo", () => {
  for (const p of pts) if (p.geo) assert.equal(p.category, "transport-hub");
});

import { destinationJsonLd, isIndexable, MIN_INDEXABLE_POINTS } from "../../lib/discovery/pages";
import { discoveryMapSitemap } from "../../lib/discovery/sitemap";

test("destination pages: gate of 5 verified points, JSON-LD from verified fields only", () => {
  assert.equal(MIN_INDEXABLE_POINTS, 5);
  const ok = dests.filter((d) => isIndexable(d, pts, "ru", NOW));
  assert.deepEqual(ok.map((d) => d.id), ["da-nang"]);
  assert.equal(isIndexable(ok[0], pts, "ru", Date.parse("2028-01-01")), false); // stale points do not count
  assert.equal(isIndexable(ok[0], pts, "en", NOW), false); // no reviewed English text
  const sm = discoveryMapSitemap("https://x.test");
  assert.ok(sm.every((e) => !/\/(hoi-an|hue|nha-trang|saigon|phu-quoc)$/.test(e.url)));
  const ld = destinationJsonLd({ url: "https://x.test/ru/map/da-nang", name: "n", lang: "ru", dest: ok[0], points: pts.filter((p) => p.destination === "da-nang"), pointName: (p) => p.slug, pointText: () => undefined, modified: "2026-12-12" });
  const json = JSON.stringify(ld);
  assert.doesNotMatch(json, /price|offers|aggregateRating|review/i);
  assert.match(json, /"latitude":16\.0439/); // sourced airport geo only
  assert.equal((json.match(/GeoCoordinates/g) ?? []).length, 1);
});
