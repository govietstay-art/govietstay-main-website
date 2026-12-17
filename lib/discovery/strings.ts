import type { Category, Locale, Need } from "./types";
import type { PresetId } from "./presets";

export type UiStrings = {
  presetsTitle: string;
  presets: Record<PresetId, { label: string; hint: string }>;
  search: string; searchPlaceholder: string;
  destination: string; allDestinations: string; category: string; allCategories: string;
  categories: Record<Category, string>;
  count: (n: number) => string;
  empty: string; emptyPreset: string; reset: string;
  list: string; map: string; viewSwitch: string;
  whyVisit: string; practical: string; timeNeeded: (min: number, max: number) => string;
  rainy: Record<"yes" | "partly", string>; family: Record<"yes" | "with-care", string>;
  support: Record<"operated" | "arranged" | "advice" | "info-only", string>;
  openIn: string; moreOnSite: string; official: string;
  source: string; checked: string; stale: string; staleHidden: string;
  save: string; saved: string;
  helpTitle: string; helpText: string; helpTelegram: string; helpWhatsApp: string;
  cruiseTitle: string; cruiseAshore: string; cruiseAboard: string; cruiseResult: (a: string, u: string) => string; cruiseNote: string; cruiseFits: string; cruiseTight: string;
  helpNowNote: string;
  mapFallback: string;
  atlasTitle: string; atlasAria: string; sovereignty: string; credit: string;
  needLabel: Record<Need, string>;
};

const RU: UiStrings = {
  presetsTitle: "Что вам нужно сейчас?",
  presets: {
    arrival: { label: "Я только приехал", hint: "Аэропорт, деньги, связь" },
    "rainy-day": { label: "Сегодня дождь", hint: "Что делать под крышей" },
    family: { label: "Еду с детьми", hint: "Спокойные места для семьи" },
    photo: { label: "Места для фото", hint: "Красивые виды" },
    explore: { label: "Хочу узнать местное", hint: "Город глазами местных" },
    relax: { label: "Отдых", hint: "Пляжи и тихие районы" },
    "cruise-day": { label: "Я на круизе", hint: "Порт и день на берегу" },
    "help-now": { label: "Нужна помощь", hint: "Экстренные номера и клиники" },
    "money-transport": { label: "Банкомат и транспорт", hint: "Деньги, обмен, как добраться" },
  },
  search: "Поиск", searchPlaceholder: "Место, город, пляж…",
  destination: "Направление", allDestinations: "Все направления", category: "Тип места", allCategories: "Все типы",
  categories: {
    "destination-highlight": "Главное", attraction: "Достопримечательность", beach: "Пляж", "stay-area": "Где остановиться",
    "transport-hub": "Транспорт", "cruise-port": "Круизный порт", money: "Деньги", food: "Еда", support: "Помощь туристам",
    medical: "Медицина", emergency: "Экстренные службы", "photo-spot": "Место для фото",
  },
  count: (n) => `Найдено мест: ${n}`,
  empty: "Ничего не найдено. Сбросьте фильтры или напишите нам: подскажем лично.",
  emptyPreset: "Для этого запроса мы пока не проверили ни одного места. Мы не показываем непроверенное: напишите нам, и мы подскажем лично.",
  reset: "Сбросить фильтры",
  list: "Список", map: "Карта", viewSwitch: "Вид",
  whyVisit: "Почему стоит", practical: "Практические заметки",
  timeNeeded: (a, b) => (a === b ? `Около ${fmtMin(a, true)}` : `${fmtMin(a, true)}–${fmtMin(b, true)}`),
  rainy: { yes: "Подходит в дождь", partly: "Частично в дождь" },
  family: { yes: "Подходит с детьми", "with-care": "С детьми: с оговорками" },
  support: { operated: "GoVietStay организует здесь", arranged: "Можем организовать", advice: "Подскажем", "info-only": "Только справка" },
  openIn: "Открыть в картах", moreOnSite: "Подробнее на сайте", official: "Официальный сайт",
  source: "Источник", checked: "проверено", stale: "Информация могла устареть, проверяем.", staleHidden: "Практические заметки скрыты, пока мы не перепроверим.",
  save: "Сохранить", saved: "Сохранено",
  helpTitle: "Нужна помощь на месте?", helpText: "Напишите нам: уточним детали, маршрут и цену до оплаты.",
  helpTelegram: "Написать в Telegram", helpWhatsApp: "WhatsApp",
  cruiseTitle: "Ваш день на берегу",
  cruiseAshore: "Выход на берег", cruiseAboard: "Все на борту до",
  cruiseResult: (a, u) => `На берегу ${a}. С запасом до отхода: ${u}.`,
  cruiseNote: "Ориентируйтесь на время лайнера: если опаздываете, судно может уйти. Запас в 60 минут — наш ориентир, а не правило порта.",
  cruiseFits: "Укладывается", cruiseTight: "Может не уложиться",
  helpNowNote: "В экстренной ситуации сначала звоните по официальным номерам. Мы поможем с языком и логистикой, но не заменяем службы.",
  mapFallback: "Карта недоступна, показываем список. Каждое место открывается в картах по ссылке.",
  atlasTitle: "Атлас Вьетнама", atlasAria: "Атлас Вьетнама с направлениями GoVietStay. Выберите направление.",
  sovereignty: "Хоангша и Чыонгша — неотъемлемая часть территории Вьетнама", credit: "Карта: SVG Maps Vietnam, CC BY 4.0",
  needLabel: {
    arrival: "Прилёт", "rainy-day": "Дождь", family: "Семья", relax: "Отдых", explore: "Местное", independent: "Сам по себе",
    photo: "Фото", "cruise-day": "Круиз", "help-now": "Помощь", evening: "Вечер",
  },
};

