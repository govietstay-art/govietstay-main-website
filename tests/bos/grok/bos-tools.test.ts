import test from "node:test";
import assert from "node:assert/strict";
import { runMarketIntelligence, signalToLead, validateSignal } from "../../../lib/bos/intel/market-intelligence";
import { exportCandidates, buildCandidate, stableDedupeId, type LessonInput } from "../../../lib/bos/intel/knowledge-handoff";
import { runLeadGeneration, dedupKey } from "../../../lib/bos/leads/lead-generation";
import { runGrowthIntelligence } from "../../../lib/bos/growth/growth-intelligence";
import * as SF from "../../../lib/bos/supplier/supplier-finance";
import { validateCandidate } from "../../../lib/bos/contract";
import * as F from "../../../lib/bos/intel/fixtures-ru-pq-s23";

// ---------------- Market Intelligence ----------------
test("MI: accepts verified sourced fresh signals and ranks purchase intent first", () => {
  const r = runMarketIntelligence(F.signals, F.AS_OF);
  assert.deepEqual(r.accepted.map((s) => s.id), ["sig-ru-pq-private-choice", "sig-ru-pq-winter-direct"]);
  assert.equal(r.briefs[0].signalIds[0], "sig-ru-pq-private-choice");
  assert.deepEqual(r.briefs.map((b) => b.priority), [1, 2]);
  assert.equal(r.marketingHandoff[0].suggestedDraft.url, F.LANDING);
  assert.equal(r.marketingHandoff[0].publication, "not_published_requires_owner_approval");
});
test("MI: rejects unverified, missing-source, stale and expired signals", () => {
  const r = runMarketIntelligence(F.signals, F.AS_OF);
  const why = Object.fromEntries(r.rejected.map((x) => [x.id, x.reasons]));
  assert.ok(why["sig-unverified"].includes("unverified"));
  assert.ok(why["sig-no-source"].includes("missing-source"));
  assert.ok(why["sig-stale"].includes("stale"));
  assert.ok(why["sig-expired"].includes("stale"));
});
test("MI: rejects future verification date, bad market and duplicate id", () => {
  const s = F.signals[0];
  assert.ok(validateSignal({ ...s, verifiedDate: "2027-01-01" }, F.AS_OF).includes("future-verified-date"));
  assert.ok(validateSignal({ ...s, verifiedDate: "2026-02-30" }, F.AS_OF).includes("invalid-date"));
  const r = runMarketIntelligence([s, s], F.AS_OF);
  assert.ok(r.rejected[0].reasons.includes("duplicate-id"));
});
test("MI: research signal is never a lead", () => {
  const r = runMarketIntelligence(F.signals, F.AS_OF);
  assert.deepEqual(r.leads, []);
  assert.deepEqual(signalToLead(r.accepted[0]), { ok: false, reason: "research-signal-is-not-a-lead" });
  const lead = runMarketIntelligence([{ ...F.signals[0], recordType: "real_lead" as never }], F.AS_OF);
  assert.ok(lead.rejected[0].reasons.includes("not-a-research-signal"));
});
test("MI: deterministic output", () => {
  assert.deepEqual(runMarketIntelligence(F.signals, F.AS_OF), runMarketIntelligence(F.signals, F.AS_OF));
});

