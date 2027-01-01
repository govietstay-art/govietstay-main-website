import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import { ruShare } from "@/lib/seo/ruShare";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import JsonLd from "../../../components/JsonLd";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "../../../components/ru/RuShell";

const BASE_URL = "https://www.govietstay.com";
const canonical = `${BASE_URL}/ru/cruise-port-shore-excursions`;
const LAST_CHECKED = "27 декабря 2026";

// Официальный план заходов судов порта Чан Май, проверен 12 сентября 2026.
// ETA/ETD — портовое расписание, а НЕ персональное время all aboard.
const chanMayCalls: string[][] = [
  ["26 дек 2026", "Silver Muse", "08:00", "23:00", "2026-12-26"],
  ["27 дек 2026", "Celebrity Solstice", "07:00", "18:00", "2026-12-27"],
  ["30 дек 2026", "Norwegian Jade", "07:00", "15:30", "2026-12-30"],
  ["04 янв 2027", "Adora Flora City", "08:00", "20:00", "2027-01-04"],
  ["06 янв 2027", "Celebrity Solstice", "08:00", "20:00", "2027-01-06"],
  ["18 янв 2027", "Adora Flora City", "07:00", "20:00", "2027-01-18"],
  ["21 янв 2027", "Celebrity Solstice", "07:00", "19:00", "2027-01-21"],
  ["24 янв 2027", "Norwegian Jade", "07:00", "15:30", "2027-01-24"],
  ["27 янв 2027", "Silver Muse", "07:00", "23:00", "2027-01-27"],
  ["30 янв 2027", "Celebrity Solstice", "08:00", "20:00", "2027-01-30"],
  ["31 янв 2027", "Adora Flora City", "07:00", "17:00", "2027-01-31"],
];

// Предварительный календарь заходов в регионе Дананга.
// Финальный причал (Тьен Са / Чан Май / другой разрешённый) нужно перепроверить.
const daNangRegionalCalls: string[][] = [
  ["29 дек 2026", "Star Seeker", "06:00", "23:00", "2026-12-29"],
  ["31 дек 2026", "Seabourn Encore", "08:00", "18:00", "2026-12-31"],
  ["08 янв 2027", "Seabourn Encore", "08:00", "18:00", "2027-01-08"],
];

export const metadata: Metadata = ruShare("/ru/cruise-port-shore-excursions", {
  title: "Экскурсии из портов Чан Май и Тьен Са 2026–2027 | GoVietStay",
  description:
    "Индивидуальные экскурсии из портов Чан Май и Тьен Са: актуальный календарь лайнеров, встреча в порту, Хюэ, Дананг, Хойан, Бана Хиллс и безопасный возврат к судну.",
  keywords: [
    "порт Чан Май экскурсия",
    "порт Тьен Са экскурсия",
    "круиз Дананг экскурсии",
    "Чан Май Хюэ",
    "Тьен Са Хойан",
    "экскурсии для круизных пассажиров Вьетнам",
    "русский гид Дананг круиз",
  ],
  alternates: {
    canonical,
    languages: hreflangFor(canonical, {
      en: `${BASE_URL}/en/cruise-port-shore-excursions`,
      ru: canonical,
    }),
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: canonical,
    siteName: "GoVietStay",
    title: "Экскурсии из портов Чан Май и Тьен Са",
    description:
      "Понимайте заранее, что реально успеть за время стоянки лайнера — с частным транспортом, координацией встречи и безопасным возвратом к судну.",
    images: [lightPreviewImage(`${BASE_URL}/hero-hoian-new.png`)],
  },
});

const portCards = [
  {
    title: "Порт Чан Май",
    subtitle: "Лучший выбор для Хюэ, Лангко и перевала Хайван",
    facts: [
      "Лангко: примерно 20–25 мин",
      "Хюэ: примерно 75–90 мин",
      "Дананг: примерно 75–90 мин",
      "Хойан: примерно 105–120 мин",
    ],
  },
  {
    title: "Порт Тьен Са",
    subtitle: "Лучший выбор для Дананга, Мраморных гор и Хойана",
    facts: [
      "Центр Дананга: примерно 20–30 мин",
      "Мраморные горы: примерно 35–45 мин",
      "Хойан: примерно 50–65 мин",
      "Бана Хиллс: примерно 60–75 мин",
    ],
  },
];

