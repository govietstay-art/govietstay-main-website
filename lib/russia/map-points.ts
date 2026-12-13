// E1 Smart Travel Map data. RULE (same as lib/travel-kit/places.ts): a point is
// added only with a named source and a verification date. Coordinates exist ONLY
// for airports (OurAirports, public domain). Everything else is opened by NAME in
// a map app, so no coordinate is guessed. ATM/exchange, restaurants and hospitals
// are NOT listed until each entry is verified (see MAP_PENDING).

export type MapCity = "danang" | "hoian" | "hue" | "phuquoc" | "nhatrang" | "saigon";
export type MapNeed = "arrive" | "sights" | "beach" | "help";

export type MapPoint = {
  id: string;
  city: MapCity;
  need: MapNeed;
  title: string;
  note: string;
  /** Search text for map apps when there are no verified coordinates. */
  query: string;
  coords?: { lat: number; lon: number };
  /** Existing GoVietStay RU page for this place, if any. */
  href?: string;
  source: string;
  verifiedOn: string;
};

const OA = "OurAirports (public domain), ourairports-data airports.csv";
const SITE = "Названия и маршруты: страницы GoVietStay на русском";
const ON = "2026-12-12";

export const MAP_CITIES: Record<MapCity, string> = {
  danang: "Дананг", hoian: "Хойан", hue: "Хюэ", phuquoc: "Фукуок", nhatrang: "Нячанг", saigon: "Хошимин",
};
export const MAP_NEEDS: Record<MapNeed, string> = {
  arrive: "Прилёт и порты", sights: "Достопримечательности", beach: "Пляжи и море", help: "Помощь",
};

