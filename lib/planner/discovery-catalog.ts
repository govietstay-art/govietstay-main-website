import { PRODUCTS } from "../russia/discovery";
import { productIds } from "../discovery/registry.generated";
import type { CatalogProvider, PlannerRequest, Interest } from "./contract";

// A published time range is a programme window, never a confirmed departure.
// Keep transfers unknown and reserve ship days and child suitability for review.
export function discoveryCatalog(req: PlannerRequest): CatalogProvider {
  return {
    listProducts(destination) {
      if (req.cruise || req.childAges.length || req.language !== "ru")
        return [];
      return PRODUCTS.flatMap((p) => {
        const region = p.region === "danang" ? "da-nang" : "phu-quoc";
        if (region !== destination || !productIds[p.id]) return [];
        const privateTrip =
          req.transport === "private_car" ||
          (req.transport !== "shared_tour" &&
            p.formats.length === 1 &&
            p.formats[0] === "private");
        if (
          (req.transport === "private_car" ||
            req.transport === "shared_tour") &&
          !p.formats.includes(privateTrip ? "private" : "group")
        )
          return [];
        const hours = Array.from(
          p.duration.matchAll(/(\d{1,2}):(\d{2})\s*[–—-]\s*(\d{1,2}):(\d{2})/g),
          (m) =>
            Number(m[3]) - Number(m[1]) + (Number(m[4]) - Number(m[2])) / 60,
        );
        if (!hours.length || hours.some((n) => n <= 0 || n > 24)) return [];
        const interests: Interest[] = ["sightseeing"];
        if (p.interests.includes("sea")) interests.push("beach");
        if (p.interests.includes("culture")) interests.push("culture");
        if (p.interests.includes("mountain")) interests.push("nature");
        if (p.interests.includes("snorkel")) interests.push("adventure");
        return [
          {
            productId: productIds[p.id],
            slug: p.id,
            title: p.title,
            destination,
            durationHours: Math.max(...hours),
            interests,
            private: privateTrip,
            guideLanguages: [],
            price: { status: "missing" as const, currency: "VND" as const },
            weatherSensitive: true,
          },
        ];
      });
    },
  };
}
