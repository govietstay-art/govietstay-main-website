import Image from "next/image";
import Link from "next/link";
import { stayCopy, stayPaths } from "../seo/NewStayLanding";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "./RuShell";

// RU 2027 design for /ru/medovyy-mesyats-vo-vetname and /ru/phu-quoc/villy-s-chastnym-basseynom.
// Copy is the existing RU copy from NewStayLanding (unchanged); EN/IT keep the old component.
type Topic = "honeymoon" | "villas";
const HERO: Record<Topic, { src: string; w: number; h: number; alt: string }> = {
  honeymoon: { src: "/hero-hoian-new.png", w: 1536, h: 1024, alt: "Вечерний Хойан с фонариками — фото направления" },
  villas: { src: "/phu-quoc/ru-cluster/hero-sunset.png", w: 1734, h: 907, alt: "Закат на Фукуоке — фото направления" },
};

export default function RuStayPage({ topic }: { topic: Topic }) {
  const p = stayCopy.ru[topic];
  const other: Topic = topic === "honeymoon" ? "villas" : "honeymoon";
  const src = topic === "honeymoon" ? "honeymoon" : "villas";
  const wa = "https://wa.me/84937762607?text=" + encodeURIComponent(topic === "honeymoon" ? "Здравствуйте! Планируем медовый месяц во Вьетнаме. Даты: … Ночей: … Бюджет: … Отель или вилла: …" : "Здравствуйте! Ищем виллу с частным бассейном на Фукуоке. Даты: … Взрослых: … Дети (возраст): … Спален: … Бюджет: …");
  const hero = HERO[topic];
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <main className={s.page} lang="ru">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
      <RuHeader source={src} />
      <section className={s.hero} aria-labelledby="stay-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span>{topic === "villas" ? <><Link href="/ru/phu-quoc">Фукуок</Link><span aria-hidden="true">/</span></> : null}<span aria-current="page">{topic === "honeymoon" ? "Медовый месяц" : "Виллы с бассейном"}</span></nav>
            <p className={s.pill}>{p.eyebrow}</p>
            <h1 id="stay-title">{p.title}</h1>
            <p className={s.lead}>{p.intro}</p>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />{p.cta}</a>
              <a className={s.btnWa} href={wa} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
            </div>
            <ul className={s.assure}><li>Индивидуальный темп</li><li>Наличие и цены подтверждаем до оплаты</li><li>Ответ на русском</li></ul>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
            <p className={s.fine}>Фото направления · конкретное размещение подтверждается отдельно</p>
          </div>
        </div>
      </section>

      <section id="guide" className={s.sectionIvory} aria-labelledby="stay-benefits">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>01 · GoVietStay</p><h2 id="stay-benefits" className={s.orn}>{p.benefitsTitle}</h2><p>{p.benefitsIntro}</p></div>
          <div className={s.grid3}>{p.benefits.map(([t, b]) => <article key={t} className={`${s.card} ${s.block}`}><h3>{t}</h3><p>{b}</p></article>)}</div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="stay-steps">
        <div className={s.wrap}>
          <div className={s.stepsGrid}>
            <div className={s.head}><p className={s.eyebrow}>02 · Чек-лист</p><h2 id="stay-steps" className={s.orn}>{p.stepsTitle}</h2></div>
            <ol className={s.steps}>{p.steps.map(([t, b], i) => <li key={t} className={s.card}><b>{i + 1}</b><span><strong>{t}.</strong> {b}</span></li>)}</ol>
          </div>
          <p className={s.notice}>{p.note}</p>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="stay-faq">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>03 · Вопросы</p><h2 id="stay-faq" className={s.orn}>Частые вопросы</h2></div>
          <div className={s.faq}>{p.faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
          <div className={s.related} style={{ marginTop: 22 }}>
            <Link className={s.card} href={stayPaths.ru[other]}><b>{p.related} →</b><span>{p.other}</span></Link>
            <Link className={s.card} href="/ru/phu-quoc"><b>Путеводитель по Фукуоку →</b><span>Районы, транспорт, сезон</span></Link>
            <Link className={s.card} href="/ru/hoi-an"><b>Хойан →</b><span>Старый город и фонарики</span></Link>
          </div>
        </div>
      </section>

      <section className={s.final} aria-labelledby="stay-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · Trusted Local Support</p>
          <h2 id="stay-cta" className={s.orn}>{p.ctaTitle}</h2>
          <p>{p.ctaDescription}</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <a className={s.btnWa} href={wa} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
          </div>
        </div>
      </section>
      <RuFooter />
      <RuBar source={src} whatsapp={wa} />
    </main>
  );
}
