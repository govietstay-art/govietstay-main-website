import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  buildAdminMessage, alertKind, parseNotifyRequest, bearerToken, claimOnce, resetClaims,
  handleModerationNotify, MODERATE_URL,
} from "../../lib/community/moderation-notify";

const USER = "11111111-1111-4111-8111-111111111111";
const OTHER = "22222222-2222-4222-8222-222222222222";
const POST = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const TOKEN = "x".repeat(40);

type Call = { url: string; init?: RequestInit };
function mockFetch(opts: {
  user?: { status: number; id?: string };
  rows?: unknown[];
  rowsStatus?: number;
  tg?: { status: number } | "throw";
}) {
  const calls: Call[] = [];
  const f = (async (url: string | URL, init?: RequestInit) => {
    const u = String(url);
    calls.push({ url: u, init });
    if (u.includes("/auth/v1/user")) {
      const st = opts.user?.status ?? 200;
      return new Response(JSON.stringify(st === 200 ? { id: opts.user?.id ?? USER } : {}), { status: st });
    }
    if (u.includes("/rest/v1/")) {
      return new Response(JSON.stringify(opts.rows ?? []), { status: opts.rowsStatus ?? 200 });
    }
    if (u.includes("api.telegram.org")) {
      if (opts.tg === "throw") throw new Error("network down");
      return new Response(JSON.stringify({ ok: true }), { status: opts.tg?.status ?? 200 });
    }
    throw new Error("unexpected url");
  }) as unknown as typeof fetch;
  return { f, calls };
}
const deps = (f: typeof fetch, extra: Record<string, unknown> = {}) => ({
  supabaseUrl: "https://example.supabase.co", supabaseKey: "anon", botToken: "TESTTOKEN", adminChatId: "12345", fetchImpl: f, ...extra,
});
const body = (type: string, id = POST) => JSON.stringify({ type, id });
const tgCalls = (calls: Call[]) => calls.filter(c => c.url.includes("api.telegram.org"));
const tgText = (c: Call) => JSON.parse(String(c.init?.body)).text as string;

beforeEach(() => resetClaims());

test("Vietnamese message: type, photo flag, pending status, moderate link, no PII", () => {
  const m = buildAdminMessage("post_photo", true);
  assert.match(m, /Bài viết có ảnh mới/);
  assert.match(m, /Ảnh đính kèm: Có/);
  assert.match(m, /Trạng thái: Đang chờ kiểm duyệt/);
  assert.ok(m.includes("https://www.govietstay.com/community/moderate"));
  assert.equal(MODERATE_URL, "https://www.govietstay.com/community/moderate");
  assert.match(buildAdminMessage("comment", false), /Bình luận mới[\s\S]*Ảnh đính kèm: Không/);
  assert.equal(alertKind("post", { author_id: USER, status: "pending", kind: "question", image_path: null }), "question");
  assert.equal(alertKind("post", { author_id: USER, status: "pending", kind: "story", image_path: "p" }), "post_photo");
  assert.equal(alertKind("comment", { author_id: USER, status: "pending" }), "comment");
});

test("input validation", () => {
  assert.equal(parseNotifyRequest({ type: "like", id: POST }), null);
  assert.equal(parseNotifyRequest({ type: "post", id: "1 or 1=1" }), null);
  assert.deepEqual(parseNotifyRequest({ type: "post", id: POST.toUpperCase() }), { type: "post", id: POST });
  assert.equal(bearerToken(null), null);
  assert.equal(bearerToken("Basic abc"), null);
  assert.equal(bearerToken("Bearer " + TOKEN), TOKEN);
});

test("dedupe claimOnce", () => {
  assert.equal(claimOnce("post:1", 1000), true);
  assert.equal(claimOnce("post:1", 2000), false);
  assert.equal(claimOnce("comment:1", 2000), true);
  assert.equal(claimOnce("post:1", 1000 + 25 * 3600 * 1000), true);
});

test("unauthenticated request is rejected and nothing is sent", async () => {
  const { f, calls } = mockFetch({});
  const r = await handleModerationNotify({ authorization: null, rawBody: body("post") }, deps(f));
  assert.equal(r.status, 401);
  assert.equal(calls.length, 0);
});

