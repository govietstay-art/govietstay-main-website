import test from "node:test";
import assert from "node:assert/strict";
import { buildPlan, estimateProduct } from "../../lib/planner/engine";
import { validateRequest, nightsBetween } from "../../lib/planner/validate";
import { fromSmartTourStatus, type CatalogProduct, type PlannerRequest } from "../../lib/planner/contract";

const TODAY = "2026-12-12";
const req = (o: Partial<PlannerRequest> = {}): PlannerRequest => ({
  destination: "da-nang", arrival: "2027-02-01", departure: "2027-02-06", adults: 2, childAges: [],
  interests: ["culture"], pace: "balanced", needsHotel: true, flightBooked: false, hotelBooked: false,
  transport: "undecided", language: "ru", ...o,
});
const prod = (o: Partial<CatalogProduct> = {}): CatalogProduct => ({
  productId: "P1", slug: "ba-na-hills", destination: "da-nang", title: "Ba Na", durationHours: 8,
  interests: ["culture"], private: false, guideLanguages: ["ru"], weatherSensitive: false, travelMinutes: 30,
  conditions: { includes: ["transfer"], excludes: ["lunch"], depositPercent: 30, cancellation: "see policy" },
  price: { status: "verified", currency: "USD", adult: 50, child: 30, childMaxAge: 11, verifiedAt: "2026-12-01", source: "test" }, ...o,
});
const cat = (...p: CatalogProduct[]) => ({ listProducts: () => p });

test("valid request has no issues; bad input is flagged", () => {
  assert.deepEqual(validateRequest(req(), TODAY), []);
  const codes = (r: PlannerRequest) => validateRequest(r, TODAY).map((i) => i.code);
  assert.ok(codes(req({ destination: " " })).includes("destination_required"));
  assert.ok(codes(req({ departure: "2027-02-01" })).includes("date_order"));
  assert.ok(codes(req({ arrival: "2026-12-01", departure: "2026-12-05" })).includes("date_past"));
  assert.ok(codes(req({ arrival: "2027-02-30" })).includes("date_invalid"));
  assert.ok(codes(req({ departure: "2027-06-01" })).includes("stay_too_long"));
  assert.ok(codes(req({ adults: 0 })).includes("adults_range"));
  assert.ok(codes(req({ childAges: [18] })).includes("child_age_range"));
  assert.ok(codes(req({ budgetUsdPerPerson: -1 })).includes("budget_range"));
  assert.ok(codes(req({ interests: ["x" as never] })).includes("interest_unknown"));
  assert.ok(codes(req({ specialNeeds: "a".repeat(301) })).includes("special_needs_too_long"));
  assert.equal(nightsBetween("2027-02-01", "2027-02-06"), 5);
});

test("empty catalog: no itinerary, no price, never a booking", () => {
  const r = buildPlan(req(), { today: TODAY });
  assert.equal(r.days.length, 0);
  assert.equal(r.quote.totalUsd, null);
  assert.equal(r.confirmedBooking, null);
  assert.equal(r.stage, "suggested_itinerary");
  assert.ok(r.notes.includes("catalog_empty"));
  assert.ok(r.needsConfirmation.includes("price") && r.needsConfirmation.includes("availability"));
});

test("quoting OFF: no per-product price or total anywhere in the result", () => {
  const r = buildPlan(req({ childAges: [5] }), { catalog: cat(prod()), today: TODAY });
  assert.equal(r.quote.totalUsd, null);
  assert.equal(r.quote.totals, null);
  assert.ok(r.notes.includes("quote_disabled"));
  const it = r.days[0].items[0];
  assert.equal(it.price, "not_quoted");
  assert.equal(it.estimate, undefined);
  assert.doesNotMatch(JSON.stringify(r), /"estimate"|"adult"|"verifiedAt"|"amount"/);
});

test("quoting ON: totals from verified prices incl. child rule", () => {
  const r = buildPlan(req({ adults: 2, childAges: [5, 14] }), { catalog: cat(prod()), quotingEnabled: true, today: TODAY });
  assert.equal(r.quote.totalUsd, 50 * 2 + 30 + 50); // child 5 pays 30, teen 14 pays adult
  assert.deepEqual(r.quote.totals, { USD: 180, VND: 0 });
  assert.equal(r.days[0].items[0].estimate?.amount, 180);
  assert.equal(r.stage, "suggested_itinerary"); // a quote never becomes a booking
});

