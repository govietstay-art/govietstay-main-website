import { ruShare } from "@/lib/seo/ruShare";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "../../../components/JsonLd";
import RuSources from "../../../components/ru/RuSources";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "../../../components/ru/RuShell";

const BASE = "https://www.govietstay.com";
const CANONICAL = `${BASE}/ru/morskaya-rybalka-danang-phu-quoc`;
const HERO = "/ru/fishing/day-catch-sunset.webp";
const WHATSAPP = `https://wa.me/84937762607?text=${encodeURIComponent("Здравствуйте! Интересует морская рыбалка. Локация: Дананг / Фукуок. Дата: ___. Гостей: ___. Опыт рыбалки: ___. Вид ловли: профессиональная / дневная / ночная ловля кальмара. Желаемая длительность: ___. Нужны снасти: да / нет. Отель: ___.")}`;

export const metadata: Metadata = ruShare("/ru/morskaya-rybalka-danang-phu-quoc", {
  title: "Морская рыбалка в Дананге и на Фукуоке",
  description: "Морская рыбалка в Дананге и на Фукуоке: профессиональные выходы для опытных рыболовов, дневная рыбалка и ночная ловля кальмара. Цена и программа — по запросу.",
  keywords: ["морская рыбалка", "рыбалка в Дананге", "морская рыбалка в Дананге", "рыбалка на Фукуоке", "морская рыбалка на Фукуоке", "профессиональная рыбалка Вьетнам", "ночная ловля кальмара", "ловля кальмаров Вьетнам"],
  alternates: { canonical: CANONICAL, languages: { ru: CANONICAL, "ru-KZ": CANONICAL } },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "ru_RU", url: CANONICAL, siteName: "GoVietStay", title: "Морская рыбалка в Дананге и на Фукуоке | GoVietStay", description: "Профессиональная морская рыбалка для опытных гостей, дневные выходы и ночная ловля кальмара. Только Дананг и Фукуок.", images: [{ url: lightPreviewImage(`${BASE}${HERO}`), width: 720, height: 540, alt: "Морская рыбалка GoVietStay во Вьетнаме" }] },
  twitter: { card: "summary_large_image", title: "Морская рыбалка в Дананге и на Фукуоке | GoVietStay", description: "Профессиональная рыбалка, дневные выходы и ночная ловля кальмара. Дананг и Фукуок.", images: [lightPreviewImage(`${BASE}${HERO}`)] },
});

const faqs = [
  ["Где проходят рыболовные туры GoVietStay?", "На этой странице мы предлагаем морские рыболовные форматы только в Дананге и на Фукуоке. Конкретная точка выхода зависит от выбранного формата, моря и доступного судна."],
  ["Нужен ли опыт для профессиональной морской рыбалки?", "Да. Профессиональный формат рассчитан на гостей, которые уже умеют рыбачить. До подтверждения мы спрашиваем ваш опыт, привычный способ ловли и ожидания от выхода."],
  ["Сколько стоит профессиональная рыбалка?", "Фиксированной публичной цены нет. Стоимость зависит от локации, судна, количества участников, длительности, дальности выхода, снастей и условий моря. Точную цену подтверждаем после уточнения деталей."],
  ["Нужен ли опыт для дневной рыбалки и ловли кальмара?", "Для обычного дневного выхода и ночной ловли кальмара требования мягче. Мы всё равно уточняем уровень гостей заранее, чтобы подобрать подходящий формат и инструктаж."],
  ["Когда лучше рыбачить в Дананге?", "«Лучший» месяц мы не обещаем: решают море, ветер и течение в день выхода. По данным официального туристического портала Дананга, с сентября по декабрь сезон дождей, а к концу года с Восточного моря приходят штормы, поэтому выходы в эти месяцы чаще переносят. С января по август сезон сухой. Точную возможность выхода мы проверяем на вашу дату."],
  ["Что если выход отменили из-за погоды?", "Если море небезопасно или поставщик не выпускает судно, мы связываемся с вами, предлагаем перенос или другой формат и объясняем условия до оплаты. Настаивать на выходе при штормовом предупреждении мы не будем."],
  ["Гарантирован ли улов?", "Нет. Улов зависит от сезона, течения, погоды, места и активности рыбы или кальмара. Мы показываем реальные фотографии гостей, но не обещаем гарантированный результат."],
] as const;

const graph = { "@context": "https://schema.org", "@graph": [
  { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "GoVietStay на русском", item: `${BASE}/ru` }, { "@type": "ListItem", position: 2, name: "Морская рыбалка", item: CANONICAL }] },
  { "@type": "Service", "@id": `${CANONICAL}#service`, name: "Морская рыбалка в Дананге и на Фукуоке", serviceType: "Морская рыбалка и ночная ловля кальмара", description: "Профессиональная морская рыбалка для опытных гостей, дневные выходы и ночная ловля кальмара в Дананге и на Фукуоке.", inLanguage: "ru", url: CANONICAL, image: `${BASE}${HERO}`, areaServed: [{ "@type": "City", name: "Da Nang" }, { "@type": "Place", name: "Phu Quoc" }], provider: { "@id": `${BASE}/#organization` } },
  { "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
] };

