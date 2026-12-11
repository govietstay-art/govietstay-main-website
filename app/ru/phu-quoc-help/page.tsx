import {lightPreviewImage} from "../../../lib/seo/previewImage";
﻿import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "../../../components/JsonLd";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "../../../components/ru/RuShell";

const BASE_URL = "https://www.govietstay.com";
const canonical = `${BASE_URL}/ru/phu-quoc-help`;
const WHATSAPP_NUMBER = "84937762607";
const whatsappText =
  "Здравствуйте! Я уже на Фукуоке. Отель: ___. Сколько дней на острове / даты: ___. Нас: ___. Дети (возраст): ___. Подскажите, пожалуйста, что удобно посмотреть из нашего района.";
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

export const metadata: Metadata = {
  title: "Фукуок на русском: бесплатная местная помощь и полезный гид",
  description:
    "Уже на Фукуоке? Бесплатный русскоязычный гид GoVietStay: районы острова, погода, транспорт, деньги, отдых с детьми, 3 или 4 острова, экстренные контакты и местная помощь.",
  keywords: [
    "Фукуок на русском",
    "что посмотреть на Фукуоке",
    "куда поехать на Фукуоке",
    "Фукуок с детьми",
    "3 острова Фукуок",
    "4 острова Фукуок",
    "трансфер аэропорт Фукуок",
    "русский гид Фукуок",
    "помощь туристам Фукуок",
    "погода Фукуок",
  ],
  alternates: {
    canonical,
    languages: { ru: canonical },
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: canonical,
    siteName: "GoVietStay",
    title: "Фукуок на русском — местная помощь без лишней продажи",
    description:
      "Практический гид для тех, кто уже на Фукуоке: что посмотреть, как передвигаться, чем платить, куда ехать с детьми и что делать в экстренной ситуации.",
    images: [
      {
        url: lightPreviewImage(`${BASE_URL}/phu-quoc/ru-cluster/hero-sunset.png`),
        alt: "Фукуок, Вьетнам — полезный гид GoVietStay на русском языке",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Фукуок на русском — бесплатная местная помощь",
    description:
      "Полезный гид GoVietStay для туристов на Фукуоке: районы, транспорт, деньги, погода, дети и экстренные контакты.",
    images: [lightPreviewImage(`${BASE_URL}/phu-quoc/ru-cluster/hero-sunset.png`)],
  },
};

const quickHelp = [
  {
    icon: "📍",
    title: "Что посмотреть рядом с вашим отелем",
    text: "Напишите район или название отеля. Подскажем, что логично объединить в один день, чтобы не ездить через весь остров туда-обратно.",
  },
  {
    icon: "🌦️",
    title: "Куда ехать с учётом погоды",
    text: "На Фукуоке важен не только прогноз дождя, но и ветер и состояние моря. Для морской прогулки лучше перепроверять условия ближе к дате.",
  },
  {
    icon: "🚕",
    title: "Такси, трансфер или машина",
    text: "Поможем понять, когда достаточно Grab, Xanh SM или Maxim, а когда удобнее заранее заказать автомобиль — особенно с детьми и багажом.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Маршрут с детьми",
    text: "Не будем советовать пять локаций за один день. Возраст ребёнка, жара, сон и расстояния на острове важнее количества галочек в программе.",
  },
  {
    icon: "🏝️",
    title: "3 острова или 4 острова",
    text: "Сравним не название тура, а реальный маршрут: сколько времени на воде, где снорклинг, есть ли канатная дорога, обед и трансфер.",
  },
  {
    icon: "💵",
    title: "Деньги и бытовые вопросы",
    text: "Подскажем, где обычно удобнее менять валюту, почему стоит иметь наличные VND и на какие способы оплаты не лучше рассчитывать как на единственные.",
  },
];

const zones = [
  {
    title: "Север острова",
    label: "Grand World · VinWonders · Safari",
    text: "Если вы живёте на севере, логично посвятить день северным локациям. Ехать утром на юг, а вечером возвращаться в Grand World — это много дороги и мало отдыха.",
    tip: "С ребёнком чаще лучше выбрать Safari + спокойный вечер или VinWonders как отдельный насыщенный день, а не пытаться вместить всё сразу.",
  },
  {
    title: "Центр и западное побережье",
    label: "Duong Dong · Long Beach",
    text: "Удобная база для рынка, ресторанов, повседневных поездок и выездов как на север, так и на юг. Вечер можно оставить для Duong Dong или заката, не превращая его в отдельную экскурсию.",
    tip: "Если вы только прилетели, первый день лучше оставить лёгким: заселиться, поменять часть денег, купить SIM/eSIM и спокойно разобраться с островом.",
  },
  {
    title: "Юг острова",
    label: "An Thoi · Sunset Town · Khem · Bai Sao",
    text: "Юг удобно объединять по географии: пляж, Sunset Town, канатная дорога Hon Thom или морская программа из архипелага An Thoi — в зависимости от погоды и вашего темпа.",
    tip: "Не ставьте морскую прогулку и длинную наземную программу в один день только ради экономии времени. После катера большинству людей приятнее оставить вечер свободным.",
  },
];

const sources = [
  {
    label: "КД МИД России — информация по Вьетнаму",
    href: "https://www.kdmid.ru/docs/vietnam/information-about-the-country/",
    text: "Экстренные номера, медицинская страховка, деньги, связь и общая информация для российских граждан.",
  },
  {
    label: "КД МИД России — консульские учреждения во Вьетнаме",
    href: "https://www.kdmid.ru/docs/vietnam/russian-consular-offices/",
    text: "Актуальные контакты Посольства и Генконсульств РФ, включая экстренные телефоны.",
  },
  {
    label: "АТОР — что посмотреть на Фукуоке кроме пляжа",
    href: "https://www.atorus.ru/article/otkryvaem-fukuok-po-novomu-chto-posmotret-za-predelami-plyazha-64401",
    text: "Практический обзор острова: север, юг, парки, канатная дорога и морские маршруты.",
  },
  {
    label: "Фукуок 24 — с чего начать на острове",
    href: "https://phuquoc24.ru/fukuok-s-chego-nachat/",
    text: "Русскоязычная локальная база по районам, пляжам, транспорту, деньгам, медицине и быту.",
  },
  {
    label: "Фукуок 24 — транспорт",
    href: "https://phuquoc24.ru/kak-peredvigatsja-na-fukuoke/",
    text: "Grab, Xanh SM, Maxim, аренда и практические способы передвижения по острову.",
  },
  {
    label: "Фукуок 24 — погода и сезоны",
    href: "https://phuquoc24.ru/info/pogoda-na-fukuoke/",
    text: "Актуальные материалы по дождям, морю и сезонности; раздел регулярно обновляется.",
  },
];

const faq = [
  {
    question: "Можно ли действительно получить совет бесплатно?",
    answer:
      "Да. Напишите название отеля, сколько дней вы будете на Фукуоке, состав семьи и что вам интересно. Мы подскажем логичный план без обязательства покупать экскурсию. Если позже понадобится трансфер, билет, экскурсия или частная поездка, мы также можем это организовать.",
  },
  {
    question: "Что лучше: 3 острова или 4 острова на Фукуоке?",
    answer:
      "Смотрите не на цифру, а на фактическую программу. У разных операторов названия могут означать разные остановки. Для семьи с маленькими детьми или тех, кто не любит долгий день на воде, более короткая программа часто комфортнее. Перед оплатой уточните точки снорклинга, длительность, обед, трансфер, канатную дорогу и правила изменения маршрута из-за моря.",
  },
  {
    question: "Можно ли ездить по Фукуоку без экскурсии?",
    answer:
      "Да. Многие пляжи, Duong Dong, ночной рынок и часть городских локаций удобно посещать самостоятельно. Организованный формат полезнее там, где важны логистика, катер, билеты, длинные переезды, русскоязычное объяснение или поездка большой семьёй.",
  },
  {
    question: "Есть ли на Фукуоке Grab?",
    answer:
      "Да. На острове используют Grab, а также Xanh SM и Maxim. Доступность машины и время ожидания зависят от района и времени суток. Для аэропорта, раннего выезда, большой семьи или большого багажа заранее заказанный трансфер может быть спокойнее.",
  },
  {
    question: "Что делать, если заболел на Фукуоке?",
    answer:
      "Если ситуация не угрожает жизни, сначала свяжитесь со своей страховой и следуйте её инструкции: самостоятельное обращение в клинику иногда влияет на возмещение. При угрозе жизни действуйте сразу. Общий номер скорой помощи во Вьетнаме — 115.",
  },
  {
    question: "Можно ли попросить русскоговорящего гида?",
    answer:
      "Да, но лучше запрашивать заранее. Наличие русскоговорящего гида зависит от даты и маршрута. Если гид не нужен, GoVietStay всё равно может вести переписку и поддержку на русском языке до и во время поездки.",
  },
];

export default function PhuQuocHelpPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "GoVietStay на русском",
            item: `${BASE_URL}/ru`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Фукуок — местная помощь",
            item: canonical,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: "Фукуок на русском: бесплатная местная помощь и полезный гид",
        description:
          "Практический русскоязычный гид для туристов, которые уже находятся на Фукуоке.",
        inLanguage: "ru",
        dateModified: "2026-09-09",
        about: { "@type": "Place", name: "Phu Quoc, Vietnam" },
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  const src = "pq_help";
  return (
    <main className={s.page} lang="ru">
      <JsonLd data={graph} />
      <RuHeader source={src} />
      <section className={s.hero} aria-labelledby="pqh-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span><Link href="/ru/phu-quoc">Фукуок</Link><span aria-hidden="true">/</span><span aria-current="page">Местная помощь</span></nav>
            <p className={s.pill}>Бесплатная местная помощь · Фукуок</p>
            <h1 id="pqh-title">Уже на Фукуоке? Сначала разберёмся, потом решим, нужно ли что-то бронировать.</h1>
            <p className={s.lead}>Напишите название отеля, сколько дней вы будете на острове и с кем путешествуете. Мы бесплатно подскажем, что удобно именно из вашего района, где не стоит терять время и что лучше оставить на другой день.</p>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Спросить в Telegram</a>
              <a className={s.btnWa} href={whatsappUrl} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
            </div>
            <ul className={s.assure}><li>Совет бесплатный</li><li>Не нужно выбирать тур заранее</li><li>Отель · даты · сколько человек · возраст детей</li></ul>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src="/phu-quoc/ru-cluster/hero-sunset.png" alt="Закат на Фукуоке — местная помощь GoVietStay на русском" width={1734} height={907} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-label="Быстрая помощь на Фукуоке">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Чем поможем</p><h2 className={s.orn}>Быстрая помощь, пока вы на острове</h2></div>
          <div className={s.grid3}>
            {quickHelp.map((item) => (
              <article key={item.title} className={`${s.card} ${s.block}`}><h3>{item.title}</h3><p>{item.text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="first" className={s.section} aria-labelledby="pqh-first">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Если вы впервые на Фукуоке</p><h2 id="pqh-first" className={s.orn}>Не пытайтесь посмотреть весь остров за один день</h2></div>
          <div className={`${s.card} ${s.block}`}>
            <p>Фукуок выглядит компактно на карте, но север, центр и юг — это разные туристические зоны. Самая частая ошибка первого дня — собрать Safari, пляж на юге, канатную дорогу и вечерний Grand World в один маршрут. Технически многое возможно, но отдых превращается в дорогу.</p>
            <p>Лучше отталкиваться от вашего отеля. Сначала соберите локации в одной части острова, а морской день оставьте отдельным. Такой план обычно дешевле по транспорту и заметно спокойнее.</p>
          </div>
          <div className={s.grid3} style={{ marginTop: 16 }}>
            {zones.map((zone) => (
              <article key={zone.title} className={`${s.card} ${s.block}`}>
                <p className={s.cond}>{zone.label}</p>
                <h3>{zone.title}</h3>
                <p>{zone.text}</p>
                <p className={s.warn}>Наш совет: {zone.tip}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-label="Погода, транспорт, деньги, связь">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Практично</p><h2 className={s.orn}>Погода, транспорт, деньги и связь</h2></div>
          <div className={s.grid2}>
            <article className={`${s.card} ${s.block}`}>
              <p className={s.cond}>Погода и море</p>
              <h3>Не планируйте морской день только по значку «дождь»</h3>
              <p>С июня по сентябрь погода на Фукуоке менее предсказуема; сентябрь всё ещё относится к дождливому периоду. Октябрь — переходный месяц, а в ноябре условия обычно становятся стабильнее. Но даже в высокий сезон состояние моря может меняться.</p>
              <p>Для катера и снорклинга важны ветер, волна и решение оператора/местных служб, а не только вероятность осадков в приложении. Если море выглядит сомнительно, лучше перепроверить программу ближе к выезду, чем заранее строить весь отпуск вокруг одного дня.</p>
            </article>
            <article className={`${s.card} ${s.block}`}>
              <p className={s.cond}>Транспорт</p>
              <h3>Grab есть, но это не единственный вариант</h3>
              <p>На Фукуоке используют Grab, Xanh SM и Maxim. Для коротких поездок это часто самый простой вариант. На север также ходят автобусы VinBus, поэтому из некоторых районов можно заметно сэкономить на дороге.</p>
              <p>С багажом, маленькими детьми, ранним выездом или маршрутом из нескольких точек заранее согласованный автомобиль часто удобнее: вы знаете время подачи и не собираете поездку заново после каждой остановки.</p>
            </article>
            <article className={`${s.card} ${s.block}`}>
              <p className={s.cond}>Деньги</p>
              <h3>Держите часть бюджета в донгах</h3>
              <p>Официальная валюта — вьетнамский донг (VND). Карты принимают в отелях и многих туристических местах, но небольшие кафе, рынки и локальные услуги по-прежнему удобнее оплачивать наличными.</p>
              <p>КД МИД России отдельно предупреждает, что оплата картами российских банков и снятие наличных могут быть затруднены. Поэтому не стройте поездку вокруг одной карты: разумнее иметь запас наличных и заранее понимать, чем вы будете платить.</p>
            </article>
            <article className={`${s.card} ${s.block}`}>
              <p className={s.cond}>Связь</p>
              <h3>Интернет лучше решить до первой поездки из аэропорта</h3>
              <p>Местная SIM или eSIM упрощает всё: такси, карты, переводчик, связь с отелем и страховой. КД МИД России также рекомендует по прибытии приобрести SIM-карту местного оператора.</p>
              <p>Если прилетаете поздно и не хотите разбираться с приложениями в аэропорту, заранее сохраните адрес отеля и контакт трансфера в телефоне — желательно офлайн.</p>
              <Link className={s.more} href="/ru/free-vietnam-esim">Бесплатная eSIM для первой поездки →</Link>
            </article>
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="pqh-islands">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>3 острова или 4 острова?</p><h2 id="pqh-islands" className={s.orn}>Цифра в названии тура почти ничего не говорит о качестве дня</h2><p>У разных операторов «3 острова» и «4 острова» могут означать разные остановки и разную длительность. Перед оплатой задайте шесть вопросов — и сравнение станет намного понятнее.</p></div>
          <ol className={s.steps} style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
            {[
              "Сколько реального времени мы проведём на катере?",
              "Сколько будет остановок для снорклинга и сколько времени на каждой?",
              "Входит ли канатная дорога Hon Thom или она оплачивается отдельно?",
              "Что именно входит в обед и напитки?",
              "Откуда забирают и есть ли доплата за наш район/отель?",
              "Что происходит с маршрутом, если море или ветер меняются?",
            ].map((item, i) => (
              <li key={item} className={s.card}><b>{i + 1}</b><span>{item}</span></li>
            ))}
          </ol>
          <p className={s.notice}>Если вы едете с маленькими детьми, не любите долгий день на воде или быстро укачивает — более короткая программа часто лучше. Если цель именно снорклинг и острова, наоборот, смотрите на время в море и точки остановок, а не на красивое название пакета.</p>
        </div>
      </section>

      <section className={s.sectionIvory} aria-label="Фукуок с детьми и самостоятельно">
        <div className={s.wrap}>
          <div className={s.grid2}>
            <article className={`${s.card} ${s.block}`}>
              <p className={s.cond}>Фукуок с детьми</p>
              <h3>Один главный план на день — обычно достаточно</h3>
              <p>Safari, VinWonders, пляж, катер и Sunset Town по отдельности могут быть отличными идеями. Проблема начинается, когда их пытаются соединить в один день. С ребёнком полезнее выбрать одну главную активность и оставить запас времени на еду, сон и дорогу.</p>
              <p>Напишите возраст ребёнка и район отеля — мы предложим спокойную последовательность, а не программу «успеть всё».</p>
            </article>
            <article className={`${s.card} ${s.block}`}>
              <p className={s.cond}>Что можно посмотреть самостоятельно</p>
              <h3>Не всё на Фукуоке требует экскурсии</h3>
              <ul className={s.check}>
                {[
                  "Duong Dong и вечерний рынок — удобно оставить на свободный вечер.",
                  "Long Beach и многие пляжные точки можно посещать самостоятельно.",
                  "Grand World можно совместить с другими северными локациями без отдельной обзорной экскурсии.",
                  "Bai Sao или Khem удобно включить в южный день, если погода и дорога подходят.",
                  "Организация особенно полезна для морских маршрутов, большого количества билетов, частной машины или русскоязычного сопровождения.",
                ].map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="emergency" className={s.section} aria-labelledby="pqh-sos">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Сохраните в телефон</p><h2 id="pqh-sos" className={s.orn}>Экстренные номера во Вьетнаме</h2></div>
          <div className={s.facts} style={{ gridTemplateColumns: "repeat(3,minmax(0,1fr))" }}>
            <div className={s.fact}><small>Полиция</small><b>113</b></div>
            <div className={s.fact}><small>Пожарная</small><b>114</b></div>
            <div className={s.fact}><small>Скорая</small><b>115</b></div>
          </div>
          <div className={`${s.card} ${s.block}`} style={{ marginTop: 16 }}>
            <p>Если ситуация не угрожает жизни, сначала свяжитесь со страховой по номеру в полисе и уточните, в какую клинику ехать. Официальная памятка КД МИД России предупреждает, что самостоятельное обращение иногда может повлиять на оплату расходов страховой компанией.</p>
            <p>Экстренный телефон Генерального консульства РФ в Хошимине: <strong>+84 903 084 588</strong>. Этот номер предназначен именно для чрезвычайных ситуаций российских граждан, а не для обычных консульских консультаций.</p>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="pqh-org">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Если всё-таки нужна организация</p><h2 id="pqh-org" className={s.orn}>Сначала совет. Бронирование — только если оно действительно упрощает ваш день.</h2><p>GoVietStay может помочь с аэропортовым трансфером, частной машиной, морскими программами, билетами и индивидуальными поездками по Фукуоку. Но если до нужного места проще доехать самостоятельно, мы так и скажем.</p></div>
          <div className={s.related}>
            <Link className={s.card} href="/ru/tours/phu-quoc"><b>Экскурсии и цены на Фукуоке →</b><span>Острова, Хон Тхом, частные программы</span></Link>
            <Link className={s.card} href="/ru/phu-quoc/individualnye-ekskursii"><b>Индивидуальные поездки →</b><span>Своя машина и свой темп</span></Link>
            <Link className={s.card} href="/ru/phu-quoc/transport"><b>Транспорт на Фукуоке →</b><span>Grab, VinBus, трансфер</span></Link>
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="pqh-src">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Источники и проверка информации</p><h2 id="pqh-src">Откуда эти данные</h2><p>Практические факты сверены по русскоязычным источникам, которыми пользуются путешественники, и по официальным материалам Консульского департамента МИД России. Погода, транспорт и локальные условия меняются — проверяйте актуальную ситуацию на дату поездки.</p></div>
          <div className={s.grid2}>
            {sources.map((source) => (
              <a key={source.href} href={source.href} {...ruExt} className={`${s.card} ${s.block}`}><b>{source.label} ↗</b><p style={{ marginTop: 8 }}>{source.text}</p></a>
            ))}
          </div>
          <p className={s.fine}>Обновлено: 9 сентября 2026 года.</p>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="pqh-faq">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Вопросы</p><h2 id="pqh-faq" className={s.orn}>Частые вопросы о Фукуоке</h2></div>
          <div className={s.faq}>{faq.map((item, i) => <details key={item.question} open={i === 0}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
        </div>
      </section>

      <section className={s.final} aria-labelledby="pqh-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · местная поддержка на русском</p>
          <h2 id="pqh-cta" className={s.orn}>Напишите отель и количество дней — начнём с бесплатного плана</h2>
          <p>Не нужно заранее знать названия экскурсий. Скажите, где вы живёте, кто с вами и что вам нравится — мы поможем собрать нормальный маршрут по Фукуоку на русском языке.</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <a className={s.btnWa} href={whatsappUrl} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
          </div>
        </div>
      </section>
      <RuFooter />
      <RuBar source={src} whatsapp={whatsappUrl} />
    </main>
  );
}
