/**
 * Product Registry data contract v1 (Phase C, module C1).
 * Public catalog layer only: selling prices copied verbatim from existing
 * sources. No supplier net / cost / commission / margin fields, ever.
 * Prices live in Supabase; this layer is a published snapshot + drift anchor.
 */
export type Locale = "en" | "ru" | "zh" | "it" | "ko" | "vi" | "de";
export type L10n<T = string> = Partial<Record<Locale, T>>;

export type PriceStatus =
  | "verified_rate"
  | "catalog_reference"
  | "historical_actual"
  | "historical_estimate"
  | "manual_estimate"
  | "needs_confirmation";

export type PriceField = "adult" | "child" | "infant";

/** One value seen in one channel. value === null means the channel has a row but no price. */
export type PriceCandidate = { field: PriceField; value: number | null; channel: string; source: string };

export type PriceV1 = {
  currency: "VND";
  basis: "per_person" | "per_group" | "per_vehicle";
  type: "fixed" | "from" | "quote_only";
  adult: number | null;
  child: number | null;
  childRule: L10n | null;
  infant: number | null;
  /** Private tiers: price per person at that group size (not a total). */
  groupTiers: { pax: number; perPerson: number }[] | null;
  status: PriceStatus;
  /** True when channels disagree on any field; the value stays null and all values are in `candidates`. */
  conflict: boolean;
  conflictFields: PriceField[];
  candidates: PriceCandidate[] | null;
  inSupabase: boolean;
  source: string | null;
  verifiedAt: string | null;
  reviewBy: string | null;
  validFrom: string | null;
  validTo: string | null;
  note: string | null;
};

export type VariantV1 = {
  id: string;
  mode: "join" | "private" | "charter" | "transfer" | "ticket";
  pickupZone: "center" | "north" | "south" | null;
  minPax: number | null;
  maxPax: number | null;
  price: PriceV1;
};

export type PolicyRef = { id: "standard-30" | "no-deposit" | "custom"; url: string; note?: L10n };

export type ProductV1 = {
  id: string;
  familyId: string | null;
  opsSlug: string | null;
  familyCode: string | null;
  aliases: string[];
  kind: "tour" | "transfer" | "ticket" | "package";
  components?: string[];
  status: "active" | "paused" | "archived";
  destination: "da-nang" | "hoi-an" | "hue" | "phu-quoc" | "nha-trang" | "hanoi" | "south" | "multi";
  supplier: { kind: "govietstay" | "partner"; code: string | null };
  name: L10n;
  summary: L10n;
  duration: { minutes: number | null; label: L10n; overnight: boolean };
  schedule: { departs: string[] | null; weekdays: number[] | null; seasonNote?: L10n };
  itinerary: L10n<string[]>;
  included: L10n<string[]>;
  excluded: L10n<string[]>;
  guideLanguages: { lang: "en" | "ru" | "zh" | "it" | "ko" | "vi"; availability: "standard" | "on_request" }[];
  variants: VariantV1[];
  policies: { deposit: PolicyRef; cancellation: PolicyRef; payment: PolicyRef };
  urls: { locale: Locale; path: string; role: "canonical" | "catalog" | "mention" }[];
  media: { hero: string | null };
  updatedAt: string;
  /** Free-text caveats (e.g. Blue Waves special quote rules live in lib/phuQuocBlueWaves.ts). */
  notes?: string[];
};

/** Flat ledger of every displayed selling price, one row per product variant. */
export type PublishedPriceRow = { productId: string; variantId: string; price: PriceV1 };
