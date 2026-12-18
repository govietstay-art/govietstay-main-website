/**
 * GVS-BOS 2027 — Supplier & Finance (Grok Bot). Pure READ-ONLY validation, no UI, no network, no storage.
 * Validates supplier rate evidence; keeps booking / supplier cost / deposit / verified receipt separate.
 * Restricted values (supplier cost, NET, margin, amounts) never appear in non-restricted output.
 * Any payment or accounting mutation is rejected.
 */
import type { RateCheckResult } from "../contract";
import { isDate } from "../intel/market-intelligence";
import type { LessonInput } from "../intel/knowledge-handoff";

export type Currency = "VND" | "USD";
export const ALLOWED_CURRENCIES: Currency[] = ["VND", "USD"];

/** Existing authorized supplier/rate evidence shape (restricted). */
export type SupplierRateEvidence = {
  rateRef: string;
  supplierRef: string;
  product: string;
  currency: string;
  /** RESTRICTED supplier cost per unit. */
  supplierCost: number | null;
  validFrom: string;
  validUntil: string;
  availability: "confirmed" | "on_request" | "unavailable" | "unknown";
  terms: { cancellation?: string; change?: string; includes?: string[] };
  evidenceSource: string;
  verifiedAt?: string;
  visibility: "restricted";
};

export type MarginRule = {
  /** Minimum margin as a fraction of selling price, e.g. 0.15. */
  minMarginRatio: number;
  /** Approved exception reference, if an owner approved going below the minimum. */
  approvedExceptionRef?: string;
};

export type RateCheckInput = {
  rate: SupplierRateEvidence;
  /** Selling price quoted/planned to the guest (restricted in this module's internal result). */
  sellingPrice: number | null;
  sellingCurrency: string;
  serviceDate: string;
  marginRule: MarginRule;
};

export type Failure = RateCheckResult["failures"][number];

/** Internal result: restricted. Contains values; only for authorized callers. */
export type RestrictedRateResult = RateCheckResult & {
  visibility: "restricted";
  rateRef: string;
  details: string[];
  marginRatio: number | null;
  exceptionApplied: boolean;
  mode: "read_only_validation";
};

/** Non-restricted projection: flags only, no prices, costs or margins. Matches contract RateCheckResult. */
export type PublicRateResult = RateCheckResult & { rateRef: string; mode: "read_only_validation"; visibility: "restricted" };

export function checkRate(input: RateCheckInput, asOf: string): RestrictedRateResult {
  const { rate } = input;
  const failures: Failure[] = [];
  const details: string[] = [];
  const today = asOf.slice(0, 10);
  const add = (f: Failure, d: string) => { if (!failures.includes(f)) failures.push(f); details.push(d); };

  if (rate.supplierCost === null || !Number.isFinite(rate.supplierCost) || rate.supplierCost <= 0) add("validity", "supplier cost missing or not positive");
  if (input.sellingPrice === null || !Number.isFinite(input.sellingPrice) || input.sellingPrice <= 0) add("validity", "selling price missing or not positive");
  if (!ALLOWED_CURRENCIES.includes(rate.currency as Currency)) add("currency", "supplier currency not allowed");
  if (rate.currency !== input.sellingCurrency) add("currency", "supplier and selling currency differ; no FX conversion applied");

  if (!isDate(rate.validFrom) || !isDate(rate.validUntil) || !isDate(input.serviceDate) || !isDate(today)) add("validity", "invalid validity or service date");
  else {
    if (rate.validUntil < rate.validFrom) add("validity", "validity window inverted");
    if (rate.validUntil < today) add("stale-rate", "rate validity ended before today");
    if (input.serviceDate < rate.validFrom || input.serviceDate > rate.validUntil) add("validity", "service date outside rate validity");
  }
  if (!rate.evidenceSource?.trim() || !rate.verifiedAt || !isDate(rate.verifiedAt)) add("validity", "rate evidence source or verification date missing");

  if (rate.availability !== "confirmed") add("availability", "availability is " + rate.availability);
  if (!rate.terms?.cancellation?.trim() || !rate.terms?.change?.trim()) add("terms", "cancellation/change terms missing");

  let marginRatio: number | null = null;
  let exceptionApplied = false;
  if (input.sellingPrice && rate.supplierCost && input.sellingPrice > 0 && rate.currency === input.sellingCurrency) {
    marginRatio = Math.round(((input.sellingPrice - rate.supplierCost) / input.sellingPrice) * 10000) / 10000;
    if (input.sellingPrice < rate.supplierCost) add("margin", "selling price below supplier cost");
    else if (marginRatio < input.marginRule.minMarginRatio) {
      if (input.marginRule.approvedExceptionRef?.trim()) { exceptionApplied = true; details.push("margin below minimum, covered by approved exception"); }
      else add("margin", "margin below minimum and no approved exception");
    }
  }
  return { ok: failures.length === 0, failures, restricted: true, visibility: "restricted", rateRef: rate.rateRef, details, marginRatio, exceptionApplied, mode: "read_only_validation" };
}

