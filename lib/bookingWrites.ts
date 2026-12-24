import { bookingModeFor, type BookingWriteMode } from "./liveHosts";

/**
 * Server side: may this request write to the live database and wake the team? VERCEL_ENV and
 * VERCEL_GIT_COMMIT_REF are set by Vercel, not by the request. Not live unless named in liveHosts.
 */
export function bookingWriteMode(req: { headers: { get(name: string): string | null } }): BookingWriteMode {
  const env = process.env.VERCEL_ENV;
  if (env === undefined && process.env.VERCEL === "1") return "refused";
  return bookingModeFor(req.headers.get("host") || "", env, process.env.VERCEL_GIT_COMMIT_REF);
}

export function testCode(): string {
  return "TEST-NOT-SAVED-" + Math.random().toString(36).slice(2, 7).toUpperCase();
}
