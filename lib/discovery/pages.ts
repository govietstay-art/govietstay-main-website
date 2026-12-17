import { freshness } from "./freshness";
import { isShownIn } from "./l10n";
import type { Destination, Locale, PlacePoint } from "./types";

/** Editorial gate (not an automatic index): a destination page is indexable with at least this many verified, reviewed, non-stale points. */
export const MIN_INDEXABLE_POINTS = 5;

export function pointsOf(dest: Destination, points: PlacePoint[]): PlacePoint[] {
  return points.filter((p) => p.destination === dest.id);
}

export function verifiedCount(points: PlacePoint[], locale: Locale, now: number = Date.now()): number {
  return points.filter((p) => p.verification.status !== "pending" && freshness(p, now) === "fresh" && isShownIn(p, locale)).length;
}

export function isIndexable(dest: Destination, points: PlacePoint[], locale: Locale, now: number = Date.now()): boolean {
  return verifiedCount(pointsOf(dest, points), locale, now) >= MIN_INDEXABLE_POINTS;
}

/**
 * JSON-LD from verified fields only: name, summary, official URL and geo when sourced.
 * No prices, no ratings, no community signals, no invented coordinates.
 */
export function destinationJsonLd(a: { url: string; name: string; lang: Locale; dest: Destination; points: PlacePoint[]; pointName: (p: PlacePoint) => string; pointText: (p: PlacePoint) => string | undefined; modified: string }) {
  const items = a.points.filter((p) => p.verification.status === "verified" || p.verification.status === "partially-verified");
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": `${a.url}#page`, url: a.url, name: a.name, inLanguage: a.lang, dateModified: a.modified, publisher: { "@id": "https://www.govietstay.com/#organization" } },
      {
        "@type": "ItemList", "@id": `${a.url}#list`, numberOfItems: items.length,
        itemListElement: items.map((p, i) => ({
          "@type": "ListItem", position: i + 1,
          item: {
            "@type": "TouristAttraction", name: a.pointName(p), ...(a.pointText(p) ? { description: a.pointText(p) } : {}),
            ...(p.officialUrl ? { url: p.officialUrl } : {}),
            ...(p.geo && p.geo.precision !== "area" ? { geo: { "@type": "GeoCoordinates", latitude: p.geo.lat, longitude: p.geo.lon } } : {}),
          },
        })),
      },
    ],
  };
}
