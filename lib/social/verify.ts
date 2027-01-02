/**
 * GoVietStay Verify: checks a pasted link, phone number, handle, email or WeChat ID
 * against the official contacts on /social. Runs only in the visitor's browser:
 * nothing is fetched, opened, sent or stored.
 *
 * Rules that keep it honest:
 * - "official" only for an exact match of parsed host + path (or the exact number, email or ID).
 * - Anything else is "not on our official list", never "scam".
 * - A match means the address is ours; it says nothing about who is using it.
 */
import { KOREA_CONTACT } from "../korea/channels";
import { chinaMarketConfig } from "../chinaMarketConfig";

export type Verdict = "official" | "other" | "name" | "caution" | "notlisted" | "lookalike" | "unclear";

export type Part = { t: string; bad?: boolean };

export type Check = {
  input: string;
  verdict: Verdict;
  kind: "link" | "phone" | "email" | "handle" | "wechat" | "text";
  title: string;
  detail: string;
  channel?: string;
  /** What was really checked (host, number, address), split so look-alike parts can be marked. */
  shown?: Part[];
  /** Extra plain notes, each one sentence. */
  notes?: string[];
};

/* ---------------- Official list (same values as the page shows) ---------------- */

export const OFFICIAL_PHONE = "84937762607";
export const OFFICIAL_EMAIL = "govietstay@gmail.com";
/** Business address the owner added on 2 Jan 2027. */
export const BUSINESS_EMAIL = "info@govietstay.com";
const EMAILS = [OFFICIAL_EMAIL, BUSINESS_EMAIL];
export const OFFICIAL_WECHAT = chinaMarketConfig.wechatId; // GovietStation

/** Our own websites. Only these hosts; a subdomain we do not use is not on the list. */
export const OFFICIAL_HOSTS: Record<string, string> = {
  "govietstay.com": "GoVietStay website",
  "www.govietstay.com": "GoVietStay website",
  "hotram.govietstay.com": "GoVietStay Ho Tram website",
  "muine.govietstay.com": "GoVietStay Mui Ne website",
  "saigon.govietstay.com": "GoVietStay Saigon website",
  "phumy.govietstay.com": "GoVietStay cruise port website",
  "longthanh.govietstay.com": "GoVietStay Long Thanh airport website",
  "passport.govietstay.com": "GoVietStay Travel Passport",
};

/** Extra words for official hosts that are not tour pages. */
const HOST_NOTE: Record<string, string> = {
  "passport.govietstay.com": "It is our travel passport app, not a government travel document and not where you pay for tours.",
};

type Account = {
  channel: string;
  hosts: string[];
  /** Path without trailing slash. */
  path: string;
  caseSensitive?: boolean;
  /** For api.whatsapp.com/send?phone= style links. */
  query?: [string, string];
  /** Query keys that may appear without changing where the link goes. */
  okKeys?: string[];
  /** Extra accepted paths (same account). */
  alt?: string[];
};

const kakaoUrl = new URL(KOREA_CONTACT.kakao);

export const OFFICIAL_ACCOUNTS: Account[] = [
  { channel: "WhatsApp", hosts: ["wa.me"], path: "/" + OFFICIAL_PHONE, okKeys: ["text"] },
  { channel: "WhatsApp", hosts: ["api.whatsapp.com", "whatsapp.com", "www.whatsapp.com"], path: "/send", query: ["phone", OFFICIAL_PHONE], okKeys: ["phone", "text", "type", "app_absent"] },
  { channel: "Telegram", hosts: ["t.me", "telegram.me", "www.t.me"], path: "/govietstay" },
  { channel: "Telegram assistant (AI bot)", hosts: ["t.me", "telegram.me", "www.t.me"], path: "/govietstay_travel_bot" },
  { channel: "LINE", hosts: ["line.me"], path: "/ti/p/VWxCn8-3Tz", caseSensitive: true },
  { channel: "LINE community group", hosts: ["line.me"], path: "/ti/g/RSdhNFnsh3", caseSensitive: true },
  { channel: "KakaoTalk travel chat (group)", hosts: [kakaoUrl.hostname], path: kakaoUrl.pathname.replace(/\/$/, ""), caseSensitive: true },
  { channel: "YouTube", hosts: ["youtube.com", "www.youtube.com", "m.youtube.com"], path: "/@govietstay" },
  { channel: "TikTok (David Tran)", hosts: ["tiktok.com", "www.tiktok.com", "m.tiktok.com"], path: "/@trongthang.tran2607" },
  { channel: "Instagram", hosts: ["instagram.com", "www.instagram.com"], path: "/govietstay" },
  { channel: "Threads", hosts: ["threads.net", "www.threads.net", "threads.com", "www.threads.com"], path: "/@govietstay" },
  { channel: "Zalo", hosts: ["zalo.me"], path: "/" + OFFICIAL_PHONE, alt: ["/0937762607"] },
  { channel: "X (David Tran)", hosts: ["x.com", "www.x.com"], path: "/thangtran267" },
  { channel: "Facebook page GoVietStay 越安心", hosts: ["facebook.com", "www.facebook.com", "m.facebook.com"], path: "/share/1CrWPDXt6V", caseSensitive: true },
  { channel: "Facebook page Ho Tram Travel", hosts: ["facebook.com", "www.facebook.com", "m.facebook.com"], path: "/share/1D36KX8urY", caseSensitive: true },
  { channel: "Facebook group Vietnam Travel Community", hosts: ["facebook.com", "www.facebook.com", "m.facebook.com"], path: "/share/g/1DQWhGsc6h", caseSensitive: true },
  { channel: "Odnoklassniki", hosts: ["ok.ru", "www.ok.ru"], path: "/group/70000058262645" },
  { channel: "Dzen", hosts: ["dzen.ru", "www.dzen.ru"], path: "/govietstay" },
  { channel: "Pikabu", hosts: ["pikabu.ru", "www.pikabu.ru"], path: "/@govietstay" },
];

