import assert from "node:assert/strict";
import test from "node:test";
import data from "../../lib/localFood/journeys.json";
import { FOOD_PLACES } from "../../lib/localFood/finder";
import { VERIFIED_GEO } from "../../lib/localFood/verifiedGeo";
import { bearing, cumulative, metresBetween, pointAt, turn, type LngLat } from "../../lib/localFood/routeMath";

test("every pin belongs to a listed place, inside Da Nang and Hoi An", () => {
  const ids = new Set(FOOD_PLACES.map((p) => p.id));
  for (const [id, g] of Object.entries(VERIFIED_GEO)) {
    assert.ok(ids.has(id), id);
    assert.ok(g.lng > 107.98 && g.lng < 108.42 && g.lat > 15.78 && g.lat < 16.17, id);
  }
  assert.equal(FOOD_PLACES.length, 146);
  for (const p of FOOD_PLACES) {
    assert.deepEqual(p.geo, VERIFIED_GEO[p.id], p.id);
    if (p.addressCheck) assert.equal(p.geo, undefined, `${p.id} has an unsettled address, so no pin`);
  }
});

for (const t of data.trails) {
  const line = t.coords as LngLat[];
  const cum = cumulative(line);
  test(`${t.id}: stops are verified, in one city, and next to the route`, () => {
    t.stops.forEach((id, i) => {
      const p = FOOD_PLACES.find((x) => x.id === id)!;
      assert.equal(p.city, t.city);
      assert.ok(metresBetween([p.geo!.lng, p.geo!.lat], line[t.stopIndex[i]]) < 60, id);
    });
    assert.equal(t.stopIndex[0], 0);
    assert.equal(t.stopIndex.at(-1), line.length - 1);
  });
  test(`${t.id}: leg lengths match the drawn street geometry`, () => {
    t.legs.forEach((l, i) => assert.ok(Math.abs(cum[t.stopIndex[i + 1]] - cum[t.stopIndex[i]] - l.m) < 5, `leg ${i + 1}`));
  });
}

test("route maths", () => {
  const line: LngLat[] = [[108, 16], [108.001, 16], [108.001, 16.001]];
  const cum = cumulative(line);
  assert.deepEqual(pointAt(line, cum, -5), line[0]);
  assert.deepEqual(pointAt(line, cum, 1e9), line[2]);
  assert.ok(Math.abs(pointAt(line, cum, cum[1] / 2)[0] - 108.0005) < 1e-9);
  assert.equal(Math.round(bearing(line[0], line[1])), 90);
  assert.equal(Math.round(bearing(line[1], line[2])), 0);
  assert.equal(turn(350, 10), 20);
  assert.equal(turn(10, 350), -20);
});
