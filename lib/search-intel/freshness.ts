// Pure helpers: how fresh is synced search data, and is the sync healthy?
// Search Console data is final ~2 days late, Yandex ~1 day late; thresholds allow that lag.
export type SyncRun = { status?: string | null; started_at?: string | null; completed_at?: string | null; error_message?: string | null } | null;
export type FreshnessLevel = "fresh" | "stale" | "failed" | "running" | "never";
export const MAX_LAG_DAYS = { google: 4, yandex: 3 } as const;

export function daysBetween(fromIso: string, now: Date): number {
  const t = Date.parse(fromIso.length === 10 ? `${fromIso}T00:00:00Z` : fromIso);
  if (!Number.isFinite(t)) return Infinity;
  return Math.floor((now.getTime() - t) / 86400000);
}

export function freshness(engine: keyof typeof MAX_LAG_DAYS, newestDate: string | null, run: SyncRun, now = new Date()) {
  const lag = newestDate ? daysBetween(newestDate, now) : null;
  const staleRunning = run?.status === "running" && run.started_at && now.getTime() - Date.parse(run.started_at) > 30 * 60000;
  let level: FreshnessLevel;
  if (!newestDate && !run) level = "never";
  else if (run?.status === "running" && !staleRunning) level = "running";
  else if (run?.status === "failed") level = "failed";
  else if (lag === null || lag > MAX_LAG_DAYS[engine]) level = "stale";
  else level = "fresh";
  return { level, lagDays: lag };
}
