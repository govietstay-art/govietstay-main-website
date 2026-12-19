/**
 * Kazakhstan Market Hub adapter (/kz). All ru-KZ copy for the new design layers lives here.
 * Data sources (unchanged, never duplicated):
 *   - lib/kazakhstanSeoPages.ts  31-URL registry (slugs, H1, descriptions, FAQ, sources)  <- SEO FREEZE
 *   - lib/kazakhstanPrices.ts    verified price strings (no price is written in this file)
 *   - lib/kazakhstanVisuals.ts   real GoVietStay photo mapping
 * Facts reused from published GoVietStay pages: visa wording of /kz/vietnam-visa-free-kazakhstan,
 * founder profile of the /ru + /it hubs, Google Maps profile, /social brand page.
 *
 * Voice rules (docs/market-hub/native-voice-standard.md): natural ru-KZ, family and hospitality first,
 * short Kazakh greetings only where the wording is certain, no machine-translated slogans.
 */
import { kazakhstanSeoPages, type KazakhstanSeoPage } from "../../kazakhstanSeoPages";
import { kazakhstanPrices } from "../../kazakhstanPrices";
import { getKazakhstanVisual } from "../../kazakhstanVisuals";
import { buildWhatsappInquiryUrl } from "../../seo/whatsappInquiry";
import type { FinderCopy, FinderFacet, FinderItem, FounderStory, HelpTopic, SupportMoment } from "../../../components/market-hub/types";

export const kazakhstanGoogleMaps = "https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic";
export const kazakhstanSocialUrl = "https://www.govietstay.com/social";
/** Same number and link shape as before the upgrade (no new contact flow). */
export const kazakhstanWhatsapp = "https://wa.me/84937762607";
export const kazakhstanHubWhatsapp = buildWhatsappInquiryUrl(
  "Здравствуйте, GoVietStay! Перелёт и отель уже есть. Даты: ... Отель: ... Сколько человек (дети, возраст): ... Что хотим посмотреть: ...",
);

const page = (slug: string): KazakhstanSeoPage => {
  const p = kazakhstanSeoPages.find((x) => x.slug === slug);
  if (!p) throw new Error(`Kazakhstan hub: unknown registry slug ${slug}`);
  return p;
};

/** Price text exactly as the previous hub showed it (no new logic). */
export function kazakhstanPriceText(slug: string): string {
  const p = page(slug);
  if (!p.priceKey) return "Запросить цену";
  const x = kazakhstanPrices[p.priceKey];
  if (!x) return "Запросить цену";
  return x.kind === "dual" ? x.standardAdult : x.adult;
}

/* ---------- 1. Hero ---------- */
export const kazakhstanHero = {
  // Wording of the indexed eyebrow, H1 and H2 is kept character for character.
  eyebrow: "ПЕРЕЛЁТ И ОТЕЛЬ УЖЕ КУПЛЕНЫ? ТОГДА НУЖНА ПОМОЩЬ НА МЕСТЕ.",
  tagline: "Вьетнамға қош келдіңіз — мы рядом, пока вы отдыхаете.",
  title: "Казахстан → Вьетнам.",
  titleSoft: "GoVietStay включается после прилёта.",
  lead: "Трансфер, экскурсии, частные маршруты и русскоязычная помощь в Дананге и на Фукуоке — без второго турпакета.",
  primary: { href: kazakhstanWhatsapp, label: "Написать в WhatsApp", external: true },
  secondary: { href: "#poezdki", label: "Выбрать поездку" },
  assurances: [
    "проверьте условия въезда по паспорту",
    "окончательная стоимость перед оплатой",
    "private для семьи",
  ],
  image: {
    src: "/social/airport-welcome.webp",
    alt: "Команда GoVietStay встречает гостей в аэропорту Дананга",
    width: 1280,
    height: 761,
    caption: "Реальное фото · встреча гостей GoVietStay в аэропорту Дананга",
  },
};

