import test from "node:test";
import assert from "node:assert/strict";
import {
  matchingTimes,
  programmes,
  plannerSelection,
  programmeFilters,
} from "../../lib/planner/programmes";
import { discoveryCatalog } from "../../lib/planner/discovery-catalog";
import { buildPlan } from "../../lib/planner/engine";
import type { PlannerRequest } from "../../lib/planner/contract";
const r: PlannerRequest = {
  destination: "phu-quoc",
  arrival: "2027-03-10",
  departure: "2027-03-13",
  adults: 2,
  childAges: [],
  interests: [],
  pace: "active",
  needsHotel: false,
  flightBooked: false,
  hotelBooked: false,
  transport: "undecided",
  language: "ru",
};
test("only complete programme windows qualify, never transfers", () => {
  for (const text of [
    "Трансфер 11:00–11:30",
    "Начало 09:30",
    "12:90–14:30",
    "15:00–10:00",
    "08:00–08:00",
  ])
    assert.deepEqual(programmes(text), []);
  assert.ok(
    !discoveryCatalog(r)
      .listProducts(r.destination)
      .some((p) => ["pq-11", "pq-12"].includes(p.slug)),
  );
});
test("time limit and start must match the same variant", () => {
  const p = plannerSelection("pq-16")[0];
  assert.equal(matchingTimes(p, "morning", 5).length, 0);
  assert.equal(matchingTimes(p, "afternoon", 5)[0].text, "14:00–19:00");
  assert.equal(
    discoveryCatalog(r, {
      ids: [p.id],
      ...programmeFilters("afternoon", "5"),
    }).listProducts(r.destination)[0].durationHours,
    5,
  );
});
test("selection rejects mixed destinations, duplicates, bad ids and incomplete schedules", () => {
  for (const x of [
    "pq-01,pq-01",
    "pq-01,ba-na-hills",
    "pq-11",
    "pq-12",
    "pq-01,unknown",
    "pq-01,pq-02,pq-03,pq-04",
    "",
  ])
    assert.deepEqual(plannerSelection(x), []);
});
test("one sunset per full day with no invented price or child and ship schedule", () => {
  const make = (req: PlannerRequest) =>
    buildPlan(req, {
      catalog: discoveryCatalog(req, {
        ids: ["pq-03", "pq-04"],
        hours: 5,
        part: "evening",
      }),
      oneProgrammePerDay: true,
    });
  const p = make(r);
  assert.deepEqual(
    p.days.map((d) => [d.date, d.items.map((i) => i.slug)]),
    [
      ["2027-03-11", ["pq-03"]],
      ["2027-03-12", ["pq-04"]],
    ],
  );
  assert.equal(p.quote.enabled, false);
  assert.equal(p.quote.totals, null);
  assert.equal(make({ ...r, departure: "2027-03-11" }).days.length, 0);
  assert.equal(make({ ...r, childAges: [6] }).days.length, 0);
  assert.equal(
    make({ ...r, cruise: { date: "2027-03-11", allAboard: "17:00" } }).days
      .length,
    0,
  );
});
