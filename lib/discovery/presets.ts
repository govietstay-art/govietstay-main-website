import type { Category, Need, PlacePoint } from "./types";

export type PresetId =
  | "arrival" | "rainy-day" | "family" | "photo" | "explore" | "relax"
  | "cruise-day" | "help-now" | "money-transport";

type Rule = {
  needs?: Need[];
  categories?: Category[];
  /** extra predicate on verified flags; "unknown" never qualifies */
  test?: (p: PlacePoint) => boolean;
};

export const PRESET_ORDER: PresetId[] = [
  "arrival", "rainy-day", "family", "photo", "explore", "relax", "cruise-day", "help-now", "money-transport",
];

const RULES: Record<PresetId, Rule> = {
  arrival: { needs: ["arrival"], categories: ["transport-hub", "money", "support"] },
  "rainy-day": { test: (p) => p.rainyDay === "yes" || p.rainyDay === "partly" || p.needs.includes("rainy-day") },
  family: { test: (p) => p.familyFriendly === "yes" || p.familyFriendly === "with-care" || p.needs.includes("family") },
  photo: { needs: ["photo"], categories: ["photo-spot"] },
  explore: { needs: ["explore", "independent", "evening"] },
  relax: { needs: ["relax"], categories: ["beach", "stay-area"] },
  "cruise-day": { needs: ["cruise-day"], categories: ["cruise-port"] },
  "help-now": { needs: ["help-now"], categories: ["emergency", "medical", "support"], test: (p) => p.emergencyRelevance !== "none" },
  "money-transport": { categories: ["money", "transport-hub"] },
};

export function matchesPreset(p: PlacePoint, id: PresetId): boolean {
  const r = RULES[id];
  if (r.needs?.some((n) => p.needs.includes(n))) return true;
  if (r.categories?.includes(p.category)) return true;
  return !!r.test?.(p);
}

/** Emergency and medical points always rank first in help mode. */
export function presetRank(p: PlacePoint, id: PresetId | null): number {
  if (id === "help-now") {
    if (p.emergencyRelevance === "critical") return 0;
    if (p.category === "emergency") return 1;
    if (p.category === "medical") return 2;
  }
  return 10 + (p.featured ? 0 : 5);
}

export type CruiseWindow = { ashoreMinutes: number; usableMinutes: number };
/** Safety buffer before the ship's all-aboard time. Editorial default; the ship's own deadline always wins. */
export const CRUISE_BUFFER_MIN = 60;

/** Minutes between "guests go ashore" and "all aboard" (HH:MM, same day); null when invalid. */
export function cruiseWindow(ashore: string, allAboard: string): CruiseWindow | null {
  const m = (s: string) => {
    const x = /^(\d{1,2}):(\d{2})$/.exec(s.trim());
    if (!x) return null;
    const h = +x[1], mi = +x[2];
    return h > 23 || mi > 59 ? null : h * 60 + mi;
  };
  const a = m(ashore), b = m(allAboard);
  if (a === null || b === null || b <= a) return null;
  const ashoreMinutes = b - a;
  return { ashoreMinutes, usableMinutes: Math.max(0, ashoreMinutes - CRUISE_BUFFER_MIN) };
}

export function fitsWindow(p: PlacePoint, w: CruiseWindow | null): boolean | null {
  if (!w || !p.timeNeeded) return null;
  return p.timeNeeded.minMinutes <= w.usableMinutes;
}