/* ---------- 2. Short answers (GEO / AEO): each links to the page that owns the topic ---------- */
export const kazakhstanQuickAnswers: HelpTopic[] = [
  { question: "Нужна ли виза казахстанцам?", answer: "Для обычного паспорта опубликовано освобождение до 30 дней за одну поездку, общий лимит — 90 дней в течение 180. Правила могут меняться, поэтому перед вылетом сверьтесь с официальными источниками.", href: "/kz/vietnam-visa-free-kazakhstan", cta: "Условия въезда и источники" },
  { question: "Дананг или Фукуок?", answer: "Дананг — город, Хойан, Бана Хиллс и Хюэ. Фукуок — пляж и острова. Зимой на Фукуоке обычно спокойнее с погодой, а в Дананге в это время бывает прохладно и дождливо: прогноз смотрите на свои даты.", href: "/kz/danang-or-phu-quoc", cta: "Сравнить два направления" },
  { question: "Как встретят из Алматы?", answer: "Пришлите номер рейса и название отеля: мы организуем встречу и частный автомобиль до отеля в Дананге или Хойане. Экскурсии лучше ставить не в день прилёта.", href: "/kz/danang-from-almaty", cta: "Прилёт из Алматы" },
  { question: "Едете из Астаны?", answer: "Для отдыха на море чаще смотрят в сторону Фукуока. Сначала выберите район отеля, потом экскурсии: от этого зависит дорога и время выезда.", href: "/kz/phu-quoc-from-astana", cta: "Фукуок из Астаны" },
  { question: "Есть ли халяль?", answer: "Мы не обещаем того, что нельзя проверить. Подскажем, как заранее уточнить состав блюд и где искать рыбу, овощи и вегетарианские варианты.", href: "/kz/halal-vietnam-danang-phu-quoc", cta: "Что проверить заранее" },
  { question: "Едем с детьми. С чего начать?", answer: "Сообщите возраст детей и режим дня. Маршрут строим вокруг пауз, а не наоборот: короткая дорога, тень, возможность вернуться в отель.", href: "/kz/vietnam-with-kids-kazakhstan", cta: "Вьетнам с детьми" },
  { question: "Первый раз в Дананге?", answer: "Первый день оставьте на отдых и прогулку у моря. Большие поездки назначайте на второй–третий день, когда вы уже выспались.", href: "/kz/danang-first-time-kazakhstan", cta: "Первый день в Дананге" },
  { question: "Нужен ли трансфер из аэропорта?", answer: "Если рейс поздний или едете семьёй с багажом, частный автомобиль обычно удобнее такси «на месте». Стоимость и условия согласуем письменно до оплаты.", href: "/kz/danang-airport-transfer", cta: "Трансфер в Дананге" },
];

/* ---------- 3. Destination chooser and comparison (new, extractable) ---------- */
export const kazakhstanDestinations = [
  { key: "phuquoc", season: "ЗИМНИЙ ОТДЫХ", title: "Фукуок", text: "Пляж, острова и неспешный отпуск у моря. Для зимних каникул и семей, которым нужно тепло и покой.", href: "/kz/phu-quoc-tours-russian", cta: "Экскурсии на Фукуоке", image: "/tour/phuquoc/tour-05-1.jpg", alt: "Остров на Фукуоке, фото GoVietStay" },
  { key: "danang", season: "ГОРОД И МОРЕ", title: "Дананг", text: "Город у моря с широкими пляжами, Бана Хиллс и Мраморными горами. Хорошая база для коротких поездок.", href: "/kz/danang-tours-russian", cta: "Экскурсии в Дананге", image: "/tour/bana.jpg", alt: "Золотой мост на Бана Хиллс, фото GoVietStay" },
  { key: "hoian", season: "ВЕЧЕРА И ТРАДИЦИИ", title: "Хойан и Хюэ", text: "Старый город с фонарями, лодки в кокосовом лесу и императорская столица в один длинный день.", href: "/kz/hoi-an-coconut-forest", cta: "Программы в Хойане", image: "/tour/coconut.jpg", alt: "Кокосовый лес в Хойане, фото GoVietStay" },
];

