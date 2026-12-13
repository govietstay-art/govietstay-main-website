// E4 Smart Tour Discovery + E3 Smart Comparison: one catalogue, no duplicated tour data.
// Every attribute is DERIVED from existing site data (phuQuocTours, tour-landing-data) by
// plain rules below. Prices are deliberately NOT read here: money is shown only on the tour
// page ("price_state" = needs confirmation). Product ID: PQ code lower-case (pq-01) or tour slug.
import { phuQuocTours } from "../../app/ru/phuQuocPartnerTours";
import { getTour } from "../tour-landing-data";

export type DayPart = "morning" | "afternoon" | "evening" | "unknown";
export type Format = "group" | "private";
export type Interest = "sea" | "snorkel" | "sunset" | "culture" | "fishing" | "cablecar" | "mountain";
export type Region = "danang" | "phuquoc";

export type Product = {
  id: string;
  region: Region;
  title: string;
  href: string;
  duration: string;
  dayPart: DayPart;
  /** Every start time stated in the source (e.g. "08:00 или 14:00" = morning + afternoon). */
  dayParts: DayPart[];
  /** Formats stated in the source. Empty = not stated: we say "уточняем", never guess. */
  formats: Format[];
  interests: Interest[];
  summary: string;
  included: string[];
  note?: string;
};

export function dayPartOf(time: string): DayPart {
  const m = time.match(/(\d{1,2}):\d{2}/);
  if (!m) return "unknown";
  const h = Number(m[1]);
  return h < 12 ? "morning" : h < 16 ? "afternoon" : "evening";
}

export function dayPartsOf(time: string): DayPart[] {
  // Only start times (first hour of each range), e.g. "08:00–14:15 или 14:00–20:30".
  const starts = time.split(/\s+или\s+/).map(dayPartOf).filter((d) => d !== "unknown");
  return Array.from(new Set(starts.length ? starts : [dayPartOf(time)]));
}

const RULES: [Interest, RegExp][] = [
  ["snorkel", /снорклинг/i],
  ["sunset", /закат/i],
  ["fishing", /рыбалк|кальмар/i],
  ["cablecar", /канатн/i],
  ["culture", /храм|истори|жемчуж|тюрьм|ремёсл|пагод|Хойан|Хюэ/i],
  ["mountain", /Ba Na|Золотой мост/i],
  ["sea", /море|морск|катер|яхт|круиз|Nautilus|Marmoris|пляж/i],
];
export function interestsOf(text: string): Interest[] {
  return RULES.filter(([, re]) => re.test(text)).map(([k]) => k);
}

function formatsOf(category: string): Format[] {
  const out: Format[] = [];
  if (/Групповой/.test(category)) out.push("group");
  if (/Индивидуальный|Чартер/.test(category)) out.push("private");
  return out;
}

const pq: Product[] = phuQuocTours.map((t) => ({
  id: t.id,
  region: "phuquoc",
  title: t.title,
  href: "/ru/tours/phu-quoc",
  duration: t.duration,
  dayPart: dayPartOf(t.duration),
  dayParts: dayPartsOf(t.duration),
  formats: formatsOf(t.category),
  interests: interestsOf(`${t.title}. ${t.summary}`),
  summary: t.summary,
  included: t.included.split(", ").slice(0, 6),
  note: t.note,
}));

const mainland: Product[] = (["ba-na-hills", "cham-island"] as const).flatMap((slug) => {
  const t = getTour(slug, "ru");
  if (!t) return [];
  return [{
    id: slug,
    region: "danang" as Region,
    title: t.title,
    href: `/ru/tours/${slug}`,
    duration: t.duration,
    dayPart: dayPartOf(t.duration),
    dayParts: dayPartsOf(t.duration),
    formats: [] as Format[],
    interests: interestsOf(`${t.title}. ${t.promise}. ${t.highlights.join(". ")}`),
    summary: t.promise,
    included: t.included.slice(0, 6),
  }];
});

export const PRODUCTS: Product[] = [...mainland, ...pq];

export type Query = { region?: Region; dayPart?: DayPart; format?: Format; interest?: Interest };

/** A product matches when every chosen filter is satisfied. Unknown format never excludes: shown as "уточняем". */
export function discover(q: Query, list: Product[] = PRODUCTS): Product[] {
  return list.filter((p) =>
    (!q.region || p.region === q.region) &&
    (!q.dayPart || p.dayParts.includes(q.dayPart)) &&
    (!q.format || p.formats.length === 0 || p.formats.includes(q.format)) &&
    (!q.interest || p.interests.includes(q.interest)),
  );
}

export const LABEL = {
  region: { danang: "Дананг · Хойан", phuquoc: "Фукуок" } as Record<Region, string>,
  dayPart: { morning: "Утро", afternoon: "День", evening: "Вечер", unknown: "Время уточняем" } as Record<DayPart, string>,
  format: { group: "Групповой", private: "Индивидуальный / частный" } as Record<Format, string>,
  interest: { sea: "Море и катер", snorkel: "Снорклинг", sunset: "Закат", culture: "История и культура", fishing: "Рыбалка", cablecar: "Канатная дорога", mountain: "Горы и мост" } as Record<Interest, string>,
};