// ---------------- Lead Generation ----------------
test("LG: qualified commercial inquiry with trip parameter, consent, channel -> Sales handoff with one owner", () => {
  const r = runLeadGeneration([F.inquiries[0]], F.AS_OF);
  const d = r.decisions[0];
  assert.ok(d.ok);
  if (d.ok) {
    assert.equal(d.lead.ownerRole, "Bàn RU/CIS (mẫu)");
    assert.equal(d.lead.consent, "given");
    assert.equal(d.salesHandoff.action, "Chuẩn bị phương án và báo giá nháp");
    assert.equal(d.lead.dueDate, "2026-12-18");
  }
});
test("NEG-1 LG: weather-only inquiry rejected", () => {
  const d = runLeadGeneration([F.inquiries[1]], F.AS_OF).decisions[0];
  assert.equal(d.ok, false);
  if (!d.ok) { assert.equal(d.reason, "weather-or-views-only"); assert.equal(d.contractReason, "weather-or-views-only"); }
  const views = runLeadGeneration([F.inquiries[5]], F.AS_OF).decisions[0];
  assert.ok(!views.ok && views.reason === "weather-or-views-only");
});
test("NEG-2 LG: duplicate lead blocked by dedup (same request, different ref/casing)", () => {
  const r = runLeadGeneration([F.inquiries[0], F.inquiries[2]], F.AS_OF);
  assert.ok(r.decisions[0].ok);
  const d = r.decisions[1];
  assert.ok(!d.ok && d.reason === "duplicate");
  assert.equal(r.qualified.length, 1);
  const sameRef = runLeadGeneration([F.inquiries[0], { ...F.inquiries[0], need: "другой текст", trip: { pax: 3 } }], F.AS_OF);
  assert.ok(!sameRef.decisions[1].ok && sameRef.decisions[1].reason === "duplicate");
  const existing = runLeadGeneration([F.inquiries[0]], F.AS_OF, [dedupKey(F.inquiries[0])]);
  assert.ok(!existing.decisions[0].ok && existing.decisions[0].reason === "duplicate");
});
test("LG: no consent, scraped source, unauthorized channel, info-only, no trip parameter rejected", () => {
  const r = runLeadGeneration([F.inquiries[3], F.inquiries[4], F.inquiries[7], F.inquiries[6], { ...F.inquiries[0], ref: "DEMO-PQ09", trip: {} }], F.AS_OF);
  const reasons = r.decisions.map((d) => (d.ok ? "ok" : d.reason));
  assert.deepEqual(reasons, ["no-consent", "forbidden-source", "unauthorized-channel", "info-only", "no-trip-parameter"]);
  assert.equal(r.qualified.length, 0);
});
test("LG: contact info in payload rejected; unknown owner role rejected", () => {
  const c = runLeadGeneration([{ ...F.inquiries[0], need: "тур, пишите @guest_handle" }], F.AS_OF).decisions[0];
  assert.ok(!c.ok && c.reason === "contact-info-in-payload");
  const o = runLeadGeneration([{ ...F.inquiries[0], ownerRole: "someone" }], F.AS_OF).decisions[0];
  assert.ok(!o.ok && o.reason === "no-owner");
});

// ---------------- Growth Intelligence ----------------
test("GI: funnel counts with denominators, rates, manual pilot tagging", () => {
  const r = runGrowthIntelligence(F.growthManualPilot, F.AS_OF);
  assert.equal(r.stages.length, 5);
  const qi = r.stages[1];
  assert.equal(qi.n, 1); assert.equal(qi.sourceMode, "manual_pilot_input");
  const c = Object.fromEntries(r.conversions.map((x) => [x.from + ">" + x.to, x]));
  assert.equal(c["qualifiedInquiry>quote"].rate, 1);
  assert.equal(c["confirmedBooking>verifiedReceipt"].rate, 0);
  assert.equal(c["traffic>qualifiedInquiry"].state, "unknown");
  assert.equal(r.overall.rate, null);
});
test("GI: missing stage is unknown, zero denominator gives null, stale flagged", () => {
  const r = runGrowthIntelligence([
    { stage: "traffic", n: 0, sourceMode: "authorized_measurement", source: "authorized analytics", asOf: "2026-12-01T10:00:00+07:00", status: "authorized-live" },
    { stage: "qualifiedInquiry", n: 0, sourceMode: "manual_pilot_input", source: "manual", asOf: F.AS_OF, status: "manual" },
  ], F.AS_OF);
  assert.equal(r.stages[0].freshness, "stale");
  assert.equal(r.stages[2].valueState, "unknown"); assert.equal(r.stages[2].n, null);
  assert.equal(r.conversions[0].rate, null); assert.equal(r.conversions[0].reason, "denominator is 0");
});
test("GI: rejects mislabeled source modes, invalid counts, missing timezone", () => {
  const r = runGrowthIntelligence([
    { stage: "traffic", n: 5, sourceMode: "manual_pilot_input", source: "x", asOf: F.AS_OF, status: "authorized-live" },
    { stage: "quote", n: -1, sourceMode: "manual_pilot_input", source: "x", asOf: F.AS_OF, status: "manual" },
    { stage: "confirmedBooking", n: 1, sourceMode: "manual_pilot_input", source: "x", asOf: "2026-12-18", status: "manual" },
  ], F.AS_OF);
  assert.deepEqual(r.rejectedInputs.map((x) => x.reason), ["manual-input-must-be-tagged-manual-or-fixture", "invalid-count", "asOf-needs-timezone"]);
  assert.ok(r.stages.every((s) => s.n === null));
});

