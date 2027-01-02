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

export type Verdict = "official" | "name" | "notlisted" | "lookalike" | "unclear";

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
};

type Account = {
  channel: string;
  hosts: string[];
  /** Path without trailing slash. */
  path: string;
  caseSensitive?: boolean;
  /** For api.whatsapp.com/send?phone= style links. */
  query?: [string, string];
};

const kakaoUrl = new URL(KOREA_CONTACT.kakao);

export const OFFICIAL_ACCOUNTS: Account[] = [
  { channel: "WhatsApp", hosts: ["wa.me"], path: "/" + OFFICIAL_PHONE },
  { channel: "WhatsApp", hosts: ["api.whatsapp.com", "whatsapp.com", "www.whatsapp.com"], path: "/send", query: ["phone", OFFICIAL_PHONE] },
  { channel: "Telegram", hosts: ["t.me", "telegram.me", "www.t.me"], path: "/govietstay" },
  { channel: "Telegram assistant (AI bot)", hosts: ["t.me", "telegram.me", "www.t.me"], path: "/govietstay_travel_bot" },
  { channel: "LINE", hosts: ["line.me"], path: "/ti/p/VWxCn8-3Tz", caseSensitive: true },
  { channel: "LINE community group", hosts: ["line.me"], path: "/ti/g/RSdhNFnsh3", caseSensitive: true },
  { channel: "KakaoTalk travel chat (group)", hosts: [kakaoUrl.hostname], path: kakaoUrl.pathname.replace(/\/$/, ""), caseSensitive: true },
  { channel: "YouTube", hosts: ["youtube.com", "www.youtube.com", "m.youtube.com"], path: "/@govietstay" },
  { channel: "TikTok (David Tran)", hosts: ["tiktok.com", "www.tiktok.com", "m.tiktok.com"], path: "/@trongthang.tran2607" },
  { channel: "Instagram", hosts: ["instagram.com", "www.instagram.com"], path: "/govietstay" },
  { channel: "Threads", hosts: ["threads.net", "www.threads.net"], path: "/@govietstay" },
  { channel: "X (David Tran)", hosts: ["x.com", "www.x.com"], path: "/thangtran267" },
  { channel: "Facebook page GoVietStay 越安心", hosts: ["facebook.com", "www.facebook.com", "m.facebook.com"], path: "/share/1CrWPDXt6V", caseSensitive: true },
  { channel: "Facebook page Ho Tram Travel", hosts: ["facebook.com", "www.facebook.com", "m.facebook.com"], path: "/share/1D36KX8urY", caseSensitive: true },
  { channel: "Facebook group Vietnam Travel Community", hosts: ["facebook.com", "www.facebook.com", "m.facebook.com"], path: "/share/g/1DQWhGsc6h", caseSensitive: true },
  { channel: "Odnoklassniki", hosts: ["ok.ru", "www.ok.ru"], path: "/group/70000058262645" },
  { channel: "Dzen", hosts: ["dzen.ru", "www.dzen.ru"], path: "/govietstay" },
  { channel: "Pikabu", hosts: ["pikabu.ru", "www.pikabu.ru"], path: "/@govietstay" },
];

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
  "zalo.me": "Zalo", "viber.com": "Viber", "invite.viber.com": "Viber",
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

/* ---------------- Classify input ---------------- */