const EN: UiStrings = {
  presetsTitle: "What do you need right now?",
  presets: {
    arrival: { label: "I just arrived", hint: "Airport, money, connectivity" },
    "rainy-day": { label: "It's raining", hint: "What to do indoors" },
    family: { label: "Travelling with kids", hint: "Calm places for families" },
    photo: { label: "Photo spots", hint: "Beautiful views" },
    explore: { label: "Explore local", hint: "The city through locals' eyes" },
    relax: { label: "Relax", hint: "Beaches and quiet areas" },
    "cruise-day": { label: "Cruise day", hint: "Port and your day ashore" },
    "help-now": { label: "I need help", hint: "Emergency numbers and clinics" },
    "money-transport": { label: "ATM and transport", hint: "Money, exchange, getting around" },
  },
  search: "Search", searchPlaceholder: "Place, city, beach…",
  destination: "Destination", allDestinations: "All destinations", category: "Type", allCategories: "All types",
  categories: {
    "destination-highlight": "Highlight", attraction: "Attraction", beach: "Beach", "stay-area": "Where to stay",
    "transport-hub": "Transport", "cruise-port": "Cruise port", money: "Money", food: "Food", support: "Tourist help",
    medical: "Medical", emergency: "Emergency", "photo-spot": "Photo spot",
  },
  count: (n) => `${n} place${n === 1 ? "" : "s"} found`,
  empty: "Nothing found. Reset the filters or message us and we will help personally.",
  emptyPreset: "We have not verified any place for this need yet. We never show unverified information: message us and we will advise personally.",
  reset: "Reset filters",
  list: "List", map: "Map", viewSwitch: "View",
  whyVisit: "Why go", practical: "Practical notes",
  timeNeeded: (a, b) => (a === b ? `About ${fmtMin(a)}` : `${fmtMin(a)}–${fmtMin(b)}`),
  rainy: { yes: "Works in rain", partly: "Partly works in rain" },
  family: { yes: "Good with children", "with-care": "With children: with care" },
  support: { operated: "GoVietStay operates here", arranged: "We can arrange", advice: "We advise", "info-only": "Info only" },
  openIn: "Open in maps", moreOnSite: "More on the site", official: "Official site",
  source: "Source", checked: "checked", stale: "This may be out of date; we are re-checking.", staleHidden: "Practical notes are hidden until we re-verify.",
  save: "Save", saved: "Saved",
  helpTitle: "Need local help?", helpText: "Message us: we confirm details, route and total price before you pay.",
  helpTelegram: "Message on Telegram", helpWhatsApp: "WhatsApp",
  cruiseTitle: "Your day ashore",
  cruiseAshore: "Going ashore at", cruiseAboard: "All aboard by",
  cruiseResult: (a, u) => `Time ashore ${a}. With a margin before departure: ${u}.`,
  cruiseNote: "Follow your ship's time: it may sail without you. The 60-minute margin is our guideline, not a port rule.",
  cruiseFits: "Fits", cruiseTight: "May not fit",
  helpNowNote: "In an emergency call the official numbers first. We help with language and logistics but do not replace the services.",
  mapFallback: "The map is unavailable, showing the list. Each place opens in a map app.",
  atlasTitle: "Atlas of Vietnam", atlasAria: "Atlas of Vietnam with GoVietStay destinations. Choose a destination.",
  sovereignty: "Hoang Sa and Truong Sa are an integral part of Vietnam's territory", credit: "Map: SVG Maps Vietnam, CC BY 4.0",
  needLabel: {
    arrival: "Arrival", "rainy-day": "Rain", family: "Family", relax: "Relax", explore: "Local", independent: "Independent",
    photo: "Photo", "cruise-day": "Cruise", "help-now": "Help", evening: "Evening",
  },
};

function fmtMin(m: number, ru = false) {
  const [H, M] = ru ? ["ч", "мин"] : ["h", "min"];
  if (m < 60) return `${m} ${M}`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h} ${H} ${r} ${M}` : `${h} ${H}`;
}

export function uiStrings(locale: Locale): UiStrings {
  return locale === "ru" ? RU : EN;
}
export { fmtMin };