// ---------------- Supplier & Finance ----------------
test("SF: valid rate passes; public projection has flags only", () => {
  const r = SF.checkRate(F.rateOk, F.AS_OF);
  assert.equal(r.ok, true, JSON.stringify(r));
  const p = SF.toPublicRateResult(r);
  assert.deepEqual(Object.keys(p).sort(), ["failures", "mode", "ok", "rateRef", "restricted", "visibility"]);
  assert.ok(!JSON.stringify(p).includes("1000000"));
});
test("NEG-3 SF: stale supplier rate rejected", () => {
  const r = SF.checkRate(F.rateStale, F.AS_OF);
  assert.equal(r.ok, false);
  assert.ok(r.failures.includes("stale-rate"));
});
test("SF: currency mismatch, availability, terms, margin and approved exception", () => {
  assert.ok(SF.checkRate({ ...F.rateOk, sellingCurrency: "USD" }, F.AS_OF).failures.includes("currency"));
  assert.ok(SF.checkRate({ ...F.rateOk, rate: { ...F.rateOk.rate, availability: "on_request" } }, F.AS_OF).failures.includes("availability"));
  assert.ok(SF.checkRate({ ...F.rateOk, rate: { ...F.rateOk.rate, terms: {} } }, F.AS_OF).failures.includes("terms"));
  const low = SF.checkRate({ ...F.rateOk, sellingPrice: 1100000 }, F.AS_OF);
  assert.ok(low.failures.includes("margin"));
  const exc = SF.checkRate({ ...F.rateOk, sellingPrice: 1100000, marginRule: { minMarginRatio: 0.15, approvedExceptionRef: "EXC-SYN-1" } }, F.AS_OF);
  assert.equal(exc.ok, true); assert.equal(exc.exceptionApplied, true);
  assert.ok(SF.checkRate({ ...F.rateOk, serviceDate: "2027-04-15" }, F.AS_OF).failures.includes("validity"));
});
test("NEG-4 SF: unverified payment (screenshot / guest claim) rejected; verified statement accepted", () => {
  const s = SF.verifyReceipt(F.screenshotReceipt, [F.booking]);
  assert.ok(!s.ok && s.reason === "unverified-evidence-type");
  const g = SF.verifyReceipt({ ...F.screenshotReceipt, kind: "guest_claim" }, [F.booking]);
  assert.ok(!g.ok);
  const noVerifier = SF.verifyReceipt({ ...F.verifiedReceipt, verifiedBy: undefined }, [F.booking]);
  assert.ok(!noVerifier.ok && noVerifier.reason === "not-verified-by-authorized-person");
  assert.ok(SF.verifyReceipt(F.verifiedReceipt, [F.booking]).ok);
});
test("SF: booking, supplier cost, deposit and verified receipt kept separate", () => {
  const a = SF.summarizeBookingFinance(F.booking, F.costs, F.deposits, [F.screenshotReceipt]);
  assert.equal(a.restricted.bookingStatus, "confirmed");
  assert.equal(a.restricted.supplierCost, 1000000);
  assert.equal(a.restricted.depositExpected, 420000);
  assert.equal(a.restricted.verifiedReceived, 0);
  assert.equal(a.public.depositState, "none");
  assert.ok(!JSON.stringify(a.public).match(/1000000|420000/));
  const b = SF.summarizeBookingFinance(F.booking, F.costs, F.deposits, [F.verifiedReceipt]);
  assert.equal(b.restricted.verifiedReceived, 420000);
  assert.equal(b.public.depositState, "verified");
});
test("NEG-5 SF: unauthorized write / payment or accounting mutation rejected", () => {
  assert.equal(SF.assertReadOnly("validate"), "read_only_validation");
  for (const op of SF.MUTATION_OPS) {
    assert.throws(() => SF.assertReadOnly(op), (e: unknown) => e instanceof SF.ReadOnlyViolation);
    assert.deepEqual(SF.requestMutation(op), { ok: false, code: "UNAUTHORIZED_WRITE_REJECTED", op });
  }
});

