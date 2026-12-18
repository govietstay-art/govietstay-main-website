/**
 * GVS-BOS 2027 — Lead Generation (Grok Bot). Pure functions, no UI, no network, no storage.
 * Produces a QualifiedLead (contract shape) for Claude's International Sales tool ONLY when actionable.
 * No scraping, no unsolicited outreach, no leads from views/clicks/weather-only questions.
 */
import { MARKETS, type LeadRejection, type Market, type Provenance, type QualifiedLead } from "../contract";
import { isDate } from "../intel/market-intelligence";
import type { LessonInput } from "../intel/knowledge-handoff";

/** Channels where a guest can contact GoVietStay directly (aligned with PR #211 channel list + direct inbound). */
export const PERMITTED_CHANNELS = ["Dzen", "Telegram", "VK", "Facebook", "Website", "WhatsApp", "Zalo", "Email", "Phone", "Khác"] as const;
/** How the inquiry reached us. Only guest-initiated inbound is permitted. */
export const PERMITTED_SOURCE_KINDS = ["guest_inbound_message", "website_form", "telegram_bot_request", "manual_staff_entry"] as const;
export const FORBIDDEN_SOURCE_KINDS = ["scraped", "purchased_list", "public_comment_or_reaction", "views_or_clicks", "cold_outreach", "unknown"] as const;

export type CommercialIntent = "quote_request" | "availability_check" | "booking_request" | "consultation_to_book";
export const COMMERCIAL_INTENTS: CommercialIntent[] = ["quote_request", "availability_check", "booking_request", "consultation_to_book"];

export type InquiryInput = {
  /** Internal inquiry reference assigned by the intake desk (NOT contact info), e.g. "DEMO-PQ01". */
  ref: string;
  campaignId?: string;
  market: Market;
  /** Guest's chosen language if stated; "unknown" otherwise. Never inferred into market. */
  language: string;
  channel: string;
  sourceKind: string;
  consent: "given" | "unknown" | "refused";
  /** Declared intent category. */
  intent: CommercialIntent | "weather" | "general_info" | "views_only" | "other";
  /** What the guest asked, short, no contact details. */
  need: string;
  trip: { dates?: string; pax?: number; destination?: string; product?: string };
  /** Single owner role chosen by the desk; if absent, routed by market. */
  ownerRole?: string;
  /** Next action due date YYYY-MM-DD ICT. Defaults to asOf date. */
  dueDate?: string;
  provenance: Provenance;
};

export type RejectionReason = LeadRejection["reason"] | "info-only" | "no-commercial-intent" | "no-trip-parameter"
  | "unauthorized-channel" | "forbidden-source" | "invalid-input" | "contact-info-in-payload";

export type LeadDecision =
  | { ok: true; lead: QualifiedLead; dedupKey: string; salesHandoff: SalesHandoffPayload }
  | { ok: false; ref: string; reason: RejectionReason; contractReason: LeadRejection["reason"]; details: string[] };

/** Payload shaped for Claude's Sales queue / PR #211 Handoff Input. */
export type SalesHandoffPayload = {
  ref: string;
  campaignId?: string;
  market: Market;
  language: string;
  intent: string;
  need: string;
  owner: string;
  action: string;
  due: string;
  dedupKey: string;
  consent: "given";
  provenance: Provenance;
};

export type LeadRunResult = { asOf: string; decisions: LeadDecision[]; qualified: QualifiedLead[]; rejected: { ref: string; reason: RejectionReason }[]; lessons: LessonInput[] };

const OWNER_BY_MARKET: Record<Market, string> = {
  "RU/CIS": "Bàn RU/CIS (mẫu)", "EN": "Bàn quốc tế (mẫu)", "VI": "Điều hành (mẫu)",
  "Taiwan / 中文": "Bàn quốc tế (mẫu)", "Japan / 日本語": "Bàn quốc tế (mẫu)", "Korea / 한국어": "Bàn quốc tế (mẫu)",
};
export const OWNER_ROLES = ["Bàn RU/CIS (mẫu)", "Bàn quốc tế (mẫu)", "Điều hành (mẫu)"] as const;