test("missing, unverified, stale or incomplete prices never produce a number", () => {
  const o = { today: TODAY, quotingEnabled: true };
  const P = (price: CatalogProduct["price"]) => prod({ price });
  assert.equal(estimateProduct(P({ status: "missing", currency: "USD" }), req(), o), null);
  assert.equal(estimateProduct(P({ status: "published_unverified", currency: "USD", adult: 10, verifiedAt: "2026-12-01" }), req(), o), null);
  assert.equal(estimateProduct(P({ status: "conflict", currency: "USD", adult: 10, verifiedAt: "2026-12-01" }), req(), o), null);
  assert.equal(estimateProduct(P({ status: "verified", currency: "USD", adult: 10 }), req(), o), null); // no verifiedAt
  assert.equal(estimateProduct(P({ status: "verified", currency: "USD", adult: 10, verifiedAt: "2026-01-01" }), req(), o), null); // stale
  assert.equal(estimateProduct(P({ status: "verified", currency: "USD", adult: 0, verifiedAt: "2026-12-01" }), req(), o), null);
  const r = buildPlan(req(), { catalog: cat(P({ status: "missing", currency: "USD" })), quotingEnabled: true, today: TODAY });
  assert.equal(r.quote.totalUsd, null);
  assert.equal(r.days[0].items[0].price, "needs_confirmation");
  assert.ok(r.notes.includes("partial_prices"));
});

test("child price 0 is never free; missing child policy is never guessed", () => {
  const o = { today: TODAY };
  const base = { status: "verified" as const, currency: "USD" as const, adult: 50, verifiedAt: "2026-12-01" };
  assert.equal(estimateProduct(prod({ price: { ...base, child: 0, childMaxAge: 11 } }), req({ childAges: [5] }), o), null);
  assert.equal(estimateProduct(prod({ price: { ...base, childMaxAge: 11 } }), req({ childAges: [5] }), o), null);
  assert.equal(estimateProduct(prod({ price: { ...base, child: 30 } }), req({ childAges: [5] }), o), null); // no age rule
  assert.equal(estimateProduct(prod({ price: { ...base } }), req({ childAges: [] }), o)?.amount, 100); // adults only is fine
});

test("VND prices: native totals; USD only with a fresh FX rate", () => {
  const vnd = prod({ price: { status: "verified", currency: "VND", adult: 1_250_000, verifiedAt: "2026-12-01" } });
  const o = { catalog: cat(vnd), quotingEnabled: true, today: TODAY };
  const noFx = buildPlan(req(), o);
  assert.deepEqual(noFx.quote.totals, { USD: 0, VND: 2_500_000 });
  assert.equal(noFx.quote.totalUsd, null);
  assert.ok(noFx.notes.includes("no_fx_rate"));
  const stale = buildPlan(req(), { ...o, fx: { vndPerUsd: 25_000, asOf: "2026-11-01" } });
  assert.equal(stale.quote.totalUsd, null);
  const ok = buildPlan(req(), { ...o, fx: { vndPerUsd: 25_000, asOf: "2026-12-10" } });
  assert.equal(ok.quote.totalUsd, 100);
});

test("budget: within / over / unknown, and budget-aware selection only when quoting is on", () => {
  const cheap = prod({ productId: "C", price: { status: "verified", currency: "USD", adult: 20, verifiedAt: "2026-12-01" } });
  const dear = prod({ productId: "D", price: { status: "verified", currency: "USD", adult: 200, verifiedAt: "2026-12-01" } });
  const o = { catalog: cat(dear, cheap), quotingEnabled: true, today: TODAY };
  const r = buildPlan(req({ budgetUsdPerPerson: 100 }), o); // total budget 200 for 2
  assert.deepEqual(r.days.flatMap((d) => d.items.map((i) => i.productId)), ["C"]);
  assert.equal(r.budget.status, "within");
  const none = buildPlan(req({ budgetUsdPerPerson: 10 }), { ...o, catalog: cat(cheap) }); // 40 > 20 → excluded, not "over"
  assert.equal(none.days.length, 0);
  assert.ok(none.notes.includes("budget_excluded"));
  assert.equal(buildPlan(req({ budgetUsdPerPerson: 100 }), { ...o, quotingEnabled: false }).budget.status, "unknown");
  // quoting off: selection must not depend on hidden prices
  const off = buildPlan(req({ budgetUsdPerPerson: 100 }), { ...o, quotingEnabled: false });
  assert.equal(off.days.flatMap((d) => d.items).length, 2);
});

