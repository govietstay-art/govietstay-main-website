/**
 * Builds the Product Registry (data/products/*.json) from the sources that
 * already hold selling prices today. Pure function: no file writes here.
 * Run `npx tsx scripts/build-product-registry.ts` to regenerate the files;
 * tests/products fails if the committed JSON drifts from this output.
 *
 * Rules: prices are copied verbatim, never filled or computed. When channels
 * disagree (including "DB row has no price but code shows one") the field is
 * left null, conflict=true and every seen value is kept in `candidates`.
 * No supplier net / cost / commission data is read here.
 */
import { getTour } from "../tour-landing-data";
import { kazakhstanPrices } from "../kazakhstanPrices";
import { kazakhstanSeoPages } from "../kazakhstanSeoPages";
import { PHU_QUOC_PUBLISHED_RATES } from "../phuQuocPublishedRates";
import { PHU_QUOC_SALES_TOURS } from "../phuQuocSalesCatalog";
import { PHU_QUOC_TOUR_DETAILS } from "../phuQuocTourDetails";
import { BW_RATES, BW_ZONES } from "../phuQuocBlueWaves";
import { phuQuocTours } from "../../app/ru/phuQuocPartnerTours";
import snapshot from "../../data/products/sources/miniapp-bot-snapshot.json";
import type { PriceCandidate, PriceField, PriceV1, ProductV1, PublishedPriceRow, VariantV1 } from "./types";

export const UPDATED_AT = "2026-12-12";
const DB_SRC = "Supabase tours.adult_price_vnd / child_price_vnd (read-only check 2026-12-12)";
const MINI = "govietstay-telegram-miniapp index.html";
const BOT = "govietstay-telegram-miniapp api/telegram.js PRICE_BOOK";

const POLICIES: ProductV1["policies"] = {
  deposit: { id: "standard-30", url: "/booking-policy" },
  cancellation: { id: "standard-30", url: "/cancellation-policy" },
  payment: { id: "standard-30", url: "/payment-policy" },
};

const emptyPrice = (): PriceV1 => ({
  currency: "VND", basis: "per_person", type: "fixed", adult: null, child: null, childRule: null, infant: null,
  groupTiers: null, status: "needs_confirmation", conflict: false, conflictFields: [], candidates: null,
  inSupabase: false, source: null, verifiedAt: null, reviewBy: null, validFrom: null, validTo: null, note: null,
});

