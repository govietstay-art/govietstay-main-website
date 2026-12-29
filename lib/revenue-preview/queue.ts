/** A projection of synthetic evidence only; no contacts, network calls or mutations. */
export const BRANCH = "feature/astra/revenue-queue-preview";
export const STAGING_URL = "https://chzwudzcocljcadlayus.supabase.co";
export function isRevenueBranch(env: { VERCEL_ENV?: string; VERCEL_GIT_COMMIT_REF?: string }) {
  return env.VERCEL_ENV === "preview" && env.VERCEL_GIT_COMMIT_REF === BRANCH;
}
export function stagingConfig(env: { GVS_CI_STAGING_URL?: string; GVS_CI_STAGING_PUBLISHABLE_KEY?: string }) {
  const key = env.GVS_CI_STAGING_PUBLISHABLE_KEY;
  return env.GVS_CI_STAGING_URL === STAGING_URL && key && /^sb_publishable_[A-Za-z0-9_-]+$/.test(key)
    ? {url: STAGING_URL, publishableKey: key} : null;
}
export type Case = Readonly<{
  id: string; title: string; source: "Web" | "Sales"; activity: string;
  /** Set only when two records are proven to refer to the same inquiry/opportunity. Never a contact/name match. */
  verifiedCase?: string;
  status: "open" | "lost" | "spam" | "unknown";
  contact: "allowed" | "opt-out" | "manual" | "unknown"; snoozeUntil?: string;
  reply: "verified-none" | "sent" | "unknown";
  quote: "none" | "draft" | "sent" | "accepted"; sentAt?: string; acceptedAt?: string; nextAt?: string;
  availability: "confirmed" | "unchecked"; rate: "verified" | "unchecked";
  booking: "pending" | "confirmed" | "unknown"; payment: "unknown" | "deposit" | "paid";
}>;
export type Lane = "unanswered" | "due" | "accepted" | "review";
export type Card = {ticket: Case; lane: Lane; reason: string};
const instant = (s?: string) => s && /^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/.test(s) ? Date.parse(s) : NaN;
export function project(rows: readonly Case[], asOf: string) {
  const now = instant(asOf);
  if (!Number.isFinite(now)) throw new TypeError("A timezone-qualified snapshot is required");
  const groups = new Map<string, Case[]>();
  for (const r of rows) {
    const key = r.verifiedCase ? "case:"+r.verifiedCase : "id:"+r.source+":"+r.id;
    groups.set(key, [...(groups.get(key) ?? []), r]);
  }
  const cards: Card[] = [];
  let held = 0;
  for (const group of groups.values()) {
    // A suppression on any linked source wins: never suggest a second follow-up.
    if (group.some(r => r.status==="lost" || r.status==="spam" || r.contact==="opt-out" || r.contact==="manual" ||
      r.booking==="confirmed" || (r.snoozeUntil!==undefined && (!Number.isFinite(instant(r.snoozeUntil)) || instant(r.snoozeUntil)>now)))) { held++; continue; }
    const valid = (s?: string) => Number.isFinite(instant(s)) && instant(s)<=now;
    const ordered=[...group].sort((a,b)=>instant(b.activity)-instant(a.activity) || a.id.localeCompare(b.id));
    const r=ordered[0];
    const fingerprint=(x:Case)=>JSON.stringify([x.status,x.contact,x.quote,x.reply,x.sentAt,x.acceptedAt,x.nextAt,x.booking,x.rate,x.availability,x.payment]);
    const add=(lane: Lane, reason: string) => cards.push({ticket:r,lane,reason});
    if (group.some(x=>!valid(x.activity)) || (ordered[1] && instant(r.activity)===instant(ordered[1].activity) &&
      ordered.some(x=>instant(x.activity)===instant(r.activity) && fingerprint(x)!==fingerprint(r)))) {
      add("review","Mốc cập nhật thiếu hoặc hai nguồn chưa thống nhất."); continue;
    }
    if(r.status==="unknown" || r.contact!=="allowed" || r.booking==="unknown"){add("review","Chưa đủ bằng chứng về trạng thái hoặc quyền xử lý.");continue;}
    if(r.quote==="accepted"){
      if(!valid(r.acceptedAt) || (r.sentAt!==undefined && (!valid(r.sentAt)||instant(r.sentAt)>instant(r.acceptedAt)))){add("review","Chưa có mốc khách đồng ý đã xác minh.");continue;}
      add("accepted",r.rate!=="verified" || r.availability!=="confirmed" ? "Kiểm tra giá và chỗ trước khi xác nhận booking." : "Đối chiếu booking trước khi xác nhận với khách.");continue;
    }
    if(r.quote==="sent"){
      if(!valid(r.sentAt)){add("review","Chưa xác minh thời điểm gửi báo giá.");continue;}
      if(!Number.isFinite(instant(r.nextAt)) || instant(r.nextAt)<instant(r.sentAt)){add("review","Báo giá đã gửi; cần xác minh lịch theo dõi.");continue;}
      if(instant(r.nextAt)<=now)add("due","Đã gửi báo giá và đến mốc theo dõi.");
      else held++;
      continue;
    }
    if(r.quote==="draft"){add("review","Bản nháp, chưa tính là báo giá đã gửi.");continue;}
    if(r.reply==="verified-none"){add("unanswered","Chưa có phản hồi theo nguồn đã kiểm tra.");continue;}
    if(r.reply==="unknown"){add("review","Chưa đối chiếu được phản hồi.");continue;}
    held++;
  }
  cards.sort((a,b)=> (a.lane==="due" && b.lane==="due" ? instant(a.ticket.nextAt)-instant(b.ticket.nextAt) : 0) || instant(a.ticket.activity)-instant(b.ticket.activity) || a.ticket.id.localeCompare(b.ticket.id));
  return {cards, held, unique:groups.size};
}
