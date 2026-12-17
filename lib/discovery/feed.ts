/**
 * Public projection. Everything that leaves the repo as a feed goes through toFeedPoint /
 * toFeedCommunity, which COPY an explicit allowlist (no spreading), so a new internal field can
 * never leak by accident. Pure, no fs: used by the build script and by registry.ts.
 */
import type { CommunitySignals, Destination, DiscoveryFeedV1, FeedPoint, L10n, Locale, PlacePoint } from "./types";
import { addDays, applyFeedValidity, pointState } from "./validity";

export const FEED_POINT_KEYS = ["id","slug","destination","area","category","subcategory","needs","bestFor","title","aliases","summary","whyVisit","practical","rainyDay","familyFriendly","timeNeeded","nearbyTransport","supportLevel","emergencyRelevance","geo","mapQuery","officialUrl","relatedArticles","relatedProducts","timeSensitive","verification","validUntil","locales","priorityOrder","featured","updatedAt"] as const;
export const PUBLIC_STATUSES = ["verified", "partially-verified", "stale"] as const;
export const ATTRIBUTION = [
  "Airport coordinates: OurAirports (public domain), https://ourairports.com/data/",
  "Map data (when the detail map is enabled): © OpenStreetMap contributors (ODbL); tiles by OpenFreeMap",
];

export function reviewedLocales(p: Pick<PlacePoint, "locales">): Locale[] {
  return (Object.entries(p.locales) as [Locale, string][]).filter(([, s]) => s === "reviewed").map(([l]) => l);
}

function onlyLocales<T>(v: L10n<T>, keep: Locale[]): L10n<T> {
  const out: L10n<T> = {};
  for (const l of keep) if (v[l] !== undefined) out[l] = v[l];
  return out;
}

/** Strip unreviewed locales from a point. Returns null when nothing is publishable. */
export function toFeedPoint(p: PlacePoint, now: Date): FeedPoint | null {
  if (!(PUBLIC_STATUSES as readonly string[]).includes(p.verification.status)) return null;
  const keep = reviewedLocales(p);
  if (!keep.length) return null;
  const validUntil = addDays(p.verification.verifiedAt, p.verification.reviewDays);
  const out: FeedPoint = {
    id: p.id, slug: p.slug, destination: p.destination, area: p.area, category: p.category, subcategory: p.subcategory,
    needs: [...p.needs], bestFor: [...p.bestFor],
    title: onlyLocales(p.title, keep), aliases: [...p.aliases],
    summary: onlyLocales(p.summary, keep), whyVisit: onlyLocales(p.whyVisit, keep), practical: onlyLocales(p.practical, keep),
    rainyDay: p.rainyDay, familyFriendly: p.familyFriendly, timeNeeded: p.timeNeeded ? { ...p.timeNeeded } : null,
    nearbyTransport: p.nearbyTransport.map((t) => ({ pointId: t.pointId, note: onlyLocales(t.note, keep) })),
    supportLevel: p.supportLevel, emergencyRelevance: p.emergencyRelevance,
    geo: p.geo ? { ...p.geo } : null, mapQuery: p.mapQuery ? { ...p.mapQuery } : null, officialUrl: p.officialUrl,
    relatedArticles: [...p.relatedArticles], relatedProducts: [...p.relatedProducts],
    timeSensitive: (p.timeSensitive ?? []).map((f) => ({ key: f.key, text: onlyLocales(f.text, keep), sourceUrl: f.sourceUrl, verifiedAt: f.verifiedAt, expiresAt: f.expiresAt })),
    verification: { status: p.verification.status, verifiedAt: p.verification.verifiedAt, sources: p.verification.sources.map((s) => ({ ...s })) },
    validUntil, locales: keep, priorityOrder: p.priorityOrder, featured: p.featured, updatedAt: p.updatedAt,
  };
  if (pointState(out, now) === "lapsed") return null;
  return out;
}

export function toFeedCommunity(c: CommunitySignals): CommunitySignals {
  return {
    pointId: c.pointId,
    signals: c.signals.map((s) => ({ platform: s.platform, kind: s.kind, basis: s.basis, text: { ...s.text }, strength: s.strength, window: { ...s.window } })),
    trendingTags: [...c.trendingTags],
    commonQuestions: c.commonQuestions.map((q) => ({ q: { ...q.q }, answeredBy: q.answeredBy ? { ...q.answeredBy } : null })),
    photoHotspot: c.photoHotspot ? { is: c.photoHotspot.is, bestLight: c.photoHotspot.bestLight, note: c.photoHotspot.note } : null,
    communityNotes: { ...c.communityNotes },
    reviewedAt: c.reviewedAt, expiresAt: c.expiresAt, reviewedBy: c.reviewedBy,
  };
}

export function buildFeed(ds: Destination[], points: PlacePoint[], signals: CommunitySignals[], now: Date): DiscoveryFeedV1 {
  const fp = points.map((p) => toFeedPoint(p, now)).filter((x): x is FeedPoint => x !== null);
  const live = new Set(fp.map((p) => p.id));
  const feed: DiscoveryFeedV1 = {
    version: 1,
    generatedAt: now.toISOString(),
    destinations: ds.map((d) => ({ ...d, cruise: d.cruise ? { ...d.cruise, portPointIds: d.cruise.portPointIds.filter((id) => live.has(id)) } : undefined })),
    points: fp,
    community: signals.filter((c) => live.has(c.pointId)).map(toFeedCommunity),
    validUntil: "",
    attribution: ATTRIBUTION,
  };
  feed.validUntil = fp.length ? fp.map((p) => p.validUntil).sort()[0] + "T23:59:59Z" : feed.generatedAt;
  return applyFeedValidity(feed, now);
}