const norm = (s?: string) => (s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const CONTACT = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|(?<!\d)\+?\d[\d\s().-]{7,}\d(?!\d)|(^|\s)@[a-z0-9_]{3,}|\b(t\.me|wa\.me)\//i;

const WEATHER = /(weather|rain|forecast|thời tiết|погод|дожд|天氣|天气)/i;
const TRIP_DATE = /\b\d{1,2}[.\/-]\d{1,2}([.\/-]\d{2,4})?\b/;

/** Deterministic dedup key. Same guest request => same key, independent of ref/casing/spacing. */
export function dedupKey(i: InquiryInput): string {
  const t = i.trip ?? {};
  return ["lead", norm(i.market), norm(t.destination) || "-", norm(t.product) || "-", norm(t.dates) || "-", t.pax ?? "-", norm(i.need)].join("|");
}

export function hasTripParameter(i: InquiryInput): boolean {
  const t = i.trip ?? {};
  return Boolean(t.dates?.trim() || (typeof t.pax === "number" && t.pax > 0) || t.destination?.trim() || t.product?.trim());
}

function contractReason(r: RejectionReason): LeadRejection["reason"] {
  switch (r) {
    case "weather-or-views-only": return "weather-or-views-only";
    case "duplicate": return "duplicate";
    case "no-consent": return "no-consent";
    case "no-owner": return "no-owner";
    default: return "no-need";
  }
}

export function qualifyInquiry(i: InquiryInput, seen: ReadonlySet<string>, asOf: string): LeadDecision {
  const details: string[] = [];
  const fail = (reason: RejectionReason): LeadDecision => ({ ok: false, ref: i.ref ?? "", reason, contractReason: contractReason(reason), details });
  if (!i.ref?.trim() || !MARKETS.includes(i.market)) { details.push("ref/market"); return fail("invalid-input"); }
  const today = asOf.slice(0, 10);
  if (i.dueDate !== undefined && (!isDate(i.dueDate) || i.dueDate < today)) { details.push("dueDate"); return fail("invalid-input"); }
  if (CONTACT.test(i.need ?? "") || CONTACT.test(i.ref)) { details.push("payload contains contact-like data"); return fail("contact-info-in-payload"); }
  if (!(PERMITTED_SOURCE_KINDS as readonly string[]).includes(i.sourceKind)) { details.push("sourceKind=" + i.sourceKind); return fail(i.sourceKind === "views_or_clicks" ? "weather-or-views-only" : "forbidden-source"); }
  if (!(PERMITTED_CHANNELS as readonly string[]).includes(i.channel)) { details.push("channel=" + i.channel); return fail("unauthorized-channel"); }
  if (i.intent === "views_only") return fail("weather-or-views-only");
  if (i.intent === "weather" || (WEATHER.test(i.need ?? "") && !(COMMERCIAL_INTENTS as string[]).includes(i.intent))) return fail("weather-or-views-only");
  if (!(COMMERCIAL_INTENTS as string[]).includes(i.intent)) return fail(i.intent === "general_info" ? "info-only" : "no-commercial-intent");
  if (!i.need?.trim()) return fail("info-only");
  if (!hasTripParameter(i)) return fail("no-trip-parameter");
  if (i.consent !== "given") return fail("no-consent");
  const key = dedupKey(i);
  if (seen.has(key) || seen.has("ref:" + i.ref.trim().toUpperCase())) return fail("duplicate");
  const owner = i.ownerRole?.trim() || OWNER_BY_MARKET[i.market];
  if (!owner || !(OWNER_ROLES as readonly string[]).includes(owner)) return fail("no-owner");
  const due = i.dueDate ?? today;
  const lead: QualifiedLead = {
    ref: i.ref.trim().toUpperCase(), campaignId: i.campaignId, market: i.market, language: i.language?.trim() || "unknown",
    need: i.need.trim(), intent: i.intent, consent: "given", ownerRole: owner, dueDate: due, provenance: i.provenance,
  };
  const action = i.intent === "availability_check" ? "Kiểm tra giá và chỗ" : i.intent === "quote_request" || i.intent === "booking_request" ? "Chuẩn bị phương án và báo giá nháp" : "Đọc yêu cầu và chuẩn bị phản hồi";
  return {
    ok: true, lead, dedupKey: key,
    salesHandoff: { ref: lead.ref, campaignId: i.campaignId, market: i.market, language: lead.language, intent: i.intent, need: lead.need, owner, action, due, dedupKey: key, consent: "given", provenance: i.provenance },
  };
}

/** Process inquiries in order; first occurrence wins, later duplicates are rejected. */
export function runLeadGeneration(inquiries: readonly InquiryInput[], asOf: string, existingKeys: readonly string[] = []): LeadRunResult {
  const seen = new Set(existingKeys);
  const decisions: LeadDecision[] = [];
  for (const i of inquiries) {
    const d = qualifyInquiry(i, seen, asOf);
    decisions.push(d);
    if (d.ok) { seen.add(d.dedupKey); seen.add("ref:" + d.lead.ref); }
  }
  const qualified = decisions.filter((d): d is Extract<LeadDecision, { ok: true }> => d.ok).map((d) => d.lead);
  const rejected = decisions.filter((d): d is Extract<LeadDecision, { ok: false }> => !d.ok).map((d) => ({ ref: d.ref, reason: d.reason }));
  const lessons: LessonInput[] = [];
  if (rejected.some((r) => r.reason === "weather-or-views-only")) lessons.push({
    lessonKey: "lead-gen/views-and-weather-questions-are-not-leads", domain: "lead-gen",
    lesson: "Views, clicks and weather-only questions are not leads; a Sales handoff needs explicit commercial intent plus at least one trip detail.",
    evidence: "Lead Generation checklist rejected non-commercial inquiries in this run.",
    outcome: "Only actionable inquiries reached the Sales handoff.",
    sourceRef: "gvs-bos lead-generation run", sourceDate: asOf.slice(0, 10), version: "1", confidence: "medium",
    limitations: "Keyword check for weather questions is heuristic; staff review remains final.", sensitivity: "public-safe",
  });
  return { asOf, decisions, qualified, rejected, lessons };
}