/** Share and tracking keys that social apps add to a link; they don't change the account it opens. */
const BENIGN_KEYS = new Set(["igsh", "igshid", "si", "feature", "_t", "_r", "lang", "is_from_webapp", "sender_device", "mibextid", "rdid", "hl", "ref", "xmt", "slof", "fbclid", "gclid", "s"]);
const isBenignKey = (k: string) => BENIGN_KEYS.has(k) || k.startsWith("utm_");

/** Query keys that usually send a visitor on to another address. */
const REDIRECT_KEYS = /^(url|uri|u|redirect|redirect_uri|redirect_url|redir|next|return|returnurl|return_url|returnto|continue|goto|go|to|target|dest|destination|link|out|forward|callback)$/i;

/** Other GoVietStay addresses that are not guest pages. Shown neutrally, never green. */
const OTHER_HOSTS: Record<string, string> = {
  "partners.govietstay.com": "the GoVietStay partner portal for hotels and partners",
};

/** Handles, for a bare "@name". Lower case. */
const OFFICIAL_HANDLES: Record<string, string[]> = {
  govietstay: ["Telegram", "Instagram", "Threads", "YouTube", "Pikabu", "Dzen"],
  govietstay_travel_bot: ["Telegram assistant (AI bot)"],
  "trongthang.tran2607": ["TikTok (David Tran)"],
  thangtran267: ["X (David Tran)"],
};

/** Services whose links we recognise, to say "real service, but not our account". */
const SERVICE_NAMES: Record<string, string> = {
  "wa.me": "WhatsApp", "api.whatsapp.com": "WhatsApp", "whatsapp.com": "WhatsApp", "www.whatsapp.com": "WhatsApp", "chat.whatsapp.com": "WhatsApp group",
  "t.me": "Telegram", "telegram.me": "Telegram", "line.me": "LINE", "invite.kakao.com": "KakaoTalk", "open.kakao.com": "KakaoTalk", "pf.kakao.com": "KakaoTalk",
  "youtube.com": "YouTube", "tiktok.com": "TikTok", "instagram.com": "Instagram", "threads.net": "Threads", "x.com": "X", "twitter.com": "X",
  "facebook.com": "Facebook", "fb.com": "Facebook", "m.me": "Messenger", "ok.ru": "Odnoklassniki", "dzen.ru": "Dzen", "pikabu.ru": "Pikabu", "vk.com": "VK",
  "zalo.me": "Zalo", "chat.zalo.me": "Zalo", "viber.com": "Viber", "invite.viber.com": "Viber",
};

const SHORTENERS = new Set(["bit.ly", "tinyurl.com", "t.co", "goo.gl", "is.gd", "cutt.ly", "rebrand.ly", "ow.ly", "shorturl.at", "rb.gy", "s.id", "tiny.cc", "lnkd.in", "buff.ly", "bitly.com"]);

const TWO_PART_SUFFIX = new Set(["com.vn", "net.vn", "org.vn", "edu.vn", "gov.vn", "co.uk", "org.uk", "com.au", "co.kr", "com.cn", "com.tw", "co.jp", "com.ru", "co.in", "com.sg", "com.my", "co.th", "com.br"]);

/* ---------------- Helpers ---------------- */

const INVISIBLE = /[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF\u00AD]/g;

/** Look-alike letters mapped to the plain Latin letter they imitate. */
const CONFUSABLE: Record<string, string> = {
  "0": "o", "1": "l", "3": "e", "5": "s", "4": "a", "7": "t", "!": "i", "|": "l",
  "а": "a", "е": "e", "о": "o", "р": "p", "с": "c", "у": "y", "х": "x", "і": "i", "ј": "j", "ѕ": "s", "ԁ": "d", "ɡ": "g", "ɩ": "i", "ο": "o", "α": "a", "ν": "v", "τ": "t", "ү": "y", "т": "t", "в": "b", "к": "k", "м": "m", "н": "h",
  "á": "a", "à": "a", "ả": "a", "ã": "a", "ạ": "a", "â": "a", "ă": "a", "é": "e", "è": "e", "ê": "e", "ẹ": "e", "í": "i", "ì": "i", "ị": "i", "ó": "o", "ò": "o", "ô": "o", "ơ": "o", "ọ": "o", "ö": "o", "ú": "u", "ù": "u", "ư": "u", "ụ": "u", "ü": "u", "ý": "y", "ỳ": "y", "đ": "d",
};

