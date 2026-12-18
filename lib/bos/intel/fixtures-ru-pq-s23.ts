/**
 * Synthetic §23 RU Phú Quốc pilot fixture (BP-002–004 §23, Ops Hub PR #30). ALL DATA IS SYNTHETIC.
 * No real customers, no real prices, no real metrics.
 */
import type { ResearchSignalInput } from "./market-intelligence";
import type { InquiryInput } from "../leads/lead-generation";
import type { GrowthInput } from "../growth/growth-intelligence";
import type { BookingRecord, DepositRecord, RateCheckInput, ReceiptEvidence, SupplierCostRecord } from "../supplier/supplier-finance";

export const AS_OF = "2026-12-18T10:00:00+07:00";
export const LANDING = "https://www.govietstay.com/ru/phu-quoc/individualnye-ekskursii";

export const signals: ResearchSignalInput[] = [
  {
    id: "sig-ru-pq-private-choice", recordType: "research_signal", market: "RU/CIS",
    topic: "Russian-speaking guests with little time unsure whether to choose north, south or sea day on Phú Quốc",
    intent: "purchase", confidence: "medium",
    limits: "Commercial hypothesis to test, not a market conclusion; channel rights not yet verified.",
    sourceRef: "ops-hub PR30 §23.1 (" + LANDING + ")", verifiedDate: "2026-12-17", verification: "verified",
    provenance: { status: "manual", source: "ops-hub PR30 §23.1", asOf: AS_OF },
    product: "Phú Quốc · private tour", channel: "Dzen", landingUrl: LANDING,
    angle: "One relaxed route for a family day instead of trying the whole island",
  },
  {
    id: "sig-ru-pq-winter-direct", recordType: "research_signal", market: "RU/CIS",
    topic: "Winter direct flights from KZ/UZ/BY arrive in Phú Quốc", intent: "research", confidence: "medium",
    limits: "Schedule for the season not fully reconfirmed.", sourceRef: "ops-hub #8 Grok CI-05 batch 2",
    verifiedDate: "2026-12-13", verification: "verified",
    provenance: { status: "manual", source: "ops-hub #8 CI-05 batch 2", asOf: AS_OF },
    product: "Phú Quốc · private tour", channel: "Dzen", landingUrl: LANDING,
  },
  // negative fixtures
  { id: "sig-unverified", recordType: "research_signal", market: "RU/CIS", topic: "rumor", intent: "research", confidence: "low", limits: "n/a",
    sourceRef: "forum post", verifiedDate: "2026-12-10", verification: "unverified", provenance: { status: "manual", source: "forum", asOf: AS_OF } },
  { id: "sig-no-source", recordType: "research_signal", market: "RU/CIS", topic: "no source", intent: "comparison", confidence: "low", limits: "n/a",
    sourceRef: "", verifiedDate: "2026-12-10", verification: "verified", provenance: { status: "manual", source: "", asOf: AS_OF } },
  { id: "sig-stale", recordType: "research_signal", market: "RU/CIS", topic: "old season note", intent: "research", confidence: "medium", limits: "old",
    sourceRef: "ops-hub note", verifiedDate: "2026-03-01", verification: "verified", provenance: { status: "manual", source: "ops-hub note", asOf: AS_OF } },
  { id: "sig-expired", recordType: "research_signal", market: "RU/CIS", topic: "promo window", intent: "purchase", confidence: "high", limits: "promo ended",
    sourceRef: "ops-hub note", verifiedDate: "2026-12-01", expiresDate: "2026-12-10", verification: "verified", provenance: { status: "manual", source: "ops-hub note", asOf: AS_OF } },
];

const base = { market: "RU/CIS", language: "ru", channel: "Telegram", sourceKind: "guest_inbound_message", consent: "given", campaignId: "phu-quoc-ru-sample",
  provenance: { status: "fixture", source: "synthetic §23 pilot", asOf: AS_OF } } as const;

