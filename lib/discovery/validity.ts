/**
 * Read-time validity rules, shared by the website, Telegram bot, Mini App, Planner and Central
 * Intelligence. Dependency-free on purpose: scripts/build-discovery.ts transpiles this file to
 * public/data/discovery/v1/consumer.mjs so other repos use the exact same logic.
 * Build-time checks are not enough: a feed can be cached for weeks.
 */

export const LAPSE_GRACE_DAYS = 90;
const DAY = 86_400_000;

function ms(d: string): number {
  return Date.parse(d.length === 10 ? d + "T23:59:59Z" : d);
}
export function addDays(d: string, days: number): string {
  return new Date(ms(d) + days * DAY).toISOString().slice(0, 10);
}

export type PointState = "fresh" | "stale" | "lapsed";

/** fresh: inside reviewDays. stale: shown with a warning. lapsed: stale for 90 more days, hide everywhere. */
export function pointState(p: { verification: { verifiedAt: string }; validUntil?: string; reviewDays?: number }, now: Date): PointState {
  const until = p.validUntil ?? addDays(p.verification.verifiedAt, p.reviewDays ?? 180);
  const t = now.getTime();
  if (t <= ms(until)) return "fresh";
  if (t <= ms(until) + LAPSE_GRACE_DAYS * DAY) return "stale";
  return "lapsed";
}

export function factIsLive(f: { expiresAt: string }, now: Date): boolean {
  return now.getTime() <= ms(f.expiresAt);
}

export function signalsAreLive(c: { expiresAt: string }, now: Date): boolean {
  return now.getTime() <= ms(c.expiresAt);
}

/** Apply every read-time rule to a feed. Pure; never mutates its input. */
export function applyFeedValidity<
  P extends { validUntil: string; verification: { verifiedAt: string }; timeSensitive?: { expiresAt: string }[] },
  C extends { expiresAt: string },
  F extends { points: P[]; community: C[] },
>(feed: F, now: Date): F {
  const points = feed.points
    .filter((p) => pointState(p, now) !== "lapsed")
    .map((p) => (p.timeSensitive ? { ...p, timeSensitive: p.timeSensitive.filter((f) => factIsLive(f, now)) } : p));
  return { ...feed, points, community: feed.community.filter((c) => signalsAreLive(c, now)) };
}
