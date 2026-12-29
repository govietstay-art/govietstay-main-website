/**
 * English tour catalog for the shared booking request form (GoVietStay EN 2027).
 *
 * Flow (David, 24/12/2026 08:28): the guest sends a request, GoVietStay confirms seats and
 * the final price, and only then asks for the 30% deposit through Admin → Payment Center.
 * The form therefore never shows bank details; it only shows an estimate.
 *
 * Price sources (live site, 24/12/2026):
 * - Central Vietnam: `app/HomeClient.tsx` tour cards (`price.adult` / `price.child`, and the
 *   morning/afternoon or rider notes for tours with options).
 * - Ba Na Hills child: 1,400,000 VND, the standard price David approved on 23/12/2026
 *   (the live homepage still shows 1,450,000 until the full release).
 * - Phu Quoc: `lib/phuQuocPublishedRates.ts` (John's Tours published selling rates).
 * `child: null` means no public child price: the estimate covers adults only and GoVietStay
 * confirms the child price. `mode: "quote"` means no public price at all: request a quote only.
 */
import { PHU_QUOC_PUBLISHED_RATES } from "./phuQuocPublishedRates";
import { NORTH_TOURS } from "./northTours";

/** childByQuote: the operator sets child/adult by age or height, so a head count cannot price a child. */
export type EnTourOption = { id: string; label: string; adult: number; child: number | null; childByQuote?: boolean };
export type EnTourRegion = "central" | "phu-quoc" | "north";
export type EnTour = {
  code: string;
  name: string;
  region: EnTourRegion;
  slug: string;
  mode: "estimate" | "quote";
  options: EnTourOption[];
};

const std = (adult: number, child: number | null): EnTourOption[] => [{ id: "standard", label: "Standard", adult, child }];

const CENTRAL: EnTour[] = [
  { code: "DN-BANA", name: "Ba Na Hills Tour & Golden Bridge From Da Nang", region: "central", slug: "ba-na-hills", mode: "estimate", options: std(1550000, 1400000) },
  { code: "HA-NIGHT", name: "Hoi An Tours: Ancient Town By Night & Lantern Release", region: "central", slug: "hoi-an-ancient-town-by-night", mode: "estimate", options: std(1250000, 950000) },
  { code: "HA-MEMORIES", name: "Da Nang - Hoi An - Hoi An Memories Landmark Show", region: "central", slug: "hoi-an-memories-show", mode: "estimate", options: std(2400000, 1900000) },
  { code: "HUE-CITY", name: "Hue Tours: Imperial City Heritage Journey", region: "central", slug: "hue-imperial-city", mode: "estimate", options: std(1450000, 1250000) },
  { code: "HUE-TRAIN", name: "Hue Imperial Heritage By Train", region: "central", slug: "heritage-train-da-nang-hue", mode: "estimate", options: std(1500000, 1000000) },
  { code: "DN-MARBLE", name: "Marble Mountains Tour & Monkey Mountain Discovery", region: "central", slug: "marble-mountains-monkey-mountain", mode: "estimate",
    options: [{ id: "morning", label: "Morning tour", adult: 850000, child: 650000 }, { id: "afternoon", label: "Afternoon tour", adult: 800000, child: 600000 }] },
  { code: "HA-BASKET", name: "Hoi An Basket Boat Tour & Cooking Class", region: "central", slug: "hoi-an-basket-boat-cooking-class", mode: "estimate",
    options: [{ id: "morning", label: "Morning tour", adult: 900000, child: 650000 }, { id: "afternoon", label: "Afternoon tour", adult: 1000000, child: 750000 }] },
  { code: "HA-CHAM", name: "Cham Island Speedboat Tour", region: "central", slug: "cham-island-speedboat", mode: "estimate", options: std(950000, 800000) },
  { code: "DN-RAFTING", name: "Hoa Phu Thanh Waterfall Rafting Adventure", region: "central", slug: "hoa-phu-thanh-rafting", mode: "estimate", options: std(1885000, null) },
  { code: "DN-HAIVAN", name: "Hai Van Pass Tour: Off-Road Motorbike Adventure & Lang Co Seafood", region: "central", slug: "hai-van-pass-motorbike", mode: "estimate", options: std(1980000, null) },
  { code: "DN-FOOD", name: "Da Nang Tours: Food Tour & Dragon Bridge Fire Show Cruise", region: "central", slug: "da-nang-food-tour-dragon-bridge", mode: "estimate", options: std(1300000, 1000000) },
  { code: "DN-SUNSET", name: "Da Nang Sunset Cruise – Aphrodite Premium Experience", region: "central", slug: "da-nang-sunset-cruise-aphrodite", mode: "estimate", options: std(2400000, 1950000) },
  { code: "DN-OMAKASE", name: "Da Nang Omakase Experience", region: "central", slug: "da-nang-omakase", mode: "quote", options: [] },
  { code: "DN-ATV", name: "Jungle ATV Adventure & BBQ Party", region: "central", slug: "jungle-atv-bbq", mode: "estimate",
    options: [{ id: "tandem", label: "Tandem rider (per guest)", adult: 2650000, child: null }, { id: "single", label: "Single rider (per guest)", adult: 3500000, child: null }] },
  { code: "DN-THANTAI", name: "Nui Than Tai Hot Springs Park", region: "central", slug: "nui-than-tai-hot-springs", mode: "estimate", options: std(1490000, 1290000) },
];

// John's counts CANO TRIP children by age (4–9) and CABLE CAR TRIP children by height (100–139 cm).
const CHILD_BY_QUOTE = new Set(["CANO TRIP", "CABLE CAR TRIP"]);

const PHU_QUOC: EnTour[] = Object.entries(PHU_QUOC_PUBLISHED_RATES).map(([key, r]) => ({
  code: "PQ-" + key.replace(/\s+/g, "-"),
  name: r.name,
  region: "phu-quoc" as const,
  slug: r.slug,
  mode: "estimate" as const,
  options: std(r.adult, r.child).map((o) => (CHILD_BY_QUOTE.has(key) ? { ...o, childByQuote: true } : o)),
}));

// Northern Vietnam (DRAFT 29/12/2026): quote only until David sets selling prices. Detail in lib/northTours.ts.
const NORTH: EnTour[] = NORTH_TOURS.map((t) => ({ code: t.code, name: t.name, region: "north" as const, slug: t.slug, mode: "quote" as const, options: [] }));

export const EN_TOURS: EnTour[] = [...CENTRAL, ...PHU_QUOC, ...NORTH];
export const EN_TOUR_BY_CODE: Record<string, EnTour> = Object.fromEntries(EN_TOURS.map((t) => [t.code, t]));
