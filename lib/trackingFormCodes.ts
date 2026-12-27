import { EN_TOUR_BY_CODE } from "./enTourCatalog";

/** Form codes booking_start may store besides product slugs. Fixed identifiers only, lower case. */
export const TRACKING_FORM_CODES: ReadonlySet<string> = new Set([
  "ru-by-minsk-pq-2026", "th-private-combo", "th-tour-request", "hoi-an-coconut-night", "vietnam-visa-consultation",
  "cruise-quote", "group-deals-quote", "phu-quoc-with-family",
  ...Object.keys(EN_TOUR_BY_CODE).map((code) => code.toLowerCase()),
]);
