// Remote store against an in-memory fake of the test database's functions,
// checking the call order the portal depends on (no network).
import { test } from "node:test";
import assert from "node:assert/strict";
import { __setStagingClientForTest } from "../../lib/stay-alliance/staging";
import * as remote from "../../lib/stay-alliance/remote";
import { newSubmission, submit } from "../../lib/stay-alliance/logic";

type Sub = { id: string; org_id: string; created_by: string; status: string; revision: number; payload: Record<string, unknown>; returned: Record<string, string>; review_note: string; approved: unknown; created_at: string; updated_at: string; submitted_at: string | null };
function fake() {
  const subs: Sub[] = []; const av: { id: string; submission_id: string; unit_id: string; day_from: string; day_to: string; kind: string; note: string }[] = [];
  const files = new Map<string, number>(); const calls: string[] = []; let n = 0;
  const q = (table: string) => {
    let rows: Record<string, unknown>[] = table === "stay_submissions" ? subs : table === "stay_availability" ? av : [];
    const api = {
      select: () => api, order: () => api,
      in: (col: string, ids: string[]) => { rows = rows.filter(r => ids.includes(r[col] as string)); return api; },
      eq: (col: string, v: string) => { rows = rows.filter(r => r[col] === v); return api; },
      then: (ok: (v: unknown) => void) => ok({ data: JSON.parse(JSON.stringify(rows)), error: null }),
    };
    return api;
  };
  const rpc = async (fn: string, a: Record<string, unknown>) => {
    calls.push(fn);
    const s = subs.find(x => x.id === a.p_id);
    if (fn === "stay_create_submission") { const id = "s" + ++n; subs.push({ id, org_id: "org1", created_by: "u1", status: "draft", revision: 0, payload: a.p_payload as Record<string, unknown>, returned: {}, review_note: "", approved: null, created_at: "t", updated_at: "t", submitted_at: null }); return { data: id, error: null }; }
    if (!s) return { data: null, error: { message: "Không có quyền" } };
    if (fn === "stay_save_draft") {
      if (!["draft", "returned"].includes(s.status)) return { data: null, error: { message: "Hồ sơ đang khóa" } };
      if (a.p_revision !== s.revision) return { data: null, error: { message: "Có thay đổi mới hơn" } };
      s.payload = a.p_payload as Record<string, unknown>; s.revision++; return { data: s.revision, error: null };
    }
    if (fn === "stay_submit") { s.status = "submitted"; return { data: null, error: null }; }
    if (fn === "stay_set_availability") {
      for (let i = av.length - 1; i >= 0; i--) if (av[i].submission_id === s.id && av[i].unit_id === a.p_unit) av.splice(i, 1);
      for (const r of a.p_ranges as { from: string; to: string; kind: string; note: string }[]) av.push({ id: "a" + ++n, submission_id: s.id, unit_id: a.p_unit as string, day_from: r.from, day_to: r.to, kind: r.kind, note: r.note });
      return { data: av.length, error: null };
    }
    return { data: null, error: null };
  };
  const client = {
    from: q, rpc,
    auth: { getSession: async () => ({ data: { session: null } }) },
    storage: { from: () => ({
      upload: async (path: string) => { files.set(path, (files.get(path) ?? 0) + 1); calls.push("upload"); return { error: null }; },
      createSignedUrls: async (paths: string[]) => ({ data: paths.map(p => ({ path: p, signedUrl: "https://signed/" + p })), error: null }),
      remove: async (paths: string[]) => { paths.forEach(p => files.delete(p)); calls.push("remove"); return { error: null }; },
    }) },
  };
  return { client, subs, av, files, calls };
}

const actor = { kind: "partner" as const, tenantId: "org1", userId: "u1" };
const png = "data:image/webp;base64," + Buffer.from("fake").toString("base64");

