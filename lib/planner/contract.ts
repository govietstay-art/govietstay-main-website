// AI Travel Planner — data contract (Phase F foundation).
//
// One channel-neutral contract shared by website, Telegram, Mini App and the
// internal advisor tool. No database, no paid AI call, no prices live here:
// prices and products come from a CatalogProvider that Phase C (Unified
// Product Registry) will implement. Until then the provider is empty and every
// price is "needs_confirmation".

export const PLANNER_CONTRACT_VERSION = "2026-12-12.3";

export type PlannerLocale = "ru" | "en" | "vi" | "it" | "zh-TW";
export type Transport = "private_car" | "shared_tour" | "taxi_grab" | "own_motorbike" | "undecided";
export type Interest =
  | "beach" | "sightseeing" | "culture" | "food" | "nature"
  | "family_fun" | "relax" | "adventure" | "shopping" | "cruise_port";
export type Pace = "relaxed" | "balanced" | "active";

export interface PlannerRequest {
  destination: string;               // free text normalised to a known slug when possible
  arrival: string;                   // YYYY-MM-DD
  departure: string;                 // YYYY-MM-DD
  adults: number;
  childAges: number[];               // one entry per child, age 0..17
  childHeightsCm?: (number | null)[]; // optional, aligned with childAges; needed only for height-based child rules
  budgetUsdPerPerson?: number;       // optional, total trip budget per person
  interests: Interest[];
  pace: Pace;
  needsHotel: boolean;
  flightBooked: boolean;
  hotelBooked: boolean;
  transport: Transport;
  language: PlannerLocale;
  specialNeeds?: string;             // free text, max 300; never sent to any AI API
  /** Cruise guests: a port day with a hard ship-return time. */
  cruise?: { date: string; allAboard: string; shipArrival?: string }; // YYYY-MM-DD, "HH:MM" local, default arrival 08:00
}

export type PlannerIssueCode =
  | "destination_required" | "date_invalid" | "date_order" | "date_past"
  | "stay_too_long" | "adults_range" | "children_range" | "child_age_range"
  | "budget_range" | "interest_unknown" | "special_needs_too_long"
  | "child_height_range" | "cruise_invalid";

export interface PlannerIssue { field: keyof PlannerRequest; code: PlannerIssueCode }

// ---- Catalog (supplied by Phase C; empty until verified data exists) --------

// Same vocabulary as the Phase C registry plan (verified / published_unverified /
// conflict / missing). Only "verified" is ever usable for an estimate.
export type PriceStatus = "verified" | "published_unverified" | "conflict" | "missing";

/** Smart Tour Intelligence price-line statuses, mapped onto PriceStatus. */
export type SmartTourPriceStatus =
  | "catalog_reference" | "verified_rate" | "historical_actual"
  | "historical_estimate" | "manual_estimate" | "needs_confirmation";

export function fromSmartTourStatus(x: SmartTourPriceStatus): PriceStatus {
  if (x === "verified_rate") return "verified";
  if (x === "needs_confirmation") return "missing";
  return "published_unverified"; // reference / historical / manual: never a quote
}

/**
 * PUBLIC sell price only. Supplier NET / cost must never be placed here
 * (the repo is public). A child price of 0 means "unconfirmed", never "free".
 */
export type PriceBasis = "per_person" | "per_group" | "per_vehicle" | "per_service";

/** Child fare tiers by age or by height. A tier price of 0 means "unconfirmed", never "free". */
export interface ChildPolicy {
  by: "age" | "height";
  tiers: { upTo: number; price: number }[]; // ascending; above the last tier the child pays the adult price
}

export interface CatalogPrice {
  status: PriceStatus;
  currency: "USD" | "VND";
  basis?: PriceBasis;        // default per_person
  adult?: number;            // per_person basis
  amount?: number;           // per_group / per_vehicle (price per unit) or per_service (flat)
  capacity?: number;         // people per group / seats per vehicle
  childPolicy?: ChildPolicy; // per_person only
  /** Shorthand for childPolicy by age with one tier. */
  child?: number;
  childMaxAge?: number;
  verifiedAt?: string;       // YYYY-MM-DD, required when status === "verified"
  source?: string;
}

