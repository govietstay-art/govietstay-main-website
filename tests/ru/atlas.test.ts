import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import type {
  CommunitySignals,
  DiscoveryFeedV1,
  PlacePoint,
} from "../../lib/discovery/types";
import { feed, productIds } from "../../lib/discovery/registry.generated";
import { community, checkGeo, status } from "../../lib/discovery/validate";
import { MAP_POINTS } from "../../lib/russia/map-points";
import { discoveryCatalog } from "../../lib/planner/discovery-catalog";
import { buildPlan } from "../../lib/planner/engine";
import type { PlannerRequest } from "../../lib/planner/contract";
test("one feed, all legacy points, five port IDs and no price fields", () => {
  assert.equal(feed.destinations.length, 15);
  assert.equal(
    feed.points.filter((p) => p.category === "cruise-port").length,
    5,
  );
  assert.equal(new Set(feed.points.map((p) => p.id)).size, feed.points.length);
  for (const p of MAP_POINTS)
    assert.equal(feed.points.filter((x) => x.slug === p.id).length, 1);
  const read = (name: string): DiscoveryFeedV1 =>
    JSON.parse(
      readFileSync("public/data/discovery/v1/" + name + ".json", "utf8"),
    );
  assert.deepEqual(read("feed"), feed);
  for (const d of feed.destinations)
    assert.deepEqual(
      read(d.id).points,
      feed.points.filter((p) => p.destination === d.id),
    );
  assert.doesNotMatch(
    JSON.stringify(feed),
    /"(price|net|supplier|commission|reviewRef|phone|email|token|username)":/i,
  );
});
test("reject bad geo, unpublished points and surface stale dates", () => {
  const p = feed.points[0];
  assert.throws(() => checkGeo({ ...p.geo!, ref: "" }, "2026-12-12"));
  for (const state of ["retired", "pending"])
    assert.throws(() =>
      status(
        {
          ...p,
          verification: { ...p.verification, status: state },
        } as PlacePoint,
        "2026-12-12",
      ),
    );
  assert.equal(status(p, "2027-12-12"), "stale");
});
test("reviewed summaries only, never raw handles, references, or expired signals", () => {
  const row: CommunitySignals = {
    pointId: "da-nang.dad",
    signals: [
      {
        platform: "threads",
        kind: "question",
        basis: "manual-public-view",
        text: { ru: "Где встретиться?" },
        strength: "low",
        window: { from: "2026-12-01", to: "2026-12-11" },
      },
    ],
    trendingTags: [],
    commonQuestions: [],
    photoHotspot: null,
    communityNotes: {},
    reviewedBy: "editor",
    reviewedAt: "2026-12-12",
    expiresAt: "2027-01-12",
  };
  const apply = (today = "2026-12-12") =>
    community([row], new Set([row.pointId]), today);
  assert.equal(apply().length, 1);
  assert.equal(apply("2027-02-01").length, 0);
  for (const ru of ["@user", "+84 123 456 789", "https://example.org"]) {
    row.signals[0].text.ru = ru;
    assert.throws(() => apply());
  }
});
test("planner uses resolved catalog IDs, never quotes or guesses ship windows", () => {
  const r: PlannerRequest = {
    destination: "phu-quoc",
    arrival: "2027-04-01",
    departure: "2027-04-04",
    adults: 2,
    childAges: [],
    interests: [],
    pace: "balanced",
    needsHotel: false,
    flightBooked: false,
    hotelBooked: false,
    transport: "undecided",
    language: "ru",
  };
  const plan = buildPlan(r, { catalog: discoveryCatalog(r) });
  assert.equal(Object.keys(productIds).length, 19);
  assert.ok(plan.days[0].items.length);
  assert.equal(plan.quote.enabled, false);
  assert.equal(plan.quote.totals, null);
  assert.ok(
    plan.days
      .flatMap((d) => d.items)
      .every((p) => Object.values(productIds).includes(p.productId)),
  );
  r.cruise = { date: "2027-04-02", allAboard: "18:00" };
  assert.deepEqual(discoveryCatalog(r).listProducts("phu-quoc"), []);
});