const formats = [
  { number: "01", tag: "ОПЫТ ОБЯЗАТЕЛЕН", title: "Профессиональная морская рыбалка", text: "Выход для гостей, которые уже умеют рыбачить и хотят именно рыбалку, а не стандартную морскую прогулку. Судно, длительность и снасти подбираются после обсуждения вашего опыта.", bullets: ["Только по предварительному запросу", "Навыки рыбалки обязательны", "Цена рассчитывается индивидуально", "Выход подтверждается по состоянию моря"], image: "/ru/fishing/pro-catch-big.webp", alt: "Профессиональная морская рыбалка — крупный улов" },
  { number: "02", tag: "ДАНАНГ · ФУКУОК", title: "Дневная морская рыбалка", text: "Несколько часов в море с фокусом на рыбалку. Перед бронированием уточняем уровень гостей, время старта, снасти и подходящий район выхода.", bullets: ["Дананг или Фукуок", "Формат под уровень гостей", "Актуальная цена перед оплатой", "Улов не гарантируется"], image: "/ru/fishing/day-catch-sunset.webp", alt: "Дневная морская рыбалка во Вьетнаме" },
  { number: "03", tag: "ВЕЧЕР В МОРЕ", title: "Ночная ловля кальмара", text: "Вечерний выход в море с ловлей кальмара. Когда улов и программа позволяют, свежий кальмар можно приготовить на борту — именно так проходили наши реальные поездки.", bullets: ["Инструктаж по снасти", "Подходит парам и компаниям", "Зависит от сезона", "Программа подтверждается заранее"], image: "/ru/fishing/night-squid-two-guests.webp", alt: "Ночная ловля кальмара — гости GoVietStay" },
] as const;

const requestItems = ["Дананг или Фукуок", "Дата поездки", "Количество гостей", "Ваш опыт рыбалки", "Привычный способ ловли", "Желаемая длительность", "Нужны ли снасти", "Название отеля"] as const;