/** Strip every restricted value; safe to pass to Sales/Marketing/shared views. */
export function toPublicRateResult(r: RestrictedRateResult): PublicRateResult {
  return { ok: r.ok, failures: [...r.failures], restricted: true, rateRef: r.rateRef, mode: "read_only_validation", visibility: "restricted" };
}

// ---------- Records kept separate ----------
export type BookingRecord = { bookingRef: string; status: "pending" | "confirmed" | "cancelled"; serviceDate: string; confirmedBy?: "operations" };
export type SupplierCostRecord = { bookingRef: string; rateRef: string; amount: number; currency: string; visibility: "restricted" };
export type DepositRecord = { bookingRef: string; expectedAmount: number; currency: string; visibility: "restricted" };
export type ReceiptEvidence = {
  bookingRef: string;
  kind: "bank_statement_line" | "payment_gateway_record" | "cash_log_signed" | "screenshot" | "guest_claim" | "chat_message";
  amount: number;
  currency: string;
  verifiedBy?: string;
  verifiedAt?: string;
  visibility: "restricted";
};
export type VerifiedReceipt = { bookingRef: string; amount: number; currency: string; kind: ReceiptEvidence["kind"]; verifiedAt: string; visibility: "restricted" };

export type ReceiptDecision =
  | { ok: true; receipt: VerifiedReceipt }
  | { ok: false; reason: "unverified-evidence-type" | "not-verified-by-authorized-person" | "amount-or-currency-invalid" | "unknown-booking" };

const VERIFIABLE: ReceiptEvidence["kind"][] = ["bank_statement_line", "payment_gateway_record", "cash_log_signed"];

export function verifyReceipt(e: ReceiptEvidence, bookings: readonly BookingRecord[]): ReceiptDecision {
  if (!bookings.some((b) => b.bookingRef === e.bookingRef)) return { ok: false, reason: "unknown-booking" };
  if (!VERIFIABLE.includes(e.kind)) return { ok: false, reason: "unverified-evidence-type" };
  if (!e.verifiedBy?.trim() || !e.verifiedAt || !isDate(e.verifiedAt.slice(0, 10))) return { ok: false, reason: "not-verified-by-authorized-person" };
  if (!Number.isFinite(e.amount) || e.amount <= 0 || !ALLOWED_CURRENCIES.includes(e.currency as Currency)) return { ok: false, reason: "amount-or-currency-invalid" };
  return { ok: true, receipt: { bookingRef: e.bookingRef, amount: e.amount, currency: e.currency, kind: e.kind, verifiedAt: e.verifiedAt, visibility: "restricted" } };
}

export type FinanceSummaryRestricted = {
  visibility: "restricted";
  bookingRef: string;
  bookingStatus: BookingRecord["status"];
  supplierCost: number | null;
  depositExpected: number | null;
  verifiedReceived: number | null;
  balanceOutstanding: number | null;
  receiptsRejected: { reason: string }[];
};
export type FinanceSummaryPublic = { visibility: "restricted"; bookingRef: string; bookingStatus: BookingRecord["status"]; depositState: "verified" | "partial" | "none" | "unknown"; receiptCount: number };

