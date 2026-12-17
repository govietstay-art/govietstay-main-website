/**
 * Single entry point for UI, bot adapters and the Planner. Reads the GENERATED registry (no fs),
 * so it is safe in client bundles. Everything returned is already gated:
 *  - status verified | partially-verified | stale (pending/retired never), lapsed points dropped
 *  - only reviewed locales' text (unless includeDrafts, for the Preview flag)
 *  - expired time-sensitive facts and expired community signals removed AT READ TIME
 */
import type { CommunitySignals, Destination, PlacePoint } from "./types";
import { REGISTRY } from "./registry.generated";
import { factIsLive, pointState, signalsAreLive } from "./validity";
import { PUBLIC_STATUSES, reviewedLocales } from "./feed";

export type RegistryOptions = { now?: Date; includeDrafts?: boolean };

export function getDestinations(): Destination[] {
  return REGISTRY.destinations;
}
export function getDestination(id: string): Destination | undefined {
  return REGISTRY.destinations.find((d) => d.id === id);
}

function gate(p: PlacePoint, o: RegistryOptions): PlacePoint | null {
  const now = o.now ?? new Date();
  const timeSensitive = (p.timeSensitive ?? []).filter((f) => factIsLive(f, now));
  if (o.includeDrafts) return { ...p, timeSensitive };
  if (!(PUBLIC_STATUSES as readonly string[]).includes(p.verification.status)) return null;
  if (pointState({ verification: p.verification, reviewDays: p.verification.reviewDays }, now) === "lapsed") return null;
  const keep = reviewedLocales(p);
  if (!keep.length) return null;
  const cut = <T>(v: Partial<Record<string, T>>) => Object.fromEntries(Object.entries(v).filter(([l]) => keep.includes(l as never))) as typeof v;
  return {
    ...p, timeSensitive: timeSensitive.map((f) => ({ ...f, text: cut(f.text) })),
    title: cut(p.title), summary: cut(p.summary), whyVisit: cut(p.whyVisit), practical: cut(p.practical),
    nearbyTransport: p.nearbyTransport.map((t) => ({ ...t, note: cut(t.note) })),
  };
}

export function getPoints(o: RegistryOptions = {}): PlacePoint[] {
  return REGISTRY.points.map((p) => gate(p, o)).filter((p): p is PlacePoint => p !== null);
}
export function getPointsBy(destinationId: string, o: RegistryOptions = {}): PlacePoint[] {
  return getPoints(o).filter((p) => p.destination === destinationId);
}
export function getPoint(id: string, o: RegistryOptions = {}): PlacePoint | undefined {
  const p = REGISTRY.points.find((x) => x.id === id);
  return p ? gate(p, o) ?? undefined : undefined;
}
/** Community layer: separate call on purpose. Expired containers are never returned. */
export function getSignals(pointId: string, now: Date = new Date()): CommunitySignals | undefined {
  const c = REGISTRY.signals.find((x) => x.pointId === pointId);
  return c && signalsAreLive(c, now) ? c : undefined;
}