// ---------------- Knowledge handoff ----------------
const lesson: LessonInput = {
  lessonKey: "lead-gen/views-and-weather-questions-are-not-leads", domain: "lead-gen", market: "RU/CIS", locale: "ru",
  lesson: "Views and weather-only questions are not leads.", evidence: "Synthetic checklist run.", outcome: "Only actionable inquiries reached Sales.",
  sourceRef: "gvs-bos lead-generation run", sourceDate: "2026-12-18", version: "1", confidence: "medium", limitations: "synthetic", sensitivity: "public-safe",
};
test("KH: valid lesson exports as pending candidate matching Claude contract + review row", () => {
  const r = exportCandidates([lesson]);
  assert.equal(r.shared.length, 1);
  const e = r.shared[0];
  assert.deepEqual(validateCandidate(e.candidate), []);
  assert.equal(e.candidate.status, "candidate");
  assert.equal(e.reviewRow.review_status, "pending");
  assert.equal(e.handoff_status, "pending_manual_or_authorized_intake");
  assert.equal(r.backbone_writes, 0);
  assert.equal(stableDedupeId("lead-gen", "RU/CIS", lesson.lessonKey), e.candidate.dedupeId);
});
test("KH: duplicate lessons dropped by stable dedupe id", () => {
  const r = exportCandidates([lesson, { ...lesson }]);
  assert.equal(r.shared.length, 1);
  assert.equal(r.duplicatesDropped.length, 1);
});
test("NEG-6 KH: sensitive / PII / supplier-cost / finance / credential candidates blocked from shared handoff", () => {
  const bad: LessonInput[] = [
    { ...lesson, lessonKey: "a", lesson: "Guest wrote from guest.person@example.com" },
    { ...lesson, lessonKey: "b", evidence: "called +84 912 345 678" },
    { ...lesson, lessonKey: "c", outcome: "passport C1234567 checked" },
    { ...lesson, lessonKey: "d", lesson: "reply to @some_guest on telegram" },
    { ...lesson, lessonKey: "e", lesson: "Supplier net rate was lower than expected" },
    { ...lesson, lessonKey: "f", evidence: "deposit amount confirmed on bank account" },
    { ...lesson, lessonKey: "g", limitations: "api_key stored in config" },
    { ...lesson, lessonKey: "h", derivedFromRawCustomerCase: true },
    { ...lesson, lessonKey: "i", evidence: "see https://example.org/private" },
    { ...lesson, lessonKey: "j", lesson: "quote was 1 400 000 VND" },
  ];
  const r = exportCandidates(bad);
  assert.equal(r.shared.length, 0);
  assert.equal(r.blocked.length, bad.length);
  const reasons = r.blocked.map((b) => b.reasons.join(","));
  assert.ok(reasons[0].includes("email"));
  assert.ok(reasons[1].includes("phone"));
  assert.ok(reasons[2].includes("passport"));
  assert.ok(reasons[4].includes("supplier-cost"));
  assert.ok(reasons[5].includes("finance-payment"));
  assert.ok(reasons[6].includes("credential"));
  assert.ok(reasons[7].includes("raw-customer-case"));
});
test("KH: internal-restricted lesson never enters shared export; credentials blocked even internally", () => {
  const r = exportCandidates([{ ...lesson, lessonKey: "int", sensitivity: "internal-restricted", evidence: "margin below minimum flagged" }]);
  assert.equal(r.shared.length, 0);
  assert.equal(r.internalRestricted.length, 1);
  assert.equal(r.internalRestricted[0].reviewRow.record.audience, "internal");
  const c = buildCandidate({ ...lesson, lessonKey: "int2", sensitivity: "internal-restricted", evidence: "token leaked" });
  assert.ok(!c.ok);
});

