import type { MetadataRoute } from "next";
import { adapterDestinations, adapterPoints } from "./adapter-189";
import { isIndexable, pointsOf } from "./pages";

/** One entry per indexable destination page, lastModified from its newest verified point. */
export function discoveryMapSitemap(base: string): MetadataRoute.Sitemap {
  const points = adapterPoints();
  return adapterDestinations()
    .filter((d) => isIndexable(d, points, "ru"))
    .map((d) => ({
      url: `${base}/ru/map/${d.id}`,
      lastModified: new Date(pointsOf(d, points).map((p) => p.updatedAt).sort().at(-1) ?? "2026-12-12"),
      changeFrequency: "monthly" as const,
      priority: 0.5,
      alternates: { languages: { ru: `${base}/ru/map/${d.id}` } },
    }));
}
