import { freshness } from "./freshness";
import { isShownIn, norm, pick } from "./l10n";
import { matchesPreset, presetRank, type PresetId } from "./presets";
import type { Category, Destination, Locale, PlacePoint } from "./types";

export type Filters = {
  destination: string | null;
  preset: PresetId | null;
  category: Category | null;
  q: string;
};
export const NO_FILTERS: Filters = { destination: null, preset: null, category: null, q: "" };

function searchText(p: PlacePoint, d: Destination | undefined): string {
  const parts: string[] = [p.area ?? "", ...p.aliases, ...Object.values(p.title), ...Object.values(p.summary)];
  if (d) parts.push(...d.aliases, ...Object.values(d.name), d.admin.current, d.admin.legacy ?? "");
  return norm(parts.join(" "));
}

export function applyFilters(
  points: PlacePoint[],
  destinations: Destination[],
  f: Filters,
  locale: Locale,
  now: number = Date.now(),
): PlacePoint[] {
  const dm = new Map(destinations.map((d) => [d.id as string, d]));
  const terms = norm(f.q).split(" ").filter(Boolean);
  return points
    .filter((p) => {
      if (freshness(p, now) === "hidden" || freshness(p, now) === "retired") return false;
      if (!isShownIn(p, locale)) return false;
      if (f.destination) {
        const d = dm.get(p.destination as string);
        if (p.destination !== f.destination && d?.parent !== f.destination) return false;
      }
      if (f.category && p.category !== f.category) return false;
      if (f.preset && !matchesPreset(p, f.preset)) return false;
      if (terms.length) {
        const hay = searchText(p, dm.get(p.destination as string));
        if (!terms.every((t) => hay.includes(t))) return false;
      }
      return true;
    })
    .sort((a, b) => presetRank(a, f.preset) - presetRank(b, f.preset) || a.priorityOrder - b.priorityOrder || (pick(a.title, locale) ?? "").localeCompare(pick(b.title, locale) ?? ""));
}

/** URL <-> filters (shareable state). Unknown values are dropped, never trusted. */
export function filtersToQuery(f: Filters, view: "list" | "map"): string {
  const sp = new URLSearchParams();
  if (f.destination) sp.set("d", f.destination);
  if (f.preset) sp.set("need", f.preset);
  if (f.category) sp.set("cat", f.category);
  if (f.q.trim()) sp.set("q", f.q.trim().slice(0, 60));
  if (view === "map") sp.set("view", "map");
  const s = sp.toString();
  return s ? `?${s}` : "";
}
export function queryToFilters(search: string, validDest: string[], presets: readonly string[], cats: readonly string[]): { filters: Filters; view: "list" | "map" } {
  const sp = new URLSearchParams(search);
  const d = sp.get("d");
  const need = sp.get("need");
  const cat = sp.get("cat");
  return {
    filters: {
      destination: d && validDest.includes(d) ? d : null,
      preset: need && presets.includes(need) ? (need as PresetId) : null,
      category: cat && cats.includes(cat) ? (cat as Category) : null,
      q: (sp.get("q") ?? "").slice(0, 60),
    },
    view: sp.get("view") === "map" ? "map" : "list",
  };
}
