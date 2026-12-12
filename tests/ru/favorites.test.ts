import test from "node:test";
import assert from "node:assert/strict";
import { normalizeHref, isSaveable } from "../../lib/russia/favorites";

test("accepts normal RU paths", () => {
  assert.equal(normalizeHref("/ru/tours/phu-quoc"), "/ru/tours/phu-quoc");
  assert.equal(normalizeHref("/ru/aktualno/danang-in-rain/"), "/ru/aktualno/danang-in-rain");
  assert.equal(normalizeHref("/ru/hoi-an?utm=x#a"), "/ru/hoi-an");
});
test("rejects traversal, encoded dots/slashes and foreign targets", () => {
  for (const bad of [
    "/ru/..", "/ru/../admin", "/ru/tours/../../admin", "/ru/./tours", "/ru/%2e%2e/admin", "/ru/%2E%2E/admin",
    "/ru/tours/%2e%2e%2fadmin", "/ru/tours%2f..%2fadmin", "/ru/tours/..%5cadmin", "/ru/tours\\..\\admin", "/ru//evil.com",
    "//evil.com/ru/x", "https://evil.com/ru/x", "javascript:alert(1)", "/ru", "/ru/", "/rux/tours", "/en/tours/x",
    "/ru/tours/a b", "/ru/tours/%00", "/ru/a.b", "/ru/tours/%e0%a4%a",
  ]) assert.equal(normalizeHref(bad), null, bad);
});
test("isSaveable only for allowlisted prefixes", () => {
  assert.equal(isSaveable("/ru/tours/phu-quoc"), true);
  assert.equal(isSaveable("/ru/Tommy"), false);
  assert.equal(isSaveable("/ru/favorites"), false);
  assert.equal(isSaveable("/ru/tours/../Tommy"), false);
});