test("create, autosave with photo uploads once, calendar, submit", async () => {
  const f = fake(); __setStagingClientForTest(f.client);
  const local = newSubmission(actor, "local-1");
  const made = await remote.create(actor, local);
  assert.equal(made.id, "s1");
  const filled = { ...made, listing: { ...made.listing, type: "villa" as const, name: "Villa giả", city: "Hồ Tràm", contactName: "Chủ giả", contactPhone: "0900000001", authority: "owner" as const, authorityConfirmed: true, photoRightsConfirmed: true },
    units: [{ id: "u", kind: "whole" as const, name: "Nguyên căn", quantity: 1, bedrooms: "3", beds: "", maxAdults: "6", maxChildren: "", areaSqm: "" }],
    photos: [{ id: "p1", unitId: null, dataUrl: png, mime: "image/webp", bytes: 4, width: 10, height: 10, caption: "" }] };
  const s1 = await remote.save(actor, filled);
  const s2 = await remote.save(actor, { ...filled, listing: { ...filled.listing, name: "Villa giả 2" } });
  assert.equal(f.files.get("org1/s1/p1.webp"), 1, "photo uploaded exactly once");
  assert.equal(s2.listing.name, "Villa giả 2");
  assert.equal(s2.photos[0].dataUrl, "https://signed/org1/s1/p1.webp");
  assert.ok(!JSON.stringify(f.subs[0].payload).includes("base64"), "no image bytes in the record");
  assert.ok(!("ranges" in f.subs[0].payload), "calendar kept out of the record");
  const withCal = await remote.save(actor, { ...s2, ranges: [{ id: "r1", unitId: "u", from: "2027-02-01", to: "2027-02-05", kind: "open" as const, note: "" }] });
  assert.equal(withCal.ranges.length, 1);
  assert.equal(s1.revision, 1);
  const sent = await remote.save(actor, submit(actor, withCal, "2027-01-01"));
  assert.equal(sent.status, "submitted");
  // After sending, only the calendar changes go through.
  const cal2 = await remote.save(actor, { ...sent, ranges: [] });
  assert.equal(cal2.ranges.length, 0);
  assert.equal(cal2.status, "submitted");
  assert.deepEqual(f.calls.filter(c => c !== "upload"), ["stay_create_submission", "stay_save_draft", "stay_save_draft", "stay_set_availability", "stay_submit", "stay_set_availability"]);
});

test("parallel autosaves do not clash on revision", async () => {
  const f = fake(); __setStagingClientForTest(f.client);
  const made = await remote.create(actor, newSubmission(actor, "x"));
  const a = remote.save(actor, { ...made, listing: { ...made.listing, name: "A1" } });
  const b = remote.save(actor, { ...made, listing: { ...made.listing, name: "A2" } });
  const [, last] = await Promise.all([a, b]);
  assert.equal(last.listing.name, "A2");
  assert.equal(f.subs[0].revision, 2);
});

test("device drafts move into the account with their photos", async () => {
  const f = fake(); __setStagingClientForTest(f.client);
  const d = { ...newSubmission({ kind: "partner", tenantId: "device:dev1", userId: "device-dev1" }, "d1"),
    photos: [{ id: "ph", unitId: null, dataUrl: png, mime: "image/webp", bytes: 4, width: 1, height: 1, caption: "" }] };
  d.listing.name = "Nháp trên máy";
  const n = await remote.claimFromDevice(actor, [d]);
  assert.equal(n, 1);
  assert.equal((f.subs[0].payload.listing as { name: string }).name, "Nháp trên máy");
  assert.ok(f.files.has("org1/s1/ph.webp"));
});

test("a photo the approved version shows is never deleted", async () => {
  const f = fake(); __setStagingClientForTest(f.client);
  const made = await remote.create(actor, newSubmission(actor, "k"));
  const ph = { id: "a1", unitId: null, dataUrl: png, mime: "image/webp", bytes: 4, width: 1, height: 1, caption: "" };
  await remote.save(actor, { ...made, photos: [ph] });
  // Pretend GoVietStay approved v1 with that photo, then the owner starts a revision and removes it.
  f.subs[0].approved = { version: 1, at: "t", by: "adm", data: JSON.parse(JSON.stringify(f.subs[0].payload)) };
  const again = await remote.save(actor, { ...(await remote.listFor(actor))[0], photos: [] });
  assert.equal(again.photos.length, 0);
  assert.ok(f.files.has("org1/s1/a1.webp"), "approved photo file kept");
  assert.equal(again.approved?.data.photos[0].dataUrl, "https://signed/org1/s1/a1.webp");
});

test("moving device drafts twice does not make duplicates", async () => {
  const f = fake(); __setStagingClientForTest(f.client);
  const store = new Map<string, string>();
  (globalThis as unknown as { localStorage: unknown }).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); } };
  const d = newSubmission({ kind: "partner", tenantId: "device:dev1", userId: "device-dev1" }, "d9");
  d.listing.name = "Nháp";
  const removed: string[] = [];
  await remote.claimFromDevice(actor, [d], async id => { removed.push(id); });
  await remote.claimFromDevice(actor, [d], async id => { removed.push(id); });
  assert.equal(f.subs.length, 1);
  assert.deepEqual(removed, ["d9", "d9"]);
});
