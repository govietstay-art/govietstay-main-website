/**
 * Product Registry read API (Phase C, module C1). Nothing imports this yet:
 * no page, bot or booking flow reads from it until later modules.
 */
import { PRODUCTS, PUBLISHED_PRICES } from "./registry.generated";
import type { Locale, PriceField, PriceV1, ProductV1, PublishedPriceRow, VariantV1 } from "./types";

export type { Locale, PriceV1, ProductV1, VariantV1, PublishedPriceRow } from "./types";

const norm = (s: string) => String(s ?? "").toLowerCase().replace(/[^a-z0-9Ѐ-ӿ]+/g, "");

const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
const lookup = new Map<string, Set<string>>();
const put = (key: string, id: string) => {
  const k = norm(key);
  if (!k) return;
  (lookup.get(k) ?? lookup.set(k, new Set()).get(k)!).add(id);
};
for (const p of PRODUCTS) {
  put(p.id, p.id);
  if (p.opsSlug) put(p.opsSlug, p.id);
  for (const a of p.aliases) put(a, p.id);
}
// Family codes are shared by design (e.g. several tours map to one family): only resolve when unique.
const familyIndex = new Map<string, Set<string>>();
for (const p of PRODUCTS) if (p.familyCode) (familyIndex.get(norm(p.familyCode)) ?? familyIndex.set(norm(p.familyCode), new Set()).get(norm(p.familyCode))!).add(p.id);

export const getProduct = (id: string): ProductV1 | undefined => byId.get(id);
export const listProducts = (): ProductV1[] => PRODUCTS.slice();
export const listPublishedPrices = (): PublishedPriceRow[] => PUBLISHED_PRICES.slice();

/** All product ids a code could mean (ids, aliases, tours.slug, commission code, supplier code, family code). */
export function resolveProductIds(anyCode: string): string[] {
  const k = norm(anyCode);
  const direct = lookup.get(k);
  if (direct?.size) return [...direct];
  return [...(familyIndex.get(k) ?? [])];
}
/** The single product id for a code, or null when unknown or ambiguous. */
export function resolveProductId(anyCode: string): string | null {
  const ids = resolveProductIds(anyCode);
  return ids.length === 1 ? ids[0] : null;
}

export type PriceCell = {
  state: "price" | "needs_confirmation" | "quote_only" | "none";
  amount: number | null;
  /** "from" is true for type "from": channels must print "from" (RU "от") before the amount. */
  from: boolean;
  text: string;
};
export type PriceDisplay = { adult: PriceCell; child: PriceCell };

const SHOWABLE = new Set(["verified_rate", "catalog_reference"]);
const WORDS: Record<string, { from: string; confirm: string; quote: string; none: string }> = {
  en: { from: "from", confirm: "Price confirmed on request", quote: "Quote on request", none: "-" },
  ru: { from: "от", confirm: "Цена уточняется", quote: "По запросу", none: "-" },
  vi: { from: "từ", confirm: "Giá xác nhận theo ngày", quote: "Báo giá theo yêu cầu", none: "-" },
};
const fmt = (n: number, locale: Locale) => `${new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-US").format(n)} VND`;

function cell(price: PriceV1, field: PriceField, locale: Locale, now: Date): PriceCell {
  const w = WORDS[locale] ?? WORDS.en;
  const confirm: PriceCell = { state: "needs_confirmation", amount: null, from: false, text: w.confirm };
  if (price.type === "quote_only") return { state: "quote_only", amount: null, from: false, text: w.quote };
  if (price.conflictFields.includes(field)) return confirm; // rule: conflicting channels never show a number
  const value = price[field];
  if (value === null) return price.status === "needs_confirmation" || field === "adult" ? confirm : { state: "none", amount: null, from: false, text: w.none };
  if (!SHOWABLE.has(price.status)) return confirm;
  if (price.reviewBy && new Date(price.reviewBy).getTime() < now.getTime()) return confirm;
  const from = price.type === "from";
  return { state: "price", amount: value, from, text: `${from ? w.from + " " : ""}${fmt(value, locale)}` };
}

/** Channel display rules: show only verified/catalog prices without conflict and inside reviewBy; "from" prints a prefix; nothing is computed. */
export function displayPrice(product: ProductV1, variantId: string | null, locale: Locale = "en", now: Date = new Date()): PriceDisplay {
  const v = variantId ? product.variants.find((x) => x.id === variantId) : product.variants[0];
  if (!v) throw new Error(`Unknown variant ${variantId} for ${product.id}`);
  return { adult: cell(v.price, "adult", locale, now), child: cell(v.price, "child", locale, now) };
}

/** Private group tiers: per-person price at that group size (lower bracket for in-between sizes); null above the largest tier. */
export function tierPerPerson(variant: VariantV1, pax: number): number | null {
  const tiers = variant.price.groupTiers;
  if (!tiers?.length || pax < tiers[0].pax || pax > tiers[tiers.length - 1].pax) return null;
  return [...tiers].reverse().find((t) => t.pax <= pax)!.perPerson;
}
