import Image from "next/image";
import Link from "next/link";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "../../../../components/ru/RuShell";

// Shared Phu Quoc satellite landing (/ru/phu-quoc/hon-thom, snorkling, transport, …).
// 2027 design, same family as the /ru home. Content comes unchanged from each page's config.

export type Fact = { label: string; value: string };
export type Section = {
  kicker?: string;
  title: string;
  body?: string;
  bullets?: string[];
  note?: string;
};
export type Faq = { q: string; a: string };
export type Related = { href: string; title: string; text: string };

export type LandingConfig = {
  eyebrow: string;
  updated?: string;
  title: string;
  lead: string;
  chips: string[];
  facts: Fact[];
  sections: Section[];
  faqs: Faq[];
  related: Related[];
  ctaTitle?: string;
  ctaText?: string;
  whatsappText?: string;
};

const WHATSAPP = "84937762607";

export default function PhuQuocLanding({ config, image, source = "pq_page" }: { config: LandingConfig; image?: { src: string; alt: string }; source?: string }) {
  const whatsapp = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    config.whatsappText ||
      "Здравствуйте! Планирую поездку на Фукуок. Даты поездки: ____. Отель: ____. Гостей: ____. Помогите, пожалуйста, составить план отдыха."
  )}`;
  const hero = image ?? { src: "/phu-quoc/ru-cluster/hero-islands.png", alt: "Острова Фукуока и бирюзовое море" };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <main className={s.page} lang="ru">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <RuHeader source={source} />

      <section className={s.hero} aria-labelledby="pql-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}>
              <Link href="/ru">Главная</Link><span aria-hidden="true">/</span><Link href="/ru/phu-quoc">Фукуок</Link><span aria-hidden="true">/</span><span aria-current="page">{config.eyebrow}</span>
            </nav>
            <p className={s.pill}>{config.eyebrow}</p>
            <h1 id="pql-title">{config.title}</h1>
            <p className={s.lead}>{config.lead}</p>
            <div className={s.chips}>{config.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg(source, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Бесплатный план в Telegram</a>
              <Link className={s.btnGhost} href="/ru/tours/phu-quoc">Посмотреть экскурсии</Link>
            </div>
            <p className={s.alt}>Удобнее WhatsApp? <a href={whatsapp} {...ruExt}>Получить бесплатный план в WhatsApp</a></p>
            <p className={s.alt}>Отправьте даты поездки, отель, количество гостей и возраст детей — GoVietStay подскажет подходящий маршрут без обязательства бронировать.</p>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src={hero.src} alt={hero.alt} width={1600} height={1400} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.section} aria-label="Коротко">
        <div className={s.wrap}>
          <div className={s.facts} style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
            {config.facts.map((fact) => <div className={s.fact} key={fact.label}><small>{fact.label}</small><b>{fact.value}</b></div>)}
          </div>
          <p className={s.small}>Обновлено: {config.updated || "сентябрь 2026"} · GoVietStay Phu Quoc</p>
        </div>
      </section>

      <section className={s.sectionIvory} aria-label="Подробно">
        <div className={s.wrap}>
          <div className={s.grid2}>
            {config.sections.map((section, i) => (
              <article className={`${s.card} ${s.block}`} key={`${section.title}-${i}`}>
                {section.kicker && <p className={s.eyebrow}>{section.kicker}</p>}
                <h2>{section.title}</h2>
                {section.body && <p>{section.body}</p>}
                {section.bullets && <ul className={s.check}>{section.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                {section.note && <p className={s.warn}>{section.note}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="pql-faq">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>FAQ</p><h2 id="pql-faq" className={s.orn}>Частые вопросы</h2></div>
          <div className={s.faq}>
            {config.faqs.map((item, i) => <details key={item.q} open={i === 0}><summary>{item.q}</summary><p>{item.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="pql-related">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Продолжить планирование</p><h2 id="pql-related">Полезные страницы по Фукуоку</h2></div>
          <div className={s.related}>
            {config.related.map((item) => <Link className={s.card} href={item.href} key={item.href}><b>{item.title} →</b><span>{item.text}</span></Link>)}
          </div>
        </div>
      </section>

      <section className={s.final} aria-labelledby="pql-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>Бесплатная помощь до поездки</p>
          <h2 id="pql-cta" className={s.orn}>{config.ctaTitle || "Не знаете, как собрать дни на Фукуоке?"}</h2>
          <p>{config.ctaText || "Напишите даты поездки и название отеля — мы бесплатно поможем составить план отдыха на Фукуоке."}</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(source, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <a className={s.btnWa} href={whatsapp} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />Написать GoVietStay</a>
          </div>
        </div>
      </section>

      <RuFooter />
      <RuBar source={source} whatsapp={whatsapp} />
    </main>
  );
}
