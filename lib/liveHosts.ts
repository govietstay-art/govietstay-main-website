/**
 * Where booking requests are real. Each public site is named with the build that serves it.
 *
 * hotram.govietstay.com is a domain of this same Vercel project, tied to one branch, so Vercel calls
 * it a "preview" although guests use it. It is therefore allowed by domain AND branch.
 * partners.govietstay.com is also tied to a branch and is NOT open for requests (David decides).
 * Add a new public site here before its forms go live; until then its guests are sent to WhatsApp.
 */
const LIVE_BOOKING_SITES: readonly { host: string; env: "production" | "preview"; branch?: string }[] = [
  { host: "www.govietstay.com", env: "production" },
  { host: "govietstay.com", env: "production" },
  { host: "hotram.govietstay.com", env: "preview", branch: "feature/hotram-root-foundation" },
];

/**
 * live: save the request. test: preview or local address, show a TEST code and save nothing.
 * refused: a public address that may not save, or an unexpected build. The form shows an error with
 * WhatsApp, so a real guest never sees a code for a request that was not stored.
 */
export type BookingWriteMode = "live" | "test" | "refused";

export function bookingModeFor(host: string, env: string | undefined, branch: string | undefined): BookingWriteMode {
  const name = host.toLowerCase().split(":")[0];
  const site = LIVE_BOOKING_SITES.find((s) => s.host === name);
  if (site && env === site.env && (!site.branch || branch === site.branch)) return "live";
  if (name === "govietstay.com" || name.endsWith(".govietstay.com") || env === "production") return "refused";
  return "test";
}