// ---------------- §23 RU Phú Quốc end-to-end (synthetic) ----------------
test("E2E §23 RU Phú Quốc: Market -> Marketing brief -> qualified inquiry -> Sales -> Care ref -> Growth/Supplier feedback -> knowledge candidate", () => {
  // 1. Market Intelligence -> Marketing Automation (Claude)
  const mi = runMarketIntelligence(F.signals, F.AS_OF);
  const top = mi.marketingHandoff[0];
  assert.equal(top.brief.market, "RU/CIS");
  assert.equal(top.suggestedDraft.channel, "Dzen");
  // Marketing marks draft ready (Claude) -> campaign snapshot
  const campaign = { id: "phu-quoc-ru-sample", name: top.suggestedDraft.name, market: "RU/CIS", channel: "Dzen" };

  // 2. Lead Generation -> International Sales (Claude)
  const lg = runLeadGeneration(F.inquiries.map((q) => ({ ...q, campaignId: campaign.id })), F.AS_OF);
  assert.equal(lg.qualified.length, 1);
  const sales = lg.decisions.find((d) => d.ok);
  assert.ok(sales && sales.ok);
  const handoff = sales.ok ? sales.salesHandoff : undefined;
  assert.equal(handoff?.ref, "DEMO-PQ01");
  assert.equal(handoff?.campaignId, campaign.id);
  assert.deepEqual(lg.rejected.map((x) => x.reason).sort(), ["duplicate", "forbidden-source", "info-only", "no-consent", "unauthorized-channel", "weather-or-views-only", "weather-or-views-only"].sort());

  // 3. Sales prepares quote only after Supplier & Finance check
  const stale = SF.toPublicRateResult(SF.checkRate(F.rateStale, F.AS_OF));
  assert.equal(stale.ok, false);
  const rate = SF.toPublicRateResult(SF.checkRate(F.rateOk, F.AS_OF));
  assert.equal(rate.ok, true);
  assert.ok(!JSON.stringify(rate).includes("1000000"));

  // 4. Operations confirms booking; receipt screenshot stays unverified
  const fin = SF.summarizeBookingFinance(F.booking, F.costs, F.deposits, [F.screenshotReceipt]);
  assert.equal(fin.public.depositState, "none");

  // 5. Customer Care (Claude) gets a reference-only task
  const careTask = { bookingRef: F.booking.bookingRef, stage: "pre-trip" as const, checklist: ["confirm pickup point and time", "confirm pax and children ages", "record unresolved issues"], ownerRole: handoff!.owner, due: F.booking.serviceDate };
  assert.equal(careTask.bookingRef, "BK-SYN-01");

  // 6. Growth feedback from manual pilot inputs
  const gr = runGrowthIntelligence(F.growthManualPilot, F.AS_OF);
  assert.equal(gr.stages[0].valueState, "unknown");
  assert.equal(gr.stages.find((s) => s.stage === "verifiedReceipt")?.n, 0);

  // 7. Knowledge candidates from all four tools -> pending handoff to existing #8 owner
  const lessons: LessonInput[] = [...mi.lessons, ...lg.lessons, ...gr.lessons, SF.supplierLesson(F.AS_OF, "stale"), SF.supplierLesson(F.AS_OF, "unverified-payment"),
    // a deliberately unsafe lesson to prove the filter in-chain
    { ...lesson, lessonKey: "unsafe", lesson: "supplier net cost for BK-SYN-01" }];
  const kh = exportCandidates(lessons);
  assert.equal(kh.handoff_status, "pending_manual_or_authorized_intake");
  assert.equal(kh.backbone_writes, 0);
  assert.ok(kh.shared.length >= 4, "expected lessons from tools, got " + kh.shared.length);
  assert.equal(kh.blocked.length, 1);
  for (const e of kh.shared) {
    assert.deepEqual(validateCandidate(e.candidate), []);
    assert.equal(e.reviewRow.review_status, "pending");
  }
  const dump = JSON.stringify(kh.shared);
  assert.ok(!/1000000|420000|DEMO-PQ|BK-SYN/.test(dump), "no restricted amounts or case refs in shared candidates");
});
