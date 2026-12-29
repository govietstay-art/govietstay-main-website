import { hreflangFor } from "../../lib/seo/hreflangClusters";
import { ruShare } from "@/lib/seo/ruShare";
import { PRE_ARRIVAL } from "../../lib/russia/knowledge";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SOCIAL_ICON_PATHS } from "../../lib/socialHubIcons";
import { RU_CONTACT, ruTelegram } from "../../lib/russia/channels";
import RuCatalogDisclosure from "./RuCatalogDisclosure";
import styles from "./RussianHome.module.css";

// /ru home, 2027 design (Russia & CIS master order, Phase 01).
// Rollback: the previous home is still exported as the default of
// ./RussianHomeClient (RussianPage); render it here to restore the old page.

const BASE = "https://www.govietstay.com";
const CANONICAL = `${BASE}/ru`;
const UPDATED = "2026-12-12";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const TITLE = "Экскурсии и трансферы во Вьетнаме — помощь на русском | GoVietStay";
const DESCRIPTION =
  "Дананг, Хойан, Хюэ и Фукуок. Подскажем, куда поехать, организуем встречу в аэропорту и заранее сообщим, сколько стоит поездка и что входит в цену.";

export const metadata: Metadata = ruShare("/ru", {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "экскурсии во Вьетнаме на русском",
    "Вьетнам на русском",
    "Фукуок экскурсии",
    "экскурсии в Дананге",
    "виза во Вьетнам",
    "eSIM Вьетнам",
    "трансфер Дананг",
    "индивидуальные туры Вьетнам",
    "круизные экскурсии Вьетнам",
    "Вьетнам для туристов из Казахстана",
  ],
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor(CANONICAL, { en: BASE, ru: CANONICAL, "it-IT": `${BASE}/it`, "x-default": BASE }),
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: CANONICAL,
    siteName: "GoVietStay",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", description: DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
});

const TG_HERO = ruTelegram("ru_home_hero");
const TG_ASSIST = ruTelegram("ru_home_assistant");
const TG_FINAL = ruTelegram("ru_home_final");
const TG_BAR = ruTelegram("ru_home_bar");
const TG_HELP = ruTelegram("ru_home_help");
const WA = RU_CONTACT.whatsapp;

type Icon = "telegram" | "whatsapp" | "youtube" | "instagram" | "odnoklassniki" | "dzen";
function Ico({ name, size = 20, color }: { name: Icon; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill={color ?? "currentColor"}>
      <path d={SOCIAL_ICON_PATHS[name]} />
    </svg>
  );
}

const help = [
  { tag: "До вылета", t: "Виза и въезд", d: "Сроки без визы для России и Казахстана, e-visa до 90 дней, анкета перед прилётом (PAI).", href: "/ru/visa-vietnam" },
  { tag: "Деньги", t: "Обмен и оплата", d: "Как платить на месте, где менять рубли, доллары и донги, чем оплатить наши услуги.", href: "/ru/travel-kit/money" },
  { tag: "Связь", t: "SIM и eSIM", d: "Интернет с первой минуты. Бесплатная eSIM на 7 дней — одна на группу в первой поездке.", href: "/ru/free-vietnam-esim" },
  { tag: "Трансфер", t: "Встреча и машина", d: "Аэропорт, отель, межгород. Частная машина с водителем по согласованной цене.", href: "/ru/transfer-danang" },
  { tag: "Маршрут", t: "Карта Вьетнама", d: "Выберите город, найдите пляжи и достопримечательности и сохраните их для поездки.", href: "/ru/map" },
  { tag: "Экскурсии", t: "Экскурсии и цены", d: "Готовые программы с ценами и бронированием, а также индивидуальные маршруты.", href: "#catalog" },
  { tag: "Жильё", t: "Отели и районы", d: "Подскажем район под ваш отдых: море, семья, тишина или вечерняя жизнь.", href: "/ru/phu-quoc/gde-ostanovitsya" },
  { tag: "На месте", t: "Местная помощь", d: "Подскажем, куда обратиться на месте: аптека, врач, сервис, транспорт.", href: "/ru/local-point" },
  { tag: "Круизы", t: "Береговые экскурсии", d: "Порты Чан Мэй, Тьен Са, Фу Ми, Фуок Ан и Халонг. Уточним время отправления и заложим запас на обратную дорогу.", href: "#cruise" },
  { tag: "Срочно", t: "Непредвиденная ситуация", d: "Напишите в Telegram или WhatsApp. Экстренные службы Вьетнама: 113, 114, 115.", href: TG_HELP, urgent: true },
] as const;

const destinations = [
  { img: "/taiwan/phu-quoc-aerial-720.webp", w: 720, h: 540, alt: "Белый песок и бирюзовое море Фукуока с высоты", tag: "Остров", t: "Фукуок", d: "Море, острова и закаты. 17 программ на острове, трансферы и гид по районам.", cta: "Гид по Фукуоку", href: "/ru/phu-quoc" },
  { img: "/ko/hub/golden-bridge-hands.webp", w: 900, h: 1200, alt: "Золотой мост на Бана Хиллс в Дананге", tag: "Центр", t: "Дананг", d: "Город у моря: Бана Хиллс, остров Чам, Мраморные горы. Отсюда удобно в Хойан и Хюэ.", cta: "Экскурсии в Дананге", href: "/ru/danang" },
  { img: "/ru/nha-trang-aerial-coast.webp", w: 800, h: 600, alt: "Набережная и городской пляж Нячанга с высоты", credit: "Фото: Kevin King, CC BY 2.0", tag: "Побережье", t: "Нячанг", d: "Отдыхаете в Нячанге? Готовые поездки в Дананг на 1–3 дня: VIP-автобус, встреча и экскурсии.", cta: "Поездки из Нячанга", href: "#nha-trang-packages" },
  { img: "/taiwan/mui-ne-white-dunes.webp", w: 1200, h: 803, alt: "Белые дюны Муйне на рассвете", tag: "Юг", t: "Муйне", d: "Дюны, ветер и кайтсёрфинг. Климат, дорога из Сайгона и советы для долгого отдыха.", cta: "Муйне на русском", href: "https://muine.govietstay.com/ru", external: true },
] as const;

