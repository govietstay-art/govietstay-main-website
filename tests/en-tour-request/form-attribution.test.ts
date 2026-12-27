import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { TRACKING_FORM_CODES } from "../../lib/trackingFormCodes";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";

const tracker = readFileSync("public/govietstay-partner-tracking.js", "utf8");

test("every EN tour code, plus cruise, group and family forms, survives the server allowlist", () => {
  const codes = Object.keys(EN_TOUR_BY_CODE);
  assert.ok(codes.length >= 28, String(codes.length));
  for (const code of [...codes, "cruise-quote", "group-deals-quote", "phu-quoc-with-family"]) {
    assert.ok(TRACKING_FORM_CODES.has(code.toLowerCase()), code);
    assert.match(code, /^[A-Za-z0-9_-]{1,60}$/);
  }
});

test("the tracker opts in the real request forms", () => {
  assert.match(tracker, /form#bk-form\[data-tour-code\],form#cq,form#gq/);
});