test("invalid session is rejected", async () => {
  const { f, calls } = mockFetch({ user: { status: 401 } });
  const r = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(f));
  assert.equal(r.status, 401);
  assert.equal(tgCalls(calls).length, 0);
});

test("record not visible / not owned -> 404, nothing sent", async () => {
  let m = mockFetch({ rows: [] });
  let r = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(m.f));
  assert.equal(r.status, 404);
  m = mockFetch({ rows: [{ author_id: OTHER, status: "pending", kind: "story", image_path: null }] });
  r = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(m.f));
  assert.equal(r.status, 404);
  assert.equal(tgCalls(m.calls).length, 0);
});

test("published (e.g. moderator auto-published) or rejected -> no alert", async () => {
  for (const status of ["published", "rejected"]) {
    const { f, calls } = mockFetch({ rows: [{ author_id: USER, status, kind: "story", image_path: null }] });
    const r = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(f));
    assert.equal(r.body.reason, "not_pending");
    assert.equal(tgCalls(calls).length, 0);
  }
});

test("pending photo post -> one Vietnamese alert, duplicate suppressed, no PII/photo/id leaked, read uses caller token", async () => {
  const { f, calls } = mockFetch({ rows: [{ author_id: USER, status: "pending", kind: "story", image_path: USER + "/secret-photo.jpg" }] });
  const r1 = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(f));
  assert.deepEqual(r1.body, { ok: true, sent: true });
  const r2 = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(f));
  assert.equal(r2.body.reason, "duplicate");
  const tg = tgCalls(calls);
  assert.equal(tg.length, 1);
  const text = tgText(tg[0]);
  assert.match(text, /Bài viết có ảnh mới/);
  assert.ok(text.includes(MODERATE_URL));
  for (const leak of [USER, POST, "secret-photo", "http://", "storage/v1", "@"]) assert.ok(!text.includes(leak), "leak: " + leak);
  const sent = JSON.parse(String(tg[0].init?.body));
  assert.equal(sent.chat_id, "12345");
  assert.equal(sent.disable_web_page_preview, true);
  const rest = calls.find(c => c.url.includes("/rest/v1/gvs_community_posts"))!;
  assert.equal((rest.init?.headers as Record<string, string>).Authorization, "Bearer " + TOKEN);
  // no write to community tables
  assert.ok(calls.every(c => !c.init?.method || c.init.method === "GET" || c.url.includes("api.telegram.org")));
});

test("pending comment -> comment alert", async () => {
  const { f, calls } = mockFetch({ rows: [{ author_id: USER, status: "pending" }] });
  const r = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("comment") }, deps(f));
  assert.equal(r.body.sent, true);
  assert.match(tgText(tgCalls(calls)[0]), /Bình luận mới/);
  assert.ok(calls.some(c => c.url.includes("/rest/v1/gvs_community_comments")));
});

test("Telegram failure or missing config -> graceful 200, claim released for retry", async () => {
  let m = mockFetch({ rows: [{ author_id: USER, status: "pending", kind: "story", image_path: null }], tg: "throw" });
  let r = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(m.f));
  assert.equal(r.status, 200);
  assert.equal(r.body.reason, "delivery_failed");
  m = mockFetch({ rows: [{ author_id: USER, status: "pending", kind: "story", image_path: null }], tg: { status: 500 } });
  r = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(m.f));
  assert.equal(r.body.reason, "delivery_failed");
  m = mockFetch({ rows: [{ author_id: USER, status: "pending", kind: "story", image_path: null }] });
  r = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(m.f, { botToken: undefined }));
  assert.equal(r.body.reason, "not_configured");
  assert.equal(tgCalls(m.calls).length, 0);
  // retry after failure succeeds
  m = mockFetch({ rows: [{ author_id: USER, status: "pending", kind: "story", image_path: null }] });
  r = await handleModerationNotify({ authorization: "Bearer " + TOKEN, rawBody: body("post") }, deps(m.f));
  assert.equal(r.body.sent, true);
});