const chanMayPlans = [
  {
    time: "Около 5 часов на берегу",
    title: "Лангко + перевал Хайван",
    plan: "Порт → Лангко / лагуна → смотровая площадка перевала Хайван → возвращение в порт Чан Май.",
    note: "Лучший вариант при короткой стоянке. Мы не советуем пытаться включить Хюэ, если реального времени на берегу слишком мало.",
  },
  {
    time: "Около 7 часов на берегу",
    title: "Главные места Хюэ",
    plan: "Порт → Хюэ → Императорская цитадель или выбранная императорская гробница → пагода Тьен Му → местный обед, если позволяет время → порт.",
    note: "Отличный вариант для первого визита. Количество остановок зависит от времени выхода из порта и времени all aboard.",
  },
  {
    time: "Около 9 часов на берегу",
    title: "Полноценный частный день в Хюэ",
    plan: "Порт → Хюэ → Императорская цитадель → пагода Тьен Му → выбранная императорская гробница → местный обед → возвращение к лайнеру.",
    note: "Более глубокое знакомство с Хюэ без отказа от безопасного резерва времени.",
  },
];

const tienSaPlans = [
  {
    time: "Около 5 часов на берегу",
    title: "Главное в Дананге",
    plan: "Порт → Сон Тра / пагода Линь Ынг → побережье Микхе → Мраморные горы, если позволяет время → порт.",
    note: "Компактный маршрут с небольшими переездами и меньшим риском задержки.",
  },
  {
    time: "Около 7 часов на берегу",
    title: "Дананг + Хойан",
    plan: "Порт → Мраморные горы → Старый город Хойан → местный обед или кофе → возвращение в порт Тьен Са.",
    note: "Один из самых сбалансированных маршрутов для круизных пассажиров из Тьен Са.",
  },
  {
    time: "Около 9 часов на берегу",
    title: "Хойан + Кокосовый лес ИЛИ Бана Хиллс",
    plan: "Выберите один основной маршрут: Хойан + деревня Камтхань и лодки-корзины или Бана Хиллс. Мы обычно не соединяем слишком много удалённых мест в один круизный день.",
    note: "Маршрут корректируется по мобильности гостей, очередям и времени all aboard.",
  },
];

const faq = [
  {
    q: "Можно ли встретить нас прямо у лайнера?",
    a: "Если доступ внутрь порта разрешён, мы заранее координируем данные автомобиля и пассажиров для разрешённой зоны встречи. Точная точка встречи зависит от лайнера, причала и правил безопасности порта, поэтому мы подтверждаем её перед прибытием, а не обещаем заранее фиксированное место.",
  },
  {
    q: "Какой запас времени вы оставляете для возвращения к судну?",
    a: "Мы строим программу от времени all aboard, а не только от официального времени отправления лайнера. В маршрут закладывается практический резерв, который может быть увеличен из-за трафика, погоды, большого количества круизных пассажиров или портовых процедур.",
  },
  {
    q: "Можно ли изменить маршрут под нас?",
    a: "Да. Пришлите название лайнера, дату, порт, время прибытия, all aboard, количество гостей, ограничения по ходьбе и желаемый язык гида. Мы предложим только те места, которые реально успеть посетить.",
  },
  {
    q: "Есть ли русскоязычный гид?",
    a: "Да, русскоязычного гида можно запросить заранее при наличии. Также доступны англоязычный гид и вариант только с частным автомобилем и водителем.",
  },
];


