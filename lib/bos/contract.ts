/**
 * GVS-BOS 2027 shared contract (v0.1). Owner: Claude (sole writer). Grok Bot modules import, never edit.
 * Pure types + validators only: no network, no storage, no PII, no payment/booking mutation.
 */
export const MARKETS = ["RU/CIS", "EN", "VI", "Taiwan / 中文", "Japan / 日本語", "Korea / 한국어"] as const;
export type Market = (typeof MARKETS)[number];
export type DataStatus = "fixture" | "manual" | "authorized-live"; // every record states its provenance
export type Provenance = { status: DataStatus; source: string; asOf: string /* ISO with TZ */; };

/** Market Intelligence (Grok) -> Marketing (Claude). A signal is research, never a lead. */
export type MarketSignal = {
  id: string; market: Market; topic: string; intent: "research" | "comparison" | "purchase";
  confidence: "low" | "medium" | "high"; limits: string; provenance: Provenance;
};
export type CampaignBrief = {
  id: string; signalIds: string[]; market: Market; channel: string; product: string;
  angle: string; priority: number; limits: string;
};

/** Lead Generation (Grok) -> Sales (Claude). Produced only when actionable. */
export type QualifiedLead = {
  ref: string; campaignId?: string; market: Market; language: string;
  need: string; intent: string; consent: "given" | "unknown"; ownerRole: string; dueDate: string /* YYYY-MM-DD ICT */;
  provenance: Provenance;
};
export type LeadRejection = { ref: string; reason: "weather-or-views-only" | "duplicate" | "no-consent" | "no-need" | "no-owner" };

/** Growth Intelligence (Grok). Every ratio carries its denominator; unknown stays unknown. */
export type FunnelStage = "traffic" | "qualifiedInquiry" | "quote" | "confirmedBooking" | "verifiedReceipt";
export type FunnelCount = { stage: FunnelStage; n: number | null; denominator: number | null; source: string; asOf: string; status: DataStatus };

/** Supplier & Finance (Grok). Returns checks only; restricted values never leave this module's caller. */
export type RateCheckResult = {
  ok: boolean; failures: ("stale-rate" | "currency" | "validity" | "availability" | "terms" | "margin")[];
  restricted: true;
};

/** Customer Care (Claude). References the existing authorized follow-up interface by ID only. */
export type CareStage = "pre-trip" | "during-trip" | "post-trip";
export type CareTask = { bookingRef: string; stage: CareStage; checklist: string[]; unresolved?: string; ownerRole: string; due: string };

/** Mandatory learning output of ALL tools. Candidate/pending only; never auto-approved or published. */
export type KnowledgeCandidate = {
  dedupeId: string; domain: "marketing" | "sales" | "care" | "market-intel" | "lead-gen" | "growth" | "supplier-finance";
  market?: Market; locale?: string; lesson: string; evidence: string; outcome: string;
  sourceRef: string; sourceDate: string; version: string; confidence: "low" | "medium" | "high"; limitations: string;
  sensitivity: "public-safe" | "internal-restricted"; status: "candidate"; reviewGate: "existing-#8-owner";
};
const SENSITIVE = /(@|\+?\d[\d\s().-]{7,}|https?:\/\/(?!www\.govietstay\.com)|password|token|sk_|sb_secret|iban|card|deposit|invoice)/i;
export function validateCandidate(c: KnowledgeCandidate): string[] {
  const e: string[] = [];
  if (!/^[a-z0-9:_-]{8,120}$/i.test(c.dedupeId)) e.push("dedupeId");
  if (c.status !== "candidate") e.push("status");
  for (const k of ["lesson", "evidence", "outcome", "limitations", "sourceRef"] as const) if (!c[k]?.trim()) e.push(k);
  if (c.sensitivity === "public-safe" && [c.lesson, c.evidence, c.outcome].some((t) => SENSITIVE.test(t))) e.push("sensitive-content");
  return e;
}
