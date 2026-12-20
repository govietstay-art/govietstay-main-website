// GVS-COMMUNITY-2027: Telegram Admin alert for pending Community submissions.
// Server-only. Reuses the existing GoVietStay Telegram bot token (TELEGRAM_BOT_TOKEN)
// and the owner's private Telegram chat already configured for the bot (GVS_AI_PILOT_TELEGRAM_ID).
// Sends no customer text, name, email, user id, record id or photo. Never changes post status.

export const MODERATE_URL = "https://www.govietstay.com/community/moderate";
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[1-8][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;

export type NotifyType = "post" | "comment";
export type NotifyRequest = { type: NotifyType; id: string };

export function parseNotifyRequest(raw: unknown): NotifyRequest | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  if (o.type !== "post" && o.type !== "comment") return null;
  if (typeof o.id !== "string" || !UUID.test(o.id)) return null;
  return { type: o.type, id: o.id.toLowerCase() };
}

export function bearerToken(header: string | null): string | null {
  if (!header) return null;
  const m = /^Bearer\s+([A-Za-z0-9._~+/=-]{20,4096})$/.exec(header.trim());
  return m ? m[1] : null;
}

export type PendingRecord = {
  author_id: string;
  status: string;
  kind?: string | null;
  image_path?: string | null;
};

export type AlertKind = "post" | "post_photo" | "question" | "question_photo" | "comment";

export function alertKind(type: NotifyType, rec: PendingRecord): AlertKind {
  if (type === "comment") return "comment";
  const photo = Boolean(rec.image_path);
  if (rec.kind === "question") return photo ? "question_photo" : "question";
  return photo ? "post_photo" : "post";
}

const LABELS: Record<AlertKind, string> = {
  post: "Bài viết mới",
  post_photo: "Bài viết có ảnh mới",
  question: "Câu hỏi mới",
  question_photo: "Câu hỏi có ảnh mới",
  comment: "Bình luận mới",
};

export function buildAdminMessage(kind: AlertKind, hasPhoto: boolean): string {
  return [
    "🔔 GoVietStay Community — chờ kiểm duyệt",
    "Loại: " + LABELS[kind],
    "Ảnh đính kèm: " + (hasPhoto ? "Có" : "Không"),
    "Trạng thái: Đang chờ kiểm duyệt",
    "Duyệt ngay: " + MODERATE_URL,
  ].join("\n");
}

// Best-effort dedupe within one warm serverless instance. Not durable across
// instances/cold starts; durable dedupe would need a DB record (not added).
const DEDUPE_TTL_MS = 24 * 60 * 60 * 1000;
const seen = new Map<string, number>();
export function claimOnce(key: string, now = Date.now()): boolean {
  for (const [k, t] of seen) if (now - t > DEDUPE_TTL_MS) seen.delete(k);
  if (seen.has(key)) return false;
  seen.set(key, now);
  return true;
}
export function releaseClaim(key: string): void { seen.delete(key); }
export function resetClaims(): void { seen.clear(); }

export type Deps = {
  supabaseUrl: string;
  supabaseKey: string;
  botToken?: string;
  adminChatId?: string;
  fetchImpl?: typeof fetch;
  now?: () => number;
};

export type Outcome = { status: number; body: Record<string, unknown> };

export async function handleModerationNotify(
  input: { authorization: string | null; rawBody: string },
  deps: Deps,
): Promise<Outcome> {
  const f = deps.fetchImpl ?? fetch;
  const token = bearerToken(input.authorization);
  if (!token) return { status: 401, body: { ok: false, error: "unauthorized" } };
  if (input.rawBody.length > 512) return { status: 413, body: { ok: false, error: "invalid" } };
  let parsed: unknown;
  try { parsed = JSON.parse(input.rawBody); } catch { return { status: 400, body: { ok: false, error: "invalid" } }; }
  const req = parseNotifyRequest(parsed);
  if (!req) return { status: 400, body: { ok: false, error: "invalid" } };

  // 1. Verify the caller's Supabase session.
  let userId = "";
  try {
    const u = await f(deps.supabaseUrl + "/auth/v1/user", {
      headers: { apikey: deps.supabaseKey, Authorization: "Bearer " + token },
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!u.ok) return { status: 401, body: { ok: false, error: "unauthorized" } };
    const uj = await u.json() as { id?: unknown };
    if (typeof uj?.id !== "string" || !UUID.test(uj.id)) return { status: 401, body: { ok: false, error: "unauthorized" } };
    userId = uj.id;
  } catch {
    return { status: 503, body: { ok: false, error: "unavailable" } };
  }

  // 2. Read the record AS THE CALLER (RLS applies): must exist, belong to caller, be pending.
  const table = req.type === "post" ? "gvs_community_posts" : "gvs_community_comments";
  const cols = req.type === "post" ? "author_id,status,kind,image_path" : "author_id,status";
  let rec: PendingRecord | null = null;
  try {
    const q = await f(
      deps.supabaseUrl + "/rest/v1/" + table + "?select=" + cols + "&id=eq." + encodeURIComponent(req.id),
      {
        headers: { apikey: deps.supabaseKey, Authorization: "Bearer " + token },
        cache: "no-store",
        signal: AbortSignal.timeout(6000),
      },
    );
    if (!q.ok) return { status: 502, body: { ok: false, error: "unavailable" } };
    const rows = await q.json() as PendingRecord[];
    rec = Array.isArray(rows) && rows.length === 1 ? rows[0] : null;
  } catch {
    return { status: 503, body: { ok: false, error: "unavailable" } };
  }
  if (!rec || rec.author_id !== userId) return { status: 404, body: { ok: false, error: "not_found" } };
  if (rec.status !== "pending") return { status: 200, body: { ok: true, sent: false, reason: "not_pending" } };

  // 3. Dedupe by (type, id).
  const key = req.type + ":" + req.id;
  if (!claimOnce(key, deps.now ? deps.now() : Date.now())) {
    return { status: 200, body: { ok: true, sent: false, reason: "duplicate" } };
  }

  // 4. Send to the private Admin chat. Failure never affects the customer's submission.
  if (!deps.botToken || !deps.adminChatId) {
    releaseClaim(key);
    return { status: 200, body: { ok: true, sent: false, reason: "not_configured" } };
  }
  const kind = alertKind(req.type, rec);
  const text = buildAdminMessage(kind, req.type === "post" && Boolean(rec.image_path));
  try {
    const tg = await f("https://api.telegram.org/bot" + deps.botToken + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: deps.adminChatId, text, disable_web_page_preview: true }),
      cache: "no-store",
      signal: AbortSignal.timeout(7000),
    });
    if (!tg.ok) {
      releaseClaim(key);
      return { status: 200, body: { ok: true, sent: false, reason: "delivery_failed" } };
    }
  } catch {
    releaseClaim(key);
    return { status: 200, body: { ok: true, sent: false, reason: "delivery_failed" } };
  }
  return { status: 200, body: { ok: true, sent: true } };
}
