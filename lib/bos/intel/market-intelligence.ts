/**
 * GVS-BOS 2027 — Market Intelligence (Grok Bot). Pure functions, no UI, no network, no storage.
 * Input: verified research signals by market. Output: MarketSignal[] + prioritized CampaignBrief[]
 * for Claude's Marketing Automation tool. A research signal is NEVER a lead.
 */
import { MARKETS, type CampaignBrief, type Market, type MarketSignal, type Provenance } from "../contract";
import type { LessonInput } from "./knowledge-handoff";

export type Intent = MarketSignal["intent"];
export type Confidence = MarketSignal["confidence"];

/** Extended research signal accepted by this module (superset of contract MarketSignal). */
export type ResearchSignalInput = {
  id: string;
  recordType: "research_signal";
  market: Market;
  topic: string;
  intent: Intent;
  confidence: Confidence;
  limits: string;
  /** Source URL or internal reference (e.g. "ops-hub#18 §23.1"). Required. */
  sourceRef: string;
  /** Date the source was verified, YYYY-MM-DD. Required. */
  verifiedDate: string;
  /** Optional explicit expiry YYYY-MM-DD; after this date the signal is stale. */
  expiresDate?: string;
  /** Verification state declared by the researcher; only "verified" is accepted. */
  verification: "verified" | "unverified" | "unknown";
  provenance: Provenance;
  /** Campaign hints (optional). */
  product?: string;
  channel?: string;
  landingUrl?: string;
  angle?: string;
};

export type SignalRejectionReason =
  | "not-a-research-signal" | "missing-source" | "unverified" | "missing-verified-date"
  | "invalid-date" | "future-verified-date" | "stale" | "missing-limits" | "invalid-market"
  | "invalid-intent" | "invalid-confidence" | "duplicate-id";

export type SignalRejection = { id: string; reasons: SignalRejectionReason[] };

export type SignalPolicy = {
  /** Signals verified more than this many days before asOf are stale. Default 180. */
  maxAgeDays?: number;
};

export type MarketIntelResult = {
  asOf: string;
  accepted: MarketSignal[];
  rejected: SignalRejection[];
  briefs: CampaignBrief[];
  /** Briefs enriched for Claude's Marketing Automation desk (maps onto PR #211 Draft fields). */
  marketingHandoff: MarketingBriefHandoff[];
  /** Always empty: signals cannot produce leads. Kept explicit for reviewers. */
  leads: never[];
  lessons: LessonInput[];
};

export type MarketingBriefHandoff = {
  brief: CampaignBrief;
  suggestedDraft: { name: string; market: Market; channel: string; url: string; title: string; body: string; handoff: string; status: "draft" };
  publication: "not_published_requires_owner_approval";
  channelRights: "unverified" | "verified";
  dataStatus: Provenance["status"];
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;
export function isDate(v: unknown): v is string {
  if (typeof v !== "string" || !DATE.test(v)) return false;
  const d = new Date(v + "T00:00:00Z");
  return Number.isFinite(d.valueOf()) && d.toISOString().slice(0, 10) === v;
}
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to + "T00:00:00Z") - Date.parse(from + "T00:00:00Z")) / 86400000);
}
const asOfDate = (asOf: string) => asOf.slice(0, 10);

const INTENTS: Intent[] = ["research", "comparison", "purchase"];
const CONF: Confidence[] = ["low", "medium", "high"];

export function validateSignal(s: ResearchSignalInput, asOf: string, policy: SignalPolicy = {}): SignalRejectionReason[] {
  const r: SignalRejectionReason[] = [];
  const today = asOfDate(asOf);
  if ((s as { recordType?: string }).recordType !== "research_signal") r.push("not-a-research-signal");
  if (!s.sourceRef?.trim() && !s.provenance?.source?.trim()) r.push("missing-source");
  if (s.verification !== "verified") r.push("unverified");
  if (!s.verifiedDate) r.push("missing-verified-date");
  else if (!isDate(s.verifiedDate) || (s.expiresDate !== undefined && !isDate(s.expiresDate)) || !isDate(today)) r.push("invalid-date");
  else {
    if (s.verifiedDate > today) r.push("future-verified-date");
    const maxAge = policy.maxAgeDays ?? 180;
    if (daysBetween(s.verifiedDate, today) > maxAge) r.push("stale");
    else if (s.expiresDate !== undefined && s.expiresDate < today) r.push("stale");
  }
  if (!s.limits?.trim()) r.push("missing-limits");
  if (!MARKETS.includes(s.market)) r.push("invalid-market");
  if (!INTENTS.includes(s.intent)) r.push("invalid-intent");
  if (!CONF.includes(s.confidence)) r.push("invalid-confidence");
  return r;
}

