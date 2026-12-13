import test from "node:test";
import assert from "node:assert/strict";
import { PRODUCTS, discover, dayPartOf, dayPartsOf } from "../../lib/russia/discovery";

test("catalogue has no price fields and unique ids", () => {
  assert.ok(PRODUCTS.length >= 19);
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, PRODUCTS.length);
  for (const p of PRODUCTS) assert.ok(!("price" in p) && !("adult" in p) && !("child" in p));
});
test("day part rules", () => {
  assert.equal(dayPartOf("08:00–17:00 или 11:30–19:00"), "morning");
  assert.equal(dayPartOf("16:00–18:30"), "evening");
  assert.equal(dayPartOf("12:00–17:30"), "afternoon");
  assert.equal(dayPartOf("нет"), "unknown");
});
test("filters", () => {
  const sunsetPq = discover({ region: "phuquoc", interest: "sunset" });
  assert.ok(sunsetPq.length >= 3 && sunsetPq.every((p) => p.region === "phuquoc" && p.interests.includes("sunset")));
  assert.ok(discover({ format: "private" }).some((p) => p.id === "ba-na-hills"), "unknown format is not excluded");
  assert.ok(discover({ format: "private" }).every((p) => p.formats.length === 0 || p.formats.includes("private")));
  assert.equal(discover({ region: "danang", interest: "fishing" }).length, 0);
});
test("several start times", () => {
  assert.deepEqual(dayPartsOf("08:00–14:15 или 14:00–20:30"), ["morning", "afternoon"]);
  assert.ok(discover({ region: "phuquoc", dayPart: "afternoon" }).some((p) => p.id === "pq-09"));
});

test("Ba Na appears under both departure filters with the booking schedule", () => {
  for (const dayPart of ["morning", "afternoon"] as const) {
    const tour = discover({ region: "danang", interest: "mountain", dayPart }).find(p => p.id === "ba-na-hills");
    assert.equal(tour?.duration, "07:30–17:00 или 13:00–20:30/21:15");
    assert.match(tour.title, /Бана Хиллс/);
  }
});