test("duration and travel time: daily load limit by pace, long day flagged", () => {
  const a = prod({ productId: "A", durationHours: 5, travelMinutes: 60 }); // load 7h
  const b = prod({ productId: "B", durationHours: 3, travelMinutes: 30 }); // load 4h
  const r = buildPlan(req({ pace: "balanced" }), { catalog: cat(a, b), today: TODAY }); // cap 9h: 7+4>9 → split over days
  assert.deepEqual(r.days.map((d) => d.items.map((i) => i.productId)), [["A"], ["B"]]);
  const big = prod({ productId: "BIG", durationHours: 9, travelMinutes: 90 });
  const l = buildPlan(req({ pace: "relaxed" }), { catalog: cat(big), today: TODAY });
  assert.equal(l.days[0].items[0].longDay, true);
  assert.ok(l.needsConfirmation.includes("transport"));
});

test("unknown travel time or conditions are flagged, listed conditions are passed through", () => {
  const r = buildPlan(req(), { catalog: cat(prod({ travelMinutes: undefined, conditions: undefined })), today: TODAY });
  assert.equal(r.days[0].items[0].travelMinutesOneWay, null);
  assert.equal(r.days[0].items[0].conditions, "needs_confirmation");
  assert.ok(r.needsConfirmation.includes("conditions"));
  const ok = buildPlan(req(), { catalog: cat(prod()), today: TODAY });
  assert.equal(ok.days[0].items[0].conditions, "listed");
  assert.equal(ok.days[0].items[0].conditionsDetail?.depositPercent, 30);
  assert.ok(!ok.needsConfirmation.includes("conditions"));
});

test("Smart Tour price statuses map onto registry statuses; only verified_rate is usable", () => {
  assert.equal(fromSmartTourStatus("verified_rate"), "verified");
  assert.equal(fromSmartTourStatus("needs_confirmation"), "missing");
  for (const x of ["catalog_reference", "historical_actual", "historical_estimate", "manual_estimate"] as const)
    assert.equal(fromSmartTourStatus(x), "published_unverified");
});

test("filters by child age, transport and guide language; pace limits slots", () => {
  const a = prod({ productId: "A", minAge: 8 }), b = prod({ productId: "B", private: true }), c = prod({ productId: "C", guideLanguages: ["en"] });
  const r = buildPlan(req({ childAges: [4], transport: "shared_tour" }), { catalog: cat(a, b, c), today: TODAY });
  assert.equal(r.days.length, 0);
  const many = [1, 2, 3, 4, 5, 6].map((n) => prod({ productId: "X" + n, durationHours: 2 }));
  assert.equal(buildPlan(req({ pace: "relaxed" }), { catalog: cat(...many), today: TODAY }).days[0].items.length, 1);
  assert.equal(buildPlan(req({ pace: "active" }), { catalog: cat(...many), today: TODAY }).days[0].items.length, 3);
});

test("weather-sensitive items get a rain alternative and a confirmation flag; days stay interior", () => {
  const wet = prod({ productId: "W", weatherSensitive: true }), dry = prod({ productId: "D" });
  const r = buildPlan(req(), { catalog: cat(wet, dry), today: TODAY });
  assert.equal(r.days[0].date, "2027-02-02");
  assert.equal(r.days.at(-1)!.date <= "2027-02-05", true);
  assert.equal(r.days[0].items.find((i) => i.productId === "W")!.rainAlternativeProductId, "D");
  assert.ok(r.needsConfirmation.includes("weather_alternative"));
});

test("hotel/flight flags drive confirmation list; handoff has no price or booking claim", () => {
  const r = buildPlan(req({ needsHotel: true, hotelBooked: true, flightBooked: true, specialNeeds: "коляска" }), { today: TODAY });
  assert.ok(!r.needsConfirmation.includes("hotel") && !r.needsConfirmation.includes("flights"));
  assert.ok(r.needsConfirmation.includes("special_needs"));
  assert.match(r.handoffText, /не бронь, не цена/);
  assert.match(r.handoffText, /коляска/);
});