export const MAP_POINTS: MapPoint[] = [
  { id: "dad", city: "danang", need: "arrive", title: "Аэропорт Дананг (DAD)", note: "Международный аэропорт Дананга. Для Хойана и Бана Хиллс закажите трансфер заранее.", query: "Da Nang International Airport", coords: { lat: 16.0439, lon: 108.198997 }, href: "/ru/transfer-danang", source: OA, verifiedOn: ON },
  { id: "hui", city: "hue", need: "arrive", title: "Аэропорт Фу Бай, Хюэ (HUI)", note: "Аэропорт Хюэ.", query: "Phu Bai International Airport", coords: { lat: 16.400581, lon: 107.704094 }, href: "/ru/hue", source: OA, verifiedOn: ON },
  { id: "pqc", city: "phuquoc", need: "arrive", title: "Аэропорт Фукуок (PQC)", note: "Международный аэропорт острова Фукуок.", query: "Phu Quoc International Airport", coords: { lat: 10.169783, lon: 103.99353 }, href: "/ru/phu-quoc", source: OA, verifiedOn: ON },
  { id: "cxr", city: "nhatrang", need: "arrive", title: "Аэропорт Камрань (CXR)", note: "Аэропорт Нячанга находится в Камрани, отдельно от города.", query: "Cam Ranh International Airport", coords: { lat: 11.9982, lon: 109.219002 }, source: OA, verifiedOn: ON },
  { id: "sgn", city: "saigon", need: "arrive", title: "Аэропорт Тан Шон Ныт (SGN)", note: "Главный аэропорт Хошимина.", query: "Tan Son Nhat International Airport", coords: { lat: 10.8188, lon: 106.652 }, source: OA, verifiedOn: ON },

  { id: "banahills", city: "danang", need: "sights", title: "Бана Хиллс и Золотой мост", note: "Экскурсия на целый день из Дананга.", query: "Ba Na Hills Golden Bridge", href: "/ru/tours/ba-na-hills", source: SITE, verifiedOn: ON },
  { id: "marble", city: "danang", need: "sights", title: "Мраморные горы", note: "Район Нгуханшон между Данангом и Хойаном.", query: "Marble Mountains Da Nang", href: "/ru/danang", source: SITE, verifiedOn: ON },
  { id: "sontra", city: "danang", need: "sights", title: "Полуостров Шонча", note: "Зелёный полуостров на северо-востоке Дананга.", query: "Son Tra Peninsula Da Nang", href: "/ru/danang", source: SITE, verifiedOn: ON },
  { id: "dragon", city: "danang", need: "sights", title: "Мост Дракона", note: "Мост через реку Хан в центре Дананга.", query: "Dragon Bridge Da Nang", href: "/ru/danang", source: SITE, verifiedOn: ON },
  { id: "hoian", city: "hoian", need: "sights", title: "Старый город Хойан", note: "Исторический центр; вечером многолюдно.", query: "Hoi An Ancient Town", href: "/ru/hoi-an", source: SITE, verifiedOn: ON },
  { id: "coconut", city: "hoian", need: "sights", title: "Кокосовый лес (лодки-корзины)", note: "Программа в экскурсиях по Хойану.", query: "Bay Mau Coconut Forest Hoi An", href: "/ru/tours/hoi-an-coconut-forest", source: SITE, verifiedOn: ON },
  { id: "hue-citadel", city: "hue", need: "sights", title: "Императорская цитадель Хюэ", note: "Главный исторический объект Хюэ.", query: "Hue Imperial City", href: "/ru/hue", source: SITE, verifiedOn: ON },
  { id: "sunset-town", city: "phuquoc", need: "sights", title: "Sunset Town, Фукуок", note: "Подробности и источники в статье на сайте.", query: "Sunset Town Phu Quoc", href: "/ru/aktualno/sunset-town-phu-quoc", source: SITE, verifiedOn: ON },

  { id: "mykhe", city: "danang", need: "beach", title: "Пляж Миты (My Khe), Дананг", note: "Главный городской пляж.", query: "My Khe Beach Da Nang", href: "/ru/danang", source: SITE, verifiedOn: ON },
  { id: "cham", city: "hoian", need: "beach", title: "Остров Чам", note: "Морская экскурсия, зависит от погоды.", query: "Cu Lao Cham", href: "/ru/tours/cham-island", source: SITE, verifiedOn: ON },
  { id: "sao", city: "phuquoc", need: "beach", title: "Пляж Сао, Фукуок", note: "Пляж на юго-востоке острова.", query: "Sao Beach Phu Quoc", href: "/ru/phu-quoc", source: SITE, verifiedOn: ON },
  { id: "anthoi", city: "phuquoc", need: "beach", title: "Порт Антхой, Фукуок", note: "Отсюда начинаются морские прогулки к южным островам.", query: "An Thoi Port Phu Quoc", href: "/ru/phu-quoc/snorkling", source: SITE, verifiedOn: ON },

  { id: "emergency", city: "danang", need: "help", title: "Экстренные номера Вьетнама", note: "Полиция 113, пожарные 114, скорая 115, спасательная служба 112. Операторы отвечают по-вьетнамски. Источник: FCDO, проверено 16.10.2026.", query: "", href: "/ru/travel-kit", source: "gov.uk FCDO Vietnam: Getting help", verifiedOn: "2026-10-16" },
];

/** Shown on the page as "в проверке": nothing is invented while the list is not verified. */
export const MAP_PENDING = ["Банкоматы и обмен валюты", "Рестораны и кафе", "Больницы и клиники", "Пункты помощи туристам"];

export function mapLinks(p: Pick<MapPoint, "coords" | "query">) {
  if (p.coords) {
    const { lat, lon } = p.coords;
    return {
      yandex: `https://yandex.ru/maps/?pt=${lon},${lat}&z=15&l=map`,
      google: `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
      osm: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`,
    };
  }
  if (!p.query) return null;
  const q = encodeURIComponent(p.query);
  return {
    yandex: `https://yandex.ru/maps/?text=${q}`,
    google: `https://www.google.com/maps/search/?api=1&query=${q}`,
    osm: `https://www.openstreetmap.org/search?query=${q}`,
  };
}
