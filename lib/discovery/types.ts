/**
 * GoVietStay Signature Smart Travel Map: data contract v1 (Phase E1-A).
 * Architecture: docs/discovery/SMART-TRAVEL-MAP-ARCHITECTURE.md
 *
 * Contract only. No data, no UI. Shared by website, Telegram bot, Mini App,
 * AI Planner and Central Intelligence through the static feed
 * /data/discovery/v1/*.json (generated, see module C3).
 *
 * Hard rules encoded here:
 * 1. Verified facts (PlacePoint) and community signals (CommunitySignals)
 *    are different types in different files. No field crosses over.
 * 2. Coordinates exist only with a named source + reference + date.
 *    No geo => the point opens in map apps by name (MapQuery), never a guess.
 * 3. No price, no supplier, no PII. Prices stay in Supabase / lib/products.
 */

// ---------- shared primitives ----------

export type Locale = "en" | "ru" | "zh-Hant" | "it" | "ko" | "de" | "vi";
/** Localized text. A missing locale falls back to en, never to machine translation at runtime. */
export type L10n<T = string> = Partial<Record<Locale, T>>;
/** YYYY-MM-DD */
export type IsoDate = string;

// ---------- destinations ----------

/**
 * Stable kebab-case string, validated at build against data/discovery/destinations.json
 * (not a closed union: new destinations are added as data, never by editing types).
 */
export type DestinationId = string;

export type DestinationKind = "national" | "city" | "resort-area" | "attraction-complex" | "port-area" | "airport-area" | "island";
export type Region = "north" | "central" | "south";
/**
 * EDITORIAL priority only (how much content we invest in). It is NOT a promise of service.
 * What GoVietStay can actually do is Destination.serviceCapability / PlacePoint.supportLevel.
 */
export type Coverage = "core" | "active" | "growing" | "planned";
/** Actual service reality for the destination, confirmed by ops. "unconfirmed" = say nothing promising. */
export type ServiceCapability = "operated" | "arranged" | "advice" | "unconfirmed";

export type Destination = {
  id: DestinationId;
  kind: DestinationKind;
  region: Region;
  /** Larger destination this one belongs to for browsing (ba-na-hills -> da-nang). */
  parent: DestinationId | null;
  name: L10n;
  /** Extra search words: legacy names, transliterations ("Нячанг", "Nha Trang", "Хошимин", "Сайгон"). */
  aliases: string[];
  /** Admin unit after the 2025 province merger, plus the pre-merger name people still search. */
  /** current/checkedAt stay null until checked against a government source (never published as fact before). */
  admin: { current: string | null; legacy: string | null; checkedAt: IsoDate | null };
  /** Centre for the atlas medallion and default camera. Same sourcing rule as points. */
  centre: Geo | null;
  /** Camera bounds for the detail map: [west, south, east, north]. Required before the detail map is enabled. */
  bounds: [number, number, number, number] | null;
  coverage: Coverage;
  serviceCapability: ServiceCapability;
  /** false for non-geographic groupings (national help numbers). */
  inAtlas: boolean;
  /** Existing GoVietStay pages for this destination, per locale (hub or subdomain). */
  hubs: { locale: Locale; url: string }[];
  /** Cruise destinations: ports served and the shore-day pattern. */
  /**
   * Cruise destinations: ports served. No blanket "N hours ashore": the shore window is always
   * the ship's own all-aboard time minus a safety buffer (note says so).
   */
  cruise?: { portPointIds: string[]; note: L10n };
  priorityOrder: number;
};

// ---------- taxonomy ----------

export type Category =
  | "destination-highlight" // iconic sight
  | "attraction"
  | "beach"
  | "stay-area"            // neighbourhoods to stay in, not hotels
  | "transport-hub"        // airport, railway station, bus, ferry pier
  | "cruise-port"
  | "money"                // ATM / exchange
  | "food"
  | "support"              // tourist info, GoVietStay meeting points
  | "medical"              // hospital, clinic, pharmacy
  | "emergency"            // national numbers, police posts
  | "photo-spot";

/** Owner list of 14 layers maps to Category + these needs, so filters stay orthogonal. */
export type Need =
  | "arrival" | "rainy-day" | "family" | "relax" | "explore" | "independent"
  | "photo" | "cruise-day" | "help-now" | "evening";

export type Audience = "families" | "couples" | "solo" | "seniors" | "groups" | "long-stay" | "cruise-guests" | "first-timers";

// ---------- verified layer ----------

export type GeoSource =
  | "ourairports"   // public domain
  | "wikidata"      // CC0, property P625, ref = Q-id
  | "official"      // operator / government page that publishes coordinates, ref = URL
  | "field"         // measured on site by GoVietStay staff, ref = note id
  | "osm";          // ODbL, ref = node/way id; attribution + insubstantial-extract rule

export type Geo = {
  lat: number;
  lon: number;
  /** entrance = where a driver drops you; area = centroid of a zone (never pinned as a door). */
  precision: "exact" | "entrance" | "area";
  source: GeoSource;
  ref: string;
  verifiedAt: IsoDate;
};

/** Used when there is no verified Geo: map apps search this text. */
export type MapQuery = { text: string; near: DestinationId };

export type SourceLink = {
  label: string;
  url: string;
  kind: "official" | "government" | "dataset" | "govietstay-page" | "field-note" | "press";
  checkedAt: IsoDate;
};

export type VerificationStatus =
  | "verified"           // all published fields backed by sources, within reviewDays
  | "partially-verified" // published with only the verified fields; others hidden
  | "pending"            // never public
  | "stale"              // reviewDays exceeded: shown with a warning, CI flags it
  | "retired";           // closed / removed; kept for redirects and history