const quickAnswers: { q: string; a: string; src?: { label: string; href: string }[]; href?: string }[] = [
  {
    q: "Нужна ли виза во Вьетнам?",
    a: "Гражданам России с обычным паспортом — до 45 дней без визы (программа действует с 15 марта 2025 по 14 марта 2028 года). Гражданам Казахстана — до 30 дней за поездку, не более 90 дней за 180 дней. Для других паспортов и более долгих поездок проверьте официальный список МИД или оформите e-visa до 90 дней на evisa.gov.vn.",
    src: [{ label: "МИД Вьетнама", href: "https://mofa.gov.vn/tin-chi-tiet/chi-tiet/viet-nam-39-s-visa-exemption-list-57163-596.html" }, { label: "evisa.gov.vn", href: "https://evisa.gov.vn/" }],
    href: "/ru/visa-vietnam",
  },
  {
    q: "Нужно ли заполнять анкету до прилёта во Вьетнам?",
    a: PRE_ARRIVAL.text,
    src: [{ label: PRE_ARRIVAL.source.label, href: PRE_ARRIVAL.source.url }],
  },
  {
    q: "Как поздороваться и что важно знать перед посещением храма?",
    a: "Скажите «Xin chào» («здравствуйте»), а в ответ на помощь — «Cảm ơn» («спасибо»). Перед входом в храм прикройте плечи и колени. Если у входа просят снять обувь, оставьте её снаружи. Говорите тихо, дайте людям пройти к алтарю и спросите разрешения, прежде чем их фотографировать.",
    href: "/ru/travel-kit/phrases",
  },
  {
    q: "Как оплатить услуги GoVietStay, если российские карты не работают?",
    a: "Если у вас только российская карта, напишите нам до бронирования. Уточним, какой способ доступен для вашего заказа. Не присылайте номер карты или коды из СМС. Банковский перевод через VietQR, Wise или Revolut — без комиссии GoVietStay. Если для вашего заказа доступны PayPal или карта, комиссия до 4,4% показывается до оплаты. Для обычных экскурсий — предоплата 30%, остальное позже. Если оплата не проходит, напишите нам: предложим другой способ, а не отменим бронь.",
    href: "/ru/payment-policy",
  },
  {
    q: "Где менять деньги?",
    a: "Надёжнее всего в банках и официальных обменных пунктах, получая чек. Доллары США меняют везде; рубли — не везде и по менее выгодному курсу. Не меняйте деньги у случайных людей на улице.",
    href: "/ru/travel-kit/money",
  },
  {
    q: "Что делать, если что-то пошло не так?",
    a: "Напишите в Telegram или WhatsApp GoVietStay — мы во Вьетнаме и подскажем, куда обратиться. Экстренные службы: 113 — полиция, 114 — пожарные и спасатели, 115 — скорая помощь.",
  },
  {
    q: "Обязательно ли покупать у вас тур?",
    a: "Нет. Спрашивать можно бесплатно, а Вьетнам легко исследовать самостоятельно. Мы помогаем советом, а экскурсию, машину или гида бронируете только если это действительно нужно.",
  },
];

const topics = [
  { t: "Виза по гражданству", d: "Россия, Казахстан, e-visa", href: "/ru/visa-vietnam" },
  { t: "Деньги и оплата", d: "Наличные, карты, обмен", href: "/ru/travel-kit/money" },
  { t: "SIM, eSIM и интернет", d: "Связь с первой минуты", href: "/ru/travel-kit/esim" },
  { t: "Прилёт и первый день", d: "Аэропорт, такси, отель", href: "/ru/travel-kit/arrival" },
  { t: "Погода по месяцам", d: "Когда ехать и куда", href: "/ru/travel-kit/weather" },
  { t: "Безопасность", d: "Как избежать обмана", href: "/ru/travel-kit/safety" },
  { t: "С детьми", d: "Фукуок для семьи", href: "/ru/phu-quoc/s-detmi" },
  { t: "Долгий отдых", d: "Зимовка в Муйне", href: "https://muine.govietstay.com/ru/long-stay", external: true },
  { t: "Перелёт из Москвы", d: "Фукуок: прямые рейсы", href: "/ru/phu-quoc/from-moscow" },
  { t: "Из Алматы и Ташкента", d: "Как добраться", href: "/ru/phu-quoc/from-almaty" },
  { t: "Транспорт", d: "Такси, Grab, машина", href: "/ru/phu-quoc/transport" },
  { t: "Актуально сейчас", d: "Погода, море, острова", href: "/ru/aktualno" },
  { t: "Перелёт из Минска", d: "Фукуок: рейсы и время", href: "/ru/phu-quoc/from-minsk" },
  { t: "Казахстан: виза", d: "Без визы до 30 дней", href: "/kz/vietnam-visa-free-kazakhstan" },
  { t: "Хойан за один день", d: "Что посмотреть", href: "/ru/hoi-an" },
  { t: "Бана Хиллс в дождь", d: "Работает ли канатка", href: "/ru/aktualno/bana-hills-in-rain" },
] as const;

