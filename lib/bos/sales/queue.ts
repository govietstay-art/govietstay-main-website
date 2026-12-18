/** International Sales (Claude). Queue of qualified inquiries: one owner, next due action. No sending, no booking/payment changes. */
import type {LeadDecision, SalesHandoffPayload} from "../leads/lead-generation";
import type {RateCheckResult} from "../contract";
import {isDate} from "../intel/market-intelligence";
import {isHandoffSource, type MarketingDraft} from "../marketing/desk";
export type SalesRecord = SalesHandoffPayload & {status: "queued-manual"; sentToGuest: false; quote: "none"};
export type Rejection = "not-qualified" | "campaign-not-ready" | "duplicate" | "bad-due" | "no-owner";
const ICT = (d = new Date()) => new Intl.DateTimeFormat("en-CA", {timeZone: "Asia/Ho_Chi_Minh"}).format(d);
export function accept(rows: readonly SalesRecord[], decision: LeadDecision, drafts: readonly MarketingDraft[], today = ICT()):
  {ok: true; record: SalesRecord} | {ok: false; why: Rejection} {
  if (!decision.ok) return {ok: false, why: "not-qualified"};
  const h = decision.salesHandoff;
  if (h.campaignId && !isHandoffSource(drafts.find((d) => d.id === h.campaignId || d.name === h.campaignId))) return {ok: false, why: "campaign-not-ready"};
  if (!h.owner?.trim()) return {ok: false, why: "no-owner"};
  if (!isDate(h.due) || h.due < today) return {ok: false, why: "bad-due"};
  if (rows.some((r) => r.ref === h.ref || r.dedupKey === h.dedupKey)) return {ok: false, why: "duplicate"};
  return {ok: true, record: {...h, status: "queued-manual", sentToGuest: false, quote: "none"}};
}
/** A quote may be prepared only when the rate check passed; otherwise the explicit failures are shown to Sales. */
export function quoteGate(check: Pick<RateCheckResult, "ok" | "failures">): {allowed: boolean; blockers: string[]} {
  return {allowed: check.ok, blockers: check.ok ? [] : [...check.failures]};
}
export const dueList = (rows: readonly SalesRecord[], today = ICT()) =>
  rows.filter((r) => r.due <= today).sort((a, b) => a.due.localeCompare(b.due) || a.ref.localeCompare(b.ref));
