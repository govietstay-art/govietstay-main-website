import type { Metadata } from "next";

// Russian share copy only. Keep H1, structured data, routes and booking text intact.
const titles: Record<string, string> = {
  "/ru": "Вьетнам с уверенностью: поддержка на русском | GoVietStay",
  "/ru/aktualno/danang-in-rain": "Что делать в Дананге в дождь: идеи на день без пляжа",
  "/ru/aktualno/first-day-in-danang-after-flight": "Первый день в Дананге после перелёта: спокойный маршрут",
  "/ru/aktualno/hoi-an-two-experiences": "Кокосовый лес и вечерний Хойан за одну поездку",
  "/ru/aktualno/sunset-town-phu-quoc": "Sunset Town на Фукуоке: что посмотреть и когда идти",
  "/ru/aktualno/support-for-kazakhstan-guests": "Как GoVietStay сопровождает русскоговорящую семью",
  "/ru/aktualno/tour-or-combo": "Тур или комбо: как сэкономить и не устать",
  "/ru/medovyy-mesyats-vo-vetname": "Медовый месяц во Вьетнаме: поездка для двоих | GoVietStay",
  "/ru/partner": "Партнёрская программа GoVietStay во Вьетнаме",
  "/ru/phu-quoc/aeroport-transfer": "Трансфер из аэропорта Фукуока (PQC) в отель | GoVietStay",
  "/ru/phu-quoc/gde-ostanovitsya": "Где остановиться на Фукуоке: районы для первого раза",
  "/ru/phu-quoc/hon-thom": "Хон Тхом: канатная дорога и план дня на Фукуоке | GoVietStay",
  "/ru/phu-quoc/individualnye-ekskursii": "Индивидуальные экскурсии на Фукуоке | GoVietStay",
  "/ru/phu-quoc/pervyy-raz": "Фукуок впервые: что знать до поездки | GoVietStay",
  "/ru/phu-quoc/snorkling": "Снорклинг на Фукуоке: острова и частные программы",
  "/ru/phu-quoc/transport": "Транспорт на Фукуоке: трансфер, такси, авто | GoVietStay",
  "/ru/phu-quoc/villy-s-chastnym-basseynom": "Виллы с частным бассейном на Фукуоке: как выбрать",
  "/ru/social": "Официальные каналы и контакты GoVietStay",
  "/ru/vietnam-bez-zabot": "Вьетнам без забот: визы, деньги, eSIM и погода",
  "/ru/tours/ba-na-hills": "Бана Хиллс утром или вечером | GoVietStay",
  "/ru/cruise-port-shore-excursions": "Экскурсии из портов Чан Май и Тьен Са | GoVietStay",
  "/ru/local-experiences/da-nang-city-pulse-discovery": "Индивидуальная обзорная экскурсия по Данангу | GoVietStay",
  "/ru/local-experiences/da-nang-night-bites-city-lights": "Вечерняя экскурсия по Данангу с ужином | GoVietStay",
  "/ru/danang": "Экскурсии в Дананге на русском: Бана Хиллс, Хойан, Хюэ",
  "/ru/map": "Карта Вьетнама: аэропорты, пляжи и достопримечательности",
  "/ru/discover": "Подбор экскурсии во Вьетнаме: Дананг, Хойан, Фукуок",
  "/ru/local-experiences/da-nang-in-a-day-private-tour": "Дананг за один день: индивидуальная экскурсия",
  "/ru/local-experiences/da-nang-local-flavors-explorer": "Гастрономическая прогулка по Данангу",
  "/ru/visa-vietnam": "Виза во Вьетнам для граждан России и Казахстана",
  "/ru/transfer-danang": "Трансфер в Дананге из аэропорта и между городами",
  "/ru/hue": "Хюэ из Дананга: цитадель и перевал Хайван",
  "/ru/tours/cham-island": "Острова Чам из Дананга и Хойана",
  "/ru/local-point": "Помощь на месте во Вьетнаме | GoVietStay",
  "/ru/morskaya-rybalka-danang-phu-quoc": "Морская рыбалка в Дананге и на Фукуоке"
};

// Dragon Bridge at night (Danang) - DSC02093.JPG, Daderot, CC0 1.0
// https://commons.wikimedia.org/wiki/File:Dragon_Bridge_at_night_(Danang)_-_DSC02093.JPG
// File sizes below were read from public/og/*.jpg (all 1200×630).
type Shot = readonly [file: string, alt: string, width: number, height: number];

const brand = ["govietstay-brand-card", "GoVietStay", 1200, 630] as const satisfies Shot;
const bridge = ["da-nang-dragon-bridge", "Мост Дракона в Дананге ночью", 1200, 630] as const satisfies Shot;
const home = ["phu-quoc-sunset", "Закат на пляже Фукуока", 1200, 630] as const satisfies Shot;
const hoi = ["hoi-an", "Хойан вечером", 1200, 630] as const satisfies Shot;
const hue = ["hue", "Ворота цитадели в Хюэ", 1200, 630] as const satisfies Shot;
const pq = ["phu-quoc-islands", "Острова у Фукуока", 1200, 630] as const satisfies Shot;
const bana = ["ba-na-hills", "Золотой мост на Бана Хиллс", 1200, 630] as const satisfies Shot;
const cham = ["cham-island", "Остров Чам", 1200, 630] as const satisfies Shot;

// Pages that are not a place photo. Food, Sunset Town and fishing stay on the
// brand card until a cleared image is confirmed.
const BRAND_PATHS = new Set([
  "/ru/visa-vietnam",
  "/ru/free-vietnam-esim",
  "/ru/vietnam-bez-zabot",
  "/ru/partner",
  "/ru/social",
  "/ru/map",
  "/ru/aktualno/support-for-kazakhstan-guests",
  "/ru/medovyy-mesyats-vo-vetname",
  "/ru/local-experiences/da-nang-local-flavors-explorer",
  "/ru/local-experiences/da-nang-night-bites-city-lights",
  "/ru/aktualno/sunset-town-phu-quoc",
  "/ru/phu-quoc/sunset-town",
  "/ru/morskaya-rybalka-danang-phu-quoc",
]);

function photo(path: string): Shot {
  if (path === "/ru") return home;
  if (path === "/ru/danang") return bridge;
  if (path.startsWith("/ru/travel-kit")) return brand;
  if (BRAND_PATHS.has(path)) return brand;
  if (path.includes("ba-na")) return bana;
  if (path.includes("phu-quoc")) return pq;
  if (path.includes("hoi-an")) return hoi;
  if (path.includes("hue") || path.includes("cruise-port")) return hue;
  if (path.includes("cham")) return cham;
  return brand;
}

export function ruShare(path: string, meta: Metadata): Metadata {
  const title = titles[path] ?? (typeof meta.title === "string" ? meta.title : meta.title && "absolute" in meta.title ? meta.title.absolute : undefined);
  if (path.startsWith("/ru/aktualno/") && !titles[path]) return meta;
  const [file, alt, width, height] = photo(path);
  const url = "https://www.govietstay.com/og/" + file + ".jpg";
  const copy = title ? {title} : {};
  return {
    ...meta, ...copy,
    openGraph: {...meta.openGraph, ...copy, images: [{url, width, height, alt}]},
    twitter: {...meta.twitter, ...copy, card:"summary_large_image", images:[{url,alt}]},
  };
}
