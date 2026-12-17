/**
 * Runtime validator for data/discovery (expanded form). Returns a list of errors, never throws.
 * Hard rules enforced here (see docs/discovery/DATA-CORE.md):
 *  - ids unique and well formed; destination refs resolve
 *  - geo only with an allowed source + ref + date; no geo => mapQuery
 *  - no unknown keys (blocks reviewRef, prices, PII-bearing fields)
 *  - verified/partially-verified need sources; reviewed locales need text
 *  - signals: PII scan, 90-day max life, lawful basis
 */
import type { CommunitySignals, Destination, PlacePoint, Locale } from "./types";

export const LOCALES: Locale[] = ["en", "ru", "zh-Hant", "it", "ko", "de", "vi"];
const GEO_SOURCES = ["ourairports", "wikidata", "official", "field", "osm"];
const CATEGORIES = ["destination-highlight", "attraction", "beach", "stay-area", "transport-hub", "cruise-port", "money", "food", "support", "medical", "emergency", "photo-spot"];
const NEEDS = ["arrival", "rainy-day", "family", "relax", "explore", "independent", "photo", "cruise-day", "help-now", "evening"];
const AUDIENCES = ["families", "couples", "solo", "seniors", "groups", "long-stay", "cruise-guests", "first-timers"];
const STATUSES = ["verified", "partially-verified", "pending", "stale", "retired"];
const SUPPORT = ["operated", "arranged", "advice", "info-only"];
const COVERAGE = ["core", "active", "growing", "planned"];
const CAPABILITY = ["operated", "arranged", "advice", "unconfirmed"];
const KINDS = ["national", "city", "resort-area", "attraction-complex", "port-area", "airport-area", "island"];
const REGIONS = ["north", "central", "south"];
const BASIS = ["own-account-insights", "official-api", "manual-public-view", "guest-feedback-consented"];
const PLATFORMS = ["threads", "instagram", "facebook", "telegram", "own-inbox", "staff-observation"];
const SIGNAL_KINDS = ["mention-volume", "question", "pain-point", "photo-trend", "praise", "warning"];
const SOURCE_KINDS = ["official", "government", "dataset", "govietstay-page", "field-note", "press"];

export const POINT_KEYS = ["id","slug","destination","area","category","subcategory","needs","bestFor","title","aliases","summary","whyVisit","practical","rainyDay","familyFriendly","timeNeeded","nearbyTransport","supportLevel","emergencyRelevance","geo","mapQuery","officialUrl","relatedArticles","relatedProducts","legacyIds","timeSensitive","verification","locales","priorityOrder","featured","updatedAt"];
const DEST_KEYS = ["id","kind","region","parent","name","aliases","admin","centre","bounds","coverage","serviceCapability","inAtlas","hubs","cruise","priorityOrder"];
const SIGNAL_CONTAINER_KEYS = ["pointId","signals","trendingTags","commonQuestions","photoHotspot","communityNotes","reviewedAt","expiresAt","reviewedBy"];
const SIGNAL_KEYS = ["platform","kind","basis","text","strength","window"];

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PRICE_WORDS = /(\$|€|₫|\bvnd\b|\busd\b|\bnet\b|\bgiá\b|\bцена\b|\bруб\b)\s*\d|\d\s*(\$|€|₫|vnd|usd|руб)/i;
/** Cruise: never a blanket shore time. */
const BLANKET_HOURS = /\b(8|eight|восемь|8-?\s?hour|8\s?tiếng)\b[^.]{0,20}\b(hours?|часов|tiếng|ashore|на берегу)/i;

