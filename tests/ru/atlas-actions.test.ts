import assert from "node:assert/strict";
import { test } from "node:test";
import {
  atlasClusters,
  directionsFor,
} from "../../lib/discovery/atlas-actions";
import { feed } from "../../lib/discovery/registry.generated";

test("each destination can be reached from exactly one national map label", () => {
  const ids = atlasClusters.flatMap((group) => group.ids);
  assert.deepEqual(ids.sort(), feed.destinations.map((d) => d.id).sort());
  for (const id of ids) {
    assert.ok(
      feed.points.some(
        (p) => p.destination === id && p.category !== "emergency",
      ),
    );
  }
});

test("do not route to a terminal, offshore area or emergency listing", () => {
  for (const p of feed.points) {
    if (
      ["cruise-port", "transport-hub", "emergency"].includes(p.category) ||
      ["cham", "bay"].includes(p.slug)
    ) {
      assert.equal(directionsFor(p), null, p.id);
    }
  }
});

test("directions open by public name only and ignore stale or missing data", () => {
  const p = feed.points.find((p) => p.slug === "dragon")!;
  const url = new URL(directionsFor(p)!);
  assert.equal(url.origin, "https://www.google.com");
  assert.equal(url.pathname, "/maps/dir/");
  assert.deepEqual(
    [...url.searchParams],
    [
      ["api", "1"],
      ["destination", p.mapQuery!.text],
    ],
  );
  assert.equal(directionsFor({ ...p, mapQuery: null }), null);
  assert.equal(
    directionsFor({
      ...p,
      verification: { ...p.verification, status: "stale" },
    }),
    null,
  );
});
