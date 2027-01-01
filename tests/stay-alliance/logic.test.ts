import { test } from "node:test";
import assert from "node:assert/strict";
import {
  applyEdit, approve, basicErrors, canRead, checklist, editableKeys, newSubmission, rangeErrors, rateErrors,
  rateStatus, reject, returnForFix, startRevision, submit, submitBlockers, todayIct, TransitionError,
} from "../../lib/stay-alliance/logic";
import type { Actor, Submission } from "../../lib/stay-alliance/types";

const A: Actor = { kind: "partner", tenantId: "tenant-a", userId: "user-a" };
const B: Actor = { kind: "partner", tenantId: "tenant-b", userId: "user-b" };
const ADMIN: Actor = { kind: "admin", userId: "admin-1" };
const ANON: Actor = { kind: "anon" };
const TODAY = "2027-01-02";

function ready(): Submission {
  let s = newSubmission(A, "s1");
  s = applyEdit(A, s, "listing.type", { listing: { type: "villa" } as never });
  s = { ...s, listing: { ...s.listing, name: "Villa thử A", city: "Hồ Tràm", contactName: "Chủ giả", contactPhone: "0900 000 001", authority: "owner", authorityConfirmed: true } };
  return s;
}

test("today in Vietnam time crosses midnight correctly", () => {
  assert.equal(todayIct(new Date("2027-01-01T17:30:00Z")), "2027-01-02");
  assert.equal(todayIct(new Date("2027-01-01T16:59:00Z")), "2027-01-01");
});

test("minimal first submission needs type, name, pilot city, contact and authority", () => {
  const s = newSubmission(A, "x");
  const e = basicErrors(s.listing);
  for (const k of ["type", "name", "city", "contactName", "contactPhone", "authority", "authorityConfirmed"]) assert.ok(e[k], k);
  assert.deepEqual(basicErrors(ready().listing), {});
  assert.ok(basicErrors({ ...ready().listing, city: "Nha Trang" }).city);
  assert.ok(basicErrors({ ...ready().listing, mapsUrl: "http://x" }).mapsUrl);
});

test("tenant isolation: A and admin read A's file, B and anon do not", () => {
  const s = ready();
  assert.equal(canRead(A, s), true);
  assert.equal(canRead(ADMIN, s), true);
  assert.equal(canRead(B, s), false);
  assert.equal(canRead(ANON, s), false);
  assert.equal(editableKeys(B, s), "none");
  assert.throws(() => applyEdit(B, s, "listing.name", { listing: { name: "hack" } as never }), TransitionError);
  assert.throws(() => submit(B, s, TODAY), TransitionError);
});

test("rates: overlap, order and minimum price are caught per unit", () => {
  const all = [
    { id: "r1", unitId: "u1", from: "2027-01-01", to: "2027-03-31", weekdayVnd: "5.000.000", weekendVnd: "7.000.000", minNights: "2", note: "" },
    { id: "r2", unitId: "u1", from: "2027-03-15", to: "2027-04-30", weekdayVnd: "5000000", weekendVnd: "", minNights: "", note: "" },
    { id: "r3", unitId: "u2", from: "2027-03-15", to: "2027-04-30", weekdayVnd: "5000000", weekendVnd: "", minNights: "", note: "" },
  ];
  assert.deepEqual(rateErrors(all[0], [all[0], all[2]], ["u1", "u2"]), {});
  assert.ok(rateErrors(all[1], all, ["u1", "u2"]).from?.includes("Trùng"));
  assert.deepEqual(rateErrors(all[2], all, ["u1", "u2"]), {});
  assert.ok(rateErrors({ ...all[2], to: "2027-03-01" }, [], ["u1", "u2"]).to);
  assert.ok(rateErrors({ ...all[2], weekdayVnd: "50000" }, [], ["u1", "u2"]).weekdayVnd);
  assert.ok(rateErrors({ ...all[2], from: "2027-02-30" }, [], ["u1", "u2"]).from);
  assert.equal(rateStatus(all[0], "2027-04-01"), "expired");
  assert.equal(rateStatus(all[2], TODAY), "upcoming");
});

test("date ranges: open overlaps open is an error, blocked inside open is fine", () => {
  const open1 = { id: "d1", unitId: "u1", from: "2027-02-01", to: "2027-02-28", kind: "open" as const, note: "" };
  const open2 = { ...open1, id: "d2", from: "2027-02-20", to: "2027-03-05" };
  const block = { ...open1, id: "d3", kind: "blocked" as const, from: "2027-02-10", to: "2027-02-12" };
  assert.ok(rangeErrors(open2, [open1, open2], ["u1"]).from);
  assert.deepEqual(rangeErrors(block, [open1, block], ["u1"]), {});
});

test("one grouped submission: blocked until basics are done, then submitted as a whole", () => {
  const empty = newSubmission(A, "e");
  assert.throws(() => submit(A, empty, TODAY), /Chưa gửi được/);
  const s = submit(A, ready(), TODAY);
  assert.equal(s.status, "submitted");
  assert.equal(s.history.at(-1)?.action, "submitted");
  // reminders are reported but do not block
  const c = checklist(s, TODAY);
  assert.equal(c.find(i => i.key === "photos")?.ok, false);
  assert.deepEqual(submitBlockers(s, TODAY), []);
});