function skeleton(s: string): string {
  let out = "";
  for (const ch of s.toLowerCase()) out += CONFUSABLE[ch] ?? ch;
  return out.replace(/rn/g, "m").replace(/vv/g, "w").replace(/cl/g, "d");
}

function lev(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** Mark the characters of `s` that differ from `target` (by edit alignment). */
function diffParts(s: string, target: string, cmp: (a: string, b: string) => boolean = (a, b) => a === b): Part[] {
  const A = [...s];
  const B = [...target];
  const d = Array.from({ length: A.length + 1 }, (_, i) => [i, ...Array(B.length).fill(0)]);
  for (let j = 1; j <= B.length; j++) d[0][j] = j;
  for (let i = 1; i <= A.length; i++)
    for (let j = 1; j <= B.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (cmp(A[i - 1], B[j - 1]) ? 0 : 1));
  const bad: boolean[] = Array(A.length).fill(false);
  let i = A.length;
  let j = B.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (cmp(A[i - 1], B[j - 1]) ? 0 : 1)) {
      if (!cmp(A[i - 1], B[j - 1])) bad[i - 1] = true;
      i--; j--;
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
      bad[i - 1] = true;
      i--;
    } else {
      j--;
    }
  }
  return merge(A.map((t, k) => ({ t, bad: bad[k] })));
}

/** When `s` contains `target` as is, mark only what is around it; otherwise mark by alignment. */
function around(s: string, target: string, cmp?: (a: string, b: string) => boolean): Part[] {
  const i = s.toLowerCase().indexOf(target.toLowerCase());
  if (i < 0) return diffParts(s, target, cmp);
  return merge([{ t: s.slice(0, i), bad: true }, { t: s.slice(i, i + target.length) }, { t: s.slice(i + target.length), bad: true }].filter((p) => p.t));
}

function merge(parts: Part[]): Part[] {
  const out: Part[] = [];
  for (const p of parts) {
    const last = out[out.length - 1];
    if (last && !!last.bad === !!p.bad) last.t += p.t;
    else out.push({ t: p.t, bad: p.bad || undefined });
  }
  return out;
}

function registrable(host: string): { base: string; suffix: string; sub: string } {
  const labels = host.split(".");
  const two = labels.slice(-2).join(".");
  const n = TWO_PART_SUFFIX.has(two) ? 3 : 2;
  const reg = labels.slice(-n);
  return { base: reg[0] ?? "", suffix: reg.slice(1).join("."), sub: labels.slice(0, -n).join(".") };
}

const BRAND = "govietstay";

/** How close a label is to "govietstay" once look-alike letters and separators are folded. */
function brandDistance(label: string): number {
  const folded = skeleton(label).replace(/[-_.]/g, "");
  if (folded === BRAND) return 0;
  return lev(folded, BRAND);
}

function hasNonLatin(s: string) {
  return /[^\x00-\x7F]/.test(s);
}

/** Split into ASCII-normal and non-Latin runs, marking the latter. */
function markNonLatin(s: string): Part[] {
  return merge([...s].map((t) => ({ t, bad: /[^\x00-\x7F]/.test(t) || undefined })));
}

const WA_LINK = "https://wa.me/" + OFFICIAL_PHONE;

/* ---------------- Punycode (RFC 3492), to read xn-- addresses ---------------- */

function punyDecode(label: string): string | null {
  try {
    const base = 36, tMin = 1, tMax = 26, skew = 38, damp = 700;
    let n = 128, i = 0, bias = 72;
    const input = label.slice(4);
    const basic = input.lastIndexOf("-");
    const out: number[] = [];
    for (let j = 0; j < (basic > 0 ? basic : 0); j++) out.push(input.charCodeAt(j));
    const adapt = (delta: number, num: number, first: boolean) => {
      delta = first ? Math.floor(delta / damp) : delta >> 1;
      delta += Math.floor(delta / num);
      let k = 0;
      while (delta > ((base - tMin) * tMax) >> 1) {
        delta = Math.floor(delta / (base - tMin));
        k += base;
      }
      return k + Math.floor(((base - tMin + 1) * delta) / (delta + skew));
    };
    for (let idx = basic > 0 ? basic + 1 : 0; idx < input.length; ) {
      const oldi = i;
      for (let w = 1, k = base; ; k += base) {
        if (idx >= input.length) return null;
        const c = input.charCodeAt(idx++);
        const digit = c - 48 < 10 ? c - 22 : c - 65 < 26 ? c - 65 : c - 97 < 26 ? c - 97 : base;
        if (digit >= base) return null;
        i += digit * w;
        const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
        if (digit < t) break;
        w *= base - t;
      }
      bias = adapt(i - oldi, out.length + 1, oldi === 0);
      n += Math.floor(i / (out.length + 1));
      i %= out.length + 1;
      out.splice(i++, 0, n);
    }
    return String.fromCodePoint(...out);
  } catch {
    return null;
  }
}