const personal = [
  { n: "01", t: "Частные экскурсии", d: "Свой гид и машина, старт тогда, когда удобно вам." },
  { n: "02", t: "Семьи с детьми", d: "Короткие переезды, паузы, детские места в машине." },
  { n: "03", t: "Старшее поколение", d: "Меньше ходьбы и лестниц, больше комфорта." },
  { n: "04", t: "Гибкий маршрут", d: "Меняем порядок дней по погоде и самочувствию." },
  { n: "05", t: "Трансферы", d: "Аэропорт, межгород, порт — частная машина." },
  { n: "06", t: "Местные впечатления", d: "Рыбалка, рынки, кухня, деревни без толп." },
  { n: "07", t: "Долгое пребывание", d: "Район, жильё, быт и связь на месяц и дольше." },
  { n: "08", t: "Медовый месяц", d: "Спокойный ритм и особые моменты вдвоём." },
] as const;

const ports = [
  { t: "Чан Мэй и Тьен Са", d: "Хюэ, Хойан, Дананг", href: "/ru/cruise-port-shore-excursions" },
  { t: "Фу Ми", d: "Сайгон, Вунгтау", href: "https://phumy.govietstay.com/ru", external: true },
  { t: "Фуок Ан", d: "Новый порт у Вунгтау", href: "https://phumy.govietstay.com/ru/phuoc-an-cruise-port", external: true },
  { t: "Халонг", d: "Международный круизный порт", href: "https://phumy.govietstay.com/ru/halong-international-cruise-port", external: true },
] as const;

const reviews = [
  { name: "Гость GoVietStay", quote: "Искренняя благодарность, особенно Анне и Дэвиду, которые всё очень понятно объяснили. Они уделили нам время от всего сердца, как родным.", tour: "Бана Хиллс · Золотой мост", img: "/tour/ba-na-hills/reviews/russian-family-google.png" },
  { name: "Dariga Baitleuova", quote: "Прекрасный незабываемый отдых, Хойан. Спасибо Анне и Дэвиду! За вкусный ужин — не ожидали. Это было вау! Всем предлагаю!", tour: "Хойан · Бана Хиллс", img: "/tour/ba-na-hills/reviews/dariga-google.png" },
] as const;

const gallery = [
  { img: "/social/airport-welcome.webp", alt: "Встреча группы гостей в аэропорту Дананга", cap: "Встреча в аэропорту" },
  { img: "/social/boat-trip.webp", alt: "Гости в спасательных жилетах на катере", cap: "Морская прогулка" },
  { img: "/social/private-transfer.webp", alt: "Гости у микроавтобуса перед поездкой", cap: "Частный трансфер" },
  { img: "/social/local-help.webp", alt: "Команда GoVietStay помогает гостю на улице вечером", cap: "Помощь на месте" },
  { img: "/b/img/g/guest-phu-quoc-vinwonders-gate-family-640w.webp", alt: "Семья гостей GoVietStay у входа в VinWonders на Фукуоке", cap: "VinWonders, Фукуок" },
  { img: "/b/img/g/guest-ha-long-kayak-cliffs-640w.webp", alt: "Гости на каяках между скалами в бухте Халонг", cap: "Каяки в бухте Халонг" },
  { img: "/b/img/g/guest-phu-quoc-hon-thom-cable-car-640w.webp", alt: "Гостья GoVietStay в кабине канатной дороги над морем на Фукуоке", cap: "Канатная дорога, Фукуок" },
  { img: "/b/img/g/guest-hoi-an-hoai-river-sunset-couple-640w.webp", alt: "Пара гостей GoVietStay на закате у реки Хоай в Хойане", cap: "Закат в Хойане" },
] as const;

const faqs = [
  { q: "Что подготовить перед поездкой во Вьетнам?", a: "Паспорт со сроком действия не менее 6 месяцев, проверка визовых условий по вашему гражданству, страховка, немного долларов наличными и интернет (eSIM). Проверьте, доступна ли анкета PAI для вашего аэропорта." },
  { q: "Какими способами можно оплатить?", a: "Банковский перевод через VietQR, Wise или Revolut — без комиссии GoVietStay. PayPal или карта — если доступны для вашего заказа, с комиссией до 4,4%, которую мы показываем заранее. Оплата — только по официальной ссылке GoVietStay." },
  { q: "Какую предоплату нужно внести?", a: "Для обычных экскурсий — 30% от суммы, остальное позже. Если внести предоплату сложно, напишите нам: исключения возможны, но только после личного подтверждения Дэвида и письменно. Отели, перелёты и круизы — по условиям поставщика." },
  { q: "Можно ли отменить экскурсию?", a: "Однодневные экскурсии: бесплатно — за 24 часа и раньше, 50% — за 12–24 часа, 100% — менее чем за 12 часов или при неявке. Если выход в море отменён из-за погоды, предложим другую дату или замену." },
  { q: "Что выбрать: Фукуок, Нячанг, Муйне или Дананг?", a: "Фукуок — для пляжного отдыха и островов. Дананг — море плюс насыщенные экскурсии: Хойан, Хюэ, Бана Хиллс. Нячанг — большой курорт с городской жизнью. Муйне — тихий ветреный берег для кайта и долгой зимовки. Учитывайте сезон: в центре страны дожди чаще с сентября по декабрь." },
  { q: "Помогаете ли вы самостоятельным путешественникам?", a: "Да. Вы можете путешествовать сами и обращаться к нам с вопросами: маршрут, транспорт, район для жилья, что делать в дождь. Консультация бесплатная, бронировать у нас ничего не обязательно." },
  { q: "Как получить бесплатную eSIM?", a: "Подарок для групп, которые впервые путешествуют во Вьетнам: одна eSIM на группу, 7 дней, 5 ГБ интернета в день. Напишите нам до прилёта дату, город и модель телефона — мы проверим поддержку eSIM и подтвердим наличие. Отзыв в Google для получения подарка не нужен." },
  { q: "Будет ли русскоговорящий гид?", a: "Переписка и поддержка — на русском. Русскоговорящий гид доступен на части маршрутов и по запросу; если его нет, мы заранее скажем об этом и предложим вариант с англоязычным гидом и нашей поддержкой на русском." },
  { q: "Как вы помогаете круизным туристам?", a: "Мы встречаем у порта, планируем программу под время стоянки и закладываем запас на дорогу. Возврат на лайнер вовремя — главный приоритет, поэтому программа может быть короче, но спокойнее." },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "ru",
      dateModified: UPDATED,
      isPartOf: { "@id": `${BASE}/#website` },
      about: { "@id": `${BASE}/#organization` },
      breadcrumb: { "@id": `${CANONICAL}#breadcrumb` },
      primaryImageOfPage: `${BASE}/ru/phu-quoc-island-bay.webp`,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoVietStay", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "Вьетнам на русском", item: CANONICAL },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${CANONICAL}#destinations`,
      name: "Куда поехать во Вьетнаме",
      itemListElement: [
        ["Фукуок", `${BASE}/ru/phu-quoc`],
        ["Дананг", `${BASE}/ru/danang`],
        ["Хойан", `${BASE}/ru/hoi-an`],
        ["Хюэ", `${BASE}/ru/hue`],
        ["Муйне", "https://muine.govietstay.com/ru"],
        ["Хошимин", "https://saigon.govietstay.com/ru"],
      ].map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, url })),
    },
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL}#faq`,
      inLanguage: "ru",
      mainEntity: [...quickAnswers, ...faqs].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

