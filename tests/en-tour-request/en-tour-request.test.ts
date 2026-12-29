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
import { isBookableDate, lastBookableDate, vietnamToday } from "../../lib/tourDate";
import { attemptDone, attemptIdFor } from "../../lib/bookingRequestId";
import { bookingWriteMode } from "../../lib/bookingWrites";
import { bookingModeFor } from "../../lib/liveHosts";
import { buildInquiryPayload, estimate, validate } from "../../lib/enTourInquiry";

const read = (p: string) => fs.readFileSync(path.join(process.cwd(), p), "utf8");
const future = (days = 60) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
const guest = { fullName: "QA Synthetic Guest", whatsapp: "+1 000 000 0000", tourDate: future(), adults: 2, children: 1 };

test("34 English tours: exact regional codes, unique IDs, only Omakase and North by quote", () => {
  const central = [
    "DN-BANA", "HA-NIGHT", "HA-MEMORIES", "HUE-CITY", "HUE-TRAIN",
    "DN-MARBLE", "HA-BASKET", "HA-CHAM", "DN-RAFTING", "DN-HAIVAN",
    "DN-FOOD", "DN-SUNSET", "DN-OMAKASE", "DN-ATV", "DN-THANTAI",
  ];
  const phuQuoc = [
    "PQ-TRIP-2", "PQ-TRIP-3", "PQ-TRIP-4", "PQ-OPTION-2", "PQ-CANO-TRIP",
    "PQ-CABLE-CAR-TRIP", "PQ-BBQ-TRIP", "PQ-LUXURY-TRIP", "PQ-ISLAND-LIFE",
    "PQ-CAMPING", "PQ-LAND-TOUR-1", "PQ-LAND-TOUR-2", "PQ-LAND-TOUR-4",
  ];
  const north = ["HN-CITY", "NB-HOALU", "NB-BAIDINH", "HL-DAY", "SAPA-2D", "HN-NOIBAI"];
  assert.equal(EN_TOURS.length, 34);
  assert.equal(new Set(EN_TOURS.map((t) => t.code)).size, 34);
  for (const [region, codes] of Object.entries({ central, "phu-quoc": phuQuoc, north })) {
    const actual = EN_TOURS.filter((t) => t.region === region).map((t) => t.code);
    assert.deepEqual(actual.sort(), [...codes].sort());
  }
  assert.deepEqual(EN_TOURS.filter((t) => t.mode === "quote").map((t) => t.code).sort(),
    ["DN-OMAKASE", ...north].sort());
  for (const code of north) assert.deepEqual(EN_TOUR_BY_CODE[code].options, []);
});

test("Central prices equal the live homepage tour cards (Ba Na child = 1,400,000 approved 23/12)", () => {
  // Design B replaced the old homepage component, so the published prices are pinned from the live file.
  const live = JSON.parse(read("tests/en-tour-request/live-home-prices.json")) as { cards: Record<string, [number | null, number | null]>; notes: string[] };
  // Design B moved the homepage tour cards (titles, prices, price notes) from app/HomeClient.tsx to lib/homeTours.ts.
  const src = read("lib/homeTours.ts");
  const homeCard = (title: string) => {
    const i = src.indexOf(`title: "${title}"`);
    assert.ok(i > 0, title);
    const seg = src.slice(i, i + 1500);
    const a = /adult: (\w+)/.exec(seg)![1], c = /child: (\w+)/.exec(seg)![1];
    return [a === "null" ? null : Number(a), c === "null" ? null : Number(c)];
  };
  for (const t of EN_TOURS.filter((x) => x.region === "central" && x.mode === "estimate")) {
    const [a, c] = live.cards[t.name];
    assert.deepEqual(homeCard(t.name), [a, c], t.code + ": lib/homeTours.ts differs from the live price");
    assert.equal(t.options[0].adult, a, t.code);
    if (t.code === "DN-BANA") assert.equal(t.options[0].child, 1400000);
    else assert.equal(t.options[0].child, c, t.code);
  }
  assert.equal(live.cards["Da Nang Omakase Experience"][0], null);
});

