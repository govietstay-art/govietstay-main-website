// TEMPORARY adapter: PR #189 MAP_POINTS -> PlacePoint, until lib/discovery/registry.ts
// (data core thread) lands. Delete this file when the page imports the registry.
import { MAP_POINTS, type MapPoint } from "../russia/map-points";
import type { Category, Destination, DestinationId, Need, PlacePoint } from "./types";

const DEST: Record<MapPoint["city"], DestinationId> = {
  danang: "da-nang", hoian: "hoi-an", hue: "hue", phuquoc: "phu-quoc", nhatrang: "nha-trang", saigon: "saigon",
};
const NAMES: Record<DestinationId, { ru: string; en: string }> = {
  "da-nang": { ru: "Дананг", en: "Da Nang" }, "hoi-an": { ru: "Хойан", en: "Hoi An" }, hue: { ru: "Хюэ", en: "Hue" },
  "phu-quoc": { ru: "Фукуок", en: "Phu Quoc" }, "nha-trang": { ru: "Нячанг", en: "Nha Trang" }, saigon: { ru: "Хошимин", en: "Ho Chi Minh City" },
} as Record<DestinationId, { ru: string; en: string }>;

export function adapterDestinations(): Destination[] {
  return (Object.keys(NAMES) as DestinationId[]).map((id, i) => ({
    id, kind: "city", region: id === "saigon" || id === "phu-quoc" || id === "nha-trang" ? "south" : "central", parent: null,
    name: NAMES[id], aliases: [], admin: { current: "", legacy: null, checkedAt: "2026-12-12" },
    centre: null, bounds: null, coverage: "active", hubs: [], priorityOrder: i,
  }));
}

function meta(p: MapPoint): { category: Category; needs: Need[] } {
  if (p.need === "arrive") return { category: "transport-hub", needs: ["arrival"] };
  if (p.need === "beach") return { category: "beach", needs: ["relax"] };
  if (p.need === "help") return { category: "emergency", needs: ["help-now"] };
  return { category: "attraction", needs: ["explore"] };
}

export function adapterPoints(): PlacePoint[] {
  return MAP_POINTS.map((p, i) => {
    const { category, needs } = meta(p);
    const isOA = p.source.startsWith("OurAirports");
    return {
      id: `${DEST[p.city]}.${p.id}`, slug: p.id, destination: DEST[p.city], area: null, category, subcategory: null, needs, bestFor: [],
      title: { ru: p.title }, aliases: [], summary: { ru: p.note }, whyVisit: {}, practical: {},
      rainyDay: "unknown", familyFriendly: "unknown", timeNeeded: null, nearbyTransport: [],
      supportLevel: p.href ? "arranged" : "advice", emergencyRelevance: category === "emergency" ? "critical" : "none",
      geo: p.coords ? { lat: p.coords.lat, lon: p.coords.lon, precision: "exact", source: "ourairports", ref: p.id.toUpperCase(), verifiedAt: p.verifiedOn } : null,
      mapQuery: p.query ? { text: p.query, near: DEST[p.city] } : null,
      officialUrl: null, relatedArticles: [], relatedProducts: [],
      verification: {
        status: "verified", verifiedAt: p.verifiedOn, reviewDays: category === "emergency" ? 90 : 180,
        sources: [{ label: p.source, url: isOA ? "https://ourairports.com/data/" : category === "emergency" ? "https://www.gov.uk/foreign-travel-advice/vietnam/getting-help" : `https://www.govietstay.com${p.href ?? "/ru"}`, kind: isOA ? "dataset" : category === "emergency" ? "government" : "govietstay-page", checkedAt: p.verifiedOn }],
        verifiedBy: "ops",
      },
      locales: { ru: "reviewed" }, priorityOrder: i, featured: false, updatedAt: p.verifiedOn,
      // link back to the existing RU page: carried in hubs by the page, here via officialUrl-less href
      ...(p.href ? { _href: p.href } : {}),
    } as PlacePoint;
  });
}
/** Existing GoVietStay page for a legacy point (adapter only). */
export const adapterHref = (p: PlacePoint): string | undefined => (p as unknown as { _href?: string })._href;

export const adapterHrefs = (): Record<string, string> => Object.fromEntries(adapterPoints().flatMap((p) => { const h = adapterHref(p); return h ? [[p.id, h]] : []; }));