const INTENT_W: Record<Intent, number> = { purchase: 30, comparison: 20, research: 10 };
const CONF_W: Record<Confidence, number> = { high: 30, medium: 20, low: 10 };

/** Deterministic priority score 0–70 (higher = act first). Ties broken by id. */
export function priorityScore(s: Pick<ResearchSignalInput, "intent" | "confidence" | "verifiedDate">, asOf: string): number {
  const age = Math.max(0, daysBetween(s.verifiedDate, asOfDate(asOf)));
  const freshness = age <= 30 ? 10 : age <= 90 ? 6 : 2;
  return INTENT_W[s.intent] + CONF_W[s.confidence] + freshness;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

export function runMarketIntelligence(signals: readonly ResearchSignalInput[], asOf: string, policy: SignalPolicy = {}): MarketIntelResult {
  const accepted: MarketSignal[] = [];
  const rejected: SignalRejection[] = [];
  const ok: ResearchSignalInput[] = [];
  const ids = new Set<string>();
  for (const s of signals) {
    const reasons = validateSignal(s, asOf, policy);
    if (ids.has(s.id)) reasons.push("duplicate-id");
    ids.add(s.id);
    if (reasons.length) { rejected.push({ id: s.id, reasons }); continue; }
    ok.push(s);
    accepted.push({ id: s.id, market: s.market, topic: s.topic, intent: s.intent, confidence: s.confidence, limits: s.limits, provenance: s.provenance });
  }
  const ranked = [...ok].sort((a, b) => priorityScore(b, asOf) - priorityScore(a, asOf) || a.id.localeCompare(b.id));
  const briefs: CampaignBrief[] = [];
  const marketingHandoff: MarketingBriefHandoff[] = [];
  ranked.forEach((s, i) => {
    const brief: CampaignBrief = {
      id: "brief-" + slug(s.id),
      signalIds: [s.id],
      market: s.market,
      channel: s.channel?.trim() || "unassigned-pending-owner-choice",
      product: s.product?.trim() || s.topic,
      angle: s.angle?.trim() || s.topic,
      priority: i + 1,
      limits: s.limits + " | Research signal only, not a lead; publication needs owner approval.",
    };
    briefs.push(brief);
    marketingHandoff.push({
      brief,
      suggestedDraft: {
        name: (s.market + " · " + brief.product).slice(0, 80),
        market: s.market,
        channel: s.channel?.trim() || "",
        url: s.landingUrl ?? "",
        title: "",
        body: "",
        handoff: "Ask only for missing trip details (day, pickup, pax/children ages, preference). Offer one suitable option and one alternative with a reason. Price and availability only after verification.",
        status: "draft",
      },
      publication: "not_published_requires_owner_approval",
      channelRights: "unverified",
      dataStatus: s.provenance.status,
    });
  });
  const lessons: LessonInput[] = [];
  if (rejected.length) {
    lessons.push({
      lessonKey: "market-intel/reject-unverified-or-stale-signals",
      domain: "market-intel",
      lesson: "Campaign briefs should only be built from research signals that have a source, a verification date and are still within their validity window.",
      evidence: "Market Intelligence validation rejected " + rejected.length + " of " + signals.length + " input signals in this run.",
      outcome: "Rejected signals were excluded from briefs.",
      sourceRef: "gvs-bos market-intelligence run",
      sourceDate: asOfDate(asOf), version: "1", confidence: "medium",
      limitations: "Rule-based validation; source quality itself is judged by the researcher.",
      sensitivity: "public-safe",
    });
  }
  return { asOf, accepted, rejected, briefs, marketingHandoff, leads: [], lessons };
}

/** Guard: a research signal can never be converted into a lead by this tool. */
export function signalToLead(_signal: MarketSignal | ResearchSignalInput): { ok: false; reason: "research-signal-is-not-a-lead" } {
  return { ok: false, reason: "research-signal-is-not-a-lead" };
}