export const kazakhstanCompare = {
  title: "Дананг или Фукуок: что выбрать по цели отпуска",
  caption: "Ориентиры для выбора. Погоду и сезон проверяйте на свои даты.",
  head: ["", "Дананг · Хойан · Хюэ", "Фукуок"],
  rows: [
    ["Главное", "Город, культура, пляж и экскурсии", "Пляж, острова и отдых в resort"],
    ["Для кого", "Семьи и пары, которым нужны впечатления", "Тем, кто хочет тишины и моря"],
    ["Экскурсии", "Бана Хиллс, Чам, Хойан, Хюэ", "3 и 4 острова, Хон Тхом, закат, яхты"],
    ["Выбор отеля", "Район пляжа Ми Кхе или центр", "Север, юг или район Зыонг Донг: от этого зависит дорога"],
    ["Сколько дней", "Лучше от 4–5 дней", "Подойдёт и короткий пляжный отпуск"],
  ],
  link: { href: "/kz/danang-or-phu-quoc", label: "Подробное сравнение Дананга и Фукуока →" },
};

export const kazakhstanFormats = {
  title: "Стандартная экскурсия или частная программа",
  caption: "Состав группы, транспорт и язык гида подтверждаем для вашей даты до оплаты.",
  head: ["", "Стандартный формат", "Private"],
  rows: [
    ["Цена", "По опубликованному тарифу", "Считаем по дате, группе и маршруту"],
    ["Программа", "Готовый маршрут", "Меняем остановки, время и темп"],
    ["Дети и родители", "Подходит, если ритм маршрута вам удобен", "Подстроим под сон, отдых и возраст"],
    ["Русский гид", "Только если подтверждён отдельно", "По запросу, подтверждаем заранее"],
    ["Когда выбрать", "Нужна понятная цена и классический маршрут", "4+ гостей, семья или особые пожелания"],
  ],
  link: { href: "/kz/private-tours-danang", label: "Как устроены частные маршруты →" },
};

/* ---------- 4. Finder (existing landings with verified price strings) ---------- */
export const kazakhstanRegions: FinderFacet[] = [
  { id: "danang", label: "Дананг · Хойан · Хюэ" },
  { id: "phuquoc", label: "Фукуок" },
];
export const kazakhstanFinderFormats: FinderFacet[] = [
  { id: "standard", label: "Стандартные экскурсии" },
  { id: "private", label: "Private и семья" },
  { id: "transfer", label: "Трансфер" },
];

type Spec = { slug: string; title: string; region: "danang" | "phuquoc"; format: "standard" | "private" | "transfer" };
const specs: Spec[] = [
  { slug: "ba-na-hills-golden-bridge", title: "Бана Хиллс и Золотой мост", region: "danang", format: "standard" },
  { slug: "cham-island-tour", title: "Чамские острова", region: "danang", format: "standard" },
  { slug: "hoi-an-coconut-forest", title: "Хойан и кокосовый лес", region: "danang", format: "standard" },
  { slug: "hoi-an-memories-show", title: "Шоу «Ký ức Hội An»", region: "danang", format: "standard" },
  { slug: "hue-from-danang", title: "Хюэ из Дананга", region: "danang", format: "standard" },
  { slug: "son-tra-marble-mountains", title: "Сон Тя и Мраморные горы", region: "danang", format: "standard" },
  { slug: "private-tours-danang", title: "Частные туры по Центральному Вьетнаму", region: "danang", format: "private" },
  { slug: "family-tours-danang", title: "Семейные маршруты в Дананге", region: "danang", format: "private" },
  { slug: "danang-airport-transfer", title: "Трансфер из аэропорта Дананга", region: "danang", format: "transfer" },
  { slug: "phu-quoc-island-discovery", title: "Знакомство с островом Фукуок", region: "phuquoc", format: "standard" },
  { slug: "phu-quoc-north-snorkeling", title: "Север Фукуока: снорклинг", region: "phuquoc", format: "standard" },
  { slug: "phu-quoc-sunset-boat", title: "Закат на лодке", region: "phuquoc", format: "standard" },
  { slug: "phu-quoc-squid-fishing", title: "Ловля кальмаров", region: "phuquoc", format: "standard" },
  { slug: "phu-quoc-three-islands", title: "3 острова на лодке", region: "phuquoc", format: "standard" },
  { slug: "phu-quoc-four-islands-hon-thom", title: "4 острова и канатная дорога Хон Тхом", region: "phuquoc", format: "standard" },
  { slug: "phu-quoc-hon-thom-kiss-show", title: "Хон Тхом и Kiss of the Sea", region: "phuquoc", format: "standard" },
  { slug: "phu-quoc-nemo-yacht", title: "Яхта Nemo", region: "phuquoc", format: "standard" },
  { slug: "phu-quoc-private-sailing", title: "Частный парусный маршрут", region: "phuquoc", format: "private" },
];

