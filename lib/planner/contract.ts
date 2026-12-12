// AI Travel Planner — data contract (Phase F foundation).
//
// One channel-neutral contract shared by website, Telegram, Mini App and the
// internal advisor tool. No database, no paid AI call, no prices live here:
// prices and products come from a CatalogProvider that Phase C (Unified
// Product Registry) will implement. Until then the provider is empty and every
// price is "needs_confirmation".

export const PLANNER_CONTRACT_VERSION = "2026-12-12.1";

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
  budgetUsdPerPerson?: number;       // optional, total trip budget per person
  interests: Interest[];
  pace: Pace;
  needsHotel: boolean;
  flightBooked: boolean;
  hotelBooked: boolean;
  transport: Transport;
  language: PlannerLocale;
  specialNeeds?: string;             // free text, max 300; never sent to any AI API
}

export type PlannerIssueCode =
  | "destination_required" | "date_invalid" | "date_order" | "date_past"
  | "stay_too_long" | "adults_range" | "children_range" | "child_age_range"
  | "budget_range" | "interest_unknown" | "special_needs_too_long";

export interface PlannerIssue { field: keyof PlannerRequest; code: PlannerIssueCode }

// ---- Catalog (supplied by Phase C; empty until verified data exists) --------

export type PriceStatus = "verified" | "unverified" | "missing";

export interface CatalogPrice {
  status: PriceStatus;
  currency: "USD" | "VND";
  adult?: number;
  child?: number;            // price per child within childMaxAge, if any
  childMaxAge?: number;
  verifiedAt?: string;       // YYYY-MM-DD, required when status === "verified"
  source?: string;           // where the price was verified
}

export interface CatalogProduct {
  productId: string;         // unified Product ID (Phase C)
  slug: string;              // website URL slug it maps to
  destination: string;
  title: string;
  durationHours: number;
  interests: Interest[];
  minAge?: number;
  private: boolean;
  guideLanguages: string[];
  price: CatalogPrice;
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
  price: "verified_estimate" | "needs_confirmation";
  estimateUsd?: number;       // only when price === "verified_estimate"
  priceVerifiedAt?: string;
  rainAlternativeProductId?: string;
}

export interface PlannedDay { date: string; items: PlannedItem[] }

export type ConfirmationTopic =
  | "price" | "availability" | "guide" | "tickets" | "hotel" | "flights"
  | "transport" | "special_needs" | "weather_alternative";

export interface PlannerResult {
  contractVersion: string;
  stage: PlanStage;                   // "suggested_itinerary" at most; never "confirmed_booking" from the engine
  confirmedBooking: null;             // only the admin booking flow can confirm; always null here
  request: PlannerRequest;
  nights: number;
  days: PlannedDay[];                 // empty while the catalog is empty
  quote: { enabled: boolean; totalUsd: number | null; currency: "USD"; complete: boolean; lines: number } ;
  needsConfirmation: ConfirmationTopic[];
  notes: ("catalog_empty" | "quote_disabled" | "partial_prices")[];
  handoffText: string;                // plain-text brief for Telegram / WhatsApp / Admin
}