/** PII patterns for community signals. Anything matching blocks the file. */
export const PII_PATTERNS: { name: string; re: RegExp }[] = [
  { name: "@username", re: /(^|[\s(])@[a-z0-9_.]{2,}/i },
  { name: "url", re: /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|vn|ru|me|co)\b\/?/i },
  { name: "profile-link", re: /(instagram|threads|facebook|fb|t\.me|wa\.me|tiktok)\.[a-z]+\/|\bt\.me\b|\bwa\.me\b/i },
  { name: "phone", re: /(\+?\d[\s().-]?){9,}/ },
  { name: "email", re: /[^\s@]+@[^\s@]+\.[a-z]{2,}/i },
  { name: "quoted-long", re: /["“«][^"”»]{120,}["”»]/ },
];

type Err = string[];
const isStr = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

function unknownKeys(o: Record<string, unknown>, allowed: string[], where: string, e: Err) {
  for (const k of Object.keys(o)) if (!allowed.includes(k)) e.push(`${where}: unknown key "${k}" (allowlist only)`);
}
function l10nTexts(v: unknown): string[] {
  if (!obj(v)) return [];
  return Object.values(v).flatMap((x) => (Array.isArray(x) ? x : [x])).filter((x): x is string => typeof x === "string");
}
function checkL10n(v: unknown, where: string, e: Err, opts: { needEn?: boolean; array?: boolean } = {}) {
  if (!obj(v)) return e.push(`${where}: must be an object of locale -> text`);
  for (const [k, x] of Object.entries(v)) {
    if (!LOCALES.includes(k as Locale)) e.push(`${where}: unknown locale "${k}"`);
    if (opts.array ? !(Array.isArray(x) && x.length && x.every(isStr)) : !isStr(x)) e.push(`${where}.${k}: empty or wrong type`);
  }
  if (opts.needEn && !("en" in v)) e.push(`${where}: en is required (fallback locale)`);
}
function checkGeo(g: unknown, where: string, e: Err) {
  if (g === null) return;
  if (!obj(g)) return e.push(`${where}: geo must be null or object`);
  const { lat, lon, precision, source, ref, verifiedAt } = g as Record<string, unknown>;
  if (typeof lat !== "number" || typeof lon !== "number" || lat < 8 || lat > 24 || lon < 102 || lon > 110) e.push(`${where}: lat/lon missing or outside Vietnam`);
  if (!["exact", "entrance", "area"].includes(String(precision))) e.push(`${where}: bad precision`);
  if (!GEO_SOURCES.includes(String(source))) e.push(`${where}: geo.source must be one of ${GEO_SOURCES.join(", ")} (never Google/Yandex/guess)`);
  if (!isStr(ref)) e.push(`${where}: geo.ref required`);
  if (!isStr(verifiedAt) || !ISO.test(verifiedAt)) e.push(`${where}: geo.verifiedAt must be YYYY-MM-DD`);
  if (source === "ourairports" && precision !== "exact" && precision !== "area") e.push(`${where}: airport geo precision exact|area`);
}

export function validateDestinations(ds: Destination[]): Err {
  const e: Err = [];
  const ids = new Set<string>();
  for (const d of ds as unknown as Record<string, unknown>[]) {
    const w = `destination ${String(d.id)}`;
    unknownKeys(d, DEST_KEYS, w, e);
    if (!isStr(d.id) || !ID.test(d.id)) e.push(`${w}: bad id`);
    else if (ids.has(d.id)) e.push(`${w}: duplicate id`);
    else ids.add(d.id);
    if (!KINDS.includes(String(d.kind))) e.push(`${w}: bad kind`);
    if (!REGIONS.includes(String(d.region))) e.push(`${w}: bad region`);
    if (!COVERAGE.includes(String(d.coverage))) e.push(`${w}: bad coverage`);
    if (!CAPABILITY.includes(String(d.serviceCapability))) e.push(`${w}: bad serviceCapability`);
    checkL10n(d.name, `${w}.name`, e, { needEn: true });
    const a = d.admin as Record<string, unknown> | undefined;
    if (!a || !(a.legacy === null || isStr(a.legacy)) || !(a.current === null || isStr(a.current)) || !(a.checkedAt === null || (isStr(a.checkedAt) && ISO.test(a.checkedAt)))) e.push(`${w}: admin{current,legacy,checkedAt} malformed`);
    else if ((a.current !== null) !== (a.checkedAt !== null)) e.push(`${w}: admin.current needs admin.checkedAt (government source check) and vice versa`);
    checkGeo(d.centre ?? null, `${w}.centre`, e);
    if (d.bounds != null) {
      const b = d.bounds as number[];
      if (!Array.isArray(b) || b.length !== 4 || b.some((n) => typeof n !== "number") || b[0] >= b[2] || b[1] >= b[3]) e.push(`${w}: bounds must be [w,s,e,n] with w<e, s<n`);
    }
  }
  for (const d of ds) {
    if (d.parent && !ids.has(d.parent)) e.push(`destination ${d.id}: unknown parent ${d.parent}`);
    for (const pid of d.cruise?.portPointIds ?? []) if (!pid.startsWith(d.id + ".") && !pid.includes(".")) e.push(`destination ${d.id}: bad port id ${pid}`);
    for (const h of d.hubs ?? []) if (!h.url.startsWith("/") && !/^https:\/\//.test(h.url)) e.push(`destination ${d.id}: hub url must be /path or https://`);
  }
  return e;
}

export function validatePoints(points: PlacePoint[], ds: Destination[], opts: { articleIds?: Set<string>; today?: string } = {}): Err {
  const e: Err = [];
  const dest = new Set(ds.map((d) => d.id));
  const ids = new Set<string>();
  const legacy = new Set<string>();
  for (const p0 of points) {
    const p = p0 as unknown as Record<string, unknown> & PlacePoint;
    const w = `point ${String(p.id)}`;
    unknownKeys(p, POINT_KEYS, w, e);
    if (!isStr(p.id) || !p.id.includes(".")) { e.push(`${w}: id must be <destination>.<slug>`); continue; }
    if (ids.has(p.id)) e.push(`${w}: duplicate id`);
    ids.add(p.id);
    if (!dest.has(p.destination)) e.push(`${w}: unknown destination ${p.destination}`);
    if (p.id !== `${p.destination}.${p.slug}`) e.push(`${w}: id must equal destination.slug`);
    if (!ID.test(String(p.slug))) e.push(`${w}: bad slug`);
    if (!CATEGORIES.includes(p.category)) e.push(`${w}: bad category`);
    for (const n of p.needs ?? []) if (!NEEDS.includes(n)) e.push(`${w}: bad need ${n}`);
    for (const n of p.bestFor ?? []) if (!AUDIENCES.includes(n)) e.push(`${w}: bad audience ${n}`);
    if (!SUPPORT.includes(p.supportLevel)) e.push(`${w}: bad supportLevel`);
    if (!["none", "useful", "critical"].includes(p.emergencyRelevance)) e.push(`${w}: bad emergencyRelevance`);
    checkL10n(p.title, `${w}.title`, e, { needEn: true });
    checkL10n(p.summary, `${w}.summary`, e, { needEn: true });
    checkL10n(p.whyVisit, `${w}.whyVisit`, e);
    checkL10n(p.practical, `${w}.practical`, e, { array: true });
    for (const id of legacyList(p)) { if (legacy.has(id)) e.push(`${w}: legacy id ${id} used twice`); legacy.add(id); }
    checkGeo(p.geo, `${w}.geo`, e);
    if (p.geo === null && !(p.mapQuery && isStr(p.mapQuery.text)) && p.category !== "emergency") e.push(`${w}: no geo => mapQuery.text required (open by name, never guess)`);
    if (p.mapQuery && !dest.has(p.mapQuery.near)) e.push(`${w}: mapQuery.near unknown`);
    if (p.timeNeeded && !(p.timeNeeded.minMinutes > 0 && p.timeNeeded.maxMinutes >= p.timeNeeded.minMinutes)) e.push(`${w}: bad timeNeeded`);
    for (const a of p.relatedArticles ?? []) {
      if (!/^[a-z]{2}:[a-z0-9-]+$/.test(a)) e.push(`${w}: article id must be "<market>:<id>", got ${a}`);
      else if (opts.articleIds && !opts.articleIds.has(a)) e.push(`${w}: unknown article ${a}`);
    }
    const v = p.verification;
    if (!v || !STATUSES.includes(v.status) || !ISO.test(String(v.verifiedAt)) || !(v.reviewDays > 0) || !isStr(v.verifiedBy)) e.push(`${w}: verification{status,verifiedAt,reviewDays,verifiedBy} required`);
    else {
      for (const s of v.sources ?? []) {
        if (!SOURCE_KINDS.includes(s.kind) || !isStr(s.label) || !/^https:\/\//.test(s.url) && !s.url.startsWith("/") || !ISO.test(s.checkedAt)) e.push(`${w}: bad source ${JSON.stringify(s.label)}`);
      }
      if ((v.status === "verified" || v.status === "partially-verified") && !(v.sources?.length > 0)) e.push(`${w}: ${v.status} needs at least one source`);
    }
    for (const [loc, st] of Object.entries(p.locales ?? {})) {
      if (!LOCALES.includes(loc as Locale) || !["reviewed", "draft"].includes(st)) e.push(`${w}: bad locales entry ${loc}`);
      else if (!(p.summary as Record<string, string>)[loc]) e.push(`${w}: locale ${loc} listed but summary missing`);
      if (st === "reviewed" && v?.status === "pending") e.push(`${w}: a pending point cannot have reviewed locales`);
    }
    for (const f of p.timeSensitive ?? []) {
      if (!isStr(f.key) || !/^https:\/\//.test(f.sourceUrl) || !ISO.test(f.verifiedAt) || !ISO.test(f.expiresAt) || f.expiresAt <= f.verifiedAt) e.push(`${w}: bad timeSensitive fact ${f.key}`);
      checkL10n(f.text, `${w}.timeSensitive.${f.key}`, e, { needEn: true });
    }
    // No prices / supplier / PII in verified layer; cruise shore time must not be blanket.
    const all = [p.title, p.summary, p.whyVisit, p.practical, ...(p.timeSensitive ?? []).map((f) => f.text)].flatMap(l10nTexts);
    for (const t of all) {
      if (PRICE_WORDS.test(t)) e.push(`${w}: price-like text (prices live in lib/products): "${t.slice(0, 50)}"`);
      if (/net price|giá net|supplier|nhà cung cấp/i.test(t)) e.push(`${w}: internal commercial wording`);
      if (p.category === "cruise-port" && BLANKET_HOURS.test(t)) e.push(`${w}: blanket shore time; use the ship's all-aboard time with a buffer`);
      for (const pat of PII_PATTERNS) if (pat.name !== "url" && pat.re.test(t)) e.push(`${w}: PII-like (${pat.name}) in text`);
    }
    if (p.officialUrl !== null && !(isStr(p.officialUrl) && /^https:\/\//.test(p.officialUrl))) e.push(`${w}: officialUrl must be https or null`);
    if (/[?&](aff|ref|utm_|tag=|clickid)/i.test(String(p.officialUrl ?? ""))) e.push(`${w}: officialUrl must not be an affiliate link`);
  }
  for (const p of points) {
    for (const t of p.nearbyTransport ?? []) if (!ids.has(t.pointId)) e.push(`point ${p.id}: nearbyTransport -> unknown point ${t.pointId}`);
  }
  for (const d of ds) for (const pid of d.cruise?.portPointIds ?? []) {
    if (!ids.has(pid)) e.push(`destination ${d.id}: cruise port ${pid} is not a point`);
    else if (points.find((x) => x.id === pid)!.category !== "cruise-port") e.push(`destination ${d.id}: ${pid} must have category cruise-port`);
  }
  return e;
}
function legacyList(p: PlacePoint): string[] { return p.legacyIds ?? []; }

export function validateSignals(cs: CommunitySignals[], pointIds: Set<string>, opts: { today?: string } = {}): Err {
  const e: Err = [];
  const seen = new Set<string>();
  for (const c0 of cs) {
    const c = c0 as unknown as Record<string, unknown> & CommunitySignals;
    const w = `signals ${String(c.pointId)}`;
    unknownKeys(c, SIGNAL_CONTAINER_KEYS, w, e);
    if (!pointIds.has(c.pointId)) e.push(`${w}: unknown point`);
    if (seen.has(c.pointId)) e.push(`${w}: duplicate container`);
    seen.add(c.pointId);
    if (!ISO.test(c.reviewedAt) || !ISO.test(c.expiresAt)) { e.push(`${w}: reviewedAt/expiresAt must be YYYY-MM-DD`); continue; }
    const life = (Date.parse(c.expiresAt) - Date.parse(c.reviewedAt)) / 86_400_000;
    if (!(life > 0 && life <= 90)) e.push(`${w}: expiresAt must be 1-90 days after reviewedAt (got ${life})`);
    if (opts.today && c.expiresAt < opts.today) e.push(`${w}: already expired (${c.expiresAt}); remove or refresh`);
    if (!isStr(c.reviewedBy)) e.push(`${w}: reviewedBy role required`);
    for (const s0 of c.signals ?? []) {
      const s = s0 as unknown as Record<string, unknown>;
      unknownKeys(s, SIGNAL_KEYS, `${w}.signal`, e);
      if (!PLATFORMS.includes(String(s.platform))) e.push(`${w}: bad platform`);
      if (!SIGNAL_KINDS.includes(String(s.kind))) e.push(`${w}: bad kind`);
      if (!BASIS.includes(String(s.basis))) e.push(`${w}: signal without lawful basis`);
      if (s.basis === "official-api" && !["threads", "instagram", "facebook"].includes(String(s.platform))) e.push(`${w}: official-api basis only for Meta platforms`);
      if (!["low", "medium", "high"].includes(String(s.strength))) e.push(`${w}: bad strength (buckets only)`);
      const win = s.window as { from?: string; to?: string } | undefined;
      if (!win || !ISO.test(String(win.from)) || !ISO.test(String(win.to)) || String(win.from) > String(win.to)) e.push(`${w}: bad window`);
      else if (win.to! > c.reviewedAt) e.push(`${w}: window ends after reviewedAt`);
      checkL10n(s.text, `${w}.text`, e, { needEn: true });
    }
    const texts = [
      ...(c.signals ?? []).flatMap((s) => l10nTexts(s.text)),
      ...(c.trendingTags ?? []),
      ...(c.commonQuestions ?? []).flatMap((q) => l10nTexts(q.q)),
      ...Object.values(c.communityNotes ?? {}).flat(),
      ...l10nTexts(c.photoHotspot?.bestLight), ...l10nTexts(c.photoHotspot?.note),
    ].filter((x): x is string => typeof x === "string");
    for (const t of texts) for (const pat of PII_PATTERNS) if (pat.re.test(t)) e.push(`${w}: PII/link (${pat.name}) in "${t.slice(0, 40)}"`);
    for (const q of c.commonQuestions ?? []) {
      if (q.answeredBy && !["fact", "article", "point-field"].includes(q.answeredBy.kind)) e.push(`${w}: bad answeredBy`);
    }
    for (const t of c.trendingTags ?? []) if (!/^#?[\p{L}\p{N}_]{2,40}$/u.test(t)) e.push(`${w}: tag "${t}" not a plain hashtag`);
  }
  return e;
}