/** What GoVietStay can actually do for the guest at this point. */
export type SupportLevel = "operated" | "arranged" | "advice" | "info-only";

export type TimeSensitiveFact = {
  key: string;
  text: L10n;
  sourceUrl: string;
  verifiedAt: IsoDate;
  /** After this date the fact must not be shown or spoken by any channel. */
  expiresAt: IsoDate;
};

export type PlacePoint = {
  /** Stable forever: "<destination>.<slug>". Never reused, never renamed. */
  id: string;
  slug: string;
  destination: DestinationId;
  /** Free-text sub-area inside the destination (e.g. "An Thoi", "Son Tra"). */
  area: string | null;
  category: Category;
  subcategory: string | null;
  needs: Need[];
  bestFor: Audience[];

  title: L10n;
  aliases: string[];
  summary: L10n;
  whyVisit: L10n;
  /** Practical, checkable notes only: timing, dress code, tide/weather dependence. */
  practical: L10n<string[]>;

  rainyDay: "yes" | "partly" | "no" | "unknown";
  familyFriendly: "yes" | "with-care" | "no" | "unknown";
  timeNeeded: { minMinutes: number; maxMinutes: number } | null;
  /** Other point ids (airport, port, station) with a short how-to. */
  nearbyTransport: { pointId: string; note: L10n }[];
  supportLevel: SupportLevel;
  emergencyRelevance: "none" | "useful" | "critical";

  geo: Geo | null;
  mapQuery: MapQuery | null;
  /** Official site / ticket page; never an affiliate link. */
  officialUrl: string | null;

  /** Namespaced knowledge ids "<market>:<id>", e.g. "ru:pq-hub" (lib/russia/knowledge.ts ENTRIES). */
  relatedArticles: string[];
  /** Ids this point had in PR 189 lib/russia/map-points.ts, so /ru/map links keep working. */
  legacyIds?: string[];
  /**
   * Safety / entry / opening / ticket-type facts that go stale quickly. Each has its own expiry;
   * an expired one is removed from the feed and from every consumer (runtime, not only at build).
   */
  timeSensitive?: TimeSensitiveFact[];
  /** ProductV1.id from lib/products (Phase C). Price is read from there, never stored here. */
  relatedProducts: string[];

  verification: {
    status: VerificationStatus;
    verifiedAt: IsoDate;
    reviewDays: number;
    sources: SourceLink[];
    /** Role, not a person's name: "owner", "ops", "chatgpt-research", "claude-research". */
    verifiedBy: string;
  };
  /** Per-locale publish switch: a locale is shown only when its text was reviewed. */
  locales: Partial<Record<Locale, "reviewed" | "draft">>;
  priorityOrder: number;
  featured: boolean;
  updatedAt: IsoDate;
};

// ---------- community layer (never a fact source) ----------

export type Platform = "threads" | "instagram" | "facebook" | "telegram" | "own-inbox" | "staff-observation";

/** Lawful basis for each signal. Anything else is rejected by the validator. */
export type SignalBasis =
  | "own-account-insights"   // our own pages / bot / inbox, aggregated
  | "official-api"           // Threads keyword search, IG hashtag search, after owner-approved app review
  | "manual-public-view"     // a person looked at public content; only counts and paraphrase are kept
  | "guest-feedback-consented";

export type SignalKind = "mention-volume" | "question" | "pain-point" | "photo-trend" | "praise" | "warning";

/** Aggregated, PII-free. No usernames, no quotes longer than a paraphrase, no third-party images. */
export type Signal = {
  platform: Platform;
  kind: SignalKind;
  basis: SignalBasis;
  /** Short paraphrase written by GoVietStay, per locale. */
  text: L10n;
  /** Rough volume bucket for the window, never exact follower or user data. */
  strength: "low" | "medium" | "high";
  window: { from: IsoDate; to: IsoDate };
};
// There is deliberately NO reviewRef / permalink / username field. Raw research and links stay in
// private research_records, never in the repo or the feed. The validator rejects unknown keys.

export type CommunitySignals = {
  pointId: string;
  signals: Signal[];
  trendingTags: string[];
  commonQuestions: {
    q: L10n;
    /** A question is answered only by linking a verified fact or article; otherwise "ask us" CTA. */
    answeredBy: { kind: "fact" | "article" | "point-field"; ref: string } | null;
  }[];
  photoHotspot: { is: boolean; bestLight: L10n | null; note: L10n | null } | null;
  communityNotes: L10n<string[]>;
  reviewedAt: IsoDate;
  /** Signals auto-hide after this date unless refreshed (default reviewedAt + 90 days). */
  expiresAt: IsoDate;
  reviewedBy: string;
};

// ---------- feed (what other channels consume) ----------

export type DiscoveryFeedV1 = {
  version: 1;
  generatedAt: string;
  destinations: Destination[];
  /** Allowlisted projection (FeedPoint), only verified | partially-verified | stale, only reviewed locales. */
  points: FeedPoint[];
  /** Only non-expired, reviewed signals. Consumers must render them visually apart. */
  community: CommunitySignals[];
  /** ISO timestamp; consumers must run lib/discovery/validity (or consumer.mjs) at READ time. */
  validUntil: string;
  attribution: string[];
};

/** Public projection of a point: explicit allowlist, built by lib/discovery/feed.ts toFeedPoint(). */
export type FeedPoint = Omit<PlacePoint, "verification" | "locales" | "legacyIds"> & {
  verification: { status: VerificationStatus; verifiedAt: IsoDate; sources: SourceLink[] };
  /** verifiedAt + reviewDays; after it the point is "stale", 90 days later consumers drop it. */
  validUntil: IsoDate;
  locales: Locale[];
};