function Out({ href, external, className, children }: { href: string; external?: boolean; className?: string; children: React.ReactNode }) {
  if (external || href.startsWith("http")) return <a href={href} className={className} {...ext}>{children}</a>;
  if (href.startsWith("#")) return <a href={href} className={className}>{children}</a>;
  return <Link href={href} className={className}>{children}</Link>;
}

export default function RussianHome() {
  return (
    <main className={styles.page} lang="ru" data-ru-home-2027="">
      <a className={styles.skip} href="#help">Перейти к содержанию</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/ru" prefetch={false} className={styles.brand}>
            <Image src="/taiwan/logo-96.webp" alt="" width={40} height={40} />
            <span><b>GoVietStay</b><small>TRUSTED LOCAL SUPPORT</small></span>
          </Link>
          <nav aria-label="Разделы страницы">
            <a href="#help">Помощь</a>
            <a href="#destinations">Куда поехать</a>
            <a href="#knowledge">Вьетнам без забот</a>
            <a href="#catalog">Экскурсии и цены</a>
            <a href="#about">О нас</a>
          </nav>
          <div className={styles.lang} aria-label="Язык">
            <Link href="/" prefetch={false} hrefLang="en" lang="en">EN</Link>
            <span aria-current="page">RU</span>
          </div>
          <a className={`${styles.btnTg} ${styles.headerTg}`} href={TG_HERO} {...ext}><Ico name="telegram" size={16} />Telegram</a>
          <a className={styles.headerTgIcon} href={ruTelegram("ru_home_header")} aria-label="Написать в Telegram" {...ext}><Ico name="telegram" size={20} /></a>
        </div>
      </header>

      {/* 01 Hero */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroInner}>
          <div>
            <p className={styles.heroEyebrow}>Помощь на русском</p>
            <h1 id="hero-title">Экскурсии и трансферы <em>во Вьетнаме</em></h1>
            <p className={styles.heroSub}>Дананг, Хойан, Хюэ и Фукуок</p>
            <p className={styles.heroLead}>
              Хотите увидеть Хойан при свете фонарей или провести день на островах у Фукуока? Напишите, где вы остановитесь и на какие даты планируете поездку. Мы предложим маршрут и рассчитаем стоимость.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.btnTg} href={TG_HERO} {...ext}><Ico name="telegram" size={22} />Спросить в Telegram</a>
              <a className={styles.btnGhost} href="#catalog">Экскурсии и цены</a>
            </div>
            <ul className={styles.heroAssure}>
              <li>Можно просто задать вопрос — это бесплатно</li>
              <li>До оплаты пришлём цену и список включённых услуг</li>
              <li>По запросу проверим, свободен ли русскоязычный гид</li>
            </ul>
            <p className={styles.heroAlt}>Удобнее WhatsApp? <a href={WA} {...ext}>Напишите нам в WhatsApp</a></p>
          </div>
          <div className={styles.heroVisual}>
            <Image className={styles.heroImg} src="/ru/phu-quoc-island-bay.webp" alt="Остров, белый пляж и бирюзовое море на юге Фукуока" width={1800} height={1344} priority sizes="(max-width: 640px) 28vw, (max-width: 1000px) calc(100vw - 60px), (max-width: 1200px) 43vw, 520px" quality={75} />
            <figure className={styles.heroCard}>
              <img src="/social/airport-welcome.webp" alt="Команда GoVietStay встречает гостей в аэропорту" width={1280} height={761} loading="lazy" />
              <figcaption><b>Встречаем в аэропорту</b>Реальные гости GoVietStay</figcaption>
            </figure>
            <p className={styles.heroTag}>Фукуок · Дананг · Хойан · Хюэ</p>
          </div>
        </div>
      </section>

      {/* 02 Trust bar */}
      <section className={styles.trustBar} aria-label="Почему нам доверяют">
        <ul>
          <li><b>Отзывы в Google</b><span>Оригиналы — <a href={RU_CONTACT.googleReviews} {...ext}>в Google Maps ↗</a></span></li>
          <li><b>Живые люди на месте</b><span>Команда в Дананге, основатель — Дэвид Тран</span></li>
          <li><b>Прозрачные цены</b><span>Итоговая сумма и условия — до оплаты</span></li>
          <li><b>Под вас</b><span>Темп, возраст, здоровье и интересы семьи</span></li>
          <li><b>Реальные истории</b><span>Фото гостей, а не стоковые картинки</span></li>
        </ul>
      </section>

      {/* 03 Help */}
      <section className={styles.section} id="help" aria-labelledby="help-title">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>С чего начать</p>
            <h2 id="help-title">Чем мы можем вам помочь?</h2>
            <p>Выберите вопрос — откроется ответ или способ связи. Покупать тур для этого не нужно.</p>
          </div>
          <div className={styles.helpGrid}>
            {help.map((h) => (
              <Out key={h.t} href={h.href} className={`${styles.help} ${"urgent" in h ? styles.helpUrgent : ""}`}>
                <small>{h.tag}</small>
                <h3>{h.t}</h3>
                <p>{h.d}</p>
                <span>{"urgent" in h ? "Написать сейчас →" : "Открыть →"}</span>
              </Out>
            ))}
          </div>
        </div>
      </section>

      {/* 04 Destinations */}
      <section className={styles.sectionIvory} id="destinations" aria-labelledby="dest-title">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>Направления</p>
            <h2 id="dest-title">Куда поехать во Вьетнаме?</h2>
            <p>Начните с типа отдыха: острова и пляж, город у моря с экскурсиями или тихий берег на всю зиму.</p>
          </div>
          <nav aria-label="Планирование поездки" className={styles.tripLinks}>
            <Link href="/ru/map" prefetch={false}>Открыть карту</Link>
            <Link href="/ru/discover" prefetch={false}>Сравнить экскурсии</Link>
            <Link href="/ru/favorites" prefetch={false}>Избранное на этом устройстве</Link>
          </nav>
          <div className={styles.destGrid}>
            {destinations.map((d) => (
              <Out key={d.t} href={d.href} external={"external" in d} className={styles.dest}>
                <span className={styles.destMedia}>
                  <Image fetchPriority="low" src={d.img} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 700px) 80vw, 320px" quality={70} />
                  {"credit" in d ? <small className={styles.credit}>{d.credit}</small> : null}
                </span>
                <div>
                  <small>{d.tag}</small>
                  <h3>{d.t}</h3>
                  <p>{d.d}</p>
                  <b>{d.cta} →</b>
                </div>
              </Out>
            ))}
          </div>
          <div className={styles.moreDest}>
            <div>
              <h3>Также во Вьетнаме</h3>
              <ul>
                <li><Link href="/ru/hoi-an">Хойан</Link> — старый город, фонари, Кокосовый лес</li>
                <li><Link href="/ru/hue">Хюэ</Link> — императорская цитадель и дорога через перевал</li>
                <li><a href="https://saigon.govietstay.com/ru" {...ext}>Хошимин (Сайгон)</a> — город, дельта Меконга, пересадки</li>
                <li><a href="https://phumy.govietstay.com/ru/halong-international-cruise-port" {...ext}>Халонг</a> — для круизных гостей</li>
                <li><a href="https://hotram.govietstay.com/ru" {...ext}>Хотрам</a> — частные экскурсии от леса до побережья, советы по зимовке</li>
                <li><Link href="/tours/northern-vietnam">Ханой и север</Link> — экскурсии на день в Ниньбинь и на Халонг, 2 дня в Сапе, трансфер из аэропорта Нойбай (страница на английском)</li>
              </ul>
            </div>
            <div>
              <h3>Справочно, пока без собственных туров</h3>
              <ul>
                <li><a href="https://longthanh.govietstay.com/ru" {...ext}>Аэропорт Лонгтхань</a> — новый аэропорт Хошимина и трансферы</li>
                <li>Далат — ответим на вопросы и подскажем маршрут в <a href={TG_HELP} {...ext}>Telegram</a>, но своих экскурсий там пока не предлагаем</li>
              </ul>
            </div>
          </div>
          <p className={styles.note}>Мы предлагаем услуги только там, где можем отвечать за качество сами. Для других мест делимся проверенной информацией.</p>
        </div>
      </section>

      {/* 10 Reviews */}
      <section className={styles.section} id="reviews" aria-labelledby="reviews-title">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>Отзывы и истории</p>
            <h2 id="reviews-title">Почему нам доверяют</h2>
            <p>Мы не пишем отзывы за гостей и не показываем выдуманные цифры. Каждый отзыв можно открыть в оригинале.</p>
          </div>
          <div className={styles.reviewGrid}>
            {reviews.map((r) => (
              <article key={r.name} className={styles.review}>
                <a className={styles.shot} href={RU_CONTACT.googleReviews} {...ext} aria-label={`Открыть отзыв ${r.name} в Google Maps`}>
                  <img src={r.img} alt={`Скриншот отзыва ${r.name} в Google Maps`} width={400} height={300} loading="lazy" />
                </a>
                <div>
                  <span className={styles.stars} aria-label="5 из 5">★★★★★</span>
                  <blockquote>«{r.quote}»</blockquote>
                  <p>{r.name} · {r.tour} · Google Reviews</p>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.gallery}>
            {gallery.map((g) => (
              <figure key={g.img}>
                <img src={g.img} alt={g.alt} width={600} height={750} loading="lazy" />
                <figcaption>{g.cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className={styles.reviewLinks}>
            <a className={styles.btnGhost} href={RU_CONTACT.googleReviews} {...ext}>Все отзывы в Google ↗</a>
            <Link className={styles.btnGhost} href="/ru/social">Реальные гости и каналы GoVietStay</Link>
          </div>
        </div>
      </section>

      {/* 11 Meet David */}
      <section className={styles.sectionIvory} id="about" aria-labelledby="about-title">
        <div className={styles.wrap}>
          <div className={styles.david}>
            <figure>
              <img src="/social/founder.webp" alt="Дэвид Тран, основатель GoVietStay, в Хойане" width={520} height={960} loading="lazy" />
              <figcaption><b>Дэвид Тран (Trần Trọng Thắng)</b>Основатель GoVietStay, Дананг</figcaption>
            </figure>
            <div>
              <p className={styles.eyebrow}>Кто за GoVietStay</p>
              <h2 id="about-title">За сайтом — живой человек, а не анонимная турплатформа</h2>
              <p>Меня зовут Дэвид. Больше 15 лет я работаю в гостиничном бизнесе и туризме Вьетнама — в том числе в MGM Grand, Nikko, InterContinental и Novaland. В 2024 году я основал GoVietStay, потому что видел, как часто иностранные гости теряются: язык, деньги, транспорт, неожиданные ситуации.</p>
              <p>Наш принцип — сначала гость. Сначала мы честно отвечаем на вопросы и помогаем, а уже потом, если нужно, организуем поездку. Когда что-то идёт не так, у вас есть конкретный человек, который за это отвечает.</p>
              <p className={styles.signature} aria-hidden="true">Дэвид Тран</p>
              <ul className={styles.facts}>
                <li><b>15+ лет</b><span>в отелях и туризме</span></li>
                <li><b>2024</b><span>основан GoVietStay</span></li>
                <li><b>24/7</b><span>связь в Telegram и WhatsApp</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 07 eSIM */}
      <section className={styles.section} id="esim" aria-labelledby="esim-title">
        <div className={styles.wrap}>
          <div className={styles.esim}>
            <div className={styles.esimVisual} aria-hidden="true">
              <div className={styles.esimGlow} />
              <div className={styles.phone}>
                <div className={styles.phoneNotch} />
                <div className={styles.phoneScreen}>
                  <div className={styles.statusBar}><span>09:41</span><span className={styles.signal}><i /><i /><i /><i /> VN 5G</span></div>
                  <div className={styles.toast}>
                    <b>Добро пожаловать во Вьетнам</b>
                    <span>eSIM активна · интернет подключён</span>
                  </div>
                  <div className={styles.simCard}>
                    <div className={styles.simTop}><span className={styles.chip} /><span>eSIM</span></div>
                    <img src="/ru/qr/esim.svg" alt="QR-код для получения eSIM" width={104} height={104} loading="lazy" />
                    <p>7 дней · 5 ГБ в день<br /><small>подарок GoVietStay</small></p>
                  </div>
                  <div className={styles.miniMap}><span>Аэропорт → отель</span><b>Связь с первой минуты</b></div>
                </div>
              </div>
              <div className={styles.giftTag}><b>Бесплатно</b><span>от Дэвида Трана</span></div>
              <div className={styles.planeTag}>Прилёт → Дананг · Фукуок · Хошимин</div>
            </div>
            <div>
              <p className={styles.eyebrow}>Подарок от Дэвида</p>
              <h2 id="esim-title">Бесплатная eSIM для вашей первой поездки во Вьетнам</h2>
              <p className={styles.esimStory}>«Первые минуты в новой стране самые тревожные. Поэтому я сам покупаю eSIM и дарю её гостям, которые впервые летят во Вьетнам: чтобы интернет работал сразу после посадки.» — Дэвид Тран</p>
              <div className={styles.esimCard}>
                <h3>Как получить</h3>
                <ul className={styles.check}>
                  <li>Для групп, которые впервые путешествуют во Вьетнам.</li>
                  <li>Одна eSIM на группу: 7 дней, 5 ГБ интернета в день.</li>
                  <li>Напишите до прилёта: дату, город и модель телефона — проверим поддержку eSIM.</li>
                  <li>Наличие и активацию подтверждаем заранее.</li>
                  <li>Отзыв в Google для получения подарка не нужен.</li>
                </ul>
                <div className={styles.heroActions}>
                  <a className={styles.btnTg} href={ruTelegram("ru_home_esim")} {...ext}><Ico name="telegram" size={20} />Запросить eSIM</a>
                  <Link className={styles.btnGhost} href="/ru/free-vietnam-esim">Условия eSIM</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Knowledge center */}
      <section className={styles.sectionIvory} id="knowledge" aria-labelledby="knowledge-title">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>База знаний</p>
            <h2 id="knowledge-title">Вьетнам без забот</h2>
            <p>Короткие ответы на главные вопросы перед поездкой. Правила въезда меняются — перед вылетом сверяйтесь с официальными источниками.</p>
          </div>
          <div className={styles.quick}>
            {quickAnswers.map((x, i) => (
              <details key={x.q} open={i === 0}>
                <summary>{x.q}</summary>
                <div className={styles.quickBody}>
                  {x.a}
                  {x.src || x.href ? (
                    <span className={styles.sources}>
                      {x.src ? <>Источник: {x.src.map((s) => <a key={s.href} href={s.href} {...ext}>{s.label} ↗</a>)}</> : null}
                      {x.href ? <Link href={x.href}>Подробнее →</Link> : null}
                    </span>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
          <p className={styles.verified}>Проверено: <time dateTime={UPDATED}>12 декабря 2026</time> · команда GoVietStay, Дананг.</p>
          <p style={{ margin: "0 0 18px" }}><Link href="/ru/vietnam-bez-zabot" className={styles.moreLink}><b>Открыть центр знаний «Вьетнам без забот» →</b></Link></p>
          <div className={styles.topicGrid}>
            {topics.map((t) => (
              <Out key={t.t} href={t.href} external={"external" in t} className={styles.topic}>
                <b>{t.t}</b>
                <span>{t.d}</span>
              </Out>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Telegram assistant */}
      <section className={styles.assistant} id="assistant" aria-labelledby="assistant-title">
        <div className={styles.wrap}>
          <div className={styles.assistantGrid}>
            <div>
              <p className={styles.eyebrow}>Telegram</p>
              <h2 id="assistant-title">Ваш помощник во Вьетнаме</h2>
              <p>Спросите в Telegram — без регистрации, без бронирования и без анкет. Помощник GoVietStay отвечает на русском круглосуточно. Если нужен человек или бронирование, подключается наша команда в Дананге. В меню бота есть мини-приложение GoVietStay.</p>
              <ul className={styles.askList}>
                <li>Какая погода на Фукуоке в марте?</li>
                <li>Как доехать из аэропорта Дананга?</li>
                <li>Где поменять доллары?</li>
                <li>Что посмотреть с детьми?</li>
              </ul>
              <a className={styles.btnTg} href={TG_ASSIST} {...ext}><Ico name="telegram" size={22} />Открыть помощника в Telegram</a>
              <div className={styles.qrRow}>
                <img src="/ru/qr/assistant.svg" alt="QR-код Telegram-помощника" width={112} height={112} loading="lazy" />
                <span><b>Откройте с телефона</b>Наведите камеру на QR-код — бот откроется на русском.</span>
              </div>
            </div>
            <div className={styles.chat} aria-hidden="true">
              <div className={styles.chatHead}>
                <Image src="/taiwan/logo-96.webp" alt="" width={38} height={38} />
                <span><b>GoVietStay · Вьетнам</b><small>советы и поддержка</small></span>
              </div>
              <p className={styles.bubbleOut}>Здравствуйте! Летим на Фукуок в феврале с ребёнком 5 лет. Где лучше жить?</p>
              <p className={styles.bubbleIn}>Для спокойного отдыха с ребёнком чаще выбирают север или юг острова — расскажу, чем они отличаются, и что удобнее по дороге из аэропорта.</p>
              <p className={styles.bubbleOut}>А трансфер можно заказать?</p>
              <p className={styles.bubbleIn}>Да. Напишите дату, рейс и отель — команда GoVietStay подтвердит цену до оплаты.</p>
              <p className={styles.chatNote}>Пример переписки. Ответы помощника — справочные; цены и бронирование подтверждает команда.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 08 Personalized + catalogue */}
      <section className={styles.section} id="tours" aria-labelledby="tours-title">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>Индивидуально</p>
            <h2 id="tours-title">Индивидуальные путешествия по Вьетнаму</h2>
            <p>Мы собираем поездку под вашу семью: возраст, здоровье, время и интересы. Вместо «всё за один день» — маршрут, после которого хочется вернуться.</p>
          </div>
          <div className={styles.personalGrid}>
            {personal.map((p) => (
              <div key={p.n} className={styles.personal}>
                <b>{p.n}</b>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
          <div className={styles.catalogIntro}>
            <p><b>Не нашли подходящую программу?</b>Напишите даты, город и состав семьи — соберём маршрут под вас. Это бесплатно и ни к чему не обязывает.</p>
            <a href={ruTelegram("ru_home_custom")} {...ext}>Собрать свой маршрут</a>
          </div>
        </div>
      </section>
      <div className={styles.wrap}>
        <RuCatalogDisclosure />
      </div>

      {/* Booking & payment */}
      <section className={styles.sectionIvory} id="booking" aria-labelledby="booking-title">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>Бронирование и оплата</p>
            <h2 id="booking-title">Всё важное — до оплаты</h2>
          </div>
          <ol className={styles.steps}>
            <li><b>1</b><h3>Напишите нам</h3><p>Даты, отель, сколько взрослых и детей, что хочется увидеть.</p></li>
            <li><b>2</b><h3>Получите предложение</h3><p>Программа, что включено и не включено, итоговая цена — письменно.</p></li>
            <li><b>3</b><h3>Подтвердите</h3><p>Предоплата 30% по официальной ссылке GoVietStay, остальное позже.</p></li>
            <li><b>4</b><h3>Мы на связи</h3><p>Накануне напомним время и место встречи, в поездке — поддержка 24/7.</p></li>
          </ol>
          <div className={styles.policy}>
            <div><h3>Способы оплаты</h3><p>VietQR, Wise, Revolut — без комиссии GoVietStay. PayPal или карта — если доступны, комиссия до 4,4% видна заранее.</p><Link href="/ru/payment-policy">Правила оплаты →</Link></div>
            <div><h3>Если оплата не проходит</h3><p>Напишите нам — подберём другой способ. Исключения по предоплате возможны только после подтверждения Дэвида.</p><Link href="/ru/booking-policy">Правила бронирования →</Link></div>
            <div><h3>Отмена</h3><p>Однодневные экскурсии: бесплатно за 24 часа, 50% — за 12–24 часа, 100% — менее чем за 12 часов.</p><Link href="/ru/cancellation-policy">Условия отмены →</Link></div>
          </div>
        </div>
      </section>

      {/* 09 Cruise */}
      <section className={styles.section} id="cruise" aria-labelledby="cruise-title">
        <div className={styles.wrap}>
          <div className={styles.cruise}>
            <div>
              <p className={styles.eyebrow}>Для круизных туристов</p>
              <h2 id="cruise-title">Береговые экскурсии для круизных туристов</h2>
              <p className={styles.promise}>Возвращение на круизный лайнер вовремя — наш главный приоритет.<small>Поэтому программа рассчитывается от времени стоянки, с запасом на дорогу.</small></p>
              <ul className={styles.ports}>
                {ports.map((p) => (
                  <li key={p.t}><Out href={p.href} external={"external" in p}><b>{p.t}</b><span>{p.d} →</span></Out></li>
                ))}
              </ul>
            </div>
            <img className={styles.cruiseImg} src="/social/group-sea-view.webp" alt="Группа гостей GoVietStay на смотровой площадке у моря" width={1200} height={1600} loading="lazy" />
          </div>
        </div>
      </section>

      {/* 12 Community */}
      <section className={styles.sectionIvory} id="community" aria-labelledby="community-title">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>Сообщество</p>
            <h2 id="community-title">GoVietStay на русском — официальные каналы</h2>
            <p>Только проверенные аккаунты. Все каналы и контакты собраны в <Link href="/ru/social">GoVietStay Connect</Link>.</p>
          </div>
          <div className={styles.channelGrid}>
            <a className={styles.channelPrimary} href={ruTelegram("ru_home_community")} {...ext}><Ico name="telegram" size={28} color="#16699a" /><span><b>Telegram-помощник</b><small>@govietstay_travel_bot · 24/7</small></span></a>
            <a href={RU_CONTACT.telegramContact} {...ext}><Ico name="telegram" size={28} color="#16699a" /><span><b>Telegram GoVietStay</b><small>Личные сообщения команде</small></span></a>
            <a href={WA} {...ext}><Ico name="whatsapp" size={28} color="#178049" /><span><b>WhatsApp</b><small>+84 937 762 607</small></span></a>
            <a href={RU_CONTACT.youtube} {...ext}><Ico name="youtube" size={28} color="#ff0000" /><span><b>YouTube</b><small>GoVietStay | Вьетнам на русском</small></span></a>
            <a href={RU_CONTACT.instagram} {...ext}><Ico name="instagram" size={28} color="#c13584" /><span><b>Instagram</b><small>@govietstay</small></span></a>
            <a href={RU_CONTACT.dzen} {...ext}><Ico name="dzen" size={28} color="#000000" /><span><b>Дзен</b><small>Статьи о Вьетнаме на русском</small></span></a>
            <a href={RU_CONTACT.ok} {...ext}><Ico name="odnoklassniki" size={28} color="#ee8208" /><span><b>Одноклассники</b><small>Группа GoVietStay</small></span></a>
          </div>
        </div>
      </section>

      {/* 13 FAQ */}
      <section className={styles.section} id="faq" aria-labelledby="faq-title">
        <div className={styles.wrapNarrow}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>Вопросы и ответы</p>
            <h2 id="faq-title">Частые вопросы</h2>
          </div>
          <div className={styles.faq}>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<span aria-hidden="true">＋</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 14 Final */}
      <section className={styles.final} aria-labelledby="final-title">
        <div className={styles.wrap}>
          <div className={styles.finalInner}>
            <h2 id="final-title">Ваше путешествие. Наша местная поддержка.</h2>
            <p>Напишите, когда удобно: до покупки билетов, накануне вылета или уже во Вьетнаме.</p>
            <div className={styles.finalActions}>
              <a className={styles.btnTg} href={TG_FINAL} {...ext}><Ico name="telegram" size={22} />Помощник в Telegram</a>
              <a className={styles.btnWa} href={WA} {...ext}><Ico name="whatsapp" size={22} />WhatsApp</a>
              <a className={styles.btnGhost} href="#destinations">Направления</a>
            </div>
            <p className={styles.finalSmall}>Нет Telegram и WhatsApp? Напишите на <a href="mailto:govietstay@gmail.com">govietstay@gmail.com</a>. Русскоязычный менеджер Анна Ву: <a href={RU_CONTACT.annaWhatsapp} {...ext}>WhatsApp +84 78 706 2460</a>.</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p className={styles.footerBrand}>GoVietStay · Trusted Local Support в Дананге, с 2024 года</p>
          <p className={styles.footerCredit}>Фото Нячанга: Kevin King, <a href="https://commons.wikimedia.org/wiki/File:Nha_Trang_from_under_canopy.jpg" {...ext}>Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/" {...ext}>CC BY 2.0</a>; цвет скорректирован.</p>
          <p className={styles.footerLinks}>
            <Link href="/ru/booking-policy">Бронирование</Link>
            <Link href="/ru/payment-policy">Оплата</Link>
            <Link href="/ru/cancellation-policy">Отмена</Link>
            <Link href="/ru/privacy-policy">Конфиденциальность</Link>
            <Link href="/ru/social">GoVietStay Connect</Link>
            <Link href="/ru/travel-kit">Дорожный набор</Link>
          </p>
        </div>
      </footer>

      <div className={`${styles.mobileBar} gvs-fixedbar`} aria-label="Связаться с GoVietStay">
        <a className={styles.mobileTours} href="#catalog">Экскурсии</a>
        <a className={styles.mobileTg} href={TG_BAR} {...ext}><Ico name="telegram" size={18} />Telegram</a>
        <a className={styles.mobileWa} href={WA} {...ext} aria-label="WhatsApp"><Ico name="whatsapp" size={18} color="#178049" /><span>WhatsApp</span></a>
      </div>
    </main>
  );
}

// This page shows dates counted from today, so the cached copy is refreshed every hour.
export const revalidate = 3600;
