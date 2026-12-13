import type { CommunitySignals, Geo, PlacePoint } from "./types";
export function checkGeo(g: Geo | null, today: string) {
  if (!g) return;
  const refs = {
    wikidata: /^Q[1-9]\d*$/,
    ourairports: /^[A-Z]{4}$/,
    official: /^https:\/\//,
    osm: /^(node|way)\/\d+$/,
    field: /^field-\w+/,
  };
  if (
    !refs[g.source]?.test(g.ref) ||
    !date(g.verifiedAt) ||
    g.verifiedAt > today ||
    !(g.lat >= 8 && g.lat < 24 && g.lon >= 102 && g.lon < 110) ||
    !["area", "exact", "entrance"].includes(g.precision)
  )
    throw Error("Invalid geo");
}
const date = (s: string) =>
  /^\d{4}-\d\d-\d\d$/.test(s) && new Date(s).toISOString().startsWith(s);
export function status(p: PlacePoint, today: string) {
  const v = p.verification;
  if (
    !date(v.verifiedAt) ||
    v.verifiedAt > today ||
    !v.sources.length ||
    !Number.isInteger(v.reviewDays) ||
    v.reviewDays < 1 ||
    p.locales.ru !== "reviewed" ||
    !["verified", "partially-verified", "stale"].includes(v.status)
  )
    throw Error("Unpublished " + p.id);
  return Date.parse(today) - Date.parse(v.verifiedAt) > v.reviewDays * 86400000
    ? "stale"
    : v.status;
}
// Only reviewed, RU-only aggregate notes. No internal references or raw signals.
export function community(
  rows: CommunitySignals[],
  ids: Set<string>,
  today: string,
) {
  return rows
    .map((r) => {
      const days =
        (Date.parse(r.expiresAt) - Date.parse(r.reviewedAt)) / 86400000;
      if (
        !ids.has(r.pointId) ||
        !["owner", "editor"].includes(r.reviewedBy) ||
        !date(r.reviewedAt) ||
        !date(r.expiresAt) ||
        r.reviewedAt > today ||
        days <= 0 ||
        days > 90 ||
        !r.signals.length
      )
        throw Error("Review required");
      return {
        pointId: r.pointId,
        reviewedAt: r.reviewedAt,
        reviewedBy: r.reviewedBy,
        expiresAt: r.expiresAt,
        communityNotes: {},
        trendingTags: [],
        commonQuestions: [],
        photoHotspot: null,
        signals: r.signals.map((s) => {
          const ru = s.text.ru?.trim();
          if (
            !ru ||
            ru.length > 220 ||
            /@|https?:|www\.|[\w-]+\.[a-z]{2,}|(?:\d[\s().+-]*){7}|₽|₫|\$|\bnet\b/i.test(
              ru,
            ) ||
            !["threads", "instagram", "facebook"].includes(s.platform) ||
            !["manual-public-view", "own-account-insights"].includes(s.basis) ||
            ![
              "question",
              "pain-point",
              "mention-volume",
              "photo-trend",
              "praise",
              "warning",
            ].includes(s.kind) ||
            !["low", "medium", "high"].includes(s.strength) ||
            !date(s.window.from) ||
            !date(s.window.to) ||
            s.window.from > s.window.to ||
            s.window.to > r.reviewedAt ||
            "reviewRef" in s
          )
            throw Error("Unsafe signal");
          return {
            platform: s.platform,
            kind: s.kind,
            basis: s.basis,
            strength: s.strength,
            window: { from: s.window.from, to: s.window.to },
            text: { ru },
          };
        }),
      };
    })
    .filter((r) => r.expiresAt >= today);
}
