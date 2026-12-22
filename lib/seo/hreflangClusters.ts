import { getPageLocale } from "./locales";

/**
 * Language versions of the same page, one group per traveller intent.
 *
 * Rules: every page in a group answers the SAME question, each language appears once,
 * each URL belongs to one group, and all URLs are canonical and indexable.
 * Never infer a match from similar slugs. Country-specific pages (visa, "from Almaty") stay out.
 * Checked by scripts/check-hreflang-clusters.mjs.
 */
export const HREFLANG_CLUSTERS: Readonly<Record<string, readonly string[]>> = {
  "home": [
    "/",
    "/ru",
    "/it",
    "/de",
    "/fr",
    "/ja",
    "/ko",
    "/tw",
    "/cn",
    "/kz",
    "/vi",
    "/il",
    "/ar",
    "/tr",
    "/th",
    "/mn",
    "/ph",
    "/in",
    "/id",
    "/my",
  ],
  "ba-na-hills": [
    "/tours/ba-na-hills",
    "/ru/tours/ba-na-hills",
    "/it/ba-na-hills-ponte-dorato",
    "/ja/tours/ba-na-hills",
    "/ko/ba-na-hills-golden-bridge",
    "/tw/ba-na-hills-golden-bridge",
    "/cn/ba-na-hills-golden-bridge",
    "/kz/ba-na-hills-golden-bridge",
    "/vi/tour-ba-na-hills",
    "/il/bana-hills-golden-bridge",
    "/tr/ba-na-hills-altin-kopru",
    "/th/ba-na-hills-private-tour",
    "/mn/da-nang/ba-na-hills",
    "/ph/ba-na-hills-private-flex",
    "/in/ba-na-hills-golden-bridge",
  ],
  "cham-island": [
    "/travel/cham-island-snorkeling-guide",
    "/ru/tours/cham-island",
    "/it/isole-cham-snorkeling",
    "/ja/tours/cham-island",
    "/ko/cham-island-tour",
    "/tw/cham-island-snorkeling",
    "/cn/cham-island-tour",
    "/kz/cham-island-tour",
    "/vi/tour-cu-lao-cham",
    "/il/cham-island-snorkeling",
    "/ph/cham-island-tour",
    "/in/cham-island-tour",
  ],
  "hoi-an-coconut-forest": [
    "/tours/hoi-an-coconut-forest",
    "/ru/tours/hoi-an-coconut-forest",
    "/it/foresta-di-cocco-hoi-an",
    "/ja/tours/hoi-an-coconut-forest",
    "/ko/hoi-an-basket-boat",
    "/tw/hoi-an-basket-boat",
    "/cn/hoi-an-coconut-forest",
    "/kz/hoi-an-coconut-forest",
    "/vi/tour-hoi-an-rung-dua",
    "/il/coconut-forest-hoi-an",
    "/tr/hoi-an-hindistan-cevizi-ormani",
    "/th/hoi-an-private-tour",
    "/ph/hoi-an-coconut-lantern",
    "/in/hoi-an-basket-boat",
  ],
  "hoi-an-one-day": [
    "/travel/hoi-an-day-trip-from-da-nang",
    "/ru/hoi-an",
    "/it/hoi-an-in-un-giorno",
  ],
  "hoi-an-guide": [
    "/de/hoi-an",
    "/ja/hoi-an",
    "/il/hoi-an-guide",
    "/mn/hoi-an",
  ],
  "hue-day-trip": [
    "/travel/hue-day-trip-from-da-nang",
    "/ru/hue",
    "/it/hue-da-da-nang",
    "/de/hue",
    "/ja/tours/hue-day-trip",
    "/cn/hue-day-trip",
    "/kz/hue-from-danang",
    "/vi/tour-hue-tu-da-nang",
    "/il/hue-day-trip",
    "/mn/hue",
    "/ph/hue-day-trip",
  ],
  "heritage-train": [
    "/tours/heritage-train-da-nang-hue",
    "/ru/tours/heritage-train-da-nang-hue",
    "/ja/tours/heritage-train-da-nang-hue",
  ],
  "hoi-an-memories": [
    "/ja/tours/hoi-an-memories",
    "/kz/hoi-an-memories-show",
  ],
  "my-son": [
    "/it/my-son-da-hoi-an",
    "/il/my-son-sanctuary",
    "/ph/my-son-sanctuary",
  ],
  "da-nang-guide": [
    "/travel/da-nang-travel-guide",
    "/it/da-nang-fai-da-te",
    "/de/da-nang",
    "/fr/da-nang-que-faire",
    "/ja/da-nang",
    "/ko/danang-free-travel",
    "/tw/danang-free-travel",
    "/cn/danang-free-travel",
    "/vi/du-lich-da-nang-tu-tuc",
    "/il/danang-guide-israelis",
    "/tr/da-nang-gezi-rehberi",
    "/mn/da-nang",
    "/ph/da-nang-free-travel",
  ],
  "da-nang-4-days": [
    "/travel/da-nang-itinerary-4-days",
    "/it/itinerario-da-nang-4-giorni",
    "/ko/danang-3n4d-itinerary",
    "/cn/danang-4d3n-itinerary",
    "/vi/lich-trinh-da-nang-4-ngay-3-dem",
    "/il/danang-4-days",
    "/ph/da-nang-4d3n-itinerary",
    "/in/danang-itinerary-4-days",
  ],
  "da-nang-weather": [
    "/travel/best-time-to-visit-da-nang",
    "/it/miglior-periodo-da-nang",
    "/ko/danang-weather-by-month",
  ],
  "da-nang-airport-transfer": [
    "/travel/da-nang-airport-transfer",
    "/ru/transfer-danang",
    "/it/transfer-aeroporto-da-nang",
    "/ko/danang-airport-pickup",
    "/tw/danang-airport-transfer",
    "/cn/danang-airport-transfer",
    "/kz/danang-airport-transfer",
    "/vi/don-san-bay-da-nang",
    "/il/danang-airport-transfer",
    "/ph/da-nang-airport-transfer",
    "/in/danang-airport-transfer",
  ],
  "da-nang-private-car": [
    "/travel/da-nang-private-car",
    "/it/auto-privata-da-nang-hoi-an",
    "/tw/danang-private-car",
    "/cn/danang-private-car",
    "/vi/thue-xe-da-nang-hoi-an",
    "/il/private-car-danang-hoian",
    "/ph/da-nang-private-car",
  ],
  "da-nang-private-tour": [
    "/it/tour-privato-da-nang",
    "/cn/danang-private-tour",
    "/kz/private-tours-danang",
    "/il/danang-private-tour",
    "/mn/da-nang/private-tours",
    "/ph/da-nang-private-tour",
  ],
  "da-nang-family": [
    "/travel/da-nang-family-travel",
    "/ko/danang-family-travel",
    "/tw/danang-family-travel",
    "/cn/danang-family-travel",
    "/kz/family-tours-danang",
    "/vi/da-nang-gia-dinh-co-tre-em",
    "/ph/da-nang-family-travel",
  ],
  "da-nang-massage": [
    "/travel/da-nang-massage-guide",
    "/it/massaggi-spa-da-nang",
    "/ko/danang-massage-guide",
    "/tw/danang-massage-guide",
    "/cn/danang-spa-massage",
    "/ph/da-nang-massage-guide",
  ],
  "da-nang-food": [
    "/local-food",
    "/it/cosa-mangiare-a-da-nang",
    "/cn/danang-food-guide",
    "/ph/da-nang-food-guide",
  ],
  "da-nang-or-phu-quoc": [
    "/it/da-nang-o-phu-quoc",
    "/cn/danang-vs-phu-quoc",
    "/kz/danang-or-phu-quoc",
    "/il/danang-vs-phu-quoc",
    "/ph/da-nang-vs-phu-quoc",
  ],
  "phu-quoc-guide": [
    "/travel/phu-quoc-travel-guide",
    "/ru/phu-quoc",
    "/it/phu-quoc-fai-da-te",
    "/de/phu-quoc",
    "/fr/phu-quoc-que-faire",
    "/ja/phu-quoc",
    "/ko/phu-quoc",
    "/tw/phu-quoc-free-travel",
    "/cn/phu-quoc-free-travel",
    "/vi/du-lich-phu-quoc-tu-tuc",
    "/il/phu-quoc-guide-israelis",
    "/mn/phu-quoc",
    "/ph/phu-quoc-free-travel",
    "/cs/phu-quoc",
    "/pl/phu-quoc-przewodnik",
    "/fi/phu-quoc-matkaopas",
    "/be/phu-quoc",
  ],
  "phu-quoc-tours": [
    "/tours/phu-quoc",
    "/ru/tours/phu-quoc",
    "/ja/tours/phu-quoc",
    "/kz/phu-quoc-tours-russian",
    "/ar/phu-quoc-tours",
    "/be/phu-quoc-tours",
  ],
  "phu-quoc-3-or-4-islands": [
    "/travel/phu-quoc-3-islands-vs-4-islands",
    "/ru/phu-quoc/3-ili-4-ostrova",
    "/de/phu-quoc/3-oder-4-inseln",
    "/ko/phu-quoc/3-islands-vs-4-islands",
  ],
  "phu-quoc-3-islands": [
    "/it/tour-3-isole-phu-quoc",
    "/cn/phu-quoc-three-islands",
    "/kz/phu-quoc-three-islands",
    "/vi/tour-3-dao-phu-quoc",
    "/il/phu-quoc-3-islands",
    "/mn/phu-quoc/3-islands",
    "/ph/phu-quoc-3-islands",
  ],
  "phu-quoc-4-islands": [
    "/it/tour-4-isole-hon-thom",
    "/cn/phu-quoc-four-islands-hon-thom",
    "/kz/phu-quoc-four-islands-hon-thom",
    "/vi/tour-4-dao-phu-quoc-cap-treo",
    "/il/phu-quoc-4-islands-hon-thom",
    "/ph/phu-quoc-4-islands-hon-thom",
  ],
  "phu-quoc-weather": [
    "/travel/best-time-to-visit-phu-quoc",
    "/ru/phu-quoc/pogoda",
    "/de/phu-quoc/beste-reisezeit",
    "/fr/phu-quoc-quand-partir",
    "/ko/phu-quoc/weather",
    "/vi/phu-quoc-mua-nao-dep",
    "/mn/phu-quoc/weather",
  ],
  "phu-quoc-where-to-stay": [
    "/travel/where-to-stay-phu-quoc",
    "/ru/phu-quoc/gde-ostanovitsya",
    "/de/phu-quoc/wo-uebernachten",
    "/fr/phu-quoc-ou-loger",
    "/ko/phu-quoc/where-to-stay",
    "/tw/phu-quoc-where-to-stay",
  ],
  "phu-quoc-family": [
    "/travel/phu-quoc-with-family",
    "/ru/phu-quoc/s-detmi",
    "/it/phu-quoc-con-bambini",
    "/de/phu-quoc/mit-kindern",
    "/ko/phu-quoc/family-travel",
    "/cn/phu-quoc-family-travel",
    "/il/phu-quoc-family",
    "/ph/phu-quoc-family-travel",
  ],
  "phu-quoc-4-days": [
    "/travel/phu-quoc-itinerary-3d2n-4d3n",
    "/ko/phu-quoc/3n4d-itinerary",
    "/vi/lich-trinh-phu-quoc-4-ngay-3-dem",
  ],
  "phu-quoc-airport-transfer": [
    "/travel/phu-quoc-airport-transfer-private-car",
    "/ru/phu-quoc/aeroport-transfer",
    "/tw/phu-quoc-airport-transfer",
    "/cn/phu-quoc-airport-transfer",
    "/vi/don-san-bay-phu-quoc",
    "/ph/phu-quoc-airport-transfer",
  ],
  "phu-quoc-private-car": [
    "/it/auto-privata-phu-quoc",
    "/cn/phu-quoc-private-car",
    "/vi/thue-xe-phu-quoc",
    "/il/phu-quoc-private-car",
    "/ph/phu-quoc-private-car",
  ],
  "phu-quoc-private-tour": [
    "/travel/phu-quoc-private-tour",
    "/ru/phu-quoc/individualnye-ekskursii",
    "/de/phu-quoc/individuelle-ausfluege",
    "/fr/phu-quoc-excursions-privees",
    "/mn/phu-quoc/private-tours",
    "/pl/phu-quoc-wycieczki-prywatne",
  ],
  "phu-quoc-sunset-town": [
    "/travel/phu-quoc-sunset-town",
    "/ru/phu-quoc/sunset-town",
    "/cn/sunset-town-phu-quoc",
    "/mn/phu-quoc/sunset-town",
    "/ph/sunset-town-phu-quoc",
  ],
  "phu-quoc-vinwonders": [
    "/cn/vinwonders-phu-quoc",
    "/ph/vinwonders-phu-quoc",
  ],
  "phu-quoc-safari": [
    "/cn/vinpearl-safari-phu-quoc",
    "/ph/vinpearl-safari-phu-quoc",
  ],
  "central-vietnam-7-days": [
    "/travel/central-vietnam-itinerary",
    "/it/itinerario-vietnam-centrale",
    "/il/central-vietnam-itinerary",
  ],
  "cruise-shore-excursions": [
    "/en/cruise-port-shore-excursions",
    "/ru/cruise-port-shore-excursions",
    "/tw/cruise-port-shore-excursions",
    "/cn/cruise-port-shore-excursions",
  ],
};

