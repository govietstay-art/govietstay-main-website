// Email-link sign-in for Stay Alliance partners (David's choice, 1 Jan 2027).
// Pure logic with injected time and randomness, so it can be tested and later
// backed by Supabase Auth (signInWithOtp + implicit-flow verify link, which
// works when the link is opened on a different device from the one that asked).

export const LINK_TTL_MS = 60 * 60 * 1000; // 60 minutes
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
export const MAX_LINKS = 3;
export const WINDOW_MS = 15 * 60 * 1000;

export interface LinkToken { id: string; hash: string; email: string; requestedDevice: string; createdAt: number; expiresAt: number; usedAt: number | null; usedDevice: string | null }
export interface Account { email: string; userId: string; tenantId: string; createdAt: number }
export interface OutboxMail { id: string; to: string; subject: string; link: string; at: number }
export interface Session { email: string; userId: string; tenantId: string; deviceId: string; createdAt: number; expiresAt: number }
export interface AuthState { accounts: Account[]; tokens: LinkToken[]; outbox: OutboxMail[] }

export const emptyAuth = (): AuthState => ({ accounts: [], tokens: [], outbox: [] });
export const normalizeEmail = (e: string) => e.trim().toLowerCase();
export function emailOk(e: string): boolean {
  const s = normalizeEmail(e);
  return s.length <= 254 && /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(s);
}

export type AuthError = "bad_email" | "rate_limited" | "unknown" | "expired" | "used";
export class AuthFailure extends Error { constructor(public code: AuthError, msg: string) { super(msg); } }

export const AUTH_MESSAGES: Record<AuthError, string> = {
  bad_email: "Email chưa đúng. Kiểm tra lại giúp.",
  rate_limited: "Đã gửi 3 link trong 15 phút. Mở link mới nhất trong hộp thư, hoặc đợi ít phút rồi gửi lại.",
  unknown: "Link không hợp lệ. Hãy mở đúng link trong email mới nhất, hoặc gửi link mới.",
  expired: "Link đã hết hạn (quá 60 phút). Gửi link mới để đăng nhập.",
  used: "Link này đã được dùng. Nếu anh/chị vừa đăng nhập trên máy này, bấm Về cổng đối tác; nếu không, gửi link mới.",
};

export type Hasher = (s: string) => Promise<string>;

export async function requestLink(
  st: AuthState, emailRaw: string, deviceId: string, now: number, rand: () => string, hash: Hasher, origin: string,
): Promise<{ state: AuthState; link: string }> {
  if (!emailOk(emailRaw)) throw new AuthFailure("bad_email", AUTH_MESSAGES.bad_email);
  const email = normalizeEmail(emailRaw);
  const recent = st.tokens.filter(t => t.email === email && now - t.createdAt < WINDOW_MS);
  if (recent.length >= MAX_LINKS) throw new AuthFailure("rate_limited", AUTH_MESSAGES.rate_limited);
  const id = rand(); const secret = rand() + rand();
  const token: LinkToken = { id, hash: await hash(secret), email, requestedDevice: deviceId, createdAt: now, expiresAt: now + LINK_TTL_MS, usedAt: null, usedDevice: null };
  const link = `${origin}/hotel-alliance/portal/login?t=${encodeURIComponent(id + "." + secret)}`;
  const mail: OutboxMail = { id: rand(), to: email, subject: "Link đăng nhập cổng đối tác GoVietStay", link, at: now };
  // Keep only the last 50 tokens and mails; older links expire anyway.
  return { state: { ...st, tokens: [...st.tokens, token].slice(-50), outbox: [...st.outbox, mail].slice(-50) }, link };
}

export async function verifyLink(
  st: AuthState, raw: string, deviceId: string, now: number, rand: () => string, hash: Hasher,
): Promise<{ state: AuthState; session: Session; crossDevice: boolean; newAccount: boolean }> {
  const [id, secret] = decodeURIComponent(raw || "").split(".");
  const token = st.tokens.find(t => t.id === id);
  if (!token || !secret || (await hash(secret)) !== token.hash) throw new AuthFailure("unknown", AUTH_MESSAGES.unknown);
  if (token.usedAt) throw new AuthFailure("used", AUTH_MESSAGES.used);
  if (now > token.expiresAt) throw new AuthFailure("expired", AUTH_MESSAGES.expired);
  let account = st.accounts.find(a => a.email === token.email);
  const newAccount = !account;
  if (!account) account = { email: token.email, userId: "u-" + rand(), tenantId: "t-" + rand(), createdAt: now };
  const used: LinkToken = { ...token, usedAt: now, usedDevice: deviceId };
  const state: AuthState = {
    ...st,
    accounts: newAccount ? [...st.accounts, account] : st.accounts,
    tokens: st.tokens.map(t => (t.id === token.id ? used : t)),
  };
  const session: Session = { email: account.email, userId: account.userId, tenantId: account.tenantId, deviceId, createdAt: now, expiresAt: now + SESSION_TTL_MS };
  return { state, session, crossDevice: token.requestedDevice !== deviceId, newAccount };
}

export const sessionValid = (s: Session | null, now: number): s is Session => !!s && now < s.expiresAt;

/** Drafts typed before signing in live under the device; on sign-in they move to the account. */
export const deviceTenant = (deviceId: string) => "device:" + deviceId;
export const isDeviceTenant = (tenantId: string) => tenantId.startsWith("device:");