export const inquiries: InquiryInput[] = [
  { ...base, ref: "DEMO-PQ01", intent: "quote_request", need: "Частный тур по югу Фукуока для семьи", trip: { dates: "2027-01-10", pax: 4, destination: "Phú Quốc", product: "Phú Quốc · tour riêng miền Nam" } },
  { ...base, ref: "DEMO-PQ02", intent: "weather", need: "Какая погода на Фукуоке в январе?", trip: {} },
  { ...base, ref: "DEMO-PQ03", intent: "quote_request", need: "частный тур по югу фукуока для семьи", trip: { dates: "2027-01-10", pax: 4, destination: "Phú Quốc", product: "Phú Quốc · tour riêng miền Nam" } },
  { ...base, ref: "DEMO-PQ04", intent: "availability_check", need: "Есть ли места на морскую программу", trip: { destination: "Phú Quốc", product: "Phú Quốc · chương trình đi biển" }, consent: "unknown" },
  { ...base, ref: "DEMO-PQ05", intent: "quote_request", need: "Север Фукуока", trip: { destination: "Phú Quốc" }, sourceKind: "scraped", channel: "VK" },
  { ...base, ref: "DEMO-PQ06", intent: "views_only", need: "profile view", trip: {}, sourceKind: "views_or_clicks" },
  { ...base, ref: "DEMO-PQ07", intent: "general_info", need: "Нужна ли виза?", trip: {} },
  { ...base, ref: "DEMO-PQ08", intent: "consultation_to_book", need: "Хотим снорклинг", trip: { pax: 2, destination: "Phú Quốc" }, channel: "Instagram-DM-unlisted" },
];

export const growthManualPilot: GrowthInput[] = [
  { stage: "traffic", n: null, sourceMode: "manual_pilot_input", source: "manual pilot log (synthetic)", asOf: AS_OF, status: "fixture", notStarted: true },
  { stage: "qualifiedInquiry", n: 1, sourceMode: "manual_pilot_input", source: "Lead Generation output (synthetic)", asOf: AS_OF, status: "fixture" },
  { stage: "quote", n: 1, sourceMode: "manual_pilot_input", source: "Sales manual workflow (synthetic)", asOf: AS_OF, status: "fixture" },
  { stage: "confirmedBooking", n: 1, sourceMode: "manual_pilot_input", source: "Operations confirmation (synthetic)", asOf: AS_OF, status: "fixture" },
  { stage: "verifiedReceipt", n: 0, sourceMode: "manual_pilot_input", source: "Supplier & Finance verification (synthetic)", asOf: AS_OF, status: "fixture" },
];

// Synthetic amounts only — not real supplier rates.
export const rateOk: RateCheckInput = {
  rate: { rateRef: "RATE-SYN-01", supplierRef: "SUP-SYN-A", product: "Phú Quốc · tour riêng miền Nam", currency: "VND", supplierCost: 1000000,
    validFrom: "2026-12-01", validUntil: "2027-03-31", availability: "confirmed", terms: { cancellation: "synthetic terms", change: "synthetic terms" },
    evidenceSource: "synthetic supplier sheet", verifiedAt: "2026-12-15", visibility: "restricted" },
  sellingPrice: 1400000, sellingCurrency: "VND", serviceDate: "2027-01-10", marginRule: { minMarginRatio: 0.15 },
};
export const rateStale: RateCheckInput = { ...rateOk, rate: { ...rateOk.rate, rateRef: "RATE-SYN-02", validFrom: "2026-06-01", validUntil: "2026-11-30" } };

export const booking: BookingRecord = { bookingRef: "BK-SYN-01", status: "confirmed", serviceDate: "2027-01-10", confirmedBy: "operations" };
export const costs: SupplierCostRecord[] = [{ bookingRef: "BK-SYN-01", rateRef: "RATE-SYN-01", amount: 1000000, currency: "VND", visibility: "restricted" }];
export const deposits: DepositRecord[] = [{ bookingRef: "BK-SYN-01", expectedAmount: 420000, currency: "VND", visibility: "restricted" }];
export const screenshotReceipt: ReceiptEvidence = { bookingRef: "BK-SYN-01", kind: "screenshot", amount: 420000, currency: "VND", visibility: "restricted" };
export const verifiedReceipt: ReceiptEvidence = { bookingRef: "BK-SYN-01", kind: "bank_statement_line", amount: 420000, currency: "VND", verifiedBy: "payments-owner-role", verifiedAt: "2026-12-18", visibility: "restricted" };
