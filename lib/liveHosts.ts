/**
 * Hosts whose booking requests are real. Named one by one: a preview can also sit on a
 * *.govietstay.com address. hotram is its own Vercel project, built from a branch of this repo.
 * Add a new live site here before its forms go live, or its guests are sent to WhatsApp.
 */
export const LIVE_BOOKING_HOSTS: readonly string[] = ["www.govietstay.com", "govietstay.com", "hotram.govietstay.com"];
export const isLiveBookingHost = (host: string) => LIVE_BOOKING_HOSTS.includes(host.toLowerCase().split(":")[0]);
