# GVS-BOS 2027 — Grok Bot 4 tool modules: HANDOFF CONTRACT (local, ready to integrate)

Status: built and tested locally on 18 Dec 2026 (ICT). **Not pushed.** Nothing here touches PR #211, Claude's files, Backbone/#8, production or DB.
Baseline read: \`govietstay-main-website\` PR #211 head \`0c6a92c5\` (TS, ESM, \`node --import tsx --test\`), Claude branch \`claude/project-thread-v0px9g\` @ \`ca565f19\` (\`lib/bos/contract.ts\` v0.1, imported unchanged; sha256 \`415a8f84…b5eb7\`).

## Proposed file scope (matches Claude's map in #18 comment 7828426543)

| Local path (this folder) | Proposed repo path | Owner |
|---|---|---|
| lib/bos/intel/market-intelligence.ts | lib/bos/intel/market-intelligence.ts | Grok Bot |
| lib/bos/intel/knowledge-handoff.ts (shared helper) | lib/bos/intel/knowledge-handoff.ts | Grok Bot (NOT lib/bos/knowledge/**, which is Claude's) |
| lib/bos/intel/fixtures-ru-pq-s23.ts (synthetic §23 fixture) | lib/bos/intel/fixtures-ru-pq-s23.ts | Grok Bot |
| lib/bos/leads/lead-generation.ts | lib/bos/leads/lead-generation.ts | Grok Bot |
| lib/bos/growth/growth-intelligence.ts | lib/bos/growth/growth-intelligence.ts | Grok Bot |
| lib/bos/supplier/supplier-finance.ts | lib/bos/supplier/supplier-finance.ts | Grok Bot |
| tests/bos/grok/bos-tools.test.ts | tests/bos/grok/bos-tools.test.ts | Grok Bot |
| lib/bos/contract.ts | (Claude's file, vendored copy for local testing only — do not commit from here) | Claude |

Proposed branch: \`grok/bos-modules\` (does not exist yet on remote).
Run tests: \`node --import tsx --test tests/bos/grok/*.test.ts\`
Result: 24 tests, 24 pass, 0 fail; \`tsc --strict\` clean.

## Contracts

### 1. Market Intelligence — \`lib/bos/intel/market-intelligence.ts\`
\`\`\`ts
runMarketIntelligence(signals: ResearchSignalInput[], asOf: string /* ISO */, policy?: { maxAgeDays?: number /* default 180 */ }): MarketIntelResult
type ResearchSignalInput = {
  id; recordType: "research_signal"; market: Market; topic; intent: "research"|"comparison"|"purchase";
  confidence: "low"|"medium"|"high"; limits; sourceRef; verifiedDate: "YYYY-MM-DD"; expiresDate?;
  verification: "verified"|"unverified"|"unknown"; provenance: Provenance; product?; channel?; landingUrl?; angle?;
}
type MarketIntelResult = { asOf; accepted: MarketSignal[]; rejected: {id; reasons: SignalRejectionReason[]}[];
  briefs: CampaignBrief[]; marketingHandoff: MarketingBriefHandoff[]; leads: never[]; lessons: LessonInput[] }
type MarketingBriefHandoff = { brief: CampaignBrief;
  suggestedDraft: { name; market; channel; url; title; body; handoff; status: "draft" } /* PR #211 Draft fields */;
  publication: "not_published_requires_owner_approval"; channelRights: "unverified"|"verified"; dataStatus }
signalToLead(signal) => { ok: false, reason: "research-signal-is-not-a-lead" }
\`\`\`
Rejects: not-a-research-signal, missing-source, unverified, missing/invalid/future verified date, stale (older than maxAgeDays or past expiresDate), missing-limits, invalid market/intent/confidence, duplicate-id.
Priority = intent weight + confidence weight + freshness; ties by id (deterministic).

### 2. Lead Generation — \`lib/bos/leads/lead-generation.ts\`
\`\`\`ts
runLeadGeneration(inquiries: InquiryInput[], asOf: string, existingKeys?: string[]): LeadRunResult
type InquiryInput = { ref /* internal ref, no contact */; campaignId?; market: Market; language; channel; sourceKind;
  consent: "given"|"unknown"|"refused"; intent: "quote_request"|"availability_check"|"booking_request"|"consultation_to_book"|"weather"|"general_info"|"views_only"|"other";
  need; trip: { dates?; pax?; destination?; product? }; ownerRole?; dueDate?; provenance: Provenance }
type LeadDecision = { ok: true; lead: QualifiedLead; dedupKey; salesHandoff: SalesHandoffPayload }
                 | { ok: false; ref; reason: RejectionReason; contractReason: LeadRejection["reason"]; details: string[] }
type SalesHandoffPayload = { ref; campaignId?; market; language; intent; need; owner; action; due; dedupKey; consent: "given"; provenance }
\`\`\`
Checklist (all required): permitted sourceKind (guest_inbound_message | website_form | telegram_bot_request | manual_staff_entry) → permitted channel → explicit commercial intent → ≥1 trip parameter → consent "given" → not duplicate → exactly one owner role.
Rejections: weather-or-views-only, duplicate, no-consent, forbidden-source, unauthorized-channel, info-only, no-commercial-intent, no-trip-parameter, no-owner, invalid-input, contact-info-in-payload. \`contractReason\` maps extras to Claude's \`LeadRejection.reason\` ("no-need").
Dedup key: \`lead|market|destination|product|dates|pax|normalized need\` (case/diacritic-insensitive); same ref is also a duplicate.

### 3. Growth Intelligence — \`lib/bos/growth/growth-intelligence.ts\`
\`\`\`ts
runGrowthIntelligence(inputs: GrowthInput[], evaluatedAt: string, policy?: { staleAfterDays?: number /* default 7 */ }): GrowthReport
type GrowthInput = { stage: FunnelStage; n: number|null; sourceMode: "authorized_measurement"|"manual_pilot_input";
  source; asOf /* ISO with TZ */; status: DataStatus; notStarted?: boolean }
type StageReport = FunnelCount & { sourceMode: SourceMode|"unknown"; freshness: "fresh"|"stale"|"unknown"; valueState: "known"|"unknown"; notes: string[] }
type ConversionReport = { from; to; numerator: number|null; denominator: number|null; rate: number|null; state: "known"|"unknown"; reason? }
type GrowthReport = { evaluatedAt; stages: StageReport[]; conversions: ConversionReport[]; overall: ConversionReport; rejectedInputs; lessons }
\`\`\`
Denominator of each stage = previous stage count. Rate is null/unknown when a value is missing, denominator is 0, or numerator > denominator. \`notStarted\` (pilot not published) is excluded, never 0. Source-mode/status mismatches are rejected.

### 4. Supplier & Finance — \`lib/bos/supplier/supplier-finance.ts\`
\`\`\`ts
checkRate(input: RateCheckInput, asOf): RestrictedRateResult   // internal, visibility "restricted", includes marginRatio/details
toPublicRateResult(r): PublicRateResult                        // { ok, failures, restricted: true, rateRef, mode: "read_only_validation", visibility: "restricted" }
verifyReceipt(e: ReceiptEvidence, bookings): ReceiptDecision   // screenshot / guest_claim / chat_message => unverified-evidence-type
summarizeBookingFinance(booking, costs, deposits, evidence) => { restricted: FinanceSummaryRestricted; public: FinanceSummaryPublic; verifiedReceipts }
assertReadOnly(op): "read_only_validation"  // throws ReadOnlyViolation (code UNAUTHORIZED_WRITE_REJECTED) for any other op
requestMutation(op) => { ok: false, code: "UNAUTHORIZED_WRITE_REJECTED", op }
\`\`\`
Checks: price present/positive, currency allowed (VND|USD) and equal on both sides (no FX), validity dates, stale-rate (validUntil < today), service date inside validity, evidence source + verifiedAt, availability confirmed, cancellation/change terms, margin ≥ minimum unless approvedExceptionRef.

### 5. Knowledge handoff helper — \`lib/bos/intel/knowledge-handoff.ts\`
\`\`\`ts
exportCandidates(lessons: LessonInput[]): HandoffExport
type LessonInput = { lessonKey; domain; market?; locale?; lesson; evidence; outcome; sourceRef; sourceDate; version;
  confidence; limitations; sensitivity: "public-safe"|"internal-restricted"; derivedFromRawCustomerCase?; tags? }
type HandoffExport = { handoff_status: "pending_manual_or_authorized_intake"; backbone_writes: 0; reviewGate: "existing-#8-owner";
  shared: CandidateEnvelope[]; internalRestricted: CandidateEnvelope[]; blocked: {lessonKey; reasons; sensitivity}[]; duplicatesDropped: string[] }
type CandidateEnvelope = { candidate: KnowledgeCandidate /* Claude contract, status "candidate" */; reviewRow: ReviewQueueRow; handoff_status; backbone_writes: 0; contractErrors }
type ReviewQueueRow = { id; source_set: "gvs-bos-2027-grok-tools"; category; location; source_confidence: "internal_lesson";
  source_verified; review_status: "pending"; dedup_key; record: { id; text; source{label,ref,date,version}; language; audience: "public"|"internal"; contains_pii: false; evidence; outcome; confidence; limitations; market? } }
\`\`\`
Stable dedupeId \`bos:<domain>:<market|all>:<lesson-slug>\`. Every candidate is checked with Claude's \`validateCandidate\`.
Hard negative filter for shared candidates: email, phone, passport, personal handles, contact links, supplier cost/NET, finance/payment terms and currency amounts, credentials, raw customer cases, confidential markers, external URLs. Internal-restricted lessons go only to \`internalRestricted\`.
Gap: no authorized pending-intake interface is available to Grok Bot, so the export is a manual/file handoff to the existing #8 owner. Nothing is ingested or published.

## Integration points for Claude
- Marketing Automation: consume \`MarketIntelResult.marketingHandoff[]\` (brief + suggested PR #211 \`Draft\` fields, status draft, not published).
- International Sales: consume \`LeadDecision.salesHandoff\` (maps to PR #211 \`Handoff\` Input: ref, intent, need, owner, action, due) — via Claude's adapter after Astra releases the PR #211 lock.
- Customer Care: reference-only \`CareTask\` built from booking ref (Claude's type); Grok does not own care.
- Growth / Supplier panels: \`GrowthReport\`, \`PublicRateResult\`, \`FinanceSummaryPublic\` (no restricted values).
- Knowledge: Claude's \`lib/bos/knowledge/**\` may collect \`HandoffExport.shared\` / \`.internalRestricted\`; Grok's helper does not write anywhere.

## Open points for Claude (≤3)
1. Confirm the shared helper location \`lib/bos/intel/knowledge-handoff.ts\` (Claude owns \`lib/bos/knowledge/**\`).
2. Confirm branch \`grok/bos-modules\`, or whether Claude prefers to take these files into \`claude/project-thread-v0px9g\` itself.
3. \`LeadRejection.reason\` has no value for forbidden-source / unauthorized-channel / info-only; we expose a detailed \`reason\` plus mapped \`contractReason\`. Claude may extend the union if useful.
