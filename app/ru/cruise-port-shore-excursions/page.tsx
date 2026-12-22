import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import { ruShare } from "@/lib/seo/ruShare";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "../../../components/JsonLd";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "../../../components/ru/RuShell";

const BASE_URL = "https://www.govietstay.com";
const canonical = `${BASE_URL}/ru/cruise-port-shore-excursions`;
const LAST_CHECKED = "12 сентября 2026";

// Официальный план заходов судов порта Чан Мэй, проверен 12 сентября 2026.
// ETA/ETD — портовое расписание, а НЕ персональное время all aboard.
const chanMayCalls: string[][] = [
  ["14 сен 2026", "Adora Magic City", "08:00", "20:00"],
  ["22 сен 2026", "Dream", "06:00", "15:00"],
  ["13 окт 2026", "Royal Princess", "07:00", "17:00"],
  ["16 окт 2026", "Viking Venus", "06:00", "18:00"],
  ["17 окт 2026", "Dream", "08:00", "21:00"],
  ["26 окт 2026", "Navigator of the Seas", "07:00", "19:00"],
  ["03 ноя 2026", "Dream", "08:00", "21:00"],
  ["04 ноя 2026", "Viking Orion", "08:00", "18:30"],
  ["17 ноя 2026", "Celebrity Millennium", "07:00", "18:00"],
  ["18 ноя 2026", "Spectrum of the Seas", "07:00", "19:00"],
  ["25 ноя 2026", "Adora Flora City", "08:00", "20:00"],
  ["05 дек 2026", "Diamond Princess", "07:00", "17:00"],
  ["07 дек 2026", "Adora Flora City", "07:00", "20:00"],
  ["16 дек 2026", "Diamond Princess", "07:00", "17:00"],
  ["21 дек 2026", "Sapphire Princess", "07:00", "19:00"],
  ["25 дек 2026", "Nautica", "07:00", "18:00"],
  ["26 дек 2026", "Silver Muse", "08:00", "23:00"],
  ["27 дек 2026", "Celebrity Solstice", "07:00", "18:00"],
  ["30 дек 2026", "Norwegian Jade", "07:00", "15:30"],
];

// Предварительный календарь заходов в регионе Дананга.
// Финальный причал (Тьен Са / Чан Мэй / другой разрешённый) нужно перепроверить.
const daNangRegionalCalls: string[][] = [
  ["04 ноя 2026", "Azamara Pursuit", "08:00", "20:00"],
  ["17 ноя 2026", "Star Seeker", "06:00", "23:00"],
  ["24 ноя 2026", "Seabourn Encore", "07:00", "17:00"],
  ["25 ноя 2026", "Ritz-Carlton Luminara", "08:00", "20:00"],
  ["27 ноя 2026", "Westerdam", "08:00", "18:00"],
  ["15 дек 2026", "Westerdam", "07:00", "23:00"],
  ["29 дек 2026", "Star Seeker", "06:00", "23:00"],
  ["31 дек 2026", "Seabourn Encore", "08:00", "18:00"],
  ["06 янв 2027", "Celebrity Solstice", "08:00", "20:00"],
  ["08 янв 2027", "Seabourn Encore", "08:00", "18:00"],
  ["21 янв 2027", "Celebrity Solstice", "07:00", "19:00"],
  ["24 янв 2027", "Norwegian Jade", "07:00", "15:30"],
  ["27 янв 2027", "Silver Muse", "07:00", "23:00"],
  ["30 янв 2027", "Celebrity Solstice", "08:00", "20:00"],
];