export const kazakhstanFinderItems: FinderItem[] = specs.map((sp) => {
  const p = page(sp.slug);
  const v = getKazakhstanVisual(p.slug, p.destination);
  const px = p.priceKey ? kazakhstanPrices[p.priceKey] : undefined;
  return {
    id: sp.slug,
    href: `/kz/${sp.slug}`,
    title: sp.title,
    region: sp.region,
    format: sp.format,
    image: v.hero,
    imageAlt: `${sp.title}: фото GoVietStay`,
    priceText: kazakhstanPriceText(sp.slug),
    priceSub: px ? (px.kind === "dual" ? "Стандартный тариф за взрослого · русский гид по запросу" : "Опубликованный тариф за взрослого") : "Считаем по дате, группе и маршруту",
    summary: p.description,
    points: p.benefits.slice(0, 2),
    note: px ? px.note : "Цену и условия подтверждаем письменно до оплаты.",
  };
});

export const kazakhstanFinderCopy: FinderCopy = {
  eyebrow: "ПОДОБРАТЬ И СРАВНИТЬ",
  title: "Выберите поездку и сравните до трёх вариантов",
  intro: "Отфильтруйте по направлению и формату, отметьте до трёх экскурсий и сравните их рядом. Сообщение в WhatsApp уже будет с вашим выбором: перед отправкой его можно поправить.",
  regionLabel: "Где",
  formatLabel: "Формат",
  allLabel: "Все",
  resultsOne: "{n} вариант",
  resultsMany: "{n} вариантов",
  compareAdd: "Сравнить",
  compareRemove: "Выбрано",
  compareLimit: "Можно сравнивать не больше трёх вариантов",
  open: "Подробнее",
  compareTitle: "Ваше сравнение",
  compareEmpty: "Нажмите «Сравнить» на двух-трёх экскурсиях, чтобы увидеть их рядом.",
  compareClear: "Очистить",
  rows: { region: "Направление", format: "Формат", price: "Цена", summary: "Коротко", points: "Важно знать", note: "Условия" },
  inquiryIntro: "Здравствуйте, GoVietStay! Сравниваем:",
  inquiryOutro: "Даты: ... Сколько человек (дети, возраст): ... Отель: ... Нужен ли русский гид: ...",
  inquiryCta: "Уточнить даты в WhatsApp",
  inquiryHint: "Время, состав программы, детский тариф и язык гида подтверждаем на вашу дату до оплаты.",
  emptyResults: "С такими фильтрами ничего не нашлось. Нажмите «Все» или напишите нам: подберём программу под вашу семью.",
};

