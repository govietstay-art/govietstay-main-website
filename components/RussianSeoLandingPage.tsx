import Image from "next/image";
import Link from "next/link";
import type { RussianSeoLanding } from "../lib/russian-seo-landings";
import RuSources from "./ru/RuSources";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "./ru/RuShell";

// /ru/danang, /ru/hoi-an, /ru/hue, /ru/transfer-danang, /ru/visa-vietnam.
// 2027 design (same family as the /ru home). Content comes unchanged from
// lib/russian-seo-landings.ts. Previous version: git history of this file.

const WHATSAPP_NUMBER = "84937762607";

// Hero photos sized for the arched frame (>= 1000 px on the short side), so
// they stay sharp on retina phones. landing.image stays the OG / schema image.
const HERO: Record<string, { src: string; alt: string }> = {
  danang: { src: "/social/golden-bridge-group.webp", alt: "Гости из Казахстана с GoVietStay на Золотом мосту Ba Na Hills, Дананг" },
  "hoi-an": { src: "/hero-hoian-new.png", alt: "Вечерний Хойан: фонари на лодках и старый город у реки Тхубон" },
  "transfer-danang": { src: "/partner/guest-pickup.jpg", alt: "Гости GoVietStay у микроавтобуса перед трансфером" },
};

function CardLink({ href, label }: { href: string; label?: string }) {
  return href.startsWith("http") ? (
    <a href={href} {...ruExt}>{label || "Подробнее"} ↗</a>
  ) : (
    <Link href={href}>{label || "Подробнее"} →</Link>
  );
}

export default function RussianSeoLandingPage({ landing }: { landing: RussianSeoLanding }) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(landing.whatsappText)}`;
  const src = landing.slug;

  return (
    <main className={s.page} lang="ru">
      <RuHeader source={src} />

      <section className={s.hero} aria-labelledby="landing-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}>
              <Link href="/ru">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">{landing.shortTitle}</span>
            </nav>
            <p className={s.pill}>{landing.eyebrow}</p>
            <h1 id="landing-title">{landing.title}</h1>
            <p className={s.lead}>{landing.lead}</p>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Спросить в Telegram</a>
              <Link className={s.btnGhost} href="/ru#catalog">Экскурсии и цены</Link>
            </div>
            <ul className={s.assure}>
              <li>Спросить — бесплатно и без обязательств</li>
              <li>Цена и условия — письменно, до оплаты</li>
            </ul>
            <p className={s.alt}>Удобнее WhatsApp? <a href={whatsappUrl} {...ruExt}>Задать вопрос в WhatsApp</a></p>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src={(HERO[src] ?? { src: landing.image }).src} alt={HERO[src]?.alt ?? landing.imageAlt} width={1200} height={1260} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.section} aria-label="Короткий ответ">
        <div className={s.wrap}>
          <div className={s.answerGrid}>
            <div className={`${s.card} ${s.answer}`}>
              <p className={s.eyebrow}>Короткий ответ</p>
              <p>{landing.quickAnswer}</p>
            </div>
            <div className={s.facts}>
              {landing.facts.map((fact) => (
                <div key={fact.label} className={s.fact}><small>{fact.label}</small><b>{fact.value}</b></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {landing.weatherScenarios && (
        <section className={s.sectionIvory} aria-labelledby="danang-rain-options">
          <div className={s.wrap}>
            <div className={s.head}>
              <p className={s.eyebrow}>План по фактической погоде</p>
              <h2 id="danang-rain-options" className={s.orn}>Дананг в дождь: три сценария на день</h2>
              <p>Ниже не прогноз на сегодня, а способ выбрать безопасный план. Перед поездкой сверяйте текущие предупреждения, погоду в конкретном пункте и условия забронированной программы.</p>
            </div>
            <div className={s.grid3}>
              {landing.weatherScenarios.map((plan) => (
                <article key={plan.title} className={`${s.card} ${s.block}`}>
                  <h3>{plan.title}</h3>
                  <p className={s.cond}>{plan.conditions}</p>
                  <p>{plan.activities}</p>
                  <p className={s.warn}><strong>Важно:</strong> {plan.caution}</p>
                </article>
              ))}
            </div>
            <div className={s.actions} style={{ marginTop: 24 }}>
              <Link href="/ru/aktualno/bana-hills-in-rain" className={s.btnGhost}>Бана Хиллс в дождь: подробный разбор →</Link>
              <Link href="/ru/tours/ba-na-hills" className={s.btnGhost}>Условия тура на Бана Хиллс →</Link>
            </div>
          </div>
        </section>
      )}

      <section className={landing.weatherScenarios ? s.section : s.sectionIvory} aria-label="Подробно">
        <div className={s.wrap}>
          <div className={s.grid2}>
            {landing.sections.map((section) => (
              <article key={section.heading} className={`${s.card} ${s.block}`}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul className={s.check}>
                    {section.bullets.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={landing.weatherScenarios ? s.sectionIvory : s.section} aria-labelledby="landing-options-title">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Выбор маршрута</p>
            <h2 id="landing-options-title" className={s.orn}>{landing.cardsTitle}</h2>
            <p>{landing.cardsIntro}</p>
          </div>
          <div className={s.grid2}>
            {landing.cards.map((card) => (
              <article key={card.title} className={`${s.card} ${s.optCard}`}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                {card.href && <CardLink href={card.href} label={card.label} />}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={landing.weatherScenarios ? s.section : s.sectionIvory} aria-labelledby="landing-steps-title">
        <div className={s.wrap}>
          <div className={s.stepsGrid}>
            <div className={s.head}>
              <p className={s.eyebrow}>Понятный процесс</p>
              <h2 id="landing-steps-title" className={s.orn}>{landing.stepsTitle}</h2>
              <p>Предоплата 30% — только после письменного подтверждения программы и цены. <Link href="/ru/booking-policy">Правила бронирования →</Link></p>
            </div>
            <ol className={s.steps}>
              {landing.steps.map((step, index) => (
                <li key={step} className={s.card}><b>{index + 1}</b><span>{step}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={landing.weatherScenarios ? s.sectionIvory : s.section} aria-labelledby="landing-faq-title">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Вопросы и ответы</p>
            <h2 id="landing-faq-title" className={s.orn}>Частые вопросы</h2>
          </div>
          <div className={s.faq}>
            {landing.faq.map((item, i) => (
              <details key={item.question} open={i === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
          {landing.notice && <p className={s.notice}>{landing.notice}</p>}
        </div>
      </section>

      {landing.sources && landing.verifiedAt ? <RuSources sources={landing.sources} verified={landing.verifiedAt} /> : null}

      <section className={landing.weatherScenarios ? s.section : s.sectionIvory} aria-labelledby="landing-related-title">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Дальше</p>
            <h2 id="landing-related-title">Продолжить планирование</h2>
          </div>
          <div className={s.related}>
            {landing.relatedLinks.map((link) => (
              <Link key={link.href} href={link.href} className={s.card}><b>{link.label} →</b><span>{link.text}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className={s.final} aria-labelledby="landing-cta-title">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · поддержка на русском</p>
          <h2 id="landing-cta-title" className={s.orn}>{landing.ctaTitle}</h2>
          <p>{landing.ctaText}</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Открыть Telegram</a>
            <a className={s.btnWa} href={whatsappUrl} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />Написать в WhatsApp</a>
          </div>
          <p className={s.small}>WhatsApp: +84 937 762 607 · Telegram отвечает 24/7 на русском</p>
        </div>
      </section>

      <RuFooter />
      <RuBar source={src} whatsapp={whatsappUrl} />
    </main>
  );
}