const CRUISE_IMAGES = {
  ship: "https://images.unsplash.com/photo-1658280114956-2482e46fb4d5?auto=format&fit=crop&w=1600&q=82",
  hue: "https://images.unsplash.com/photo-1765034841805-8330b54bfdb7?auto=format&fit=crop&w=1100&q=80",
  hoian: "https://images.unsplash.com/photo-1718942900735-ce42cd0b24dd?auto=format&fit=crop&w=1100&q=80",
  banahills: "https://images.unsplash.com/photo-1663684591502-93887202a863?auto=format&fit=crop&w=1100&q=80",
  haivan: "https://images.unsplash.com/photo-1700796502868-463e9b8eb52f?auto=format&fit=crop&w=1100&q=80",
  mykhe: "https://images.unsplash.com/photo-1723142282970-1fd415eec1ad?auto=format&fit=crop&w=1100&q=80",
};
const GVS = {
  hue: "/b/img/guests/hue-khai-dinh-tomb-guest.webp",
  hueVillage: "/b/img/g/hue-day-trip-from-da-nang.webp",
  hoian: "/b/img/guests/hoi-an-covered-bridge-guest.webp",
  hoianBoat: "/b/img/guests/hoi-an-lantern-boat-couple.webp",
  bana: "/b/img/guests/golden-bridge-guest-family.webp",
  danang: "/b/img/guests/da-nang-evening-walk-family.webp",
  saigonPalace: "/b/img/guests/saigon-independence-palace-guest.webp",
  saigonHall: "/b/img/guests/saigon-city-hall-guest.webp",
  saigonMuseum: "/b/img/guests/saigon-war-remnants-museum-guest.webp",
  halong: "/b/img/guests/ha-long-bay-sunset-guest.webp",
  halongView: "/b/img/guests/ha-long-bay-viewpoint-guest.webp",
};
const CHAN_MAY_PHOTOS = [CRUISE_IMAGES.haivan, GVS.hue, GVS.hueVillage];
const TIEN_SA_PHOTOS = [CRUISE_IMAGES.mykhe, GVS.hoian, GVS.bana];

type Port = { id: string; name: string; region: string; img: string; alt: string; facts: string[]; note: string; price?: string; guide: string; guideLabel: string };
const PORTS: Port[] = [
  { id: "phuoc-an", name: "Фыокан (Phuoc An)", region: "Юг · для Хошимина", img: GVS.saigonPalace, alt: "Гость у Дворца Независимости в Хошимине",
    facts: ["Хошимин: около 1,5–2 ч по дороге", "Побережье Вунгтау: около 1,5–2 ч", "Дельта Меконга или Кути: только при долгой стоянке"],
    note: "Отдельный терминал, не Фуми. Заходы лайнеров здесь идут по официальной пилотной программе на один год с 7 января 2026 года, поэтому сначала сверяем последнее уведомление вашей круизной компании.",
    guide: "https://phumy.govietstay.com/ru/phuoc-an-cruise-port", guideLabel: "Гид по порту Фыокан" },
  { id: "chan-may", name: "Чан Май", region: "Центр · для Хюэ, Лангко и Хайвана", img: GVS.hueVillage, alt: "Гостья среди сушащихся благовоний в деревне рядом с Хюэ",
    facts: ["Лангко: около 20–25 мин", "Хюэ: около 75–90 мин", "Дананг: около 75–90 мин"],
    note: "Чаще всего наши круизные гости сходят на берег именно здесь. Хюэ — для долгой стоянки; при короткой остаёмся в Лангко и на перевале Хайван.",
    price: "Частный автомобиль Чан Май — Хюэ и обратно: от 1 700 000 VND за машину на 4 места (≈ 65 USD), 7 мест — 1 800 000 VND. Чан Май — Дананг с Хойаном или Бана Хиллс: от 2 000 000 VND. Только машина и водитель; билеты, гид и питание отдельно. Цены для обычных дат; в праздники дороже.",
    guide: "/ru/kruiznye-ekskursii-chan-may-tien-sa", guideLabel: "Экскурсии из Чан Май и Тьен Са" },
  { id: "tien-sa", name: "Тьен Са", region: "Центр · для Дананга и Хойана", img: GVS.danang, alt: "Семья на вечерней прогулке в Дананге",
    facts: ["Центр Дананга: около 20–30 мин", "Мраморные горы: около 35–45 мин", "Хойан: около 50–65 мин"],
    note: "Порт рядом с городом: даже при короткой стоянке остаётся время на прогулку.",
    guide: "https://phumy.govietstay.com/ru/tien-sa-port-shore-excursions", guideLabel: "Гид по порту Тьен Са" },
  { id: "ha-long", name: "Халонг", region: "Север · для бухты Халонг", img: GVS.halong, alt: "Закат над бухтой Халонг, лодки среди известняковых островов",
    facts: ["Прогулочная лодка — с отдельного причала", "Пещеры: много ступенек, по желанию", "Ханой — только при долгой стоянке"],
    note: "Причал лайнера и причал прогулочной лодки — разные точки встречи. Подтверждаем обе и заранее готовим наземный вариант, если бухту закроют из-за погоды.",
    guide: "https://phumy.govietstay.com/ru/halong-international-cruise-port", guideLabel: "Гид по порту Халонг" },
  { id: "phu-my", name: "Фуми (Phu My)", region: "Юг · район Кайметь", img: GVS.saigonHall, alt: "Гостья у здания мэрии в Хошимине",
    facts: ["Хошимин: около 80 км, 1,5–2 ч", "Вунгтау: около 30–40 км, 45–60 мин", "На Хошимин нужно от 8 часов на берегу"],
    note: "Это не то же место встречи, что Фыокан. Проверьте точное название порта в круизном планере и пришлите его нам. Заходы лайнеров к причалам Каймеп — Тхивай идут по временному официальному разрешению, последнее известное — до 30 июня 2026 года, поэтому сначала сверяем последнее уведомление круизной компании.",
    guide: "https://phumy.govietstay.com/ru/shore-excursions", guideLabel: "Гид по Фуми и Фыокан" },
];

