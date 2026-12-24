import { isLiveBookingHost } from "./liveHosts";

/**
 * Server side: the booking routes write to the live database and wake the team only on the live
 * site. VERCEL_ENV is set by Vercel, not by the request. Everything else is refused by default.
 *
 * "test" (preview, local): the form gets a clearly marked test code and nothing is saved.
 * "refused" (anything unexpected, e.g. production code on another host): an error, so a real guest
 * is sent to WhatsApp and is never shown a code for a request that was not stored.
 */
export function bookingWriteMode(req: { headers: { get(name: string): string | null } }): "live" | "test" | "refused" {
  const env = process.env.VERCEL_ENV;
  if (env === "production") {
    return isLiveBookingHost(req.headers.get("host") || "") ? "live" : "refused";
  }
  return env === "preview" || env === "development" || (env === undefined && process.env.VERCEL !== "1") ? "test" : "refused";
}

export function testCode(): string {
  return "TEST-NOT-SAVED-" + Math.random().toString(36).slice(2, 7).toUpperCase();
}
