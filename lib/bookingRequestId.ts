/**
 * One id per request a guest wants to make, so a resend returns the first code instead of storing a
 * second request.
 *
 * The id is computed, not drawn: hash(random key of this browser + the details + how many times
 * these details were already answered). So it is the same after a lost answer, after a reload, after
 * trying other details in between, and in two tabs that press send at the same moment.
 * Any changed detail gives another id. After an answer, sending the same details again on purpose
 * gives a new one.
 *
 * localStorage keeps a random key, hashes and counts, never the guest's details.
 */
const KEY = "gvs_request_key_v1";
const DONE = "gvs_request_done_v1";
const MAX = 50;
type Done = { f: string; n: number };
let memoryKey = "";
let memoryDone: Done[] = [];

export function requestFingerprint(value: unknown): string {
  const s = JSON.stringify(value);
  let a = 0x811c9dc5, b = 5381;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 16777619) >>> 0;
    b = (Math.imul(b, 33) + c) >>> 0;
  }
  return a.toString(36) + b.toString(36) + s.length.toString(36);
}

const hex = (bytes: Iterable<number>) => Array.from(bytes, (n) => n.toString(16).padStart(2, "0")).join("");

/** 128-bit hash in the shape of a UUID v4, which is what the database column expects. */
function idFrom(text: string): string {
  const out: number[] = [];
  for (let seed = 0; seed < 4; seed++) {
    let h = (0x9e3779b9 * (seed + 1)) >>> 0;
    for (let i = 0; i < text.length; i++) {
      h = Math.imul(h ^ text.charCodeAt(i), 0x5bd1e995 + seed * 2) >>> 0;
      h = ((h << 13) | (h >>> 19)) >>> 0;
    }
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
    h = (h ^ (h >>> 16)) >>> 0;
    out.push(h >>> 24, (h >>> 16) & 255, (h >>> 8) & 255, h & 255);
  }
  out[6] = (out[6] & 15) | 64;
  out[8] = (out[8] & 63) | 128;
  const h = hex(out);
  return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join("-");
}

function browserKey(): string {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && /^[0-9a-f]{32}$/.test(saved)) return (memoryKey = saved);
  } catch {}
  if (!memoryKey) memoryKey = hex(crypto.getRandomValues(new Uint8Array(16)));
  try { localStorage.setItem(KEY, memoryKey); } catch {}
  return memoryKey;
}
// Made when the page loads, so two open tabs already share it before either presses send.
if (typeof window !== "undefined" && typeof localStorage !== "undefined") browserKey();

function done(): Done[] {
  try {
    const v = JSON.parse(localStorage.getItem(DONE) || "null");
    if (Array.isArray(v)) return v.filter((x) => x && typeof x.f === "string" && Number.isInteger(x.n));
  } catch {}
  return memoryDone;
}

export function attemptIdFor(payload: unknown): string {
  const f = requestFingerprint(payload);
  return idFrom(`${browserKey()}|${done().find((x) => x.f === f)?.n ?? 0}|${JSON.stringify(payload)}`);
}

/** Call once the server has answered with a code. */
export function attemptDone(payload: unknown): void {
  const f = requestFingerprint(payload), list = done();
  memoryDone = [...list.filter((x) => x.f !== f), { f, n: (list.find((x) => x.f === f)?.n ?? 0) + 1 }].slice(-MAX);
  try { localStorage.setItem(DONE, JSON.stringify(memoryDone)); } catch {}
}

/** A form must not wait for ever on a weak connection: after this the guest can press send again. */
export function sendTimeout(): AbortSignal | undefined {
  return typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(20_000) : undefined; // Safari before 16
}
