// GENERATED from lib/discovery/validity.ts. Import in bots/Mini App: applyFeedValidity(feed, new Date())
/**
 * Read-time validity rules, shared by the website, Telegram bot, Mini App, Planner and Central
 * Intelligence. Dependency-free on purpose: scripts/build-discovery.ts transpiles this file to
 * public/data/discovery/v1/consumer.mjs so other repos use the exact same logic.
 * Build-time checks are not enough: a feed can be cached for weeks.
 */
export const LAPSE_GRACE_DAYS = 90;
const DAY = 86400000;
function ms(d) {
    return Date.parse(d.length === 10 ? d + "T23:59:59Z" : d);
}
export function addDays(d, days) {
    return new Date(ms(d) + days * DAY).toISOString().slice(0, 10);
}
/** fresh: inside reviewDays. stale: shown with a warning. lapsed: stale for 90 more days, hide everywhere. */
export function pointState(p, now) {
    const until = p.validUntil ?? addDays(p.verification.verifiedAt, p.reviewDays ?? 180);
    const t = now.getTime();
    if (t <= ms(until))
        return "fresh";
    if (t <= ms(until) + LAPSE_GRACE_DAYS * DAY)
        return "stale";
    return "lapsed";
}
export function factIsLive(f, now) {
    return now.getTime() <= ms(f.expiresAt);
}
export function signalsAreLive(c, now) {
    return now.getTime() <= ms(c.expiresAt);
}
/** Apply every read-time rule to a feed. Pure; never mutates its input. */
export function applyFeedValidity(feed, now) {
    const points = feed.points
        .filter((p) => pointState(p, now) !== "lapsed")
        .map((p) => (p.timeSensitive ? { ...p, timeSensitive: p.timeSensitive.filter((f) => factIsLive(f, now)) } : p));
    return { ...feed, points, community: feed.community.filter((c) => signalsAreLive(c, now)) };
}
