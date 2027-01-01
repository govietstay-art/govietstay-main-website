// Browser side of the simulated email-link sign-in. The "email" lands in a
// simulated inbox shown inside the preview; nothing is sent anywhere.
import { emptyAuth, requestLink, sessionValid, verifyLink, type AuthState, type Session } from "./auth";

const K_STATE = "gvs-stay-auth-sim";
const K_SESSION = "gvs-stay-session";
const K_DEVICE = "gvs-stay-device";

const rand = () => (crypto.randomUUID ? crypto.randomUUID().replace(/-/g, "").slice(0, 16) : Math.random().toString(36).slice(2, 18));
async function sha256(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

export function deviceId(): string {
  let id = localStorage.getItem(K_DEVICE);
  if (!id) { id = "dev-" + rand(); localStorage.setItem(K_DEVICE, id); }
  return id;
}
export function loadAuth(): AuthState {
  try { return { ...emptyAuth(), ...JSON.parse(localStorage.getItem(K_STATE) || "{}") }; } catch { return emptyAuth(); }
}
const saveAuth = (s: AuthState) => localStorage.setItem(K_STATE, JSON.stringify(s));

const listeners = new Set<() => void>();
export function onAuthChange(fn: () => void) { listeners.add(fn); window.addEventListener("storage", fn); return () => { listeners.delete(fn); window.removeEventListener("storage", fn); }; }
const emit = () => listeners.forEach(f => f());

export function currentSessionRaw(): string | null { return localStorage.getItem(K_SESSION); }
export function parseSession(raw: string | null): Session | null {
  if (!raw) return null;
  try { const s = JSON.parse(raw) as Session; return sessionValid(s, Date.now()) ? s : null; } catch { return null; }
}
export function signOut() { localStorage.removeItem(K_SESSION); emit(); }

export async function sendLink(email: string): Promise<string> {
  const { state, link } = await requestLink(loadAuth(), email, deviceId(), Date.now(), rand, sha256, window.location.origin);
  saveAuth(state); emit();
  return link;
}

/** simulateOtherDevice: the preview lets testers open a link "as another phone". */
export async function openLink(token: string, simulateOtherDevice: boolean) {
  const dev = simulateOtherDevice ? "dev-other-" + rand() : deviceId();
  const r = await verifyLink(loadAuth(), token, dev, Date.now(), rand, sha256);
  saveAuth(r.state);
  localStorage.setItem(K_SESSION, JSON.stringify({ ...r.session, deviceId: deviceId() }));
  emit();
  return r;
}

export function emailForTenant(tenantId: string): string | null {
  return loadAuth().accounts.find(a => a.tenantId === tenantId)?.email ?? null;
}