type Plan = { time: string; title: string; plan: string; note: string };
const phuocAnPlans: Plan[] = [
  { time: "Около 5 часов на берегу", title: "Короткая стоянка: рядом с портом", plan: "Порт → одно место поблизости, согласованное под ваш причал: кофе или местный рынок → порт.", note: "Для Хошимина или Вунгтау этого мало, если учесть дорогу и резерв на возвращение." },
  { time: "Около 8 часов на берегу", title: "Хошимин или побережье Вунгтау", plan: "Порт → один район Хошимина (Дворец Независимости или Музей войны, Центральный почтамт, кофе и обед) → порт. Или один район побережья Вунгтау с обедом из морепродуктов.", note: "При обычной 8-часовой стоянке — только один район. Часы работы уточняем под вашу дату." },
  { time: "Около 10–11 часов на берегу", title: "Дельта Меконга или Кути", plan: "Порт → Митхо и Бенче: лодка и фруктовый сад, или тоннели Кути в Бендыок → порт.", note: "Такого времени хватает не на каждой стоянке. Если день сокращается, убираем остановку, а не резерв на возвращение." },
];
const phuMyPlans: Plan[] = [
  { time: "Около 5–6 часов на берегу", title: "Вунгтау или побережье рядом", plan: "Порт → Вунгтау: один район побережья, например Фронт-Бич или мыс Нгинь Фонг, кофе или обед из морепродуктов → порт.", note: "Лучший выбор, когда стоянка слишком коротка для города." },
  { time: "Около 8 часов на берегу", title: "Хошимин, один район", plan: "Порт → один главный музей, Центральный почтамт и короткая прогулка рядом, местный обед или кофе → порт.", note: "На дорогу туда и обратно уходит около 3–4 часов, и мы оставляем не меньше 1,5 часа резерва на возвращение." },
  { time: "Долгая стоянка", title: "Спросите под ваш лайнер", plan: "Пришлите лайнер, дату и время all aboard. Подскажем, что лучше подходит: более длинный день в городе или спокойный день на побережье.", note: "Мы не считаем, что на каждой стоянке хватит времени на дельту Меконга или Кути." },
];
const haLongPlans: Plan[] = [
  { time: "Около 5 часов на берегу", title: "Частная лодка по бухте, короткий маршрут", plan: "Точка встречи → переезд к причалу прогулочных лодок, если нужно → короткий маршрут среди островов → причал → лайнер.", note: "Считаем переезд, регистрацию и возвращение до того, как подтвердить время лодки." },
  { time: "Около 7 часов на берегу", title: "Лодка с пещерой или смотровой площадкой", plan: "Причал → более длинный маршрут с одной пещерой или смотровой площадкой, обед на борту по желанию → причал → лайнер.", note: "Сообщите об ограничениях по ходьбе: на лодках, трапах и в пещерах есть ступеньки." },
  { time: "Долгая стоянка или ночёвка", title: "Ханой, один район", plan: "Точка встречи → Ханой → один район: Старый квартал или комплекс мавзолея Хо Ши Мина → обратно к лайнеру.", note: "Только если дорога в обе стороны и резерв на возвращение укладываются во время. Время разворота назначаем заранее." },
];
const WHATSAPP_CRUISE = "https://wa.me/84937762607?text=" + encodeURIComponent("Здравствуйте, GoVietStay! Интересует экскурсия с круизного лайнера. Название лайнера: __  Дата: __  Порт: __  Количество гостей: __  Время all aboard: __");

