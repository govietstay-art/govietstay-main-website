import test from "node:test"; import assert from "node:assert/strict";
import {runInquiryAdapter, INQUIRY_COLUMNS, type InquiryRow} from "../../lib/bos/adapters/inquiries";
import {handleSales, type Deps} from "../../lib/bos/adapters/salesRoute";
const row = (o: Partial<InquiryRow>): InquiryRow => ({id: "1", inquiry_code: "GVS-ABC123", created_at: "2026-12-18T01:00:00Z", source_page: "/ru/phu-quoc/individualnye-ekskursii", product_name: "Phú Quốc · tour riêng miền Nam", tour_date: "2027-01-10", adults: 2, children: 1, language: "ru", status: "pending", ...o});
const tok = "Bearer aaa.bbb.ccc";
const deps = (o: Partial<Deps> = {}): Deps => ({enabled: true, authenticate: async () => true, isStaffAdmin: async () => true, read: async () => [row({}), row({id: "2", inquiry_code: "GVS-DEF456", language: "en", source_page: "/en/da-nang"})], ...o});
test("adapter qualifies pending RU Phú Quốc inquiry; skips handled/non-RU; dedups", () => {
  const r = runInquiryAdapter([row({}), row({id: "2", inquiry_code: "GVS-ZZZ999"}), row({id: "3", inquiry_code: "GVS-HAND01", status: "contacted"}), row({id: "4", inquiry_code: "GVS-EN0001", language: "en", source_page: "/en/x"})], "2026-12-18T10:00:00+07:00");
  assert.equal(r.totalRu, 3); assert.equal(r.pending, 2);
  assert.equal(r.run.qualified.length, 1); assert.ok(r.run.rejected.some((x) => x.reason === "duplicate"));
});
test("selected columns never include contact data", () => assert.doesNotMatch(INQUIRY_COLUMNS, /whatsapp|email|full_name|hotel|details/));
test("route gates: disabled 503, no token 401, bad auth 401, non-staff 403", async () => {
  const g = (d: Partial<Deps>, h: Record<string, string> = {authorization: tok}) => handleSales(new Request("http://x", {headers: h}), deps(d));
  assert.equal((await g({enabled: false})).status, 503);
  assert.equal((await g({}, {})).status, 401);
  assert.equal((await g({authenticate: async () => false})).status, 401);
  assert.equal((await g({isStaffAdmin: async () => false})).status, 403);
});
test("route returns only RU Phú Quốc rows without contact fields", async () => {
  let asked = ""; const res = await handleSales(new Request("http://x", {headers: {authorization: tok}}), deps({read: async (c) => { asked = c; return [row({}), row({id: "2", language: "en", source_page: "/en/x"})]; }}));
  assert.equal(res.status, 200); const j = await res.json();
  assert.equal(j.rows.length, 1); assert.equal(asked, INQUIRY_COLUMNS); assert.equal("whatsapp" in j.rows[0], false);
});
