/**
 * One id per attempt to send a request, so a resend after a lost answer returns the first code
 * instead of storing a second request.
 *
 * - Same details, no answer yet: same id (also after a reload, in a second tab, or after the guest
 *   tried other details in between).
 * - Any changed detail (option, hotel, pickup, child age...): a new id, so it reaches the team.
 * - After the answer arrives the id is finished: sending the same details again on purpose is a
 *   new request.
 *
 * localStorage keeps only a hash, a random id and a time, never the guest's details.
 */
const KEY = "gvs_request_attempts_v1";
const TTL = 30 * 60 * 1000;
const MAX = 20;
type Attempt = { f: string; id: string; t: number };
let memory: Attempt[] = [];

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

export function newRequestId(): string {
  // randomUUID exists only on https; older webviews lack it.
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const h = Array.from(crypto.getRandomValues(new Uint8Array(16)), (n, i) => (i === 6 ? (n & 15) | 64 : i === 8 ? (n & 63) | 128 : n).toString(16).padStart(2, "0")).join("");
  return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join("-");
}

function open(): Attempt[] {
  let list = memory;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    if (Array.isArray(v)) list = v;
  } catch {}
  return list.filter((x) => x && typeof x.f === "string" && typeof x.id === "string" && Date.now() - x.t < TTL);
}
function save(list: Attempt[]) {
  memory = list.slice(-MAX);
  try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch {}
}

export function attemptIdFor(payload: unknown): string {
  const f = requestFingerprint(payload), list = open();
  const found = list.find((x) => x.f === f);
  if (found) return found.id;
  const id = newRequestId();
  save([...list, { f, id, t: Date.now() }]);
  return id;
}

/** Call once the server has answered with a code. */
export function attemptDone(payload: unknown): void {
  const f = requestFingerprint(payload);
  save(open().filter((x) => x.f !== f));
}
