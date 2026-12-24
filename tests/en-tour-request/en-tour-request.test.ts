/**
 * Shared EN tour request form (EN 2027): catalog prices, estimate, payload rules, duplicate guard and
 * the preview guard. Synthetic data only; fetch is stubbed and must never be called on a preview.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { EN_TOURS, EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import { PHU_QUOC_PUBLISHED_RATES } from "../../lib/phuQuocPublishedRates";
import { buildInquiryPayload, dedupeKey, estimate, isLiveInquiryHost, validate } from "../../lib/enTourInquiry";

const read = (p: string) => fs.readFileSync(path.join(process.cwd(), p), "utf8");
const future = (days = 60) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
const guest = { fullName: "QA Synthetic Guest", whatsapp: "+1 000 000 0000", tourDate: future(), adults: 2, children: 1 };

test("28 English tours: 15 Central Vietnam + 13 Phu Quoc, unique codes, Omakase is quote only", () => {
  assert.equal(EN_TOURS.length, 28);
  assert.equal(EN_TOURS.filter((t) => t.region === "central").length, 15);
  assert.equal(EN_TOURS.filter((t) => t.region === "phu-quoc").length, 13);
  assert.equal(new Set(EN_TOURS.map((t) => t.code)).size, 28);
  assert.deepEqual(EN_TOURS.filter((t) => t.mode === "quote").map((t) => t.code), ["DN-OMAKASE"]);
});

test("Central prices equal the live homepage tour cards (Ba Na child = 1,400,000 approved 23/12)", () => {
  const src = read("app/HomeClient.tsx");
  const live = (title: string) => {
    const i = src.indexOf(`title: "${title}"`);
    assert.ok(i > 0, title);
    const seg = src.slice(i, i + 1500);
    const a = /adult: (\w+)/.exec(seg)![1], c = /child: (\w+)/.exec(seg)![1];
    return [a === "null" ? null : Number(a), c === "null" ? null : Number(c)];
  };
  for (const t of EN_TOURS.filter((x) => x.region === "central" && x.mode === "estimate")) {
    const [a, c] = live(t.name);
    assert.equal(t.options[0].adult, a, t.code);
    if (t.code === "DN-BANA") assert.equal(t.options[0].child, 1400000);
    else assert.equal(t.options[0].child, c, t.code);
  }
  assert.equal(live("Da Nang Omakase Experience")[0], null);
  // Second options come from the live price notes on the same cards.
  assert.ok(src.includes("Afternoon tour: Adult 800,000 VND, Child 600,000 VND"));
  assert.ok(src.includes("Afternoon tour: Adult 1,000,000 VND, Child 750,000 VND"));
  assert.ok(src.includes("Single rider: 3,500,000 VND/guest"));
});

test("Phu Quoc prices come straight from the published rate file", () => {
  for (const [key, r] of Object.entries(PHU_QUOC_PUBLISHED_RATES)) {
    const t = EN_TOUR_BY_CODE["PQ-" + key.replace(/\s+/g, "-")];
    assert.ok(t, key);
    assert.deepEqual([t.options[0].adult, t.options[0].child], [r.adult, r.child]);
  }
});

test("Estimate: adults × adult + children × child, infants free, deposit = round(30%), balance = rest", () => {
  const cham = EN_TOUR_BY_CODE["HA-CHAM"].options[0];
  assert.deepEqual(estimate(cham, 2, 1), { total: 2700000, deposit: 810000, balance: 1890000, childOnRequest: false });
  const atv = EN_TOUR_BY_CODE["DN-ATV"].options[1];
  assert.deepEqual(estimate(atv, 1, 2), { total: 3500000, deposit: 1050000, balance: 2450000, childOnRequest: true });
  assert.equal(estimate(cham, 99, 0).total, 950000 * 40, "guests clamp to 40 like the gateway");
  for (const t of EN_TOURS) for (const o of t.options) {
    const e = estimate(o, 2, 1);
    assert.equal(e.deposit, Math.round(e.total * 0.3), t.code);
    assert.equal(e.deposit + e.balance, e.total, t.code);
  }
});

test("Validation mirrors gvs_submit_public_inquiry (name, WhatsApp, date within 2 years, 1..40 guests)", () => {
  assert.equal(validate(guest), null);
  assert.ok(validate({ ...guest, fullName: "A" }));
  assert.ok(validate({ ...guest, whatsapp: "123" }));
  assert.ok(validate({ ...guest, tourDate: "02/03/2027" }));
  assert.ok(validate({ ...guest, tourDate: "2020-01-01" }));
  assert.ok(validate({ ...guest, tourDate: future(800) }));
  assert.ok(validate({ ...guest, adults: 0, children: 0 }));
  assert.ok(validate({ ...guest, adults: 30, children: 11 }));
});

test("Payload fits the gateway rules for all 28 tours and never carries bank details", () => {
  for (const t of EN_TOURS) for (const o of t.options.length ? t.options : [null]) {
    const p = buildInquiryPayload(t, { ...guest, optionId: o?.id, infants: 1, childDetails: "6 years", pickup: "Hotel lobby" }, "/tours/test-page");
    assert.ok(p.full_name.length >= 2 && p.full_name.length <= 160);
    assert.ok(p.whatsapp.length >= 6 && p.whatsapp.length <= 80);
    assert.ok(p.source_page.startsWith("/") && p.source_page.length <= 250);
    assert.ok(p.product_code.length >= 2 && p.product_code.length <= 100);
    assert.ok(p.product_name.length >= 2 && p.product_name.length <= 160);
    assert.ok(p.details.length <= 2000);
    assert.ok(p.adults + p.children >= 1 && p.adults + p.children <= 40);
    assert.ok(!/beneficiary|swift|account number|MB Bank|transferred/i.test(JSON.stringify(p)), t.code);
    if (t.mode === "quote") assert.match(p.details, /Quote request/);
    else assert.match(p.details, /30% deposit after confirmation/);
  }
});

test("Duplicate guard: same guest, tour, date and party give the same key; a different date does not", () => {
  const t = EN_TOUR_BY_CODE["DN-BANA"];
  const a = buildInquiryPayload(t, guest, "/tours/ba-na-hills");
  const b = buildInquiryPayload(t, { ...guest, whatsapp: "+1-000-000-0000 " }, "/tours/ba-na-hills");
  const c = buildInquiryPayload(t, { ...guest, tourDate: future(61) }, "/tours/ba-na-hills");
  assert.equal(dedupeKey(a), dedupeKey(b));
  assert.notEqual(dedupeKey(a), dedupeKey(c));
  const form = read("components/EnTourRequestForm.tsx");
  assert.match(form, /busy\.current/, "button is locked while sending");
  assert.match(form, /rememberedCode\(key\)/, "a repeat within 30 minutes shows the first code instead of saving again");
});

test("Preview guard: only *.govietstay.com saves; previews and local runs save nothing", async () => {
  assert.ok(isLiveInquiryHost("www.govietstay.com"));
  assert.ok(isLiveInquiryHost("hotram.govietstay.com"));
  assert.ok(!isLiveInquiryHost("govietstay-git-claude-x.vercel.app"));
  assert.ok(!isLiveInquiryHost("localhost"));
  const g = globalThis as unknown as { window?: unknown; fetch: typeof fetch };
  const realFetch = g.fetch, realWindow = g.window;
  let called = 0;
  g.fetch = (async () => { called++; throw new Error("must not call the network on a preview"); }) as unknown as typeof fetch;
  g.window = { location: { hostname: "govietstay-git-claude-en-tour.vercel.app", search: "" } };
  try {
    const { sendPublicInquiry } = await import("../../lib/publicInquiryClient");
    const r = await sendPublicInquiry({ ...buildInquiryPayload(EN_TOUR_BY_CODE["DN-BANA"], guest, "/tours/ba-na-hills") });
    assert.match(r.inquiry_code, /^GVS-TEST-\d{8}-[A-Z0-9]{5}$/);
    assert.equal(r.test, true);
    assert.equal(called, 0);
  } finally { g.fetch = realFetch; g.window = realWindow; }
});

test("Booking routes answer a Vercel preview with a test code after validation and before any save or alert", () => {
  for (const f of ["app/api/phu-quoc-booking-request/route.ts", "app/api/blue-waves-booking-request/route.ts"]) {
    const s = read(f);
    const guard = s.indexOf('process.env.VERCEL_ENV==="preview"');
    assert.ok(guard > 0, f);
    assert.ok(guard > s.indexOf("Invalid tour"), f + ": guard comes after validation");
    assert.ok(guard < s.indexOf("functions/v1/phu-quoc-pilot-intake"), f + ": guard comes before the database call");
    assert.ok(guard < s.indexOf("ntfy.sh"), f + ": guard comes before the team alert");
  }
});