test("photos need the rights confirmation before sending", () => {
  const s = { ...ready(), photos: [{ id: "p", unitId: null, dataUrl: "data:,", mime: "image/webp", bytes: 1, width: 1, height: 1, caption: "" }] };
  assert.ok(submitBlockers(s, TODAY).some(x => x.includes("quyền dùng ảnh")));
  const ok = { ...s, listing: { ...s.listing, photoRightsConfirmed: true } };
  assert.deepEqual(submitBlockers(ok, TODAY), []);
});

test("admin returns specific fields; partner can edit only those; resubmit clears them", () => {
  const sent = submit(A, ready(), TODAY);
  assert.throws(() => returnForFix(A, sent, { "listing.name": "x" }), TransitionError);
  assert.throws(() => returnForFix(ADMIN, sent, {}), TransitionError);
  const back = returnForFix(ADMIN, sent, { "listing.contact": "Số điện thoại không gọi được", "bogus.key": "ignored" });
  assert.equal(back.status, "returned");
  assert.deepEqual(Object.keys(back.returned), ["listing.contact"]);
  assert.throws(() => applyEdit(A, back, "listing.name", { listing: { name: "đổi" } as never }), TransitionError);
  assert.throws(() => applyEdit(A, back, "listing.contact", { listing: { name: "lén đổi tên" } as never }), TransitionError);
  const fixed = applyEdit(A, back, "listing.contact", { listing: { contactPhone: "0900 000 009" } as never });
  assert.equal(fixed.listing.contactPhone, "0900 000 009");
  assert.equal(fixed.listing.name, "Villa thử A");
  const again = submit(A, fixed, TODAY);
  assert.deepEqual(again.returned, {});
});

test("approval keeps a versioned snapshot; a later change does not alter it", () => {
  const sent = submit(A, ready(), TODAY);
  assert.throws(() => approve(B, sent), TransitionError);
  const ok = approve(ADMIN, sent);
  assert.equal(ok.approved?.version, 1);
  assert.throws(() => applyEdit(A, ok, "listing.name", { listing: { name: "x" } as never }), TransitionError);
  const rev = startRevision(A, ok);
  const edited = applyEdit(A, rev, "listing.name", { listing: { name: "Villa thử A mới" } as never });
  assert.equal(edited.approved?.data.listing.name, "Villa thử A");
  const v2 = approve(ADMIN, submit(A, edited, TODAY));
  assert.equal(v2.approved?.version, 2);
  assert.equal(v2.approved?.data.listing.name, "Villa thử A mới");
});

test("reject needs a reason and admin only", () => {
  const sent = submit(A, ready(), TODAY);
  assert.throws(() => reject(ADMIN, sent, ""), TransitionError);
  assert.equal(reject(ADMIN, sent, "Không xác minh được quyền cho thuê").status, "rejected");
  assert.throws(() => reject(A, sent, "tự từ chối"), TransitionError);
});

test("edits to units may not smuggle listing-wide or rate changes through other keys", () => {
  const s = ready();
  assert.throws(() => applyEdit(A, s, "rates", { units: [] }), TransitionError);
  assert.throws(() => applyEdit(A, s, "listing.name", { rates: [] }), TransitionError);
});

test("empty-night calendar: owner updates it while approved, without a new review; B cannot", async () => {
  const { setDayKind, dayKind } = await import("../../lib/stay-alliance/logic");
  const ok = approve(ADMIN, submit(A, ready(), TODAY));
  const ranges = setDayKind([], "u1", "2027-02-01", "open", () => "x1");
  const upd = applyEdit(A, ok, "ranges", { ranges });
  assert.equal(upd.status, "approved");
  assert.equal(upd.approved?.version, 1);
  assert.throws(() => applyEdit(B, ok, "ranges", { ranges }), TransitionError);
  assert.throws(() => applyEdit(A, ok, "rates", { rates: [] }), TransitionError);
  assert.equal(dayKind(upd.ranges, "u1", "2027-02-01"), "open");
});

test("setDayKind merges neighbours, lets blocked override open, and clears a day", async () => {
  const { setDayKind, dayKind } = await import("../../lib/stay-alliance/logic");
  let n = 0; const id = () => "id" + ++n;
  let r = setDayKind([], "u1", "2027-03-01", "open", id);
  r = setDayKind(r, "u1", "2027-03-02", "open", id);
  r = setDayKind(r, "u1", "2027-03-03", "open", id);
  assert.deepEqual(r.map(x => [x.from, x.to, x.kind]), [["2027-03-01", "2027-03-03", "open"]]);
  r = setDayKind(r, "u1", "2027-03-02", "blocked", id);
  assert.deepEqual(r.map(x => [x.from, x.to, x.kind]), [["2027-03-01", "2027-03-01", "open"], ["2027-03-02", "2027-03-02", "blocked"], ["2027-03-03", "2027-03-03", "open"]]);
  r = setDayKind(r, "u1", "2027-03-02", "none", id);
  assert.equal(dayKind(r, "u1", "2027-03-02"), "none");
  const other = setDayKind(r, "u2", "2027-03-02", "open", id);
  assert.equal(other.filter(x => x.unitId === "u1").length, 2);
  // an old overlapping open+blocked pair normalises to blocked on the overlap
  const legacy = [{ id: "a", unitId: "u1", from: "2027-04-01", to: "2027-04-10", kind: "open" as const, note: "" }, { id: "b", unitId: "u1", from: "2027-04-05", to: "2027-04-06", kind: "blocked" as const, note: "" }];
  const norm = setDayKind(legacy, "u1", "2027-04-20", "open", id);
  assert.equal(dayKind(norm, "u1", "2027-04-05"), "blocked");
  assert.equal(dayKind(norm, "u1", "2027-04-07"), "open");
});