test("Design B homepage cards show the catalog adult price", () => {
  const src = read("components/b/home/BHome.tsx");
  let seen = 0;
  for (const t of EN_TOURS.filter((x) => x.region === "central" && x.mode === "estimate")) {
    const i = src.indexOf(`#tour-${t.code}"`);
    if (i < 0) continue;
    const shown = /([0-9]{1,3}(?:[.,][0-9]{3})+)\s*(?:VND|₫)/.exec(src.slice(i, i + 1200).replace(/\\u20ab/g, "₫"));
    assert.ok(shown, t.code + ": no price on the card");
    assert.equal(Number(shown[1].replace(/[.,]/g, "")), t.options[0].adult, t.code);
    seen++;
  }
  assert.equal(seen, 12, "cards checked: " + seen);
});

test("Phu Quoc prices come straight from the published rate file", () => {
  for (const [key, r] of Object.entries(PHU_QUOC_PUBLISHED_RATES)) {
    const t = EN_TOUR_BY_CODE["PQ-" + key.replace(/\s+/g, "-")];
    assert.ok(t, key);
    assert.deepEqual([t.options[0].adult, t.options[0].child], [r.adult, r.child]);
  }
});

test("Estimate: adults × adult + children × child, deposit = round(30%), balance = rest", () => {
  const cham = EN_TOUR_BY_CODE["HA-CHAM"].options[0];
  assert.deepEqual(estimate(cham, 2, 1), { total: 2700000, deposit: 810000, balance: 1890000, childOnRequest: false, quoteOnly: false });
  const atv = EN_TOUR_BY_CODE["DN-ATV"].options[1];
  assert.deepEqual(estimate(atv, 1, 2), { total: 3500000, deposit: 1050000, balance: 2450000, childOnRequest: true, quoteOnly: true });
  assert.equal(estimate(EN_TOUR_BY_CODE["DN-HAIVAN"].options[0], 0, 2).quoteOnly, true, "children only: quote, never 0 VND");
  assert.equal(estimate(atv, 2, 0).quoteOnly, false);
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
    const p = buildInquiryPayload(t, { ...guest, optionId: o?.id, childDetails: "6 years", pickup: "Hotel lobby" }, "/tours/test-page");
    assert.ok(p.full_name.length >= 2 && p.full_name.length <= 160);
    assert.ok(p.whatsapp.length >= 6 && p.whatsapp.length <= 80);
    assert.ok(p.source_page.startsWith("/") && p.source_page.length <= 250);
    assert.ok(p.product_code.length >= 2 && p.product_code.length <= 100);
    assert.ok(p.product_name.length >= 2 && p.product_name.length <= 160);
    assert.ok(p.details.length <= 2000);
    assert.ok(p.adults + p.children >= 1 && p.adults + p.children <= 40);
    assert.ok(!/beneficiary|swift|account number|MB Bank|transferred/i.test(JSON.stringify(p)), t.code);
    if (t.mode === "quote") assert.match(p.details, /Quote request/);
    else if (o && (o.child === null || o.childByQuote) && p.children > 0) { assert.match(p.details, /QUOTE NEEDED/); assert.ok(!/VND;/.test(p.details), t.code); }
    else assert.match(p.details, /30% deposit after confirmation/);
  }
});

test("Phu Quoc CANO and CABLE CAR: a child makes it a quote; adults alone keep the estimate", () => {
  for (const code of ["PQ-CANO-TRIP", "PQ-CABLE-CAR-TRIP"]) {
    const o = EN_TOUR_BY_CODE[code].options[0];
    assert.equal(estimate(o, 2, 0).quoteOnly, false);
    assert.equal(estimate(o, 2, 1).quoteOnly, true);
    const p = buildInquiryPayload(EN_TOUR_BY_CODE[code], { ...guest, adults: 2, children: 1, childDetails: "age 8, 142 cm" }, "/tours/phu-quoc");
    assert.match(p.details, /QUOTE NEEDED/);
    assert.match(p.details, /142 cm/);
    assert.doesNotMatch(p.details, /30% deposit after confirmation:/);
  }
});