/** Separate the four record types for one booking. Never infers payment from booking status. */
export function summarizeBookingFinance(booking: BookingRecord, costs: readonly SupplierCostRecord[], deposits: readonly DepositRecord[], evidence: readonly ReceiptEvidence[], allBookings: readonly BookingRecord[] = [booking]) {
  const cost = costs.filter((c) => c.bookingRef === booking.bookingRef);
  const dep = deposits.find((d) => d.bookingRef === booking.bookingRef);
  const rejected: { reason: string }[] = [];
  const verified: VerifiedReceipt[] = [];
  for (const e of evidence.filter((x) => x.bookingRef === booking.bookingRef)) {
    const d = verifyReceipt(e, allBookings);
    if (d.ok) verified.push(d.receipt); else rejected.push({ reason: d.reason });
  }
  const received = verified.length ? verified.reduce((s, r) => s + r.amount, 0) : evidence.some((x) => x.bookingRef === booking.bookingRef) ? 0 : null;
  const restricted: FinanceSummaryRestricted = {
    visibility: "restricted", bookingRef: booking.bookingRef, bookingStatus: booking.status,
    supplierCost: cost.length ? cost.reduce((s, c) => s + c.amount, 0) : null,
    depositExpected: dep ? dep.expectedAmount : null,
    verifiedReceived: received,
    balanceOutstanding: dep && received !== null ? Math.max(0, dep.expectedAmount - received) : null,
    receiptsRejected: rejected,
  };
  let depositState: FinanceSummaryPublic["depositState"] = "unknown";
  if (dep && received !== null) depositState = received >= dep.expectedAmount ? "verified" : received > 0 ? "partial" : "none";
  else if (!dep && received === null) depositState = "unknown";
  const pub: FinanceSummaryPublic = { visibility: "restricted", bookingRef: booking.bookingRef, bookingStatus: booking.status, depositState, receiptCount: verified.length };
  return { restricted, public: pub, verifiedReceipts: verified };
}

// ---------- Mutation guard ----------
export const MUTATION_OPS = ["record_payment", "mark_paid", "refund", "update_ledger", "change_booking_status", "write_accounting", "issue_invoice", "delete_receipt"] as const;
export class ReadOnlyViolation extends Error {
  readonly code = "UNAUTHORIZED_WRITE_REJECTED";
  constructor(op: string) { super("Supplier & Finance is read_only_validation; rejected mutation: " + op); }
}
/** Only "validate" is allowed. Anything else throws. */
export function assertReadOnly(op: string): "read_only_validation" {
  if (op !== "validate") throw new ReadOnlyViolation(op);
  return "read_only_validation";
}
export function requestMutation(op: string): { ok: false; code: "UNAUTHORIZED_WRITE_REJECTED"; op: string } {
  return { ok: false, code: "UNAUTHORIZED_WRITE_REJECTED", op };
}

export function supplierLesson(asOf: string, kind: "stale" | "unverified-payment"): LessonInput {
  return kind === "stale"
    ? { lessonKey: "supplier-finance/check-rate-validity-before-quote", domain: "supplier-finance",
        lesson: "Check that a supplier rate is still valid for the service date before a quote is prepared.",
        evidence: "Supplier & Finance validation flagged an expired rate in this run.", outcome: "The stale rate was blocked from quote preparation.",
        sourceRef: "gvs-bos supplier-finance run", sourceDate: asOf.slice(0, 10), version: "1", confidence: "medium",
        limitations: "Validation only; Operations confirms availability.", sensitivity: "public-safe" }
    : { lessonKey: "supplier-finance/screenshot-is-not-verified-receipt", domain: "supplier-finance",
        lesson: "A payment screenshot or guest claim is not a verified receipt; receipts need statement, gateway or signed cash-log evidence checked by an authorized person.",
        evidence: "Supplier & Finance rejected unverified payment evidence in this run.", outcome: "Unverified payment claims stayed unverified.",
        sourceRef: "gvs-bos supplier-finance run", sourceDate: asOf.slice(0, 10), version: "1", confidence: "medium",
        limitations: "Does not perform any payment or accounting action.", sensitivity: "public-safe" };
}
