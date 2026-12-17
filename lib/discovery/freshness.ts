import type { Category, PlacePoint } from "./types";

const DAY = 86_400_000;

/** Categories whose facts can hurt a guest when out of date: hidden (not just flagged) when stale. */
export const SAFETY_CATEGORIES: Category[] = ["emergency", "medical", "money", "transport-hub", "cruise-port"];

export type Freshness = "fresh" | "stale" | "retired" | "hidden";

/**
 * Evaluated at runtime (on the client and on the feed consumers), not only at build:
 * a point verified long ago must not keep reading as verified.
 */
export function freshness(p: Pick<PlacePoint, "verification">, now: number = Date.now()): Freshness {
  const v = p.verification;
  if (v.status === "pending") return "hidden";
  if (v.status === "retired") return "retired";
  if (v.status === "stale") return "stale";
  const t = Date.parse(v.verifiedAt);
  if (Number.isNaN(t)) return "hidden";
  return now > t + v.reviewDays * DAY ? "stale" : "fresh";
}

/** Whether practical notes of a point may be shown given its freshness. */
export function canShowPractical(p: Pick<PlacePoint, "category" | "verification">, now: number = Date.now()): boolean {
  const f = freshness(p, now);
  if (f === "fresh") return true;
  if (f === "stale") return !SAFETY_CATEGORIES.includes(p.category);
  return false;
}
