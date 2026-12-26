import { bookingModeFor } from "./liveHosts";

/** partners.govietstay.com takes no requests (see liveHosts) but its visits are real and still counted. */
const PARTNER_BRANCH = "feature/hotel-partner-v3-workflow";
const HOTRAM_BRANCH = "feature/hotram-root-foundation";

/** Server: may this request write to the live analytics table? Anything not named is skipped. */
export function analyticsAllowed(host: string, env: string | undefined, branch: string | undefined): boolean {
  if (bookingModeFor(host, env, branch) === "live") return true;
  return host.toLowerCase().split(":")[0] === "partners.govietstay.com" && env === "preview" && branch === PARTNER_BRANCH;
}

/**
 * Build time: should the pages carry GTM, Yandex and the tracking script at all (including their
 * no-JavaScript tags)? Off for preview builds except the branches that serve a public site.
 */
export function analyticsInBuild(env: string | undefined, branch: string | undefined): boolean {
  return env !== "preview" || branch === PARTNER_BRANCH || branch === HOTRAM_BRANCH;
}
