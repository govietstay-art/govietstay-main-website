/**
 * GVS-BOS 2027 — shared knowledge-handoff helper for the four Grok Bot tools.
 * Proposed owner: Grok Bot. Location lib/bos/intel/knowledge-handoff.ts keeps it inside the
 * file scope Claude assigned to Grok (lib/bos/intel/**). lib/bos/knowledge/** belongs to Claude
 * and is NOT used or modified here.
 *
 * Pure functions only: no network, no storage, no Backbone writes. Output is always
 * candidate/pending for the existing #8 owner review gate. Nothing here claims ingested/published.
 * Imports Claude's shared contract (lib/bos/contract.ts) and never edits it.
 */
import { validateCandidate, type KnowledgeCandidate, type Market } from "../contract";

export type Sensitivity = KnowledgeCandidate["sensitivity"]; // "public-safe" | "internal-restricted"
export type Domain = KnowledgeCandidate["domain"];
export type HandoffStatus = "pending_manual_or_authorized_intake";

/** Lesson proposed by one of the four tools. */
export type LessonInput = {
  /** Stable slug for the lesson, e.g. "lead-gen/weather-only-not-a-lead". Same slug => same dedupeId. */
  lessonKey: string;
  domain: Domain;
  market?: Market;
  locale?: string;
  lesson: string;
  evidence: string;
  outcome: string;
  sourceRef: string;
  sourceDate: string; // YYYY-MM-DD
  version: string;
  confidence: "low" | "medium" | "high";
  limitations: string;
  sensitivity: Sensitivity;
  /** True when the lesson was derived from a raw customer case (must be generalized first). */
  derivedFromRawCustomerCase?: boolean;
  /** Extra structured values the tool wants to attach (checked by the negative filter, never exported raw if restricted). */
  tags?: string[];
};

export type CandidateEnvelope = {
  candidate: KnowledgeCandidate;
  /** Row compatible with the existing review-queue columns (Ops Hub PR #15 / batch2 rows). */
  reviewRow: ReviewQueueRow;
  handoff_status: HandoffStatus;
  backbone_writes: 0;
  contractErrors: string[];
};

export type ReviewQueueRow = {
  id: string;
  source_set: "gvs-bos-2027-grok-tools";
  category: Domain;
  location: string;
  source_confidence: "internal_lesson";
  source_verified: string;
  review_status: "pending";
  dedup_key: string;
  record: {
    id: string;
    text: string;
    source: { label: string; ref: string; date: string; version: string };
    language: string;
    audience: "public" | "internal";
    contains_pii: false;
    evidence: string;
    outcome: string;
    confidence: "low" | "medium" | "high";
    limitations: string;
    market?: Market;
  };
};

export type BlockReason =
  | "email" | "phone" | "passport" | "personal-handle" | "contact-link"
  | "supplier-cost" | "finance-payment" | "credential" | "raw-customer-case"
  | "confidential" | "external-url" | "long-number" | "missing-field" | "bad-dedupe-id";

export type BlockedCandidate = { lessonKey: string; reasons: BlockReason[]; sensitivity: Sensitivity };

export type HandoffExport = {
  handoff_status: HandoffStatus;
  backbone_writes: 0;
  reviewGate: "existing-#8-owner";
  shared: CandidateEnvelope[];
  internalRestricted: CandidateEnvelope[];
  blocked: BlockedCandidate[];
  duplicatesDropped: string[];
};

