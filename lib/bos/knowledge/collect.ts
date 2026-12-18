/** Knowledge candidate collection from all tools. Candidate/pending only: never ingested or published here. */
import {exportCandidates, type LessonInput, type HandoffExport} from "../intel/knowledge-handoff";
export type IntakeReceipt = {ingested: false; reason: "no-authorized-pending-intake-interface; manual handoff to existing #8 owner"};
export function collect(...groups: (readonly LessonInput[])[]): HandoffExport & {receipt: IntakeReceipt} {
  return {...exportCandidates(groups.flat()), receipt: {ingested: false, reason: "no-authorized-pending-intake-interface; manual handoff to existing #8 owner"}};
}
export function claudeLessons(asOf: string): LessonInput[] {
  const base = {sourceRef: "gvs-bos-2027 §23 fixture run", sourceDate: asOf, version: "1", confidence: "low" as const, sensitivity: "public-safe" as const, market: "RU/CIS" as const, locale: "ru"};
  return [
    {...base, lessonKey: "marketing/ready-is-not-published", domain: "marketing", lesson: "A draft marked ready is only ready for review; any edit returns it to draft and nothing is published without owner approval.", evidence: "Synthetic desk test", outcome: "Edit after ready reverted status to draft", limitations: "Synthetic data, single market"},
    {...base, lessonKey: "sales/handoff-needs-ready-campaign", domain: "sales", lesson: "Route an inquiry to Sales only when its source campaign is review-ready and a single owner and due date exist.", evidence: "Synthetic queue test", outcome: "Unready campaign and duplicate inquiry were rejected", limitations: "Synthetic data, no live CRM"},
    {...base, lessonKey: "care/tasks-only-from-confirmed-booking", domain: "care", lesson: "Create pre, during and post-trip follow-ups only from an operations-confirmed booking reference.", evidence: "Synthetic care test", outcome: "Pending booking produced no tasks", limitations: "Synthetic data, no live follow-up adapter"},
  ];
}