const digits = (s: string): number | null => {
  const m = String(s).match(/\d[\d\s,. ]*\d|\d/);
  if (!m) return null;
  const n = Number(m[0].replace(/\D/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
};
/** "2 400 000 VND" -> 2400000; anything with a suffix word (single, за мотобайк...) -> null. */
const cleanVnd = (s: string): number | null => (/^\d[\d\s ]*\s*VND$/.test(s.trim()) ? digits(s) : null);

type Cands = Partial<Record<PriceField, PriceCandidate[]>>;
const cand = (field: PriceField, value: number | null, channel: string, source: string): PriceCandidate => ({ field, value, channel, source });

/** Turns every value seen per field into one price: agree -> value; differ -> conflict. */
function priceFrom(c: Cands, o: Partial<PriceV1> & { dbHasAdult?: boolean }): PriceV1 {
  const p = { ...emptyPrice(), ...o };
  delete (p as { dbHasAdult?: boolean }).dbHasAdult;
  const all: PriceCandidate[] = [];
  for (const f of ["adult", "child", "infant"] as PriceField[]) {
    const list = c[f] ?? [];
    if (!list.length) continue;
    const distinct = new Set(list.map((x) => x.value));
    if (distinct.size === 1) p[f] = list[0].value;
    else { p.conflictFields.push(f); p[f] = null; all.push(...list); }
  }
  p.conflict = p.conflictFields.length > 0;
  p.candidates = p.conflict ? all : null;
  const hasValue = p.adult !== null || p.child !== null || p.conflict || (p.groupTiers?.length ?? 0) > 0;
  if (p.type === "quote_only" || !hasValue) p.status = "needs_confirmation";
  else p.status = "catalog_reference";
  p.inSupabase = (c.adult ?? []).some((x) => x.channel === "supabase" && x.value !== null) || (c.child ?? []).some((x) => x.channel === "supabase" && x.value !== null);
  return p;
}

const variant = (id: string, mode: VariantV1["mode"], price: PriceV1, extra: Partial<VariantV1> = {}): VariantV1 => ({
  id, mode, pickupZone: null, minPax: null, maxPax: null, price, ...extra,
});

const base = (id: string, o: Partial<ProductV1> & Pick<ProductV1, "name" | "destination" | "variants">): ProductV1 => ({
  id, familyId: null, opsSlug: null, familyCode: null, aliases: [], kind: "tour", status: "active",
  supplier: { kind: "govietstay", code: null }, summary: {},
  duration: { minutes: null, label: {}, overnight: false }, schedule: { departs: null, weekdays: null },
  itinerary: {}, included: {}, excluded: {}, guideLanguages: [], policies: POLICIES,
  urls: [], media: { hero: null }, updatedAt: UPDATED_AT, ...o,
});

type MiniTour = { id: string; nameEn: string; nameRu: string; time: string; price: string; child: string; priceStatus: string };
const miniTours = (snapshot.miniappTours as MiniTour[]);
const mini = (id: string) => miniTours.find((t) => t.id === id)!;

/* ---------- 1. The 18 Supabase `tours` rows (id = tours.slug, unchanged) ---------- */
type Row = { slug: string; name: string; dest: ProductV1["destination"]; db: [number | null, number | null]; code: string | null; kind?: ProductV1["kind"]; familyCode?: string; hero?: string };
const ROWS: Row[] = [
  { slug: "airport-transfer", name: "Airport Transfer", dest: "multi", db: [null, null], code: null, kind: "transfer" },
  { slug: "ba-na-hills", name: "Ba Na Hills & Golden Bridge", dest: "da-nang", db: [1550000, null], code: "ba_na_hills", familyCode: "dn-ba-na-rieng", hero: "/tour/bana.jpg" },
  { slug: "cham-island", name: "Cham Island", dest: "da-nang", db: [950000, 750000], code: "cham_island", familyCode: "dn-cu-lao-cham-rieng", hero: "/tour/cham.jpg" },
  { slug: "hoi-an-coconut", name: "Hoi An + Coconut Forest", dest: "hoi-an", db: [1250000, null], code: "rung_dua_hoi_an" },
  { slug: "hoi-an-memory", name: "Hoi An Memory", dest: "hoi-an", db: [null, null], code: "hoi_an_memory" },
  { slug: "hue-day-tour", name: "Hue Day Tour", dest: "hue", db: [1450000, null], code: "hue_city", familyCode: "hue-rieng" },
  { slug: "linh-ung-marble-hoi-an", name: "Linh Ứng - Marble - Hội An", dest: "da-nang", db: [null, null], code: "linh_ung_marble_hoi_an" },
  { slug: "phu-quoc", name: "Phu Quoc Tours", dest: "phu-quoc", db: [null, null], code: null },
  { slug: "phu-quoc-3-islands", name: "Phu Quoc 3 Islands Speedboat", dest: "phu-quoc", db: [null, null], code: null, familyCode: "pq-3-dao-cano" },
  { slug: "phu-quoc-3-islands-cable-car", name: "3 Islands + Hon Thom Cable Car", dest: "phu-quoc", db: [null, null], code: null },
  { slug: "phu-quoc-4-islands", name: "Phu Quoc 4 Islands Speedboat", dest: "phu-quoc", db: [null, null], code: null },
  { slug: "phu-quoc-airport-private-car", name: "Phu Quoc Airport Transfer / Private Car", dest: "phu-quoc", db: [null, null], code: null, kind: "transfer", familyCode: "pq-dua-don-san-bay" },
  { slug: "phu-quoc-north-island", name: "North Phu Quoc + Starfish Beach", dest: "phu-quoc", db: [null, null], code: null },
  { slug: "phu-quoc-safari", name: "Vinpearl Safari Phu Quoc", dest: "phu-quoc", db: [null, null], code: null },
  { slug: "phu-quoc-south-island", name: "South Phu Quoc + Cable Car", dest: "phu-quoc", db: [null, null], code: null },
  { slug: "phu-quoc-sunset-squid-fishing", name: "Phu Quoc Sunset & Squid Fishing", dest: "phu-quoc", db: [null, null], code: null, familyCode: "cau-muc" },
  { slug: "phu-quoc-vinwonders", name: "VinWonders Phu Quoc", dest: "phu-quoc", db: [null, null], code: null },
  { slug: "phu-quoc-vinwonders-safari", name: "VinWonders + Safari Combo", dest: "phu-quoc", db: [null, null], code: null },
];

/** Public-site paths per row (only paths that exist as routes or sitemap entries). */
const ROW_URLS: Record<string, ProductV1["urls"]> = {
  "ba-na-hills": [
    { locale: "en", path: "/tours/ba-na-hills", role: "canonical" },
    { locale: "ru", path: "/ru/tours/ba-na-hills", role: "canonical" },
  ],
  "cham-island": [{ locale: "ru", path: "/ru/tours/cham-island", role: "canonical" }],
  "hoi-an-coconut": [
    { locale: "en", path: "/tours/hoi-an-coconut-forest", role: "canonical" },
    { locale: "ru", path: "/ru/tours/hoi-an-coconut-forest", role: "canonical" },
  ],
  "phu-quoc": [
    { locale: "en", path: "/tours/phu-quoc", role: "catalog" },
    { locale: "ru", path: "/ru/tours/phu-quoc", role: "catalog" },
  ],
};

/** KZ page price key -> row (same product, certain by name) */
const KZ_TO_ROW: Record<string, string> = { bana: "ba-na-hills", cham: "cham-island", coconut: "hoi-an-coconut", memories: "hoi-an-memory", hue: "hue-day-tour" };
/** Mini App id -> row it is certainly the same product as (also becomes an alias). */
const MINI_SAME: Record<string, string> = { cham: "cham-island", memories: "hoi-an-memory" };
/** Mini App id -> row it MIGHT be (unconfirmed): price becomes a candidate, never an alias. */
const MINI_MAYBE: Record<string, string> = { "hoian-night": "hoi-an-coconut", "hue-city": "hue-day-tour" };

const kzPage = (key: string) => kazakhstanSeoPages.find((p) => p.priceKey === key);
const kzFile = "lib/kazakhstanPrices.ts";

function rowCands(slug: string, db: [number | null, number | null]): Cands {
  const c: Cands = {
    adult: [cand("adult", db[0], "supabase", DB_SRC)],
    child: [cand("child", db[1], "supabase", DB_SRC)],
  };
  const add = (f: "adult" | "child", v: number | null, ch: string, s: string) => (c[f] ??= []).push(cand(f, v, ch, s));
  if (slug === "ba-na-hills" || slug === "cham-island") {
    const t = getTour(slug, "en");
    add("adult", t.adultPrice, "website", `lib/tour-landing-data.ts ${slug}.adultPrice`);
    add("child", t.childPrice, "website", `lib/tour-landing-data.ts ${slug}.childPrice`);
  }
  const kzKey = Object.keys(KZ_TO_ROW).find((k) => KZ_TO_ROW[k] === slug);
  if (kzKey) {
    const k = kazakhstanPrices[kzKey];
    if (k.kind === "dual") {
      add("adult", digits(k.standardAdult), "website-kz", `${kzFile} ${kzKey}.standardAdult`);
      add("child", digits(k.standardChild), "website-kz", `${kzFile} ${kzKey}.standardChild`);
    }
  }
  const bp = snapshot.botPriceBook;
  if (slug === "ba-na-hills") add("adult", bp.bana.adult, "bot", `${BOT} bana.publicPrice`);
  if (slug === "cham-island") { add("adult", bp.cham.sharedAdult, "bot", `${BOT} cham.sharedAdult`); add("child", bp.cham.sharedChild, "bot", `${BOT} cham.sharedChild`); }
  if (slug === "hoi-an-coconut") add("adult", bp.hoian.adult, "bot", `${BOT} hoian.publicPrice`);
  if (slug === "airport-transfer") add("adult", bp.airport.amount, "bot", `${BOT} airport.publicPrice (per car)`);
  const miniId = Object.entries({ ...MINI_SAME, ...MINI_MAYBE }).find(([, v]) => v === slug)?.[0];
  if (miniId) {
    const m = mini(miniId);
    const maybe = miniId in MINI_MAYBE ? " (same product unconfirmed)" : "";
    add("adult", cleanVnd(m.price), "miniapp", `${MINI} tourDetails[${miniId}].price${maybe}`);
    add("child", cleanVnd(m.child), "miniapp", `${MINI} tourDetails[${miniId}].child${maybe}`);
  }
  return c;
}

function buildRows(): ProductV1[] {
  return ROWS.map((r) => {
    const c = rowCands(r.slug, r.db);
    const tour = r.slug === "ba-na-hills" || r.slug === "cham-island" ? getTour(r.slug, "ru") : null;
    const en = r.slug === "ba-na-hills" || r.slug === "cham-island" ? getTour(r.slug, "en") : null;
    const aliases = [r.slug];
    if (r.code) aliases.push(r.code);
    for (const [k, v] of Object.entries(KZ_TO_ROW)) if (v === r.slug) aliases.push(`kz-${k}`);
    for (const [k, v] of Object.entries(MINI_SAME)) if (v === r.slug) aliases.push(k);
    const transfer = r.kind === "transfer";
    const isFrom = r.slug === "ba-na-hills" || r.slug === "hoi-an-coconut" || transfer || r.slug === "hue-day-tour";
    const price = priceFrom(c, {
      type: isFrom ? "from" : "fixed",
      basis: r.slug === "airport-transfer" ? "per_vehicle" : "per_person",
      source: "Supabase tours (adult/child); website, KZ pages, bot and Mini App values in candidates/conflicts",
      note: "Registry mirrors displayed selling prices. Supabase is the only price store; conflicts need owner confirmation.",
    });
    const p = base(r.slug, {
      opsSlug: r.slug,
      familyCode: r.familyCode ?? null,
      aliases: aliases.filter((a, i, arr) => arr.indexOf(a) === i),
      kind: r.kind ?? "tour",
      destination: r.dest,
      name: { en: r.name, ...(tour ? { ru: tour.title } : {}) },
      summary: en && tour ? { en: en.promise, ru: tour.promise } : {},
      duration: en && tour ? { minutes: null, label: { en: en.duration, ru: tour.duration }, overnight: false } : { minutes: null, label: {}, overnight: false },
      itinerary: en && tour ? { en: en.itinerary, ru: tour.itinerary } : {},
      included: en && tour ? { en: en.included, ru: tour.included } : {},
      excluded: en && tour ? { en: en.excluded, ru: tour.excluded } : {},
      variants: [variant(`${r.slug}:${transfer ? "transfer" : "join"}`, transfer ? "transfer" : "join", price)],
      urls: [...(ROW_URLS[r.slug] ?? []), ...kzUrls(r.slug)],
      media: { hero: r.hero ?? null },
    });
    if (r.slug === "cham-island") {
      const pc = priceFrom({
        adult: [cand("adult", snapshot.botPriceBook.cham.privateAdult, "bot", `${BOT} cham.privateAdult`)],
        child: [cand("child", snapshot.botPriceBook.cham.privateChild, "bot", `${BOT} cham.privateChild`)],
      }, { source: `${BOT} (private tour; not in Supabase)` });
      p.variants.push(variant("cham-island:private", "private", pc));
    }
    return p;
  });
}

function kzUrls(rowSlug: string): ProductV1["urls"] {
  return Object.entries(KZ_TO_ROW).filter(([, v]) => v === rowSlug).flatMap(([k]) => {
    const pg = kzPage(k);
    return pg ? [{ locale: "ru" as const, path: `/kz/${pg.slug}`, role: "mention" as const }] : [];
  });
}

/* ---------- 2. John's Tours: 13 tours + 4 quote-only privates ---------- */
const JOHNS_ID: Record<string, string> = {
  "TRIP 2": "pq-johns-trip-2", "TRIP 3": "pq-johns-trip-3", "TRIP 4": "pq-johns-trip-4", "OPTION 2": "pq-johns-option-2",
  "CANO TRIP": "pq-johns-cano-trip", "CABLE CAR TRIP": "pq-johns-cable-car-trip", "BBQ TRIP": "pq-johns-bbq-trip",
  "LUXURY TRIP": "pq-johns-luxury-trip", "ISLAND LIFE": "pq-johns-island-life", "CAMPING": "pq-johns-camping",
  "LAND TOUR 1": "pq-johns-land-tour-1", "LAND TOUR 2": "pq-johns-land-tour-2", "LAND TOUR 4": "pq-johns-land-tour-4",
};
const JOHNS_SALES_CODE: Record<string, string> = {
  "TRIP 2": "PQ-TRIP2", "TRIP 3": "PQ-TRIP3", "TRIP 4": "PQ-TRIP4", "OPTION 2": "PQ-OPTION2", "CANO TRIP": "PQ-CANO",
  "CABLE CAR TRIP": "PQ-CABLE", "BBQ TRIP": "PQ-BBQ", "LUXURY TRIP": "PQ-LUXURY", "ISLAND LIFE": "PQ-ISLAND-LIFE",
  "CAMPING": "PQ-CAMPING", "LAND TOUR 1": "PQ-LAND1", "LAND TOUR 2": "PQ-LAND2", "LAND TOUR 4": "PQ-LAND4",
};
const JOHNS_FAMILY: Record<string, string> = { "OPTION 2": "cau-muc" }; // tour name = "Sunset & Night Squid Fishing", same text as a gvs_tour_families name_key
const KZ_JOHNS: Record<string, string> = { "pq-three-islands": "TRIP 3", "pq-four-islands": "CABLE CAR TRIP" };

function buildJohns(): ProductV1[] {
  const out: ProductV1[] = [];
  for (const [code, rate] of Object.entries(PHU_QUOC_PUBLISHED_RATES)) {
    const id = JOHNS_ID[code];
    const sales = PHU_QUOC_SALES_TOURS.find((s) => s.code === JOHNS_SALES_CODE[code])!;
    const det = PHU_QUOC_TOUR_DETAILS[code];
    const a: PriceCandidate[] = [cand("adult", rate.adult, "website", `lib/phuQuocPublishedRates.ts ["${code}"].adult`), cand("adult", sales.adultVnd, "website", `lib/phuQuocSalesCatalog.ts ${sales.code}.adultVnd`)];
    const ch: PriceCandidate[] = [cand("child", rate.child, "website", `lib/phuQuocPublishedRates.ts ["${code}"].child`), cand("child", sales.childVnd, "website", `lib/phuQuocSalesCatalog.ts ${sales.code}.childVnd`)];
    for (const [k, c2] of Object.entries(KZ_JOHNS)) if (c2 === code) {
      const kz = kazakhstanPrices[k];
      if (kz.kind === "simple") { a.push(cand("adult", digits(kz.adult), "website-kz", `${kzFile} ${k}.adult`)); ch.push(cand("child", digits(kz.child), "website-kz", `${kzFile} ${k}.child`)); }
    }
    const price = priceFrom({ adult: a, child: ch }, {
      source: `John's Tours published selling rates, lib/phuQuocPublishedRates.ts ["${code}"] (tariff set 2026-2027)`,
      note: "Join-in selling price; no markup is added to join-in tours (see source file comment).",
    });
    const kzKeys = Object.entries(KZ_JOHNS).filter(([, c2]) => c2 === code).map(([k]) => k);
    out.push(base(id, {
      familyCode: JOHNS_FAMILY[code] ?? null,
      aliases: [id, code, sales.code, rate.slug, sales.slug, ...kzKeys.map((k) => `kz-${k}`)],
      destination: "phu-quoc",
      supplier: { kind: "partner", code: "johns" },
      name: { en: rate.name, ru: sales.nameRu },
      duration: { minutes: null, label: det ? { en: det.time, ru: det.timeRu ?? det.time } : {}, overnight: code === "CAMPING" },
      itinerary: det ? { en: det.itineraryEn, ru: det.itineraryRu } : {},
      included: det ? { en: det.includesEn, ru: det.includesRu } : {},
      variants: [variant(`${id}:join`, "join", price)],
      urls: [
        { locale: "en", path: "/tours/phu-quoc", role: "catalog" },
        { locale: "ru", path: "/ru/tours/phu-quoc", role: "catalog" },
        ...kzKeys.flatMap((k) => { const pg = kzPage(k); return pg ? [{ locale: "ru" as const, path: `/kz/${pg.slug}`, role: "mention" as const }] : []; }),
      ],
      notes: det?.noteEn ? [det.noteEn] : undefined,
    }));
  }
  for (const s of PHU_QUOC_SALES_TOURS.filter((x) => x.quoteOnly)) {
    const id = `pq-johns-${s.code.replace(/^PQ-PRIVATE(\d)$/, "private-trip-$1").replace(/^PQ-/, "").toLowerCase()}`;
    const price = priceFrom({}, { type: "quote_only", source: "lib/phuQuocSalesCatalog.ts (quoteOnly, no price published)" });
    out.push(base(id, {
      aliases: [id, s.code, s.slug],
      destination: "phu-quoc",
      supplier: { kind: "partner", code: "johns" },
      name: { en: s.nameEn, ru: s.nameRu },
      variants: [variant(`${id}:private`, "private", price)],
      urls: [{ locale: "ru", path: "/ru/tours/phu-quoc", role: "catalog" }],
    }));
  }
  return out;
}

/* ---------- 3. Blue Waves PQ-01..PQ-17 ---------- */
const SPECIAL_NOTES = "Group (11+ guests), PQ-09 sunset session and Sky Lounge upgrade rules live in bwQuote() in lib/phuQuocBlueWaves.ts; they are not re-implemented here.";
function buildBlueWaves(): ProductV1[] {
  return Object.entries(BW_RATES).map(([code, r]) => {
    const n = code.replace("PQ-", "");
    const id = `pq-bw-${n}`;
    const t = phuQuocTours.find((x) => x.id === code.toLowerCase())!;
    const src = `lib/phuQuocBlueWaves.ts BW_RATES["${code}"] (Blue Waves Tour Book 2026 pp.4-7, public selling prices)`;
    const variants: VariantV1[] = [];
    const minJoin = code === "PQ-02" ? 7 : code === "PQ-17" ? 9 : null;
    const zonePrices = (a: number[], c: number[], vid: string, label: string) =>
      BW_ZONES.forEach((z, i) => variants.push(variant(`${id}:${vid}:${z}`, "join", priceFrom({
        adult: [cand("adult", a[i], "website", `${src} adult[${i}]${label}`)],
        child: [cand("child", c[i], "website", `${src} child[${i}]${label}`)],
      }, { type: "from", source: src, note: "From price for small groups; see bwQuote() for 11+ guests." }), { pickupZone: z, minPax: minJoin })));
    if (r.modes.includes("join") && r.adult && r.child) zonePrices(r.adult, r.child, "join", "");
    if (code === "PQ-09" && r.sunsetAdult && r.sunsetChild) zonePrices(r.sunsetAdult, r.sunsetChild, "join-sunset", " (sunset session)");
    const tiers = Object.entries(r.privateRates).map(([k, v]) => ({ pax: Number(k), perPerson: v })).sort((x, y) => x.pax - y.pax);
    if (r.modes.includes("private") && tiers.length) {
      variants.push(variant(`${id}:private`, "private", priceFrom({}, {
        type: "fixed", groupTiers: tiers, source: src,
        childRule: { en: "Same per-person rate for children (bwQuote private mode)" },
        note: "perPerson = price per guest at that group size. Between tiers the lower tier applies; above the largest tier confirm manually.",
      }), { minPax: tiers[0].pax, maxPax: tiers[tiers.length - 1].pax }));
    }
    if (r.charterRates) for (const [k, v] of Object.entries(r.charterRates)) {
      variants.push(variant(`${id}:charter`, "charter", priceFrom({ adult: [cand("adult", v, "website", `${src} charterRates[${k}]`)] }, {
        basis: "per_group", source: src, note: `Total for the whole vessel, up to ${k} guests (adult field holds the group total).`,
      }), { maxPax: Number(k) }));
    }
    return base(id, {
      aliases: [id, code, `blue-waves-${code.toLowerCase()}`],
      destination: "phu-quoc",
      supplier: { kind: "partner", code: "blue-waves" },
      name: { ru: t.title }, // no English title exists in the repo; not invented here
      duration: { minutes: null, label: { ru: t.duration }, overnight: false },
      itinerary: { ru: t.itinerary }, included: { ru: t.includedItems }, excluded: { ru: t.excluded },
      variants,
      urls: [{ locale: "ru", path: "/ru/tours/phu-quoc", role: "catalog" }],
      media: { hero: t.image },
      notes: [SPECIAL_NOTES, ...(r.modes.includes("join") && r.modes.includes("private") ? [] : [])],
    });
  });
}

/* ---------- 4. KZ-only listings, Mini App-only tours, combos ---------- */
const KZ_ONLY: Record<string, { id: string; dest: ProductV1["destination"] }> = {
  marble: { id: "dn-marble-son-tra", dest: "da-nang" },
  "pq-island-discovery": { id: "pq-kz-island-discovery", dest: "phu-quoc" },
  "pq-north-snorkeling": { id: "pq-kz-north-snorkeling", dest: "phu-quoc" },
  "pq-north-sunset": { id: "pq-kz-north-sunset", dest: "phu-quoc" },
  "pq-squid-fishing": { id: "pq-kz-squid-fishing", dest: "phu-quoc" },
  "pq-hon-thom-kiss": { id: "pq-kz-hon-thom-kiss", dest: "phu-quoc" },
  "pq-private-sailing": { id: "pq-kz-private-sailing", dest: "phu-quoc" },
  "pq-nemo-yacht": { id: "pq-kz-nemo-yacht", dest: "phu-quoc" },
};
function buildKzOnly(): ProductV1[] {
  return Object.entries(KZ_ONLY).map(([key, { id, dest }]) => {
    const k = kazakhstanPrices[key];
    const pg = kzPage(key)!;
    const a = k.kind === "dual" ? digits(k.standardAdult) : digits(k.adult);
    const c = k.kind === "dual" ? digits(k.standardChild) : digits(k.child);
    const src = `${kzFile} ${key}`;
    const price = priceFrom({ adult: [cand("adult", a, "website-kz", `${src} adult`)], child: [cand("child", c, "website-kz", `${src} child`)] }, {
      type: k.kind === "dual" ? "from" : "fixed", source: src,
      note: "Kazakhstan page note: offers other than Ba Na, Cham and John's packages are preliminary references until supplier check.",
    });
    return base(id, {
      aliases: [id, `kz-${key}`],
      destination: dest,
      name: { ru: pg.h1 },
      variants: [variant(`${id}:join`, "join", price)],
      urls: [{ locale: "ru", path: `/kz/${pg.slug}`, role: "canonical" }],
    });
  });
}

const MINI_ID: Record<string, { id: string; dest: ProductV1["destination"] }> = {
  atv: { id: "dn-atv-bbq", dest: "da-nang" }, haivan: { id: "dn-hai-van-motorbike", dest: "da-nang" },
  rafting: { id: "dn-rafting-hoa-phu-thanh", dest: "da-nang" }, "food-hoian": { id: "hoian-food-tour", dest: "hoi-an" },
  "hue-train": { id: "hue-heritage-by-train", dest: "hue" }, nuithantai: { id: "dn-nui-than-tai", dest: "da-nang" },
  traque: { id: "hoian-tra-que-farmer-day", dest: "hoi-an" }, "danang-city": { id: "dn-city-han-river-marble", dest: "da-nang" },
  "danang-food": { id: "dn-food-dragon-bridge", dest: "da-nang" }, "marble-sontra": { id: "dn-marble-son-tra-dinner", dest: "da-nang" },
  aphrodite: { id: "dn-aphrodite-sunset-cruise", dest: "da-nang" },
};
function buildMiniOnly(): ProductV1[] {
  return Object.entries(MINI_ID).map(([mid, { id, dest }]) => {
    const m = mini(mid);
    const perVehicle = /мотобайк/.test(m.child);
    const src = `${MINI} tourDetails[${mid}]`;
    const price = priceFrom({ adult: [cand("adult", cleanVnd(m.price), "miniapp", `${src}.price`)], child: [cand("child", cleanVnd(m.child), "miniapp", `${src}.child`)] }, {
      basis: perVehicle ? "per_vehicle" : "per_person", source: src,
      note: `Mini App priceStatus="${m.priceStatus}". Raw child field: "${m.child}".`,
    });
    return base(id, {
      aliases: [id, mid],
      destination: dest,
      name: { en: m.nameEn, ru: m.nameRu },
      duration: { minutes: null, label: { en: m.time }, overnight: false },
      variants: [variant(`${id}:join`, "join", price)],
    });
  });
}

const COMBO_PARTS: Record<string, string> = {
  "Ba Na Hills & Golden Bridge": "ba-na-hills", "Coconut Forest & Hoi An": "hoi-an-coconut",
  "Cham Island & snorkeling": "cham-island", "Hue Imperial City": "hue-day-tour",
};
function buildCombos(): ProductV1[] {
  return snapshot.miniappCombos.map((c) => {
    const id = `dn-${c.id.replace("combo", "combo-")}`;
    const price = priceFrom({ adult: [cand("adult", c.priceVnd, "miniapp", `${MINI} hotCombos[${c.id}].price`)] }, {
      source: `${MINI} hotCombos[${c.id}].price`,
      note: `Per person, ${c.days} days; Mini App shows a saving of ${c.savingVnd} VND vs buying separately.`,
    });
    return base(id, {
      aliases: [id, c.id],
      kind: "package",
      components: c.routeEn.map((r) => COMBO_PARTS[r]),
      destination: "da-nang",
      name: { en: c.nameEn, ru: c.nameRu },
      duration: { minutes: null, label: { en: `${c.days} days` }, overnight: true },
      variants: [variant(`${id}:join`, "join", price)],
      notes: c.routeEn.includes("Hue Imperial City") ? ["Component 'Hue Imperial City' is mapped to hue-day-tour; same product is unconfirmed (Mini App hue-city price differs)."] : undefined,
    });
  });
}

export function buildRegistry(): { products: ProductV1[]; prices: PublishedPriceRow[] } {
  const products = [...buildRows(), ...buildJohns(), ...buildBlueWaves(), ...buildKzOnly(), ...buildMiniOnly(), ...buildCombos()]
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const prices = products.flatMap((p) => p.variants.map((v) => ({ productId: p.id, variantId: v.id, price: v.price })));
  return { products, prices };
}
