import test from "node:test";
import assert from "node:assert/strict";
import { buildPlan, estimateProduct } from "../../lib/planner/engine";
import { validateRequest, nightsBetween } from "../../lib/planner/validate";
import type { CatalogProduct, PlannerRequest } from "../../lib/planner/contract";

const TODAY = "2026-12-12";
const req = (o: Partial<PlannerRequest> = {}): PlannerRequest => ({
  destination: "da-nang", arrival: "2027-02-01", departure: "2027-02-06", adults: 2, childAges: [],
  interests: ["culture"], pace: "balanced", needsHotel: true, flightBooked: false, hotelBooked: false,
  transport: "undecided", language: "ru", ...o,
});
const prod = (o: Partial<CatalogProduct> = {}): CatalogProduct => ({
  productId: "P1", slug: "ba-na-hills", destination: "da-nang", title: "Ba Na", durationHours: 8,
  interests: ["culture"], private: false, guideLanguages: ["ru"], weatherSensitive: false,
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

test("quote stays null while quoting is disabled, even with verified prices", () => {
  const r = buildPlan(req(), { catalog: cat(prod()), today: TODAY });
  assert.equal(r.quote.totalUsd, null);
  assert.ok(r.notes.includes("quote_disabled"));
  assert.equal(r.days[0].items[0].price, "verified_estimate");
});

test("quote computed from verified prices incl. child rule when enabled", () => {
  const r = buildPlan(req({ adults: 2, childAges: [5, 14] }), { catalog: cat(prod()), quotingEnabled: true, today: TODAY });
  assert.equal(r.quote.totalUsd, 50 * 2 + 30 + 50); // child 5 pays 30, teen 14 pays adult
  assert.equal(r.stage, "suggested_itinerary"); // a quote never becomes a booking
});

test("missing, unverified, stale or incomplete prices never produce a number", () => {
  const o = { today: TODAY, quotingEnabled: true };
  assert.equal(estimateProduct(prod({ price: { status: "missing", currency: "USD" } }), req(), o), null);
  assert.equal(estimateProduct(prod({ price: { status: "unverified", currency: "USD", adult: 10 } }), req(), o), null);
  assert.equal(estimateProduct(prod({ price: { status: "verified", currency: "USD", adult: 10 } }), req(), o), null); // no verifiedAt
  assert.equal(estimateProduct(prod({ price: { status: "verified", currency: "USD", adult: 10, verifiedAt: "2026-01-01" } }), req(), o), null); // stale
  assert.equal(estimateProduct(prod({ price: { status: "verified", currency: "VND", adult: 10, verifiedAt: "2026-12-01" } }), req(), o), null);
  assert.equal(estimateProduct(prod({ price: { status: "verified", currency: "USD", adult: 50, childMaxAge: 11, verifiedAt: "2026-12-01" } }), req({ childAges: [4] }), o), null); // child price missing
  const r = buildPlan(req(), { catalog: cat(prod({ price: { status: "missing", currency: "USD" } })), quotingEnabled: true, today: TODAY });
  assert.equal(r.quote.totalUsd, null);
  assert.equal(r.days[0].items[0].price, "needs_confirmation");
  assert.ok(r.notes.includes("partial_prices"));
});

test("filters by child age, transport and guide language; pace limits slots", () => {
  const a = prod({ productId: "A", minAge: 8 }), b = prod({ productId: "B", private: true }), c = prod({ productId: "C", guideLanguages: ["en"] });
  const r = buildPlan(req({ childAges: [4], transport: "shared_tour" }), { catalog: cat(a, b, c), today: TODAY });
  assert.equal(r.days.length, 0);
  const many = [1, 2, 3, 4, 5, 6].map((n) => prod({ productId: "X" + n }));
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