export default function Page() {
  const src = "fishing";
  return (
    <main className={s.page} lang="ru">
      <JsonLd data={graph} />
      <RuHeader source={src} />
      <section className={s.hero} aria-labelledby="fish-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">Морская рыбалка</span></nav>
            <p className={s.pill}>Дананг · Фукуок · реальные фото гостей</p>
            <h1 id="fish-title">Морская рыбалка в Дананге и на Фукуоке</h1>
            <p className={s.lead}>Профессиональные выходы для опытных рыболовов, дневная морская рыбалка и ночная ловля кальмара. Для профессионального формата навыки рыбалки обязательны. Цена и программа подтверждаются после уточнения деталей.</p>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Программа и цена в Telegram</a>
              <a className={s.btnWa} href={WHATSAPP} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />WhatsApp</a>
            </div>
            <ul className={s.assure}><li>Только Дананг и Фукуок</li><li>Точная цена после проверки деталей</li><li>Выход подтверждается по состоянию моря</li></ul>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src={HERO} alt="Морская рыбалка GoVietStay в Дананге и на Фукуоке" width={2048} height={1536} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="fish-formats">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Три разных формата</p><h2 id="fish-formats" className={s.orn}>Выберите, зачем вы хотите выйти в море</h2><p>Мы не объединяем профессиональную рыбалку, обычный дневной выход и ловлю кальмара в один «универсальный тур». У них разные требования к опыту, судну, снастям, времени и морским условиям.</p></div>
          <div className={s.grid3}>
            {formats.map((item) => (
              <article key={item.title} className={s.card} style={{ overflow: "hidden", padding: 0 }}>
                <Image src={item.image} alt={item.alt} width={900} height={675} sizes="(max-width: 1000px) 100vw, 380px" style={{ width: "100%", height: "auto", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
                <div className={s.block}>
                  <p className={s.cond}>{item.number} · {item.tag}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <ul className={s.check}>{item.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="fish-pro">
        <div className={s.wrap}>
          <div className={s.grid2} style={{ alignItems: "center" }}>
            <figure className={s.card} style={{ margin: 0, overflow: "hidden", padding: 0 }}>
              <Image src="/ru/fishing/pro-catch-big.webp" alt="Крупный улов во время морской рыбалки" width={1125} height={1502} sizes="(max-width: 1000px) 100vw, 520px" style={{ width: "100%", height: "auto", aspectRatio: "4/4.4", objectFit: "cover", display: "block" }} />
              <figcaption className={s.cond} style={{ padding: "12px 18px" }}>Реальная фотография рыбалки. Результат каждого выхода зависит от условий моря.</figcaption>
            </figure>
            <div>
              <div className={s.head}><p className={s.eyebrow}>Не обычная экскурсия</p><h2 id="fish-pro" className={s.orn}>Профессиональная рыбалка — только для гостей с опытом</h2><p>Если вы хотите полноценный рыболовный выход, свяжитесь с нами заранее. Нам важно понять ваш реальный уровень, привычный способ ловли и ожидания. Только после этого мы проверяем доступное судно, район выхода, снасти, продолжительность и актуальную цену.</p></div>
              <p className={s.cond}>Что прислать:</p>
              <ul className={s.check} style={{ gridTemplateColumns: "repeat(2,minmax(0,1fr))" }}>{requestItems.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className={s.actions}><a className={s.btnWa} href={WHATSAPP} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />Отправить данные в WhatsApp</a></div>
            </div>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-label="Дананг и Фукуок">
        <div className={s.wrap}>
          <div className={s.grid2}>
            <article className={`${s.card} ${s.block}`}><p className={s.cond}>Дананг</p><h2>Рыбалка в Дананге</h2><p>Дневные выходы, профессиональная рыбалка по предварительному запросу и ночная ловля кальмара. Доступность подтверждаем по фактическому состоянию моря.</p></article>
            <article className={`${s.card} ${s.block}`}><p className={s.cond}>Фукуок</p><h2>Рыбалка на Фукуоке</h2><p>Дневная рыбалка, профессиональный выход по предварительному запросу и вечерняя или ночная ловля кальмара. Район отеля важен для расчёта логистики до точки посадки.</p></article>
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="fish-photos">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Реальные фотографии</p><h2 id="fish-photos" className={s.orn}>Так выглядят наши морские выходы</h2><p>Мы используем фотографии реальных поездок, а не стоковые изображения. Большой улов на фото не означает гарантированный улов в каждой поездке.</p></div>
          <div className={s.photos}>
            <figure><Image src="/ru/fishing/guests-night-squid.webp" alt="Гости GoVietStay после ночной ловли кальмара" width={1200} height={1600} sizes="(max-width: 700px) 50vw, 360px" /><figcaption>Ночная ловля кальмара</figcaption></figure>
            <figure><Image src="/ru/fishing/night-squid-two-guests.webp" alt="Гости с кальмаром на ночной рыбалке" width={1536} height={2048} sizes="(max-width: 700px) 50vw, 360px" /><figcaption>Свежий улов</figcaption></figure>
            <figure><Image src="/ru/fishing/pro-cuttlefish.webp" alt="Улов во время морской рыбалки" width={1080} height={1440} sizes="(max-width: 700px) 50vw, 360px" /><figcaption>Каракатица с выхода</figcaption></figure>
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="fish-danang">
        <div className={s.wrap} style={{ maxWidth: 860 }}>
          <div className={s.head}><p className={s.eyebrow}>Дананг · что важно знать</p><h2 id="fish-danang" className={s.orn}>Рыбалка в Дананге: сезон, погода и как подготовиться</h2></div>
          <div className={`${s.card} ${s.block}`}>
            <p>Сезон дождей в Дананге длится с сентября по декабрь, самые сильные дожди приходятся на октябрь–декабрь, а ближе к концу года возможны штормы с моря. В эти месяцы мы заранее договариваемся о запасной дате: выход состоится только при безопасном море.</p>
            <ul className={s.check}>
              <li>Пришлите дату и запасной день: так проще перенести выход, если погода изменится.</li>
              <li>Расскажите про опыт и привычный способ ловли: это определяет формат и судно.</li>
              <li>Возьмите защиту от солнца, лёгкую куртку от ветра и средство от укачивания, если вы чувствительны к морю.</li>
              <li>Улов не гарантирован: он зависит от сезона, течения и погоды. Мы показываем реальные фотографии наших выходов.</li>
              <li>Цена называется после проверки деталей: фиксированной публичной цены на профессиональную рыбалку нет.</li>
            </ul>
            <p>Если вы приехали в Дананг не только ради рыбалки, посмотрите <Link href="/ru/aktualno/danang-in-rain">идеи на дождливый день</Link> и <Link href="/ru/danang">экскурсии в Дананге на русском</Link>.</p>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="fish-faq">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>FAQ</p><h2 id="fish-faq" className={s.orn}>Частые вопросы</h2></div>
          <div className={s.faq}>{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <RuSources verified="2026-12-12" sources={[{ label: "Погода и климат Дананга — официальный туристический портал Дананга", url: "https://danangfantasticity.com/en/weather-da-nang" }]} note="Формат выхода, судно, длительность и цена не публикуются как фиксированные: мы подтверждаем их после запроса." />

      <section className={s.final} aria-labelledby="fish-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · Trusted Local Support</p>
          <h2 id="fish-cta" className={s.orn}>Хотите настоящую рыбалку, а не просто прогулку на лодке?</h2>
          <p>Напишите локацию, дату, количество гостей и ваш опыт. Для профессиональной морской рыбалки навыки обязательны. Мы проверим подходящий формат и сообщим точную цену.</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <a className={s.btnWa} href={WHATSAPP} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />WhatsApp</a>
          </div>
        </div>
      </section>
      <RuFooter />
      <RuBar source={src} whatsapp={WHATSAPP} />
    </main>
  );
}