const BASE = "https://www.govietstay.com";
/** Region codes already used across the site for these two prefixes. */
const TAGS: Readonly<Record<string, string>> = { it: "it-IT", vi: "vi-VN" };

const toPath = (urlOrPath: string) => urlOrPath.replace(BASE, "").replace(/\/$/, "") || "/";
const toUrl = (path: string) => (path === "/" ? BASE : BASE + path);

const byPath = new Map<string, Record<string, string>>();
for (const paths of Object.values(HREFLANG_CLUSTERS)) {
  const languages: Record<string, string> = {};
  for (const path of paths) {
    const locale = getPageLocale(path);
    languages[TAGS[locale] ?? locale] = toUrl(path);
  }
  // English is the fallback for unmatched languages; groups without English declare none.
  if (languages.en) languages["x-default"] = languages.en;
  for (const path of paths) byPath.set(path, languages);
}

/** hreflang map for a page: its group when it has one, otherwise what the page declared itself. */
export function hreflangFor(urlOrPath: string): Record<string, string> | undefined;
export function hreflangFor<T>(urlOrPath: string, own: T): T | Record<string, string>;
export function hreflangFor<T>(urlOrPath: string, own?: T) {
  return byPath.get(toPath(urlOrPath)) ?? own;
}

/** Keeps sitemap alternates identical to the HTML. */
export function withHreflang<T extends { url: string; alternates?: object }>(entries: T[]): T[] {
  return entries.map((entry) => {
    const languages = byPath.get(toPath(entry.url));
    return languages ? { ...entry, alternates: { ...entry.alternates, languages } } : entry;
  });
}