function unicodeHost(host: string): string {
  return host
    .split(".")
    .map((l) => (l.startsWith("xn--") ? punyDecode(l) ?? l : l))
    .join(".");
}

/* ---------------- Classify input ---------------- */

export const MAX_ITEMS = 5;

export function splitInput(raw: string): string[] {
  const text = raw.replace(INVISIBLE, "").trim();
  if (!text) return [];
  const compact = text.replace(/[\s().\-\u00A0]/g, "");
  if (/^\+?\d{7,16}$/.test(compact)) return [text];
  const tokens = text.split(/[\s,;]+/).map((t) => t.replace(/^[<("'“‘\[]+|[>)"'”’\].,!?:]+$/g, "")).filter(Boolean);
  if (tokens.length === 1) return tokens;
  const idLike = (t: string) => /^@/.test(t) || t.toLowerCase() === OFFICIAL_WECHAT.toLowerCase() || (/^[a-z][a-z0-9_]{5,}$/i.test(t) && /[0-9_]/.test(t));
  const useful = tokens.filter((t) => /[./@:]/.test(t) || /^\+?\d[\d-]{6,}$/.test(t) || idLike(t));
  if (useful.length === 0) return [text];
  return useful.slice(0, MAX_ITEMS + 1);
}

export function verifyAll(raw: string): Check[] {
  const hadInvisible = /[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF\u00AD]/.test(raw);
  const all = splitInput(raw);
  const over = all.length > MAX_ITEMS;
  const items = all.slice(0, MAX_ITEMS);
  return items.map((it) => {
    const c = verifyOne(it);
    if (hadInvisible) {
      c.notes = [...(c.notes ?? []), "The text you pasted had hidden characters in it, which real links don't need."];
      if (c.verdict === "official") {
        c.verdict = "caution";
        c.title = "Looks like ours, but it had hidden characters";
        c.detail = "Someone may have added invisible characters to make a link look right. Don't use it; ask us for the link again on WhatsApp.";
      }
    }
    if (items.length > 1) c.notes = [...(c.notes ?? []), over ? `You pasted more than ${MAX_ITEMS} items. We checked the first ${MAX_ITEMS}; paste one at a time for the rest.` : `You pasted ${items.length} items, so we checked each one on its own.`];
    return c;
  });
}

export function verifyOne(input: string): Check {
  const s = input.replace(INVISIBLE, "").trim();
  const compact = s.replace(/[\s().\-\u00A0]/g, "");

  // Phone number
  if (/^\+?\d{7,16}$/.test(compact)) return checkPhone(s, compact);

  // viber:// and whatsapp:// app links: only the exact published shapes, one recipient, nothing else
  if (/^(viber|whatsapp):/i.test(s)) return checkAppLink(s);

  // mailto:
  if (/^mailto:/i.test(s)) {
    const body = s.replace(/^mailto:/i, "");
    const [addr, q = ""] = body.split("?");
    let to = addr;
    try {
      to = decodeURIComponent(addr);
    } catch {
      /* keep as typed */
    }
    const c = checkEmail(s, to.split(/[,;]/)[0]);
    if (c.verdict !== "official") return c;
    const params = new URLSearchParams(q);
    const keys = [...params.keys()].map((k) => k.toLowerCase());
    const extra = /[,;]/.test(to) || keys.some((k) => k !== "subject" && k !== "body") || new Set(keys).size !== keys.length || s.includes("#");
    if (extra) return { ...c, verdict: "caution", title: "Our email address, with extra recipients or settings added", detail: `This email link would do more than write to us. Write to ${OFFICIAL_EMAIL} yourself instead.` };
    return c;
  }

  // Email (text@domain, no scheme, no slash before @)
  if (/^[^\s/@:]+@[^\s/@]+\.[^\s/@]+$/.test(s) && !/^https?:/i.test(s)) return checkEmail(s, s);

  // WeChat ID
  if (s.replace(/^@/, "").toLowerCase() === OFFICIAL_WECHAT.toLowerCase()) {
    return { input: s, kind: "wechat", verdict: "official", channel: "WeChat", title: "This is our official WeChat ID", detail: `Go Viet Station, ID ${OFFICIAL_WECHAT}. It is for contact only: we never ask you to pay through a WeChat QR code.`, shown: [{ t: OFFICIAL_WECHAT }] };
  }

  // Close to our WeChat ID
  if (!/[./:@]/.test(s) && lev(skeleton(s), OFFICIAL_WECHAT.toLowerCase()) <= 2) {
    return { input: s, kind: "wechat", verdict: "lookalike", channel: "WeChat", title: "Close to our WeChat ID, but not the same", detail: `Our WeChat ID is ${OFFICIAL_WECHAT} (Go Viet Station). The marked letters are different.`, shown: diffParts(s, OFFICIAL_WECHAT, (a, b) => a.toLowerCase() === b.toLowerCase()) };
  }

  // Bare handle
  if ((/^@?[a-z0-9_.]{3,40}$/i.test(s) && !/\.[a-z]{2,}$/i.test(s.replace(/^@/, ""))) || /^@/.test(s)) return checkHandle(s);

  // Link
  return checkLink(s);
}

const PHONE_PRETTY = "+84 93 776 26 07";

function checkAppLink(s: string): Check {
  const m = s.match(/^(viber|whatsapp):\/\/([a-z]+)\?([^#]*)$/i);
  const fail = (why: string): Check => ({
    input: s, kind: "phone", verdict: "caution",
    title: "An app link in an unusual form",
    detail: `${why} Don't use it; start a chat with our number yourself: ${PHONE_PRETTY}.`,
    shown: [{ t: s, bad: true }],
  });
  if (!m) return fail("It isn't in the usual form of a Viber or WhatsApp chat link.");
  const app = m[1].toLowerCase();
  const action = m[2].toLowerCase();
  const params = [...new URLSearchParams(m[3]).entries()].map(([k, v]) => [k.toLowerCase(), v] as const);
  const key = app === "viber" ? "number" : "phone";
  if ((app === "viber" && action !== "chat") || (app === "whatsapp" && action !== "send")) return fail("It opens a different action in the app.");
  const recips = params.filter(([k]) => k === key);
  if (recips.length !== 1) return fail(recips.length > 1 ? "It has more than one number in it, a trick used to change who you message." : "It has no number in it.");
  const allowed = app === "whatsapp" ? [key, "text"] : [key];
  if (params.some(([k]) => !allowed.includes(k)) || new Set(params.map(([k]) => k)).size !== params.length) return fail("It has extra settings that our links don't use.");
  const num = recips[0][1];
  if (!/^\+?\d{7,16}$/.test(num)) return fail("The number part has letters or symbols in it.");
  const c = checkPhone(s, num);
  if (c.verdict === "official") c.channel = app === "viber" ? "Viber" : "WhatsApp";
  return c;
}

function checkPhone(input: string, compact: string): Check {
  let d = compact.replace(/^\+/, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = "84" + d.slice(1);
  if (d === OFFICIAL_PHONE) {
    return {
      input, kind: "phone", verdict: "official", channel: "WhatsApp, Viber and Zalo",
      title: "This is our official WhatsApp, Viber and Zalo number",
      detail: "A caller ID or a display name can be faked, so if someone contacts you from a number like this, start a new chat with this number yourself to check.",
      shown: [{ t: PHONE_PRETTY }],
    };
  }
  const near = d.length === OFFICIAL_PHONE.length && lev(d, OFFICIAL_PHONE) <= 2;
  const pretty = "+" + d;
  return {
    input, kind: "phone", verdict: near ? "lookalike" : "notlisted",
    title: near ? "Close to our number, but not the same" : "This number isn't confirmed in our list",
    detail: near
      ? `The marked digits differ from our number, ${PHONE_PRETTY}. Don't send money or documents to it, and message our number instead.`
      : `Our number for WhatsApp, Viber and Zalo is ${PHONE_PRETTY}. Before you pay anyone, message that number yourself and ask.`,
    shown: near ? diffParts(pretty, "+" + OFFICIAL_PHONE) : [{ t: pretty }],
  };
}

function checkEmail(input: string, addr: string): Check {
  const a = addr.trim().toLowerCase();
  if (EMAILS.includes(a)) {
    return {
      input, kind: "email", verdict: "official", channel: "Email",
      title: "This is an official GoVietStay email address",
      detail: "Sender names can be faked. Look at the full address after the @ in the email, and if in doubt, write to this address yourself.",
      shown: [{ t: a }],
    };
  }
  const [user = "", domain = ""] = a.split("@");
  if (domain === "govietstay.com") {
    return {
      input, kind: "email", verdict: "notlisted",
      title: "An address at our domain, but not confirmed in this list",
      detail: `The email addresses we list are ${OFFICIAL_EMAIL} and ${BUSINESS_EMAIL}. Before you pay or send documents, ask us through a channel on this page.`,
      shown: [{ t: user }, { t: "@" + domain }],
    };
  }
  const userNear = brandDistance(user) <= 2 || skeleton(user).includes(BRAND);
  const domBase = registrable(domain).base;
  const domNear = domain !== "gmail.com" && (lev(domain, "gmail.com") <= 2 || brandDistance(domBase) <= 2 || skeleton(domBase).replace(/[-_]/g, "").includes(BRAND));
  const shown = merge([
    ...(user === "govietstay" ? [{ t: user }] : userNear ? around(user, "govietstay") : [{ t: user }]),
    { t: "@" },
    ...(domain === "gmail.com" ? [{ t: domain }] : domNear ? (lev(domain, "gmail.com") <= 2 ? diffParts(domain, "gmail.com") : around(domain, "govietstay.com")) : [{ t: domain }]),
  ]);
  const look = userNear || domNear;
  return {
    input, kind: "email", verdict: look ? "lookalike" : "notlisted",
    title: look ? "Looks like our email, but it is a different address" : "This email address isn't confirmed in our list",
    detail: `The email addresses we list are ${OFFICIAL_EMAIL} and ${BUSINESS_EMAIL}.${look ? " The marked part is different." : ""} Before you pay or send documents, ask us through a channel on this page.`,
    shown,
  };
}

function checkHandle(input: string): Check {
  const h = input.replace(/^@/, "").toLowerCase();
  const channels = OFFICIAL_HANDLES[h];
  if (channels) {
    return {
      input, kind: "handle", verdict: "name", channel: channels.join(", "),
      title: "This name matches our official accounts",
      detail: `We use @${h} on ${channels.join(", ")}. Anyone can copy a display name, so open the account from the link on this page rather than by searching.`,
      shown: [{ t: "@" + h }],
    };
  }
  const closest = Object.keys(OFFICIAL_HANDLES).map((k) => ({ k, d: lev(skeleton(h).replace(/[-_.]/g, ""), k.replace(/[-_.]/g, "")) })).sort((a, b) => a.d - b.d)[0];
  const contains = skeleton(h).replace(/[-_.]/g, "").includes(BRAND);
  const near = closest.d <= 3 || contains;
  return {
    input, kind: "handle", verdict: near ? "lookalike" : "notlisted",
    title: near ? "Looks like our name, but it is not our account" : "This account name isn't confirmed in our list",
    detail: near
      ? `Our accounts are named @govietstay (Telegram @GoVietStay). Extra words such as "support", "official" or "pay", or swapped letters, mean it is a different account.`
      : "The accounts we confirm are the ones on this page. Before you pay, contact us through one of them.",
    shown: near ? around("@" + h, "@" + (contains ? BRAND : closest.k), (a, b) => skeleton(a) === b) : [{ t: "@" + h }],
  };
}

const PAY_TOKEN = /^\/pay\/[a-f0-9]{64}\/?$/i;
const PAY_METHODS = new Set(["vnd", "transfer", "paypal", "rub", "all"]);

function queryProblems(u: URL, okKeys: (k: string) => boolean): string | null {
  const keys = [...u.searchParams.keys()];
  const seen = new Set<string>();
  for (const k of keys) {
    const lk = k.toLowerCase();
    if (seen.has(lk)) return "It repeats the same setting twice, a trick used to change where a link goes.";
    seen.add(lk);
    if (REDIRECT_KEYS.test(lk)) return "It has a part that can send you on to another website.";
    if (!okKeys(lk)) return "It has extra settings that our links don't use.";
  }
  for (const v of u.searchParams.values()) {
    if (/:\/\/|^\/\/|www\.|%2f%2f/i.test(v)) return "It carries another web address inside it.";
  }
  return null;
}

function caution(input: string, title: string, why: string, shown: Part[], notes: string[]): Check {
  return { input, kind: "link", verdict: "caution", title, detail: `${why} Don't pay through it; ask us on WhatsApp for the link again.`, shown, notes };
}

function checkLink(input: string): Check {
  let raw = input;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) raw = "https://" + raw.replace(/^\/+/, "");
  // Keep the host as typed (before the URL parser turns special letters into xn-- code).
  const typedAuthority = raw.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split(/[/?#\\]/)[0];
  const typedHost = typedAuthority.split("@").pop()!.replace(/:\d*$/, "").toLowerCase();
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return { input, kind: "text", verdict: "unclear", title: "We couldn't read this as a link, number or account", detail: "Paste the full link, phone number, email or @name exactly as you received it.", shown: [{ t: input }] };
  }
  if (!/^https?:$/.test(u.protocol)) {
    return { input, kind: "link", verdict: "unclear", title: "This isn't a web link we can check", detail: "Paste a web address (starting with https://), a phone number, an email or an @name.", shown: [{ t: input }] };
  }
  const host = u.hostname.toLowerCase();
  const notes: string[] = [];

  // userinfo trick: https://govietstay.com@evil.example
  if (typedAuthority.includes("@")) {
    const before = typedAuthority.slice(0, typedAuthority.lastIndexOf("@") + 1);
    return {
      input, kind: "link", verdict: "lookalike",
      title: `This link really goes to ${host}`,
      detail: "Everything before the @ in a web address is ignored by the browser. The site it opens is the part after the @, which is not ours.",
      shown: [{ t: before, bad: true }, { t: host }],
    };
  }

  const decoded = unicodeHost(host);
  const lookHost = hasNonLatin(typedHost) ? typedHost : decoded;
  const special = hasNonLatin(lookHost);
  if (special) notes.push("This address uses special letters that can look like normal ones. Our addresses use only plain letters.");

  // Things that make an otherwise matching address unusual.
  const oddities: string[] = [];
  if (u.protocol === "http:") oddities.push("It starts with http:// instead of https://.");
  if (u.port) oddities.push("It includes a port number, which our links never do.");
  if (/%/.test(typedAuthority) || /\.$/.test(typedHost) || typedAuthority !== typedAuthority.trim()) oddities.push("The address part is written in an unusual way.");
  if (u.username || u.password) oddities.push("It has a user name built into it.");

  // Our own websites
  if (OFFICIAL_HOSTS[host] && !special) {
    const shownHost = [{ t: host }];
    if (oddities.length) return caution(input, "Our domain, but in an unusual form", oddities.join(" "), shownHost, notes);
    const isMain = host === "www.govietstay.com" || host === "govietstay.com";
    if (isMain && /^\/pay(\/|$)/i.test(u.pathname)) {
      const rawOk = /^https:\/\//i.test(input) && !/[\\]|\/\.{1,2}(\/|$)|\/\/.*\/\/|[?#]$|\?#|\?&|&&|&$/.test(input.replace(/^https:\/\//i, ""));
      const okPay = rawOk && PAY_TOKEN.test(u.pathname) && !u.hash && !queryProblems(u, (k) => k === "method" && PAY_METHODS.has((u.searchParams.get("method") || "").toLowerCase()));
      if (!okPay) {
        return caution(input, "Starts like our payment pages, but the rest doesn't match", "Our payment links are the full address https://www.govietstay.com/pay/ followed by one long code, with nothing else added.", [{ t: host }, { t: u.pathname + u.search + u.hash, bad: true }], notes);
      }
      return {
        input, kind: "link", verdict: "official", channel: "Payment page format",
        title: "This matches the format of our payment pages",
        detail: "It doesn't confirm a booking, an amount or a payment. Open it and pay only if it shows the booking and the amount we confirmed with you in writing.",
        shown: [{ t: host }, { t: "/pay/…" }], notes,
      };
    }
    if (!isMain && /^\/pay(\/|$)/i.test(u.pathname)) {
      return caution(input, "Our website, but payment pages aren't here", "Our payment pages are only on https://www.govietstay.com/pay/.", [{ t: host }, { t: u.pathname, bad: true }], notes);
    }
    const qp = queryProblems(u, (k) => isBenignKey(k) || k === "lang" || k === "tab");
    if (qp) return caution(input, "Our website, but the link has extra parts", qp, [{ t: host }, { t: u.search, bad: true }], notes);
    return {
      input, kind: "link", verdict: "official", channel: OFFICIAL_HOSTS[host],
      title: `This is an official address: ${OFFICIAL_HOSTS[host]}`,
      detail: `${HOST_NOTE[host] ? HOST_NOTE[host] + " " : ""}When you open it, check that the address bar shows this same address. Payment pages for tours are only on govietstay.com/pay/.`,
      shown: shownHost, notes,
    };
  }

  // Other GoVietStay addresses that are not guest pages
  if (OTHER_HOSTS[host] && !special) {
    return {
      input, kind: "link", verdict: "other", channel: OTHER_HOSTS[host],
      title: "A GoVietStay address, but not a page for guests",
      detail: `This is ${OTHER_HOSTS[host]}. It is not a page where guests book or pay. If someone sent it to you as a guest, ask us on WhatsApp first.`,
      shown: [{ t: host }], notes,
    };
  }

  // Our official accounts on other services
  const path = u.pathname.replace(/\/+$/, "") || "/";
  for (const a of OFFICIAL_ACCOUNTS) {
    if (!a.hosts.includes(host)) continue;
    const paths = [a.path, ...(a.alt ?? [])];
    const same = paths.some((p) => (a.caseSensitive ? path === p : path.toLowerCase() === p.toLowerCase()));
    if (!same) continue;
    if (a.query) {
      const vals = u.searchParams.getAll(a.query[0]);
      if (vals.length > 1) return caution(input, `A ${a.channel} link with two numbers in it`, "It repeats the number setting, a trick used to change who you message.", [{ t: host }, { t: u.pathname }, { t: u.search, bad: true }], notes);
      if (vals.length !== 1 || vals[0].replace(/^\+/, "") !== a.query[1]) continue;
    }
    const shown = [{ t: host }, { t: u.pathname }];
    if (oddities.length) return caution(input, `Our ${a.channel}, but in an unusual form`, oddities.join(" "), shown, notes);
    const qp = queryProblems(u, (k) => isBenignKey(k) || (a.okKeys ?? []).includes(k));
    if (qp || u.hash.length > 1) return caution(input, `Our ${a.channel}, but the link has extra parts`, qp ?? "It has an extra part after a # sign.", [...shown, { t: u.search + u.hash, bad: true }], notes);
    return {
      input, kind: "link", verdict: "official", channel: a.channel,
      title: `This is our official ${a.channel}`,
      detail: "The link matches our official account exactly. Anyone can send you a copy of it, so the account is ours, not necessarily the person who sent it.",
      shown, notes,
    };
  }

  // A real service, but another account
  const bare = host.replace(/^(www|m)\./, "");
  const service = SERVICE_NAMES[host] || SERVICE_NAMES[bare];
  if (service) {
    const ours = OFFICIAL_ACCOUNTS.filter((a) => a.hosts.includes(host) || a.hosts.includes(bare));
    const target = skeleton(path).includes(BRAND) ? (ours.find((o) => skeleton(o.path).includes(BRAND))?.path ?? "/govietstay") : (ours[0]?.path ?? "");
    const looks = !!target && (skeleton(path).includes(BRAND) || lev(path.toLowerCase(), target.toLowerCase()) <= 3);
    const list = ours.length ? ` The ${service} we confirm is ${ours.map((o) => o.hosts[0] + o.path).join(" and ")}.` : "";
    return {
      input, kind: "link", verdict: looks ? "lookalike" : "notlisted",
      title: looks ? `A real ${service} link, but not our account` : `This ${service} link isn't confirmed in our list`,
      detail: `${looks ? "The marked part is different." : "We can't confirm this account."}${list} Before you pay, contact us through a channel on this page.`,
      shown: looks ? [{ t: host }, ...around(u.pathname, target, (x, y) => x.toLowerCase() === y.toLowerCase())] : [{ t: host }, { t: u.pathname === "/" ? "" : u.pathname }],
      notes,
    };
  }

  if (SHORTENERS.has(host)) {
    return {
      input, kind: "link", verdict: "unclear", title: "This is a short link, so it hides where it goes",
      detail: "We can't see the real address without opening it, and this check never opens links. Ask us on WhatsApp before you pay through it.",
      shown: [{ t: host }, { t: u.pathname }], notes,
    };
  }

  // Look-alikes of govietstay.com
  const { base, suffix, sub } = registrable(lookHost);
  const regDomain = `${base}.${suffix}`;
  const dist = brandDistance(base);
  const hostHasBrand = skeleton(lookHost).replace(/[-_]/g, "").includes(BRAND);

  // govietstay.com used in front of another site
  if (hostHasBrand && regDomain !== "govietstay.com") {
    const idx = lookHost.lastIndexOf(regDomain);
    const front = lookHost.slice(0, idx);
    if (skeleton(front).replace(/[-_.]/g, "").includes(BRAND) && dist > 2) {
      return {
        input, kind: "link", verdict: "lookalike", title: `This link really goes to ${regDomain}`,
        detail: `A web address is read from the right. The site is ${regDomain}; "${front.replace(/\.$/, "")}" in front of it can be chosen by anyone.`,
        shown: [{ t: front }, { t: regDomain, bad: true }], notes,
      };
    }
  }

  if (regDomain === "govietstay.com" && sub && !special) {
    return {
      input, kind: "link", verdict: "notlisted", title: "Under our domain, but not one of the pages listed here",
      detail: "It is not one of the guest websites on this page and not a payment page. If you're unsure, ask us through a channel on this page.",
      shown: [{ t: sub + "." }, { t: regDomain }], notes,
    };
  }

  if (dist <= 2 || hostHasBrand || (base.length > 4 && BRAND.includes(skeleton(base).replace(/[-_]/g, "")))) {
    const wrongSuffix = skeleton(base).replace(/[-_]/g, "") === BRAND && suffix !== "com";
    const baseParts = base === BRAND ? [{ t: base }] : special ? markNonLatin(base) : around(base, BRAND);
    const shownParts: Part[] = merge([
      ...(sub ? [{ t: sub + "." }] : []),
      ...baseParts,
      { t: "." },
      suffix === "com" ? { t: suffix } : { t: suffix, bad: true },
    ]);
    return {
      input, kind: "link", verdict: "lookalike",
      title: "A look-alike of our address",
      detail: wrongSuffix && !special
        ? `The name looks like ours, but the ending is .${suffix}, not .com, and that address isn't in our list. Don't enter card details or pay there.`
        : "The marked part differs from govietstay.com. Sites like this copy our name to look real. Don't enter card details or pay there; ask us on our official WhatsApp.",
      shown: shownParts, notes,
    };
  }

  return {
    input, kind: "link", verdict: "notlisted", title: "This website isn't confirmed in our list",
    detail: "It doesn't look like our address, and it isn't one of our accounts. If someone sent it to you in our name, ask us on WhatsApp before you pay.",
    shown: special ? markNonLatin(lookHost) : [{ t: host }], notes,
  };
}

/** Distinct official addresses: 7 websites, payment pages, the accounts, number, two emails and WeChat ID. */
export const OFFICIAL_COUNT = 7 + 1 + new Set(OFFICIAL_ACCOUNTS.map((a) => a.channel)).size + 4;

export const OFFICIAL_WHATSAPP = WA_LINK;