export function splitInput(raw: string): string[] {
  const text = raw.replace(INVISIBLE, "").trim();
  if (!text) return [];
  const compact = text.replace(/[\s().\-\u00A0]/g, "");
  if (/^\+?\d{7,16}$/.test(compact)) return [text];
  const tokens = text.split(/[\s,;]+/).map((t) => t.replace(/^[<("'“‘\[]+|[>)"'”’\].,!?:]+$/g, "")).filter(Boolean);
  const useful = tokens.filter((t) => /[./@:]/.test(t) || /^\+?\d[\d-]{6,}$/.test(t));
  if (useful.length === 0) return [text];
  return useful.slice(0, 5);
}

export function verifyAll(raw: string): Check[] {
  const hadInvisible = INVISIBLE.test(raw);
  INVISIBLE.lastIndex = 0;
  const items = splitInput(raw);
  return items.map((it) => {
    const c = verifyOne(it);
    if (hadInvisible) c.notes = [...(c.notes ?? []), "The text you pasted had hidden characters in it. We removed them before checking."];
    return c;
  });
}

export function verifyOne(input: string): Check {
  const s = input.replace(INVISIBLE, "").trim();
  const compact = s.replace(/[\s().\-\u00A0]/g, "");

  // Phone number
  if (/^\+?\d{7,16}$/.test(compact)) return checkPhone(s, compact);

  // viber:// and whatsapp:// app links
  const app = s.match(/^(viber|whatsapp):\/\/\S*?(?:number|phone)=([^&#\s]+)/i);
  if (app) {
    let num = app[2];
    try {
      num = decodeURIComponent(num);
    } catch {
      /* keep as typed */
    }
    const c = checkPhone(s, num.replace(/[^\d+]/g, ""));
    if (c.verdict === "official") c.channel = app[1].toLowerCase() === "viber" ? "Viber" : "WhatsApp";
    return c;
  }

  // mailto:
  if (/^mailto:/i.test(s)) return checkEmail(s, s.replace(/^mailto:/i, "").split("?")[0]);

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
  if (/^@?[a-z0-9_.]{3,40}$/i.test(s) && !/\.[a-z]{2,}$/i.test(s.replace(/^@/, "")) || /^@/.test(s)) return checkHandle(s);

  // Link
  return checkLink(s);
}

function checkPhone(input: string, compact: string): Check {
  let d = compact.replace(/^\+/, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = "84" + d.slice(1);
  if (d === OFFICIAL_PHONE) {
    return {
      input, kind: "phone", verdict: "official", channel: "WhatsApp and Viber",
      title: "This is our official WhatsApp and Viber number",
      detail: "A caller ID or a WhatsApp name can be faked, so if someone contacts you from a number like this, start a new chat with this number yourself to check.",
      shown: [{ t: "+84 93 776 26 07" }],
    };
  }
  const near = d.length === OFFICIAL_PHONE.length && lev(d, OFFICIAL_PHONE) <= 2;
  const pretty = "+" + d;
  return {
    input, kind: "phone", verdict: near ? "lookalike" : "notlisted",
    title: near ? "Close to our number, but not the same" : "This number is not on our official list",
    detail: near
      ? "The marked digits differ from our only number, +84 93 776 26 07. Don't send money or documents to it, and message our official number instead."
      : "Our only phone number for WhatsApp and Viber is +84 93 776 26 07. Before you pay anyone, message that number yourself and ask.",
    shown: near ? diffParts(pretty, "+" + OFFICIAL_PHONE) : [{ t: pretty }],
  };
}

function checkEmail(input: string, addr: string): Check {
  const a = addr.trim().toLowerCase();
  if (a === OFFICIAL_EMAIL) {
    return {
      input, kind: "email", verdict: "official", channel: "Email",
      title: "This is our official email address",
      detail: "Sender names can be faked. Look at the full address after the @ in the email, and if in doubt, write to this address yourself.",
      shown: [{ t: OFFICIAL_EMAIL }],
    };
  }
  const [user = "", domain = ""] = a.split("@");
  const userNear = brandDistance(user) <= 2 || skeleton(user).includes(BRAND);
  const domNear = domain !== "gmail.com" && (lev(domain, "gmail.com") <= 2 || brandDistance(registrable(domain).base) <= 2);
  const shown = merge([
    ...(user === "govietstay" ? [{ t: user }] : userNear ? around(user, "govietstay") : [{ t: user }]),
    { t: "@" },
    ...(domain === "gmail.com" ? [{ t: domain }] : domNear ? diffParts(domain, lev(domain, "gmail.com") <= 2 ? "gmail.com" : "govietstay.com") : [{ t: domain, bad: true }]),
  ]);
  const look = userNear || domNear;
  return {
    input, kind: "email", verdict: look ? "lookalike" : "notlisted",
    title: look ? "Looks like our email, but it is a different address" : "This email address is not on our official list",
    detail: `Our only email address is ${OFFICIAL_EMAIL}.${look ? " The marked part is different." : ""} Don't pay or send documents to another address; ask us on WhatsApp first.`,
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
    title: near ? "Looks like our name, but it is not our account" : "This account name is not on our official list",
    detail: near
      ? `Our accounts are named @govietstay (Telegram @GoVietStay). Extra words such as "support", "official" or "pay", or swapped letters, mean it is someone else.`
      : "We only use the accounts listed on this page. If an account is not listed here, it is not GoVietStay.",
    shown: near ? around("@" + h, "@" + (contains ? BRAND : closest.k), (a, b) => skeleton(a) === b) : [{ t: "@" + h }],
  };
}

function checkLink(input: string): Check {
  let raw = input;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) raw = "https://" + raw.replace(/^\/+/, "");
  // Keep the host as typed (before the URL parser turns special letters into xn-- code).
  const typedAuthority = raw.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split(/[/?#]/)[0];
  const typedHost = typedAuthority.split("@").pop()!.replace(/:\d+$/, "").toLowerCase().replace(/\.$/, "");
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return { input, kind: "text", verdict: "unclear", title: "We couldn't read this as a link, number or account", detail: "Paste the full link, phone number, email or @name exactly as you received it.", shown: [{ t: input }] };
  }
  if (!/^https?:$/.test(u.protocol)) {
    return { input, kind: "link", verdict: "unclear", title: "This isn't a web link we can check", detail: "Paste a web address (starting with https://), a phone number, an email or an @name.", shown: [{ t: input }] };
  }
  const host = u.hostname.toLowerCase().replace(/\.$/, "");
  const notes: string[] = [];
  const shownHost = hasNonLatin(typedHost) ? markNonLatin(typedHost) : [{ t: host }];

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

  const isPunycode = host.split(".").some((l) => l.startsWith("xn--"));
  if (isPunycode || hasNonLatin(typedHost)) notes.push("This address uses special letters that can look like normal ones. Our addresses use only plain letters.");
  if (u.protocol === "http:") notes.push("This link starts with http:// instead of https://. Our pages always use https://.");
  if (u.port) notes.push("This link includes a port number. Our links never do.");

  // Our own websites
  if (OFFICIAL_HOSTS[host] && !isPunycode) {
    const path = u.pathname;
    if (/^\/pay\//.test(path) && (host === "www.govietstay.com" || host === "govietstay.com")) {
      return {
        input, kind: "link", verdict: "official", channel: "Payment page",
        title: "This is an official GoVietStay payment page address",
        detail: "Our payment pages open on govietstay.com/pay/ and show your booking and amount first. Pay only if they match what we confirmed with you in writing.",
        shown: [{ t: host }, { t: "/pay/…" }], notes,
      };
    }
    return {
      input, kind: "link", verdict: "official", channel: OFFICIAL_HOSTS[host],
      title: `This is an official address: ${OFFICIAL_HOSTS[host]}`,
      detail: "When you open it, check that the address bar shows this same address. Payment pages are only on govietstay.com/pay/.",
      shown: [{ t: host }], notes,
    };
  }

  // Our official accounts on other services
  const path = u.pathname.replace(/\/+$/, "") || "/";
  for (const a of OFFICIAL_ACCOUNTS) {
    if (!a.hosts.includes(host)) continue;
    const same = a.caseSensitive ? path === a.path : path.toLowerCase() === a.path.toLowerCase();
    if (!same) continue;
    if (a.query) {
      const v = (u.searchParams.get(a.query[0]) || "").replace(/[^\d]/g, "");
      if (v !== a.query[1]) continue;
    }
    return {
      input, kind: "link", verdict: "official", channel: a.channel,
      title: `This is our official ${a.channel}`,
      detail: "The link matches our official account exactly. Anyone can send you a copy of it, so the account is ours, not necessarily the person who sent it.",
      shown: [{ t: host }, { t: u.pathname }], notes,
    };
  }

  // A real service, but another account
  const service = SERVICE_NAMES[host] || SERVICE_NAMES[host.replace(/^(www|m)\./, "")];
  if (service) {
    const ours = OFFICIAL_ACCOUNTS.filter((a) => a.hosts.includes(host) || a.hosts.includes(host.replace(/^(www|m)\./, "")));
    const target = skeleton(path).includes(BRAND) ? (ours.find((o) => skeleton(o.path).includes(BRAND))?.path ?? "/govietstay") : (ours[0]?.path ?? "");
    const looks = target && (skeleton(path).includes(BRAND) || lev(path.toLowerCase(), target.toLowerCase()) <= 3);
    return {
      input, kind: "link", verdict: looks ? "lookalike" : "notlisted",
      title: looks ? `A real ${service} link, but not our account` : `A ${service} link that is not on our official list`,
      detail: ours.length
        ? `Our ${service} is ${ours.map((o) => o.hosts[0] + o.path).join(" and ")}. ${looks ? "The marked part is different." : ""} Only the accounts on this page are ours.`.replace("  ", " ")
        : `We don't list a ${service} account on this page, so this is not GoVietStay.`,
      shown: looks ? [{ t: host }, ...around(u.pathname, target, (a, b) => a.toLowerCase() === b.toLowerCase())] : [{ t: host }, { t: u.pathname === "/" ? "" : u.pathname }],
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
  const { base, suffix, sub } = registrable(hasNonLatin(typedHost) ? typedHost : host);
  const regDomain = `${base}.${suffix}`;
  const lookHost = hasNonLatin(typedHost) ? typedHost : host;
  const dist = brandDistance(base);
  const hostHasBrand = skeleton(lookHost).replace(/[-_]/g, "").includes(BRAND);

  // govietstay.com used as a subdomain of another site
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

  if (regDomain === "govietstay.com" && sub) {
    return {
      input, kind: "link", verdict: "notlisted", title: "Under our domain, but not an address we use",
      detail: "Our websites are www.govietstay.com and the destination sites listed on this page. Ask us on WhatsApp before you use this one.",
      shown: [{ t: sub + ".", bad: true }, { t: regDomain }], notes,
    };
  }

  if (dist <= 2 || hostHasBrand || skeleton(base).includes(BRAND) || (base.length > 4 && BRAND.includes(skeleton(base).replace(/[-_]/g, "")))) {
    const wrongSuffix = skeleton(base).replace(/[-_]/g, "") === BRAND && suffix !== "com";
    const baseParts = skeleton(base).replace(/[-_]/g, "") === BRAND && !hasNonLatin(base) && base === BRAND ? [{ t: base }] : around(base, BRAND);
    const shownParts: Part[] = hasNonLatin(typedHost) ? markNonLatin(typedHost) : merge([
      ...(sub ? [{ t: sub + "." }] : []),
      ...baseParts,
      { t: "." },
      suffix === "com" ? { t: suffix } : { t: suffix, bad: true },
    ]);
    return {
      input, kind: "link", verdict: "lookalike",
      title: "A look-alike of our address",
      detail: wrongSuffix
        ? `The name is ours but the ending is .${suffix}, not .com. This site is not GoVietStay. Don't enter card details or pay there.`
        : "The marked part differs from govietstay.com. Sites like this copy our name to look real. Don't enter card details or pay there; ask us on our official WhatsApp.",
      shown: shownParts, notes,
    };
  }

  return {
    input, kind: "link", verdict: "notlisted", title: "This website is not on our official list",
    detail: "It doesn't look like our address, and it isn't one of our accounts. If someone sent it to you in our name, ask us on WhatsApp before you pay.",
    shown: shownHost.length ? shownHost : [{ t: host }], notes,
  };
}

export const OFFICIAL_COUNT =
  Object.keys(OFFICIAL_HOSTS).length - 1 /* apex and www are one site */ + OFFICIAL_ACCOUNTS.length - 1 /* two WhatsApp link forms */ + 3 /* number, email, WeChat ID */;

export const OFFICIAL_WHATSAPP = WA_LINK;