test("Duplicate guard: locked while sending, and no cross-tab memory that hides a later request", () => {
  const form = read("components/EnTourRequestForm.tsx");
  assert.match(form, /busy\.current/, "button is locked while sending");
  // Owner's rule (24/12): once a code exists, sending again from a new tab is a second request.
  // Resends before an answer are covered by the attempt id test below.
  assert.doesNotMatch(form, /localStorage/, "the form keeps no memory of its own between tabs");
});

test("Browser guard: a preview address gets a test code; a public address that may not save gets an error; neither calls the network", async () => {
  const g = globalThis as unknown as { window?: unknown; fetch: typeof fetch };
  const realFetch = g.fetch, realWindow = g.window;
  let called = 0;
  g.fetch = (async () => { called++; throw new Error("must not call the network on a preview"); }) as unknown as typeof fetch;
  g.window = { location: { hostname: "govietstay-git-claude-en-tour.vercel.app", search: "" } };
  try {
    const { sendPublicInquiry } = await import("../../lib/publicInquiryClient");
    const r = await sendPublicInquiry({ ...buildInquiryPayload(EN_TOUR_BY_CODE["DN-BANA"], guest, "/tours/ba-na-hills") });
    assert.match(r.inquiry_code, /^TEST-NOT-SAVED-/);
    assert.equal(r.test, true);
    for (const h of ["partners.govietstay.com", "hotram.govietstay.com"]) { // hotram without its own build
      g.window = { location: { hostname: h, search: "" } };
      await assert.rejects(sendPublicInquiry({ ...buildInquiryPayload(EN_TOUR_BY_CODE["DN-BANA"], guest, "/tours/ba-na-hills") }), /WhatsApp/, h);
    }
    assert.equal(called, 0);
  } finally { g.fetch = realFetch; g.window = realWindow; }
});

test("Booking routes answer a Vercel preview with a test code after validation and before any save or alert", () => {
  for (const f of ["app/api/phu-quoc-booking-request/route.ts", "app/api/blue-waves-booking-request/route.ts"]) {
    const s = read(f);
    const guard = s.indexOf("bookingWriteMode(req)");
    assert.ok(guard > 0, f);
    assert.ok(guard > s.indexOf("Invalid tour"), f + ": guard comes after validation");
    assert.ok(guard < s.indexOf("functions/v1/phu-quoc-pilot-intake"), f + ": guard comes before the database call");
    assert.ok(guard < s.indexOf("ntfy.sh"), f + ": guard comes before the team alert");
  }
});

test("Who may save: domain + build + branch, for the routes and the browser alike", () => {
  const HT = "feature/hotram-root-foundation";
  const cases: [string, string | undefined, string | undefined, string][] = [
    ["www.govietstay.com", "production", "main", "live"],
    ["govietstay.com", "production", "main", "live"],
    ["hotram.govietstay.com", "preview", HT, "live"],
    ["hotram.govietstay.com", "preview", "claude/other", "refused"],
    ["hotram.govietstay.com", "production", "main", "refused"],
    ["govietstay-main-website-git-feature-hotram-root-foundation.vercel.app", "preview", HT, "test"],
    ["partners.govietstay.com", "preview", "feature/hotel-partner-v3-workflow", "refused"],
    ["www.govietstay.com", "preview", "claude/other", "refused"],
    ["govietstay-git-claude-x.vercel.app", "preview", "claude/x", "test"],
    ["govietstay-main-website.vercel.app", "production", "main", "refused"],
    ["www.govietstay.com.evil.test", "preview", HT, "test"],
    ["localhost:3000", undefined, undefined, "test"],
    ["localhost:3000", "development", undefined, "test"],
  ];
  const env = process.env as Record<string, string | undefined>;
  const old = { VERCEL_ENV: env.VERCEL_ENV, VERCEL: env.VERCEL, VERCEL_GIT_COMMIT_REF: env.VERCEL_GIT_COMMIT_REF };
  const put = (v: Record<string, string | undefined>) => { for (const k of Object.keys(v)) if (v[k] === undefined) delete env[k]; else env[k] = v[k]; };
  const mode = (host: string) => bookingWriteMode({ headers: { get: (n) => (n === "host" ? host : null) } });
  try {
    for (const [host, e, branch, want] of cases) {
      put({ VERCEL_ENV: e, VERCEL: e ? "1" : undefined, VERCEL_GIT_COMMIT_REF: branch });
      assert.equal(mode(host), want, `${host} ${e} ${branch}`);
      assert.equal(bookingModeFor(host, e, branch), want);
    }
    put({ VERCEL_ENV: undefined, VERCEL: "1", VERCEL_GIT_COMMIT_REF: undefined });
    assert.equal(mode("www.govietstay.com"), "refused", "on Vercel without VERCEL_ENV: error, never a fake code");
  } finally { put(old); }
});

