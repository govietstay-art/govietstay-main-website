import Image from "next/image";
import Link from "next/link";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "./RuShell";

// /ru/free-vietnam-esim · 2027 design. Conditions confirmed by the owner (2026-12-11):
// groups on their first trip to Vietnam, one eSIM per group, 7 days, 5 GB per day.

const WA = "https://wa.me/84937762607?text=" + encodeURIComponent("Здравствуйте! Мы впервые летим во Вьетнам и хотим получить бесплатную eSIM. Дата прилёта: … Город: … Сколько нас: … Модель телефона: …");
const src = "esim";

const faq: [string, string][] = [
  ["eSIM действительно бесплатная?", "Да. Это подарок GoVietStay для групп, которые впервые путешествуют во Вьетнам: одна eSIM на группу, 7 дней, 5 ГБ интернета в день. Покупать экскурсию для этого не нужно."],
  ["Кто может получить eSIM?", "Группа или семья, для которой это первая поездка во Вьетнам. Одна eSIM выдаётся на группу. Наличие и условия мы подтверждаем заранее, до вашего вылета."],
  ["Мой телефон поддерживает eSIM?", "Напишите модель телефона — мы проверим совместимость. Большинство современных iPhone и многие Android поддерживают eSIM, но телефон должен быть без привязки к оператору."],
  ["Когда активировать eSIM?", "Мы пришлём инструкцию и подскажем, когда активировать, чтобы 7 дней начались с вашего прилёта. Не устанавливайте ничего до нашего подтверждения."],
  ["Нужно ли оставлять отзыв, чтобы получить подарок?", "Нет. Отзыв в Google для получения eSIM не нужен."],
  ["Что если eSIM закончится или не подойдёт?", "Напишите нам — подскажем, где купить местную SIM или eSIM на месте, и поможем с настройкой на русском."],
];

export default function RuFreeEsim() {
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <main className={s.page} lang="ru">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
      <RuHeader source={src} />
      <section className={s.hero} aria-labelledby="esim-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">Бесплатная eSIM</span></nav>
            <p className={s.pill}>Подарок GoVietStay · первая поездка</p>
            <h1 id="esim-title">Бесплатная eSIM для первой поездки во Вьетнам</h1>
            <p className={s.lead}>Первые минуты в новой стране — самые тревожные. Поэтому мы дарим eSIM группам, которые впервые летят во Вьетнам: интернет работает сразу после посадки.</p>
            <div className={s.chips}><span>7 дней</span><span>5 ГБ в день</span><span>1 eSIM на группу</span></div>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Запросить eSIM в Telegram</a>
              <a className={s.btnWa} href={WA} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
            </div>
            <ul className={s.assure}><li>Покупать экскурсию не нужно</li><li>Отзыв в Google не нужен</li><li>Наличие и активацию подтверждаем заранее</li></ul>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src="/social/airport-welcome.webp" alt="Команда GoVietStay встречает гостей в аэропорту" width={1280} height={761} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="esim-how">
        <div className={s.wrap}>
          <div className={s.stepsGrid}>
            <div className={s.head}><p className={s.eyebrow}>Как получить</p><h2 id="esim-how" className={s.orn}>Три шага до интернета с первой минуты</h2></div>
            <ol className={s.steps}>
              <li className={s.card}><b>1</b><span>Напишите нам в Telegram или WhatsApp дату прилёта, город и сколько вас.</span></li>
              <li className={s.card}><b>2</b><span>Укажите модель телефона — мы проверим совместимость с eSIM.</span></li>
              <li className={s.card}><b>3</b><span>Мы подтвердим наличие и пришлём инструкцию по активации до вылета.</span></li>
            </ol>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="esim-terms">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Условия</p><h2 id="esim-terms" className={s.orn}>Что входит в подарок</h2></div>
          <div className={s.facts} style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
            <div className={s.fact}><small>Для кого</small><b>Группы в первой поездке во Вьетнам</b></div>
            <div className={s.fact}><small>Количество</small><b>1 eSIM на группу</b></div>
            <div className={s.fact}><small>Срок</small><b>7 дней</b></div>
            <div className={s.fact}><small>Интернет</small><b>5 ГБ в день</b></div>
          </div>
          <p className={s.notice}>eSIM не выдаётся автоматически. Дождитесь нашего подтверждения, прежде чем рассчитывать на мобильный интернет после прилёта.</p>
        </div>
      </section>

      <section className={s.section} aria-labelledby="esim-faq">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Вопросы</p><h2 id="esim-faq" className={s.orn}>Частые вопросы</h2></div>
          <div className={s.faq}>{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="esim-more">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Перед поездкой</p><h2 id="esim-more">Полезно знать</h2></div>
          <div className={s.related}>
            <Link className={s.card} href="/ru/visa-vietnam"><b>Виза во Вьетнам →</b><span>Россия 45 дней, Казахстан 30 дней, e-visa до 90 дней</span></Link>
            <Link className={s.card} href="/ru/travel-kit/esim"><b>SIM, eSIM и интернет →</b><span>Связь с первой минуты</span></Link>
            <Link className={s.card} href="/ru/transfer-danang"><b>Трансфер из аэропорта →</b><span>Встреча по рейсу и частная машина</span></Link>
          </div>
        </div>
      </section>

      <section className={s.final} aria-labelledby="esim-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · Trusted Local Support</p>
          <h2 id="esim-cta" className={s.orn}>Прилетайте — интернет уже будет работать</h2>
          <p>Напишите дату прилёта, город и модель телефона. Ответим на русском.</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <a className={s.btnWa} href={WA} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
          </div>
        </div>
      </section>
      <RuFooter />
      <RuBar source={src} whatsapp={WA} />
    </main>
  );
}