function ScheduleTable({ rows }: { rows: string[][] }) {
  return (
    <div style={{ overflowX: "auto", marginTop: 12, borderRadius: 14, border: "1px solid rgba(176,141,75,.28)", background: "#fff" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, textAlign: "left" }}>
        <thead style={{ background: "#f6efe0" }}>
          <tr>{["Дата", "Лайнер", "ETA порта", "ETD порта"].map((h) => <th key={h} style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row[0]}-${row[1]}`} data-d={row[4]} style={{ borderTop: "1px solid #eee4cf" }}>
              {row.slice(0, 4).map((cell, index) => <td key={`${cell}-${index}`} style={{ padding: "9px 12px", whiteSpace: "nowrap", color: "#3e4b44" }}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PlanGrid({ plans, photos = [] }: { plans: { time: string; title: string; plan: string; note: string }[]; photos?: string[] }) {
  return (
    <div className={s.grid3}>
      {plans.map((x, i) => (
        <article key={x.time} className={s.card} style={{ overflow: "hidden", padding: 0, display: "flex", flexDirection: "column" }}>
          {photos[i] ? <Image src={photos[i]} alt={x.title} width={1100} height={688} sizes="(max-width: 700px) 100vw, 380px" style={{ width: "100%", height: "auto", aspectRatio: "16/10", objectFit: "cover", display: "block" }} /> : null}
          <div className={s.block} style={{ flex: 1 }}>
            <p className={s.cond}>{x.time}</p>
            <h3>{x.title}</h3>
            <p>{x.plan}</p>
            <details><summary style={{ cursor: "pointer", fontWeight: 700, color: "#1d5b43" }}>Что важно знать</summary><p style={{ marginTop: 8 }}>{x.note}</p></details>
            <a className={s.more} href={WHATSAPP_CRUISE} {...ruExt}>Уточнить стоимость →</a>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Page() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Экскурсии из портов Чан Май и Тьен Са",
        url: canonical,
        inLanguage: "ru",
        provider: { "@id": `${BASE_URL}/#organization` },
        areaServed: ["Hue", "Da Nang", "Hoi An", "Chan May Port", "Tien Sa Port"],
        serviceType: "Индивидуальные береговые экскурсии и координация встречи в порту",
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
  const src = "cruise";

  return (
    <main className={s.page} lang="ru">
      <JsonLd data={graph} />
      <RuHeader source={src} />
      <section className={s.hero} aria-labelledby="cruise-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">Круизные экскурсии</span></nav>
            <p className={s.pill}>Фыокан · Чан Май · Тьен Са · Халонг · Фуми</p>
            <h1 id="cruise-title">С лайнера — <em>в настоящий Вьетнам</em></h1>
            <p className={s.lead}>Частные береговые экскурсии для семей, пар и небольших групп: Хюэ, Дананг и Хойан, Хошимин и Вунгтау, бухта Халонг. Встреча в вашем порту, свой автомобиль и маршрут, рассчитанный от времени all aboard.</p>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Маршрут и цена в Telegram</a>
              <a className={s.btnWa} href={WHATSAPP_CRUISE} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />WhatsApp</a>
            </div>
            <ul className={s.assure}><li>Свой автомобиль, без чужой группы</li><li>Встреча в вашем фактическом порту</li><li>Время all aboard — в приоритете</li><li>Русскоязычный гид по запросу</li></ul>
            <p className={s.fine} style={{ textAlign: "left" }}><Link href="/en/cruise-port-shore-excursions" lang="en">English</Link> · <Link href="/cn/cruise-port-shore-excursions" lang="zh-CN">简体中文</Link> · <Link href="/tw/cruise-port-shore-excursions" lang="zh-TW">繁體中文</Link></p>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src="/social/van-ride-2.webp" alt="Гости GoVietStay в комфортном микроавтобусе во время экскурсии" width={1400} height={1050} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="cruise-places">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>За один день можно увидеть так много</p><h2 id="cruise-places" className={s.orn}>Ваше путешествие только начинается на берегу</h2></div>
          <div className={s.grid3}>
            {[
              { image: GVS.hue, title: "Хюэ", detail: "Гробница Кхайдинь" },
              { image: GVS.hoianBoat, title: "Хойан", detail: "Лодка с фонариками вечером" },
              { image: GVS.saigonMuseum, title: "Хошимин", detail: "Из портов Фыокан и Фуми" },
              { image: GVS.halongView, title: "Халонг", detail: "Бухта с высоты" },
            ].map((place) => (
              <a href="#itineraries" key={place.title} className={s.card} style={{ overflow: "hidden", padding: 0 }}>
                <Image src={place.image} alt={place.detail} width={1100} height={825} sizes="(max-width: 700px) 100vw, 380px" style={{ width: "100%", height: "auto", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
                <div className={s.block} style={{ padding: "14px 18px" }}><b>{place.title}</b><p style={{ margin: 0 }}>{place.detail}</p></div>
              </a>
            ))}
          </div>
          <p className={s.notice}><strong>Важно для круизных пассажиров:</strong> мы считаем программу от времени <strong>all aboard</strong>, а не только от времени отправления лайнера. Доступ автомобиля внутрь порта и точная точка встречи зависят от лайнера, причала и разрешения службы безопасности.</p>
        </div>
      </section>

      <section className={s.section} aria-labelledby="cruise-ports" id="ports">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Пять портов, одна местная команда</p><h2 id="cruise-ports" className={s.orn}>Выберите свой порт</h2><p>Начните с порта, который указан в вашем круизном планере. Время в пути ориентировочное и зависит от дороги, погоды и выхода из порта.</p></div>
          <div className={s.grid3}>
            {PORTS.map((p) => (
              <article key={p.id} id={`port-${p.id}`} className={s.card} style={{ overflow: "hidden", padding: 0, display: "flex", flexDirection: "column" }}>
                <Image src={p.img} alt={p.alt} width={800} height={600} sizes="(max-width: 700px) 100vw, 380px" style={{ width: "100%", height: "auto", aspectRatio: "16/10", objectFit: "cover", display: "block" }} />
                <div className={s.block} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                  <p className={s.cond}>{p.region}</p>
                  <h3>{p.name}</h3>
                  <ul className={s.check}>{p.facts.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p style={{ fontSize: 14, background: "#f6efe0", borderRadius: 12, padding: "10px 12px", margin: "6px 0 0" }}>{p.price ? <>{p.price} <a href="/#cars">Все цены на автомобили (англ.)</a></> : <><strong>Цена по запросу</strong> — одна письменная сумма под ваш лайнер до любой оплаты.</>}</p>
                  <p className={s.cond}>{p.note}</p>
                  <p style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: "8px 16px" }}><a className={s.more} href={`#plan-${p.id}`}>Маршруты →</a><a className={s.more} href={p.guide}>{p.guideLabel} →</a></p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="itineraries" className={s.sectionIvory} aria-labelledby="cruise-it">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Маршруты</p><h2 id="cruise-it" className={s.orn}>Сколько реально можно увидеть за один круизный день?</h2><p>Ниже — ориентиры. Реальное время на экскурсию начинается после выхода гостей с лайнера и прохождения портовых процедур. Мы сокращаем или расширяем маршрут под конкретную стоянку.</p></div>
          <h3 id="plan-chan-may" style={{ margin: "8px 0 14px" }}>Из порта Чан Май</h3>
          <PlanGrid plans={chanMayPlans} photos={CHAN_MAY_PHOTOS} />
          <h3 id="plan-tien-sa" style={{ margin: "34px 0 14px" }}>Из порта Тьен Са</h3>
          <PlanGrid plans={tienSaPlans} photos={TIEN_SA_PHOTOS} />
          <h3 id="plan-phuoc-an" style={{ margin: "34px 0 14px" }}>Из порта Фыокан (для Хошимина)</h3>
          <PlanGrid plans={phuocAnPlans} />
          <p className={s.cond} style={{ marginTop: 10 }}>Фыокан и Фуми — разные порты. Круизные компании и агенты называют их по-разному, поэтому сверяйте название в своём планере. Маршруты и время в пути подробно — в <a href="https://phumy.govietstay.com/ru/phuoc-an-cruise-port">гиде по порту Фыокан</a>.</p>
          <h3 id="plan-ha-long" style={{ margin: "34px 0 14px" }}>Из порта Халонг</h3>
          <PlanGrid plans={haLongPlans} />
          <p className={s.cond} style={{ marginTop: 10 }}>Выход лодок в бухту могут отменить из-за погоды; наземный вариант согласуем заранее.</p>
          <h3 id="plan-phu-my" style={{ margin: "34px 0 14px" }}>Из порта Фуми (район Кайметь)</h3>
          <PlanGrid plans={phuMyPlans} />
        </div>
      </section>

      <section className={s.section} aria-labelledby="cruise-private">
        <div className={s.wrap}>
          <div className={s.grid2}>
            <article className={`${s.card} ${s.block}`}>
              <p className={s.eyebrow}>Почему частная экскурсия</p>
              <h2 id="cruise-private">Ваша группа, ваш темп, часы вашего лайнера</h2>
              <ul className={s.check}>{["Одна машина или микроавтобус для вашей семьи, пары или небольшой группы, а не автобус с незнакомыми людьми.", "Встречаем в той точке, которую порт разрешает для вашего лайнера; подтверждаем заранее.", "Маршрут строим назад от времени all aboard и не сокращаем резерв на возвращение.", "Местный контакт в WhatsApp весь день, если очередь, дождь или пробки меняют план.", "Водитель — не лицензированный гид. Если нужен гид, подтверждаем русско- или англоязычного на вашу дату."].map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
            <article className={`${s.card} ${s.block}`}>
              <h2>Как считается цена</h2>
              <ul className={s.check}>{["До любой оплаты присылаем одну письменную сумму под ваш лайнер.", "Машина или микроавтобус — за группу; билеты, лодки и питание — отдельно, за человека, где это применимо.", "Гид, доступ в порт и переработка указываются отдельными строками.", "Предоплату 30% просим только после подтверждения маршрута и цены."].map((x) => <li key={x}>{x}</li>)}</ul>
              <p className={s.cond} style={{ marginTop: 12 }}>В праздничные дни цена выше или рассчитывается отдельно — это указываем в расчёте.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="cruise-steps">
        <div className={s.wrap}>
          <div className={s.stepsGrid}>
            <div className={s.head}><p className={s.eyebrow}>Всё просто</p><h2 id="cruise-steps" className={s.orn}>От лайнера до ярких впечатлений — три шага</h2></div>
            <ol className={s.steps}>
              <li className={s.card}><b>1</b><span><strong>Напишите название лайнера.</strong> Сообщите дату захода, число гостей и время all aboard.</span></li>
              <li className={s.card}><b>2</b><span><strong>Получите понятный маршрут.</strong> Подскажем реальную точку встречи и подходящий вариант транспорта.</span></li>
              <li className={s.card}><b>3</b><span><strong>Наслаждайтесь поездкой.</strong> Поможем спланировать день и возвращение к лайнеру с запасом времени.</span></li>
            </ol>
          </div>
        </div>
      </section>

      <section id="schedule" className={s.sectionIvory} aria-labelledby="cruise-sched">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Расписание — сверяйте с круизной компанией</p><h2 id="cruise-sched" className={s.orn}>Планируемые заходы круизных лайнеров</h2><p>Источник проверен: {LAST_CHECKED}</p></div>
          <div className={s.grid2}>
            <article className={`${s.card} ${s.block}`}>
              <h3>Чан Май — официальный план порта</h3>
              <p>Эти заходы пассажирских лайнеров взяты из опубликованного плана порта Чан Май. В таблице указаны портовые ETA/ETD, а не персональное время all aboard. Оперативные изменения возможны.</p>
              <details><summary style={{ cursor: "pointer", fontWeight: 700, color: "#1d5b43" }}>Показать расписание Чан Май</summary><ScheduleTable rows={chanMayCalls} /></details>
              <p className={s.cond} style={{ marginTop: 12 }}>Источник проверен 27 декабря 2026: официальный раздел порта Чан Май «Kế hoạch tàu vào cảng». Перед выходом с лайнера обязательно сверяйтесь с актуальной информацией круизной компании.</p>
              <a className={s.more} href="https://www.chanmayport.com.vn/ke-hoach-tau-vao-cang" target="_blank" rel="noreferrer">Официальный план судов порта Чан Май ↗</a>
            </article>
            <article className={`${s.card} ${s.block}`}>
              <h3>Дананг / Тьен Са — предварительный календарь</h3>
              <p>Эти опубликованные заходы по региону Дананга помогают заранее готовить транспорт и гидов. <strong>Они не гарантируют, что финальный причал будет именно Тьен Са.</strong> В круизных расписаниях направление часто указано как “Da Nang”, тогда как фактический причал может быть Чан Май, Тьен Са или другая разрешённая точка.</p>
              <details><summary style={{ cursor: "pointer", fontWeight: 700, color: "#1d5b43" }}>Показать расписание Дананга</summary><ScheduleTable rows={daNangRegionalCalls} /></details>
              <p className={s.cond} style={{ marginTop: 12 }}>Предварительные данные перепроверяются по публичным круизным календарям. Финальный порт, разрешение на въезд и точку встречи GoVietStay уточняет под конкретный лайнер.</p>
              <a className={s.more} href="https://danangport.com/dich-vu-khach-hang/?lang=en" target="_blank" rel="noreferrer">Cảng Đà Nẵng / Da Nang Port ↗</a>
              <a className={s.more} href="https://www.cruisetimetables.com/da-nang-vietnam-cruise-ship-schedule.html" target="_blank" rel="noreferrer">Публичный календарь круизов Дананга ↗</a>
            </article>
          </div>
          <p className={s.notice}><strong>Нельзя рассчитывать маршрут только по ETD.</strong> Время all aboard обычно раньше отправления. GoVietStay строит программу назад от вашего официального all aboard и оставляет практический запас на возвращение.</p>
        </div>
      </section>

      <section className={s.section} aria-labelledby="cruise-send">
        <div className={s.wrap}>
          <div className={s.grid2}>
            <article className={`${s.card} ${s.block}`}>
              <h2 id="cruise-send">Что прислать нам для точного маршрута</h2>
              <ul className={s.check}>{["Название лайнера", "Дата захода", "Порт: Фыокан, Чан Май, Тьен Са, Халонг или Фуми — как указано в круизном планере", "Время прибытия", "Время all aboard", "Количество взрослых / детей", "Желаемый язык гида", "Ограничения по ходьбе"].map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
            <article className={`${s.card} ${s.block}`}>
              <h2>Наше правило круизного дня</h2>
              <p>Лучше убрать одну достопримечательность, чем рисковать возвращением. Мы строим маршрут назад от времени all aboard и оставляем практический резерв на дорогу и портовые процедуры.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="cruise-who">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Реальная местная координация</p><h2 id="cruise-who" className={s.orn}>Кто организует ваш день с лайнера?</h2><p>GoVietStay — туристическая служба во Вьетнаме, которая координирует индивидуальные экскурсии, трансферы и локальную помощь в Центральном Вьетнаме. Наш координационный офис в Дананге: <strong>Room 106, Vicoland Building, 01 Le Thanh Nghi, Hoa Cuong Ward, Da Nang, Vietnam</strong>.</p></div>
          <div className={s.facts} style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
            <div className={s.fact}><small>Офис</small><b>07:30–22:00 ежедневно</b></div>
            <div className={s.fact}><small>WhatsApp</small><b>+84 937 762 607</b></div>
            <div className={s.fact}><small>Email</small><b>govietstay@gmail.com</b></div>
            <div className={s.fact}><small>Сайт</small><b>www.govietstay.com</b></div>
          </div>
          <p className={s.fine}>Офис в Дананге — это координационный офис GoVietStay, а не круизный терминал. Точную точку встречи в порту мы подтверждаем отдельно под ваш лайнер.</p>
        </div>
      </section>

      <section className={s.section} aria-labelledby="cruise-faq">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Вопросы</p><h2 id="cruise-faq" className={s.orn}>Частые вопросы круизных пассажиров</h2></div>
          <div className={s.faq}>{faq.map((item, i) => <details key={item.q} open={i === 0}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
          <p className={s.fine}>Фотографии природы и достопримечательностей предоставлены авторами на Unsplash и используются как иллюстрации (<a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">лицензия Unsplash</a>). Это не подтверждение захода конкретного лайнера.</p>
        </div>
      </section>

      <section className={s.final} aria-labelledby="cruise-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>Быстрый расчёт</p>
          <h2 id="cruise-cta" className={s.orn}>Пришлите расписание лайнера — мы скажем, что действительно можно успеть</h2>
          <p>Не обязательно сначала выбирать экскурсию. Отправьте данные захода в порт, и мы предложим безопасный и реалистичный маршрут.</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <a className={s.btnWa} href={WHATSAPP_CRUISE} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />WhatsApp</a>
          </div>
        </div>
      </section>
      <Script id="ru-cruise-past" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: "(function(){var t=new Date().toISOString().slice(0,10);document.querySelectorAll('#schedule tr[data-d]').forEach(function(r){if(r.getAttribute('data-d')<t)r.remove()})})();" }} />
      <RuFooter />
      <RuBar source={src} whatsapp={WHATSAPP_CRUISE} />
    </main>
  );
}