test("Tour dates follow the Vietnam calendar", () => {
  const at = (s: string) => Date.parse(s);
  // 25 Dec 00:01 and 06:59 in Vietnam are still 24 Dec in UTC.
  for (const t of ["2026-12-24T17:01:00Z", "2026-12-24T23:59:00Z"]) {
    assert.equal(vietnamToday(at(t)), "2026-12-25");
    assert.ok(!isBookableDate("2026-12-24", at(t)));
    assert.ok(isBookableDate("2026-12-25", at(t)));
    assert.ok(validate({ ...guest, tourDate: "2026-12-24" }, at(t)));
  }
  assert.equal(vietnamToday(at("2026-12-24T16:59:00Z")), "2026-12-24");
  const now = at("2026-12-24T03:00:00Z");
  for (const bad of ["2027-02-30", "2027-02-29", "2027-13-01", "2027-00-10", "2027-1-5", "", "2028-12-25"]) assert.ok(!isBookableDate(bad, now), bad);
  assert.ok(isBookableDate("2028-02-29", now), "leap day");
  assert.ok(isBookableDate("2028-12-24", now));
  assert.equal(lastBookableDate("2028-02-29"), "2030-02-28", "same as interval '2 years'");
});

test("Toddlers: never promised free, counted in the group limit, quoted by a person", () => {
  const cham = EN_TOUR_BY_CODE["HA-CHAM"];
  assert.equal(estimate(cham.options[0], 2, 0, 1).quoteOnly, true);
  assert.ok(validate({ ...guest, adults: 38, children: 0, infants: 3 }));
  assert.equal(validate({ ...guest, adults: 38, children: 0, infants: 2 }), null);
  const d = buildInquiryPayload(cham, { ...guest, infants: 1 }, "/x").details;
  assert.match(d, /TODDLERS UNDER 4: 1\./);
  assert.match(d, /group of 4/);
  assert.match(d, /QUOTE NEEDED/);
  assert.ok(!/free/i.test(d + read("components/EnTourRequestForm.tsx")));
});

test("Attempt id: kept for a resend (A, B, A and a second tab), finished after the answer", () => {
  const store = new Map<string, string>();
  const g = globalThis as unknown as { localStorage?: unknown };
  const real = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) } });
  try {
    const A = { name: "QA Secret Name", phone: "+10000000001", opt: "morning" }, B = { ...A, opt: "afternoon" };
    const a1 = attemptIdFor(A), b1 = attemptIdFor(B);
    assert.notEqual(a1, b1);
    assert.equal(attemptIdFor(A), a1, "A after B keeps the id of A");
    attemptDone(B);
    assert.equal(attemptIdFor(A), a1, "finishing B does not finish A");
    attemptDone(A);
    assert.notEqual(attemptIdFor(A), a1, "same details on purpose after the answer: a new request");
    // Two tabs pressing send at the same moment: each reads before the other writes anything.
    const before = new Map(store), t1 = attemptIdFor({ ...A, hotel: "H" });
    store.clear(); for (const [k, v] of before) store.set(k, v);
    assert.equal(attemptIdFor({ ...A, hotel: "H" }), t1, "same moment, same id");
    const ids = new Set(Array.from({ length: 20000 }, (_, i) => attemptIdFor({ ...A, i })));
    assert.equal(ids.size, 20000, "different details never share an id");
    for (const id of [...ids].slice(0, 200)) assert.match(id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    assert.ok(![...store.values()].join().match(/QA Secret|10000000001/), "no guest details stored");
  } finally { if (real) Object.defineProperty(globalThis, "localStorage", real); else delete g.localStorage; }
});