export interface ServiceConditions {
  includes: string[];
  excludes: string[];
  depositPercent?: number;
  cancellation?: string;
}

export interface CatalogProduct {
  productId: string;         // unified Product ID (Phase C)
  slug: string;
  destination: string;
  title: string;
  durationHours: number;     // on-site programme length
  travelMinutes?: number;    // one-way transfer from the destination hub; unknown = undefined
  interests: Interest[];
  minAge?: number;
  private: boolean;
  guideLanguages: string[];
  price: CatalogPrice;
  conditions?: ServiceConditions;
  weatherSensitive: boolean;
}

export interface CatalogProvider {
  listProducts(destination: string): CatalogProduct[];
}

export const EMPTY_CATALOG: CatalogProvider = { listProducts: () => [] };

// ---- Output ----------------------------------------------------------------
// The three stages must never be conflated in UI or copy.

export type PlanStage = "suggested_itinerary" | "estimated_quote" | "confirmed_booking";

export interface PlannedItem {
  productId: string;
  slug: string;
  title: string;
  durationHours: number;
  travelMinutesOneWay: number | null;     // null = needs confirmation
  longDay: boolean;                        // programme + transfers exceed the pace's daily limit
  /** "not_quoted" while quoting is off: NO figure is attached to the item. */
  price: "not_quoted" | "verified_estimate" | "needs_confirmation";
  estimate?: { currency: "USD" | "VND"; amount: number; verifiedAt: string; basis: PriceBasis; units: number };
  conditions: "listed" | "needs_confirmation";
  conditionsDetail?: ServiceConditions;
  weatherPlan: "not_needed" | "alternative" | "needs_alternative";
  rainAlternativeProductId?: string;
}

export interface DayTimeBudget {
  activityHours: number; travelHours: number; mealHours: number;
  restHours: number; bufferHours: number; totalHours: number;
}

export interface PlannedDay {
  date: string;
  items: PlannedItem[];
  time: DayTimeBudget;
  /** Cruise port day: latest time to leave the last stop so the guest is back before all-aboard. */
  cruise?: { allAboard: string; mustLeaveLastStopBy: string };
}

export type ConfirmationTopic =
  | "price" | "availability" | "guide" | "tickets" | "hotel" | "flights"
  | "transport" | "special_needs" | "weather_alternative" | "conditions" | "ship_return_time";

export interface PlannerResult {
  contractVersion: string;
  stage: PlanStage;                   // "suggested_itinerary" at most; never "confirmed_booking" from the engine
  confirmedBooking: null;             // only the admin booking flow can confirm; always null here
  request: PlannerRequest;
  nights: number;
  days: PlannedDay[];                 // empty while the catalog is empty
  /** Totals exist only when quoting is enabled AND every line has a verified price. */
  quote: {
    enabled: boolean;
    complete: boolean;
    lines: number;
    totals: { USD: number; VND: number } | null;   // native currencies, never mixed silently
    totalUsd: number | null;                       // VND converted only with a fresh FX rate
  };
  /** Tour prices only. Never compared to the whole trip budget as if it were the trip cost. */
  budget: { status: "tours_within_budget" | "unknown"; scope: "tours_only"; toursTotalUsd: number | null };
  tripCost: {
    scope: "tours_only";
    included: "tours"[];
    notIncluded: ("hotel" | "flights" | "meals" | "local_transport" | "entrance_tickets" | "other_excluded_services")[];
  };
  needsConfirmation: ConfirmationTopic[];
  notes: ("catalog_empty" | "quote_disabled" | "partial_prices" | "no_fx_rate" | "budget_excluded" | "cruise_window_too_short")[];
  handoffText: string;                // plain-text brief for Telegram / WhatsApp / Admin
}