const PATTERNS: [BlockReason, RegExp][] = [
  ["email", /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i],
  ["phone", /(?<!\d)\+?\d[\d\s().-]{7,}\d(?!\d)/],
  ["passport", /\b(passport|hộ chiếu|паспорт)\b|\b[A-Z]{1,2}\d{7,9}\b/i],
  ["personal-handle", /(^|[\s(])@[a-z0-9_]{3,}/i],
  ["contact-link", /\b(t\.me|wa\.me|zalo\.me|telegram\.me)\/|whatsapp\s*\+?\d/i],
  ["supplier-cost", /\b(net\s*(rate|price|cost)?|supplier\s*(cost|price|quote|quotation)|giá\s*net|giá\s*vốn|нетто|себестоимость)\b/i],
  ["finance-payment", /\b(iban|swift|bank\s*account|account\s*number|card\s*number|deposit\s*(amount|paid)|invoice|receipt\s*(no|number|#)|transaction\s*id|số\s*tài\s*khoản|thanh\s*toán\s*\d)\b/i],
  ["credential", /\b(password|passwd|token|api[_-]?key|secret|sk_[a-z0-9]|sb_secret|bearer)\b/i],
  ["raw-customer-case", /\b(customer|guest|client|khách)\s*(name|named|tên)\b|\b(mr|mrs|ms)\.\s*[A-Z][a-z]+/i],
  ["confidential", /\b(confidential|internal\s*only|nội\s*bộ\s*mật|do\s*not\s*share)\b/i],
];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const maskDates = (s: string) => s.replace(/\b\d{4}-\d{2}-\d{2}\b/g, "<date>");

/** Returns reasons that make text unsafe for SHARED/public knowledge. Empty array = clean. */
export function scanSensitive(text: string): BlockReason[] {
  const t = maskDates(text ?? "");
  const out: BlockReason[] = [];
  for (const [reason, re] of PATTERNS) if (re.test(t)) out.push(reason);
  if (/https?:\/\/(?!www\.govietstay\.com)/i.test(t)) out.push("external-url");
  // Currency amounts (supplier cost / finance) in shared lessons.
  if (/(\d[\d\s.,]*\s*(vnd|đ|usd|\$|rub|₽|eur|€))|((vnd|usd|\$|₽)\s*\d)/i.test(t)) out.push("finance-payment");
  return [...new Set(out)];
}

const slug = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Stable dedupe ID: domain + market + lesson slug (no time, no randomness). */
export function stableDedupeId(domain: Domain, market: Market | undefined, lessonKey: string): string {
  return ["bos", slug(domain), slug(market ?? "all"), slug(lessonKey)].filter(Boolean).join(":").slice(0, 120);
}

const REQUIRED: (keyof LessonInput)[] = ["lessonKey", "lesson", "evidence", "outcome", "limitations", "sourceRef", "sourceDate", "version"];

export function buildCandidate(input: LessonInput): { ok: true; envelope: CandidateEnvelope } | { ok: false; blocked: BlockedCandidate } {
  const reasons: BlockReason[] = [];
  for (const k of REQUIRED) if (!String(input[k] ?? "").trim()) reasons.push("missing-field");
  if (!DATE_RE.test(input.sourceDate ?? "")) reasons.push("missing-field");
  const dedupeId = stableDedupeId(input.domain, input.market, input.lessonKey);
  const sharedScope = input.sensitivity === "public-safe";
  const texts = [input.lesson, input.evidence, input.outcome, input.limitations, ...(input.tags ?? [])];
  if (input.derivedFromRawCustomerCase) reasons.push("raw-customer-case");
  // Hard negative filter for shared/public candidates. Internal-restricted lessons are kept
  // out of the shared export instead (they are delivered only to the internal review lane).
  if (sharedScope) {
    for (const t of texts) reasons.push(...scanSensitive(t));
    if (scanSensitive(input.sourceRef).some((r) => r !== "external-url")) reasons.push("confidential");
  } else {
    // Even restricted lessons must never carry credentials or direct contact details.
    for (const t of texts) for (const r of scanSensitive(t)) if (["credential", "passport", "email", "phone"].includes(r)) reasons.push(r);
  }
  const candidate: KnowledgeCandidate = {
    dedupeId, domain: input.domain, market: input.market, locale: input.locale,
    lesson: input.lesson, evidence: input.evidence, outcome: input.outcome,
    sourceRef: input.sourceRef, sourceDate: input.sourceDate, version: input.version,
    confidence: input.confidence, limitations: input.limitations,
    sensitivity: input.sensitivity, status: "candidate", reviewGate: "existing-#8-owner",
  };
  const contractErrors = validateCandidate(candidate);
  if (contractErrors.includes("dedupeId")) reasons.push("bad-dedupe-id");
  if (contractErrors.some((e) => !["dedupeId", "sensitive-content"].includes(e))) reasons.push("missing-field");
  if (sharedScope && contractErrors.includes("sensitive-content")) reasons.push("confidential");
  const uniq = [...new Set(reasons)];
  if (uniq.length) return { ok: false, blocked: { lessonKey: input.lessonKey, reasons: uniq, sensitivity: input.sensitivity } };
  const idPart = dedupeId.replace(/:/g, "-");
  const reviewRow: ReviewQueueRow = {
    id: "gvs-bos-2027-grok-tools:" + idPart,
    source_set: "gvs-bos-2027-grok-tools",
    category: input.domain,
    location: "Vietnam",
    source_confidence: "internal_lesson",
    source_verified: input.sourceDate,
    review_status: "pending",
    dedup_key: dedupeId,
    record: {
      id: idPart, text: input.lesson,
      source: { label: input.sourceRef, ref: input.sourceRef, date: input.sourceDate, version: input.version },
      language: input.locale ?? "en",
      audience: sharedScope ? "public" : "internal",
      contains_pii: false,
      evidence: input.evidence, outcome: input.outcome, confidence: input.confidence,
      limitations: input.limitations, market: input.market,
    },
  };
  return { ok: true, envelope: { candidate, reviewRow, handoff_status: "pending_manual_or_authorized_intake", backbone_writes: 0, contractErrors } };
}

/** Export lessons as pending candidates. Shared and internal-restricted are separated; blocked items are listed with reasons only. */
export function exportCandidates(inputs: readonly LessonInput[]): HandoffExport {
  const out: HandoffExport = {
    handoff_status: "pending_manual_or_authorized_intake", backbone_writes: 0, reviewGate: "existing-#8-owner",
    shared: [], internalRestricted: [], blocked: [], duplicatesDropped: [],
  };
  const seen = new Set<string>();
  for (const input of inputs) {
    const r = buildCandidate(input);
    if (!r.ok) { out.blocked.push(r.blocked); continue; }
    const id = r.envelope.candidate.dedupeId;
    if (seen.has(id)) { out.duplicatesDropped.push(id); continue; }
    seen.add(id);
    (r.envelope.candidate.sensitivity === "public-safe" ? out.shared : out.internalRestricted).push(r.envelope);
  }
  return out;
}
