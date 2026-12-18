/**
 * GVS-BOS 2027 — Growth Intelligence (Grok Bot). Pure functions, no UI, no network, no storage.
 * Funnel: traffic -> qualified inquiry -> actual quote -> confirmed booking -> verified receipts.
 * Every rate carries its denominator; missing or zero denominators give null + "unknown". Never fabricates metrics.
 */
import type { DataStatus, FunnelCount, FunnelStage } from "../contract";
import { daysBetween, isDate } from "../intel/market-intelligence";
import type { LessonInput } from "../intel/knowledge-handoff";

export const STAGES: FunnelStage[] = ["traffic", "qualifiedInquiry", "quote", "confirmedBooking", "verifiedReceipt"];
export type SourceMode = "authorized_measurement" | "manual_pilot_input";

export type GrowthInput = {
  stage: FunnelStage;
  /** Count, or null when unknown. */
  n: number | null;
  sourceMode: SourceMode;
  source: string;
  /** Measurement time, ISO with timezone. */
  asOf: string;
  /** Contract provenance; must agree with sourceMode (manual_pilot_input => "manual"). */
  status: DataStatus;
  /** Pilot not yet running (e.g. not published): excluded, never counted as 0. */
  notStarted?: boolean;
};

export type Freshness = "fresh" | "stale" | "unknown";

export type StageReport = FunnelCount & {
  sourceMode: SourceMode | "unknown";
  freshness: Freshness;
  valueState: "known" | "unknown";
  notes: string[];
};

export type ConversionReport = {
  from: FunnelStage; to: FunnelStage;
  numerator: number | null; denominator: number | null;
  rate: number | null;
  state: "known" | "unknown";
  reason?: string;
};

export type GrowthReport = {
  evaluatedAt: string;
  stages: StageReport[];
  conversions: ConversionReport[];
  overall: ConversionReport;
  rejectedInputs: { stage: string; reason: string }[];
  lessons: LessonInput[];
};

export type GrowthPolicy = { staleAfterDays?: number };

const TZ = /(Z|[+-]\d\d:\d\d)$/;

export function runGrowthIntelligence(inputs: readonly GrowthInput[], evaluatedAt: string, policy: GrowthPolicy = {}): GrowthReport {
  const staleAfter = policy.staleAfterDays ?? 7;
  const rejectedInputs: { stage: string; reason: string }[] = [];
  const byStage = new Map<FunnelStage, GrowthInput>();
  for (const g of inputs) {
    if (!STAGES.includes(g.stage)) { rejectedInputs.push({ stage: String(g.stage), reason: "unknown-stage" }); continue; }
    if (g.sourceMode !== "authorized_measurement" && g.sourceMode !== "manual_pilot_input") { rejectedInputs.push({ stage: g.stage, reason: "unknown-source-mode" }); continue; }
    if (g.sourceMode === "manual_pilot_input" && g.status !== "manual" && g.status !== "fixture") { rejectedInputs.push({ stage: g.stage, reason: "manual-input-must-be-tagged-manual-or-fixture" }); continue; }
    if (g.sourceMode === "authorized_measurement" && g.status !== "authorized-live") { rejectedInputs.push({ stage: g.stage, reason: "authorized-measurement-must-be-tagged-authorized-live" }); continue; }
    if (g.n !== null && (!Number.isInteger(g.n) || g.n < 0)) { rejectedInputs.push({ stage: g.stage, reason: "invalid-count" }); continue; }
    if (!TZ.test(g.asOf ?? "") || !Number.isFinite(Date.parse(g.asOf))) { rejectedInputs.push({ stage: g.stage, reason: "asOf-needs-timezone" }); continue; }
    if (byStage.has(g.stage)) { rejectedInputs.push({ stage: g.stage, reason: "duplicate-stage" }); continue; }
    byStage.set(g.stage, g);
  }
  const evalDay = evaluatedAt.slice(0, 10);
  const stages: StageReport[] = STAGES.map((stage, idx) => {
    const g = byStage.get(stage);
    const prev = idx === 0 ? undefined : byStage.get(STAGES[idx - 1]);
    const notes: string[] = [];
    if (!g) {
      return { stage, n: null, denominator: idx === 0 ? null : prev?.n ?? null, source: "unknown", asOf: "unknown", status: "manual", sourceMode: "unknown", freshness: "unknown", valueState: "unknown", notes: ["no source data for this stage"] };
    }
    let n = g.n;
    if (g.notStarted) { n = null; notes.push("pilot not started: excluded, not counted as 0"); }
    if (n === null && !g.notStarted) notes.push("count unknown");
    let freshness: Freshness = "unknown";
    const day = g.asOf.slice(0, 10);
    if (isDate(day) && isDate(evalDay)) freshness = daysBetween(day, evalDay) > staleAfter ? "stale" : "fresh";
    if (freshness === "stale") notes.push("source older than " + staleAfter + " days");
    return {
      stage, n, denominator: idx === 0 ? null : prev && !prev.notStarted ? prev.n : null,
      source: g.source, asOf: g.asOf, status: g.status, sourceMode: g.sourceMode, freshness,
      valueState: n === null ? "unknown" : "known", notes,
    };
  });
  const conv = (from: FunnelStage, to: FunnelStage): ConversionReport => {
    const a = stages.find((s) => s.stage === from)!;
    const b = stages.find((s) => s.stage === to)!;
    const base = { from, to, numerator: b.n, denominator: a.n };
    if (a.n === null || b.n === null) return { ...base, rate: null, state: "unknown", reason: "missing source data" };
    if (a.n === 0) return { ...base, rate: null, state: "unknown", reason: "denominator is 0" };
    if (b.n > a.n) return { ...base, rate: null, state: "unknown", reason: "numerator exceeds denominator; check sources" };
    return { ...base, rate: Math.round((b.n / a.n) * 10000) / 10000, state: "known" };
  };
  const conversions = STAGES.slice(1).map((to, i) => conv(STAGES[i], to));
  const overall = conv("traffic", "verifiedReceipt");
  const lessons: LessonInput[] = [];
  if (stages.some((s) => s.valueState === "unknown")) lessons.push({
    lessonKey: "growth/unknown-stays-unknown", domain: "growth",
    lesson: "Funnel stages without source data, or before a pilot actually starts, are reported as unknown rather than zero.",
    evidence: "Growth Intelligence report marked one or more stages unknown in this run.",
    outcome: "No conversion rate was computed from missing data.",
    sourceRef: "gvs-bos growth-intelligence run", sourceDate: evalDay, version: "1", confidence: "medium",
    limitations: "Depends on the accuracy of the authorized or manual inputs supplied.", sensitivity: "public-safe",
  });
  return { evaluatedAt, stages, conversions, overall, rejectedInputs, lessons };
}