/* ---------- 5. Local support first: before / arrival / during / after ---------- */
export const kazakhstanSupport: { title: string; moments: SupportMoment[]; image: { src: string; alt: string; width: number; height: number } } = {
  title: "Мы нужны, когда планы меняются уже во Вьетнаме",
  moments: [
    { when: "До вылета", title: "Цена и программа — письменно", text: "Пришлите даты, отель и состав семьи. Итоговую стоимость и условия согласуем до оплаты, без сюрпризов на месте." },
    { when: "В день прилёта", title: "Вас встречают", text: "Номер рейса и отель — и частный автомобиль уже ждёт. Первый вечер остаётся для отдыха, а не для поиска такси." },
    { when: "Во время поездки", title: "Живой человек, а не каталог", text: "Дождь, задержка рейса, уставшие дети: напишите в WhatsApp, и мы предложим другой вариант на день." },
    { when: "После", title: "Ваш отзыв помогает другим", text: "Если что-то пошло не так, пишите нам в тот же чат. Отзыв на Google Maps помогает следующим гостям выбрать спокойно. Рақмет!" },
  ],
  image: { src: "/social/beach-family.webp", alt: "Семья гостей GoVietStay на пляже", width: 1400, height: 1050 },
};

/* ---------- 6. Founder (facts already published on the /ru and /it hubs) ---------- */
export const kazakhstanFounder: FounderStory = {
  image: { src: "/social/founder.webp", alt: "Дэвид Чан, основатель GoVietStay, в Хойане", width: 520, height: 960 },
  name: "David Tran (Trần Trọng Thắng)",
  role: "Основатель GoVietStay · Дананг",
  eyebrow: "КТО СТОИТ ЗА GOVIETSTAY",
  title: "За сайтом стоят люди, которых можно найти в Дананге",
  paragraphs: [
    "Меня зовут Дэвид. Больше 15 лет я работаю в гостеприимстве и туризме во Вьетнаме, в том числе в MGM Grand, Nikko, InterContinental и Novaland. В 2024 году я основал GoVietStay: видел, как часто гостям из других стран трудно с языком, оплатой, дорогой и неожиданными изменениями.",
    "Наш принцип простой: сначала человек, потом бизнес. Мы честно отвечаем, помогаем и только если нужно, организуем поездку. Если что-то пошло не так, вы знаете, кому написать.",
  ],
  facts: [
    { value: "15+", label: "лет в гостеприимстве" },
    { value: "2024", label: "основан GoVietStay" },
    { value: "Дананг", label: "наша база" },
  ],
  links: [
    { href: kazakhstanSocialUrl, label: "Официальные каналы и реальные гости" },
    { href: kazakhstanGoogleMaps, label: "GoVietStay на Google Maps", external: true },
  ],
};

/** Real GoVietStay photos only. Alt text never states guest nationality. */
export const kazakhstanGuestGallery = [
  { src: "/happy-travelers/Russian Banahill.jpg", alt: "Группа гостей на Золотом мосту в Бана Хиллс, баннер на казахском языке" },
  { src: "/tour/cham-island/guest-on-island.jpg", alt: "Гости GoVietStay на Чамских островах" },
  { src: "/tour/hoi-an-coconut-forest/gallery/basket-boat-guests.webp", alt: "Гости GoVietStay в корзинной лодке, Хойан" },
  { src: "/happy-travelers/Russian Phu Quoc.jpg", alt: "Гости GoVietStay на Фукуоке" },
  { src: "/happy-travelers/02462467f09771c928865.jpg", alt: "Гости GoVietStay во время поездки" },
  { src: "/social/group-old-town.webp", alt: "Гости GoVietStay в старом городе" },
];

/* ---------- 7. Per-page native advice (new, unique per URL; no prices, no unverified facts) ---------- */
export type KazakhstanExtras = { tip: string; prepare: string[]; askTitle: string };

const SEA = ["Крем от солнца и головной убор", "Сменная одежда и полотенце в сумку", "Лёгкий перекус и вода для детей"];
const CITY = ["Удобная обувь для долгой ходьбы", "Головной убор и вода", "Лёгкая кофта: в помещениях и на высоте прохладнее"];
const FAMILY = ["Возраст детей и привычный режим дня", "Любимый перекус и вода", "Коляска или переноска, если нужна"];
const TRANSFER = ["Номер рейса и время прилёта", "Название отеля и адрес", "Количество чемоданов и детских кресел"];
const PLAN = ["Даты поездки и название отеля", "Сколько человек и возраст детей", "Что хочется и чего точно не хочется"];

