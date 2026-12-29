// Client for the GVS Sales Engine (Supabase Edge Function `gvs-sales-engine`).
// The engine owns all state (public.activity_log events); this file only types and calls it.

export type SalesEnv = "production" | "staging";
export const ENGINE_URL: Record<SalesEnv, string> = {
  production: "https://vscffgnxaexestnayvae.supabase.co/functions/v1/gvs-sales-engine",
  staging: "https://chzwudzcocljcadlayus.supabase.co/functions/v1/gvs-sales-engine",
};

export type SalesQuote = {
  product: string; productNameRu: string; tourDate: string; adults: number; children: number;
  lines: { label: string; qty: number; unitVnd: number; totalVnd: number }[];
  totalVnd: number; currency: "VND"; depositVnd: number; validUntil: string; basis: string;
  costVnd: number | null; marginPct: number | null; exceptions: string[];
};
export type SalesCase = {
  id: string; kind: "public_opportunity" | "inbound_lead"; status: string; created_at: string; updated_at: string;
  url: string | null; posted_at: string | null; text: string | null; need: string | null; score: number | null; reasons: string[] | null;
  lead_id: string | null; inquiry_code: string | null; product: string | null; tour_date: string | null;
  draft: string | null; draft_kind: string | null; quote: SalesQuote | null; exception: string | null; stop_reason: unknown;
  next_followup: { n: number; dueAt: string } | null; booking: Record<string, unknown> | null; booking_url: string | null;
  events: { action: string; at: string; run_id: string | null }[];
};
export type SalesRun = { run_id: string; trigger: string; started_at: string; finished_at: string | null; status: string; stats: Record<string, unknown> | null; next_run_at: string | null };
export type SalesState = {
  generated_at: string; engine: string; catalog: { source: string; commit: string; valid_to: string };
  needs_ceo: string[]; cases: SalesCase[]; runs: SalesRun[]; funnel: Record<string, number>;
  knowledge: { id: string; created_at: string; handoff: string; ingested: boolean; candidate: { category: string; record: { lesson: string } } }[];
};
export type SalesAction = "approve" | "sent" | "published" | "replied" | "declined" | "confirmed" | "dismiss" | "update_facts";

export async function callEngine<T>(env: SalesEnv, accessToken: string, body: Record<string, unknown>): Promise<T> {
  const r = await fetch(ENGINE_URL[env], { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${accessToken}` }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({ error: `HTTP ${r.status}` }));
  if (!r.ok || (j && typeof j === "object" && "error" in j)) throw new Error((j as { error?: string }).error || `HTTP ${r.status}`);
  return j as T;
}

/** Owner actions allowed per case status (mirrors the engine's own guard, which stays authoritative). */
export function actionsFor(c: SalesCase): SalesAction[] {
  const s = c.status;
  if (c.kind === "public_opportunity") return s === "awaiting_ceo" ? ["approve", "dismiss"] : s === "approved_to_send" ? ["published", "dismiss"] : [];
  const m: Record<string, SalesAction[]> = {
    awaiting_ceo: ["approve", "replied", "confirmed", "declined", "dismiss"],
    exception_ceo: ["approve", "update_facts", "dismiss"],
    approved_to_send: ["sent", "dismiss"],
    awaiting_customer: ["replied", "confirmed", "declined", "dismiss"],
    customer_replied: ["update_facts", "confirmed", "declined", "dismiss"],
  };
  return m[s] || [];
}

export const STATUS_VI: Record<string, string> = {
  awaiting_ceo: "Chờ CEO duyệt", exception_ceo: "Ngoại lệ — CEO quyết", approved_to_send: "Đã duyệt, chờ gửi", published_manual: "CEO đã đăng",
  awaiting_customer: "Chờ khách trả lời", customer_replied: "Khách đã trả lời", ready_for_booking: "Khách chốt — tạo booking",
  won: "Đã có booking", declined: "Khách từ chối", lost_no_reply: "Dừng: không trả lời", dismissed: "CEO bỏ qua", rejected: "Không phù hợp", new: "Mới",
};
export const ACTION_VI: Record<SalesAction, string> = {
  approve: "Duyệt bản nháp", sent: "Đã gửi cho khách", published: "Đã đăng công khai", replied: "Khách đã trả lời",
  declined: "Khách từ chối", confirmed: "Khách chốt", dismiss: "Bỏ qua", update_facts: "Cập nhật thông tin & tính lại",
};
export const vnd = (n: number) => n.toLocaleString("vi-VN") + " ₫";
