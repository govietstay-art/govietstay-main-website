/** Marketing Automation (Claude). Draft → ready-to-review only. "Ready" is never "published"; no auto-post. */
import type {MarketingBriefHandoff} from "../intel/market-intelligence";
export type MarketingDraft = Omit<MarketingBriefHandoff["suggestedDraft"], "status"> & {id: string; status: "draft" | "ready"; publication: "not_published_requires_owner_approval"};
const LIMITS = {name: 80, title: 150, body: 3000, handoff: 1000, url: 400} as const;
export function landingOk(v: string): boolean {
  try {
    const u = new URL(v.trim());
    if (u.protocol !== "https:" || !["govietstay.com", "www.govietstay.com"].includes(u.hostname) || u.username || u.password || u.port) return false;
    const p = decodeURIComponent(u.pathname);
    return !(p === "/" || /(^|\/)(admin|api|pay|secret|go)(\/|$)/i.test(p) || p.includes("\\"));
  } catch { return false; }
}
export function validateDraft(d: MarketingDraft): string[] {
  const e: string[] = [];
  for (const [k, n] of Object.entries(LIMITS) as [keyof typeof LIMITS, number][]) {
    if (!d[k]?.trim()) e.push(k + ":empty"); else if (d[k].length > n) e.push(k + ":too-long");
  }
  if (d.url && !landingOk(d.url)) e.push("url:not-allowed");
  if (!d.market) e.push("market"); if (!d.channel) e.push("channel");
  return e;
}
export function fromBrief(h: MarketingBriefHandoff): MarketingDraft {
  return {...h.suggestedDraft, id: h.brief.id, status: "draft", publication: "not_published_requires_owner_approval"};
}
export function edit(d: MarketingDraft, patch: Partial<Pick<MarketingDraft, "name" | "url" | "title" | "body" | "handoff" | "channel">>): MarketingDraft {
  return {...d, ...patch, status: "draft"}; // any edit invalidates "ready"
}
export function markReady(d: MarketingDraft): {ok: true; draft: MarketingDraft} | {ok: false; errors: string[]} {
  const errors = validateDraft(d);
  return errors.length ? {ok: false, errors} : {ok: true, draft: {...d, status: "ready"}};
}
/** Only a ready draft can be the source of a Sales handoff. */
export const isHandoffSource = (d: MarketingDraft | undefined): d is MarketingDraft => !!d && d.status === "ready" && validateDraft(d).length === 0;