const tips: Record<string, { tip: string; prepare: string[] }> = {
  "danang-tours-russian": { tip: "Не ставьте две большие поездки подряд. Первый день оставьте на отдых, а Бана Хиллс или Хюэ назначьте на второй–третий.", prepare: CITY },
  "ba-na-hills-golden-bridge": { tip: "Золотой мост и канатная дорога самые людные места парка: приятнее приехать к открытию, а в жаркий полдень уйти в тень. Наверху прохладнее, чем у моря.", prepare: CITY },
  "cham-island-tour": { tip: "Выход в море зависит от погоды и волнения. Если день не получится, предложим перенос или другую программу, а не оставим вас без плана.", prepare: SEA },
  "hoi-an-coconut-forest": { tip: "Спокойная программа на вторую половину дня. Хорошо подходит после утреннего отдыха и для тех, кто не любит ранние подъёмы.", prepare: SEA },
  "hoi-an-memories-show": { tip: "Шоу вечернее и на открытом воздухе, погода может повлиять. Дату и время уточняем при бронировании, а возвращение в отель обсудим сразу.", prepare: ["Лёгкая кофта на вечер", "Средство от комаров", ...FAMILY.slice(0, 1)] },
  "hue-from-danang": { tip: "Хюэ это длинный день с дорогой. С маленькими детьми и старшими родителями обсудите private и число остановок, лучше не добавлять сверху ещё один пункт.", prepare: CITY },
  "son-tra-marble-mountains": { tip: "В Мраморных горах много лестниц и пещер. Если едут родители с ограниченной подвижностью, заранее скажите, какие участки лучше пропустить.", prepare: CITY },
  "private-tours-danang": { tip: "Напишите, чего вы НЕ хотите: список «не хочу» помогает не меньше, чем «хочу», и сразу убирает лишнее из маршрута.", prepare: PLAN },
  "family-tours-danang": { tip: "Скажите возраст детей и когда у них обычно дневной сон. Программу строим вокруг пауз, а не пытаемся уместить детей в готовый маршрут.", prepare: FAMILY },
  "danang-airport-transfer": { tip: "Пришлите номер рейса и отель заранее: встреча привязывается к реальному времени прилёта. Багаж и детские кресла лучше указать сразу.", prepare: TRANSFER },
  "phu-quoc-tours-russian": { tip: "Сначала выясните, где ваш отель: север, юг или район Зыонг Донг. От этого зависит, откуда вас забирают и сколько времени уйдёт на дорогу.", prepare: SEA },
  "phu-quoc-island-discovery": { tip: "Такая программа подходит для первого дня после смены часового пояса: без спешки и без долгих переездов между пунктами.", prepare: SEA },
  "phu-quoc-north-snorkeling": { tip: "Уточните, что выдают на борту (маска, жилет), и возьмите крем и сменную одежду. Север острова дальше от аэропорта, учитывайте дорогу.", prepare: SEA },
  "phu-quoc-sunset-boat": { tip: "Закат зависит от погоды: если облачно, программа остаётся, но красок может быть меньше. Не планируйте на этот вечер поздних дел.", prepare: ["Лёгкая кофта на воде", "Телефон в водозащитном чехле", ...FAMILY.slice(0, 1)] },
  "phu-quoc-squid-fishing": { tip: "Улов не гарантируется: это приключение, а не охота за результатом. Если едут дети, спросите про возрастные ограничения при бронировании.", prepare: ["Лёгкая кофта на воде", "Средство от комаров", ...FAMILY.slice(0, 1)] },
  "phu-quoc-three-islands": { tip: "Хорошая первая большая программа: спокойный темп, снорклинг и обед. Русский гид и дрон отдельно не включены, это подтверждается заранее.", prepare: SEA },
  "phu-quoc-four-islands-hon-thom": { tip: "Целый день на воде и на канатной дороге: возьмите детям лёгкий завтрак и головные уборы. Состав билетов подтверждаем по росту и возрасту.", prepare: SEA },
  "phu-quoc-hon-thom-kiss-show": { tip: "Ужин оплачивается отдельно, а время шоу зависит от даты. Проверьте расписание при бронировании и договоритесь о возвращении в отель.", prepare: ["Лёгкая кофта на вечер", "Документы для билетов, если попросят", ...FAMILY.slice(0, 1)] },
  "phu-quoc-private-sailing": { tip: "Парусный маршрут для компании, которая хочет сама задавать остановки и время. Русский гид подтверждается отдельно.", prepare: SEA },
  "phu-quoc-nemo-yacht": { tip: "Детский тариф зависит от даты, поэтому сразу укажите возраст детей. Так мы быстрее подтвердим состав группы.", prepare: SEA },
  "vietnam-from-kazakhstan": { tip: "Сначала решите, чего вы ждёте от отпуска: моря или города с поездками. Остальное, включая маршрут и экскурсии, подстраивается уже под это.", prepare: PLAN },
  "danang-from-almaty": { tip: "После долгого перелёта в день прилёта оставьте только трансфер и отдых. Экскурсии лучше начинать со второго дня.", prepare: TRANSFER },
  "danang-from-astana": { tip: "Закладывайте время на паспортный контроль, дорогу и заселение. Крупную программу назначайте на другой день, когда вы отдохнёте.", prepare: TRANSFER },
  "phu-quoc-from-almaty": { tip: "Пришлите название отеля до вылета: район на острове определяет дорогу от аэропорта и то, где удобнее садиться на лодку.", prepare: TRANSFER },
  "phu-quoc-from-astana": { tip: "Сначала район resort, потом экскурсии. Так вы заранее увидите, сколько времени занимает дорога до пирса или канатной дороги.", prepare: TRANSFER },
  "vietnam-visa-free-kazakhstan": { tip: "Условия въезда могут меняться. Официальные ссылки приведены ниже на этой странице, перед вылетом проверьте их ещё раз.", prepare: ["Загранпаспорт с достаточным сроком действия", "Билеты в обе стороны и бронь отеля", "Страховка и копии документов в телефоне"] },
  "danang-first-time-kazakhstan": { tip: "В первый вечер хватит прогулки у моря и ужина рядом с отелем. Силы лучше сохранить на второй день.", prepare: CITY },
  "vietnam-with-kids-kazakhstan": { tip: "Для детей важнее ритм, чем число мест. Одна главная точка в день и время на отдых в отеле почти всегда работают лучше насыщенной программы.", prepare: FAMILY },
  "halal-vietnam-danang-phu-quoc": { tip: "Мы не называем место «халяль», если не можем это проверить. Лучше заранее уточнить состав блюд и спросить про рыбу, овощи и вегетарианское меню.", prepare: ["Список продуктов, которые вы не едите", "Вопросы к ресторану и отелю заранее", "Сообщите нам заранее, если нужна помощь с выбором"] },
  "danang-or-phu-quoc": { tip: "Если сомневаетесь, посмотрите на сезон и состав семьи. Для моря и покоя чаще выбирают Фукуок, для города и поездок Дананг.", prepare: PLAN },
};

export function getKazakhstanExtras(p: KazakhstanSeoPage): KazakhstanExtras {
  const t = tips[p.slug];
  if (!t) throw new Error(`Kazakhstan extras missing for ${p.slug}`);
  const askTitle = p.type === "transfer" || p.type === "arrival" ? "Что прислать, чтобы мы подтвердили встречу" : p.type === "guide" ? "Что подготовить перед поездкой" : "Что взять с собой и что сообщить заранее";
  return { tip: t.tip, prepare: t.prepare, askTitle };
}

/** Group the 30 satellites for the hub directory keys (labels stay in the page, they are frozen headings). */
export const kazakhstanSlugs = kazakhstanSeoPages.map((p) => p.slug);