export const metadata: Metadata = ruShare("/ru/cruise-port-shore-excursions", {
  title: "Экскурсии из портов Чан Мэй и Тьен Са 2026–2027 | GoVietStay",
  description:
    "Индивидуальные экскурсии из портов Чан Мэй и Тьен Са: актуальный календарь лайнеров, встреча в порту, Хюэ, Дананг, Хойан, Бана Хиллс и безопасный возврат к судну.",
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
const CHAN_MAY_PHOTOS = [CRUISE_IMAGES.haivan, CRUISE_IMAGES.hue, CRUISE_IMAGES.hue];
const TIEN_SA_PHOTOS = [CRUISE_IMAGES.mykhe, CRUISE_IMAGES.hoian, CRUISE_IMAGES.banahills];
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
            <tr key={`${row[0]}-${row[1]}`} style={{ borderTop: "1px solid #eee4cf" }}>
              {row.map((cell, index) => <td key={`${cell}-${index}`} style={{ padding: "9px 12px", whiteSpace: "nowrap", color: "#3e4b44" }}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PlanGrid({ plans, photos }: { plans: { time: string; title: string; plan: string; note: string }[]; photos: string[] }) {
  return (
    <div className={s.grid3}>
      {plans.map((x, i) => (
        <article key={x.time} className={s.card} style={{ overflow: "hidden", padding: 0, display: "flex", flexDirection: "column" }}>
          <Image src={photos[i]} alt={x.title} width={1100} height={688} sizes="(max-width: 700px) 100vw, 380px" style={{ width: "100%", height: "auto", aspectRatio: "16/10", objectFit: "cover", display: "block" }} />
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
            <p className={s.pill}>Чан Май · Тьен Са · Центральный Вьетнам</p>
            <h1 id="cruise-title">С лайнера — <em>в настоящий Вьетнам</em></h1>
            <p className={s.lead}>Индивидуальные экскурсии в Хюэ, Дананг и Хойан. Встреча у порта, комфортный транспорт и маршрут с учётом времени возвращения на лайнер.</p>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Маршрут и цена в Telegram</a>
              <a className={s.btnWa} href={WHATSAPP_CRUISE} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />WhatsApp</a>
            </div>
            <ul className={s.assure}><li>Частные поездки, без чужой группы</li><li>Время all aboard — в приоритете</li><li>Русскоязычная поддержка по запросу</li></ul>
            <p className={s.fine} style={{ textAlign: "left" }}><Link href="/cn/cruise-port-shore-excursions" lang="zh-CN">简体中文</Link> · <Link href="/tw/cruise-port-shore-excursions" lang="zh-TW">繁體中文</Link></p>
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
              { image: CRUISE_IMAGES.hue, title: "Хюэ", detail: "Императорский город" },
              { image: CRUISE_IMAGES.hoian, title: "Хойан", detail: "Старый город" },
              { image: CRUISE_IMAGES.banahills, title: "Бана Хиллс", detail: "Золотой мост" },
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

      <section className={s.section} aria-labelledby="cruise-ports">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Круизные порты</p><h2 id="cruise-ports" className={s.orn}>Чан Май и Тьен Са</h2></div>
          <div className={s.grid2}>
            {portCards.map((p, i) => (
              <article key={p.title} className={s.card} style={{ overflow: "hidden", padding: 0 }}>
                <Image src={i === 0 ? CRUISE_IMAGES.haivan : CRUISE_IMAGES.mykhe} alt={i === 0 ? "Виды перевала Хайван недалеко от порта Чан Май" : "Побережье Дананга недалеко от порта Тьен Са"} width={1100} height={619} sizes="(max-width: 700px) 100vw, 560px" style={{ width: "100%", height: "auto", aspectRatio: "16/9", objectFit: "cover", display: "block" }} />
                <div className={s.block}>
                  <h3>{p.title}</h3>
                  <p>{p.subtitle}</p>
                  <ul className={s.check}>{p.facts.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p className={s.cond} style={{ marginTop: 12 }}>Время в пути ориентировочное и зависит от дорожных и портовых условий.</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="itineraries" className={s.sectionIvory} aria-labelledby="cruise-it">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Маршруты</p><h2 id="cruise-it" className={s.orn}>Сколько реально можно увидеть за один круизный день?</h2><p>Ниже — ориентиры. Реальное время на экскурсию начинается после выхода гостей с лайнера и прохождения портовых процедур. Мы сокращаем или расширяем маршрут под конкретную стоянку.</p></div>
          <h3 style={{ margin: "8px 0 14px" }}>Из порта Чан Май</h3>
          <PlanGrid plans={chanMayPlans} photos={CHAN_MAY_PHOTOS} />
          <h3 style={{ margin: "34px 0 14px" }}>Из порта Тьен Са</h3>
          <PlanGrid plans={tienSaPlans} photos={TIEN_SA_PHOTOS} />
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
              <h3>Чан Мэй — официальный план порта</h3>
              <p>Эти заходы пассажирских лайнеров взяты из опубликованного плана порта Чан Мэй. В таблице указаны портовые ETA/ETD, а не персональное время all aboard. Оперативные изменения возможны.</p>
              <details><summary style={{ cursor: "pointer", fontWeight: 700, color: "#1d5b43" }}>Показать расписание Чан Май</summary><ScheduleTable rows={chanMayCalls} /></details>
              <p className={s.cond} style={{ marginTop: 12 }}>Источник проверен 12 сентября 2026: официальный раздел порта Чан Мэй «Kế hoạch tàu vào cảng». Перед выходом с лайнера обязательно сверяйтесь с актуальной информацией круизной компании.</p>
              <a className={s.more} href="https://www.chanmayport.com.vn/ke-hoach-tau-vao-cang" target="_blank" rel="noreferrer">Официальный план судов порта Чан Мэй ↗</a>
            </article>
            <article className={`${s.card} ${s.block}`}>
              <h3>Дананг / Тьен Са — предварительный календарь</h3>
              <p>Эти опубликованные заходы по региону Дананга помогают заранее готовить транспорт и гидов. <strong>Они не гарантируют, что финальный причал будет именно Тьен Са.</strong> В круизных расписаниях направление часто указано как “Da Nang”, тогда как фактический причал может быть Чан Мэй, Тьен Са или другая разрешённая точка.</p>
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
              <ul className={s.check}>{["Название лайнера", "Дата захода", "Порт: Чан Май или Тьен Са", "Время прибытия", "Время all aboard", "Количество взрослых / детей", "Желаемый язык гида", "Ограничения по ходьбе"].map((x) => <li key={x}>{x}</li>)}</ul>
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
      <RuFooter />
      <RuBar source={src} whatsapp={WHATSAPP_CRUISE} />
    </main>
  );
}
