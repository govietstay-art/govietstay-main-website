import Image from "next/image";
import Link from "next/link";
import { createHash } from "node:crypto";
import PublicInquiryForm from "../PublicInquiryForm";
import { signaturePath, signatureSlugs, findSignature, type SignatureExperience } from "../../lib/daNangSignatureExperiences";
import { nightCopy, nightPath, priceReference } from "../../lib/nightBitesCityLights";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "./RuShell";

// RU 2027 design for /ru/local-experiences/* (3 signature city tours + Night Bites).
// Copy comes unchanged from lib/daNangSignatureExperiences + lib/nightBitesCityLights.
// Photos are credited Wikimedia Commons destination illustrations (not guest photos).
// Direct upload.wikimedia.org thumbnail (standard 1280px step), served through
// GoVietStay's own image optimizer (next/image), so the guest's browser only
// talks to govietstay.com: no Wikimedia redirect hop, WebP/AVIF, cached at the edge.
const commons = (file: string, _width?: number) => {
  const name = file.replaceAll(" ", "_");
  const h = createHash("md5").update(name).digest("hex");
  const enc = encodeURIComponent(name);
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${h[0]}/${h.slice(0, 2)}/${enc}/1280px-${enc}`;
};
const GUIDE = "Язык гида: стандартно английский. Русскоязычный или италоязычный гид не включён по умолчанию. Свяжитесь с нами заранее: проверим наличие и возможную доплату.";
const imgStyle = { width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block", borderRadius: 14 } as const;

function Hero({ id, crumb, pill, h1, lead, wa, src, img, alt, chips }: { id: string; crumb: string; pill: string; h1: string; lead: string; wa: string; src: string; img: string; alt: string; chips: string[] }) {
  return (
    <section className={s.hero} aria-labelledby={id}>
      <div className={s.heroInner}>
        <div>
          <nav aria-label="Хлебные крошки" className={s.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span><Link href="/ru/danang">Дананг</Link><span aria-hidden="true">/</span><span aria-current="page">{crumb}</span></nav>
          <p className={s.pill}>{pill}</p>
          <h1 id={id}>{h1}</h1>
          <p className={s.lead}>{lead}</p>
          <div className={s.chips}>{chips.map((c) => <span key={c}>{c}</span>)}</div>
          <div className={s.actions}>
            <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Запросить расчёт в Telegram</a>
            <a className={s.btnWa} href={wa} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />WhatsApp</a>
          </div>
        </div>
        <div className={s.heroVisual}>
          <Image className={s.heroImg} src={img} alt={alt} width={1280} height={853} preload sizes="(max-width: 1000px) 100vw, 560px" />
        </div>
      </div>
    </section>
  );
}

function Final({ title, text, wa, src }: { title: string; text: string; wa: string; src: string }) {
  return (
    <section className={s.final} aria-labelledby="exp-cta">
      <div className={s.wrap}>
        <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · Trusted Local Support</p>
        <h2 id="exp-cta" className={s.orn}>{title}</h2>
        <p>{text}</p>
        <div className={s.finalActions}>
          <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
          <a className={s.btnWa} href={wa} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

function Others({ current }: { current?: string }) {
  return (
    <div className={s.related}>
      {signatureSlugs.filter((x) => x !== current).map((slug) => { const e = findSignature(slug); return e ? <Link key={slug} className={s.card} href={signaturePath("ru", slug)}><b>{e.name} →</b><span>{e.copies.ru.duration}</span></Link> : null; })}
      {current ? <Link className={s.card} href={nightPath("ru")}><b>Night Bites & City Lights: вечерний тур →</b><span>Вечерний Дананг</span></Link> : null}
    </div>
  );
}

export function RuSignaturePage({ experience }: { experience: SignatureExperience }) {
  const c = experience.copies.ru;
  const src = "le_" + experience.slug.replace("da-nang-", "").replace(/-/g, "_");
  const wa = "https://wa.me/84937762607?text=" + encodeURIComponent(`Здравствуйте! Прошу рассчитать ${experience.name}. Дата: ... Взрослые/дети и возраст: ... Отель: ... Гид на английском (стандарт) или запрос русского/итальянского: ... Предпочтения по прогулке/машине: ... Подтвердите цену, включённые услуги и отмену.`);
  const ph = experience.photographs;
  return (
    <main className={s.page} lang="ru">
      <RuHeader source={src} />
      <Hero id="exp-title" crumb={experience.name} pill={c.eyebrow} h1={c.h1} lead={c.hero} wa={wa} src={src} img={commons(ph[0].file, 1400)} alt={c.photoAlt[0]} chips={[c.duration, "Пример маршрута"]} />

      <section className={s.sectionIvory} aria-labelledby="exp-price">
        <div className={s.wrap}>
          <div className={s.grid2}>
            <article className={`${s.card} ${s.block}`}><p className={s.cond}>Цена и доступность</p><h2 id="exp-price">{c.price}</h2><p>{c.priceDetail}</p><a className={s.more} href={wa} {...ruExt}>Запросить подробный расчёт →</a></article>
            <article className={`${s.card} ${s.block}`}><p className={s.cond}>Важно знать</p><p>{c.notice}</p><p className={s.warn}>{c.guide}</p></article>
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="exp-story">
        <div className={s.wrap}>
          <div className={s.grid2} style={{ alignItems: "center" }}>
            <div className={s.head}><p className={s.eyebrow}>01 · {c.h1}</p><h2 id="exp-story" className={s.orn}>{c.storyQuestion}</h2><p>{c.story}</p></div>
            <figure style={{ margin: 0 }}><Image src={commons(ph[1].file, 1080)} alt={c.photoAlt[1]} width={1280} height={960} sizes="(max-width: 700px) 100vw, 540px" style={imgStyle} /><figcaption className={s.fine}>{c.sourceNote}</figcaption></figure>
          </div>
          <div className={s.head} style={{ marginTop: 34 }}><h2>{c.whoHeading}</h2></div>
          <ul className={s.check} style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>{c.who.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </section>

      <section id="journey" className={s.sectionIvory} aria-labelledby="exp-route">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Маршрут</p><h2 id="exp-route" className={s.orn}>{c.routeHeading}</h2><p>{c.routeNote}</p></div>
          <ol className={s.steps}>{c.stops.map((st) => <li key={st.time} className={s.card}><b style={{ minWidth: 64, fontSize: 14 }}>{st.time}</b><span><strong>{st.title}.</strong> {st.body}</span></li>)}</ol>
          <div className={s.grid2} style={{ marginTop: 18 }}>
            <Image src={commons(ph[2].file, 900)} alt={c.photoAlt[2]} width={1280} height={960} sizes="(max-width: 700px) 100vw, 540px" style={imgStyle} />
            <Image src={commons(ph[3].file, 900)} alt={c.photoAlt[3]} width={1280} height={960} sizes="(max-width: 700px) 100vw, 540px" style={imgStyle} />
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="exp-design">
        <div className={s.wrap}>
          <div className={s.head}><h2 id="exp-design" className={s.orn}>{c.designHeading}</h2></div>
          <div className={s.grid2}>{c.design.map((d, i) => <article key={d} className={`${s.card} ${s.block}`}><p className={s.cond}>0{i + 1}</p><p>{d}</p></article>)}</div>
          <div className={s.grid2} style={{ marginTop: 16 }}>
            <article className={`${s.card} ${s.block}`}><h3>{c.includedTitle}</h3><ul className={s.check}>{c.intended.map((x) => <li key={x}>{x}</li>)}</ul></article>
            <article className={`${s.card} ${s.block}`}><h3>{c.extraTitle}</h3><ul className={s.check}>{c.extras.map((x) => <li key={x}>{x}</li>)}</ul></article>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="exp-faq">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Вопросы</p><h2 id="exp-faq" className={s.orn}>{c.faqTitle}</h2></div>
          <div className={s.faq}>{c.faq.map(({ q, a }, i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="exp-form">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Заявка</p><h2 id="exp-form">{c.ctaHeading}</h2><p>{c.ctaDescription}</p></div>
          <div className={`${s.card} ${s.block}`}><PublicInquiryForm productCode={experience.slug} productName={c.h1} sourcePage={signaturePath("ru", experience.slug)} locale="ru" /></div>
          <div className={s.head} style={{ marginTop: 34 }}><h2>{c.crossHeading}</h2></div>
          <Others current={experience.slug} />
          <details className={s.fine} style={{ textAlign: "left", marginTop: 18 }}><summary>{c.creditsHeading}</summary><ul>{ph.map((p) => <li key={p.file}><a href={p.link} {...ruExt}>{p.file} — {p.author}</a> · <a href={p.licenseUrl} {...ruExt}>{p.license}</a></li>)}</ul></details>
        </div>
      </section>

      <Final title={c.ctaHeading} text={c.ctaDescription} wa={wa} src={src} />
      <RuFooter />
      <RuBar source={src} whatsapp={wa} />
    </main>
  );
}

const NIGHT_PHOTOS = [
  { file: "Dragon Bridge at night (Danang) - DSC02093.JPG", author: "Daderot", license: "CC0 1.0", href: "https://commons.wikimedia.org/wiki/File:Dragon_Bridge_at_night_(Danang)_-_DSC02093.JPG" },
  { file: "Mi Quang 1A Danang.jpg", author: "Jpatokal", license: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Mi_Quang_1A_Danang.jpg" },
  { file: "Han River at night - Da Nang, Vietnam - DSC02111.JPG", author: "Daderot", license: "CC0 1.0", href: "https://commons.wikimedia.org/wiki/File:Han_River_at_night_-_Da_Nang,_Vietnam_-_DSC02111.JPG" },
  { file: "Han River walkway at night - Da Nang, Vietnam - DSC02131.JPG", author: "Daderot", license: "CC0 1.0", href: "https://commons.wikimedia.org/wiki/File:Han_River_walkway_at_night_-_Da_Nang,_Vietnam_-_DSC02131.JPG" },
];

export function RuNightBitesPage() {
  const c = nightCopy.ru;
  const src = "le_night_bites";
  const price = (n: number) => `${n.toLocaleString("ru-RU")} VND`;
  const base = price(priceReference.proposedWithoutCruiseVnd);
  const cruise = price(priceReference.proposedWithCruiseVnd);
  const wa = "https://wa.me/84937762607?text=" + encodeURIComponent("Здравствуйте! Прошу точный расчёт Night Bites & City Lights. Дата: ... Гости: ... Отель: ... Язык гида: ... Круиз: да/нет. Подтвердите итоговую цену, транспорт, включённые услуги и условия отмены.");
  return (
    <main className={s.page} lang="ru">
      <RuHeader source={src} />
      <Hero id="night-title" crumb="Вечерний Дананг" pill={c.kicker} h1={c.h1} lead={c.tagline} wa={wa} src={src} img={commons(NIGHT_PHOTOS[0].file, 1400)} alt={c.photoAlt[0]} chips={[c.duration, c.availability]} />

      <section className={s.sectionIvory} aria-labelledby="night-price">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>{c.priceLabel}</p><h2 id="night-price" className={s.orn}>{c.priceHeading}</h2><p>{c.priceCondition}</p></div>
          <div className={s.grid2}>
            {[{ name: c.baseTitle, amount: base, features: c.baseFeatures }, { name: c.cruisePackageTitle, amount: cruise, features: c.cruiseFeatures }].map((p) => (
              <article key={p.name} className={`${s.card} ${s.block}`}><h3>{p.name}</h3><p className={s.addPrice}>{p.amount}</p><p className={s.cond}>{c.ribbon}</p><ul className={s.check}>{p.features.map((f) => <li key={f}>{f}</li>)}</ul><a className={s.more} href={wa} {...ruExt}>{c.ask} →</a></article>
            ))}
          </div>
          <p className={s.notice}>{c.finalPrice}</p>
          <p className={s.warn}>{GUIDE}</p>
        </div>
      </section>

      <section className={s.section} aria-labelledby="night-story">
        <div className={s.wrap}>
          <div className={s.grid2} style={{ alignItems: "center" }}>
            <div className={s.head}><p className={s.eyebrow}>01 · {c.h1}</p><h2 id="night-story" className={s.orn}>{c.introTitle}</h2><p>{c.intro}</p></div>
            <figure style={{ margin: 0 }}><Image src={commons(NIGHT_PHOTOS[2].file, 1080)} alt={c.photoAlt[2]} width={1280} height={960} sizes="(max-width: 700px) 100vw, 540px" style={imgStyle} /><figcaption className={s.fine}>{c.sourcePhoto}</figcaption></figure>
          </div>
          <div className={s.head} style={{ marginTop: 34 }}><h2>{c.whoTitle}</h2></div>
          <ul className={s.check} style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>{c.who.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </section>

      <section id="journey" className={s.sectionIvory} aria-labelledby="night-route">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Маршрут</p><h2 id="night-route" className={s.orn}>{c.journeyTitle}</h2><p>{c.journeyIntro}</p></div>
          <ol className={s.steps}>{c.itinerary.map((st) => <li key={st.time} className={s.card}><b style={{ minWidth: 64, fontSize: 14 }}>{st.time}</b><span><strong>{st.title}.</strong> {st.detail}</span></li>)}</ol>
          <div className={s.grid2} style={{ marginTop: 18 }}>
            <Image src={commons(NIGHT_PHOTOS[1].file, 900)} alt={c.photoAlt[1]} width={1280} height={960} sizes="(max-width: 700px) 100vw, 540px" style={imgStyle} />
            <Image src={commons(NIGHT_PHOTOS[3].file, 900)} alt={c.photoAlt[3]} width={1280} height={960} sizes="(max-width: 700px) 100vw, 540px" style={imgStyle} />
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="night-diff">
        <div className={s.wrap}>
          <div className={s.head}><h2 id="night-diff" className={s.orn}>{c.differencesTitle}</h2></div>
          <div className={s.grid2}>{c.differences.map((d, i) => <article key={d} className={`${s.card} ${s.block}`}><p className={s.cond}>0{i + 1}</p><p>{d}</p></article>)}</div>
          <div className={s.grid2} style={{ marginTop: 16 }}>
            <article className={`${s.card} ${s.block}`}><h3>{c.inclusionsTitle}</h3><ul className={s.check}>{c.intended.map((x) => <li key={x}>{x}</li>)}</ul></article>
            <article className={`${s.card} ${s.block}`}><h3>{c.excludedTitle}</h3><ul className={s.check}>{c.excluded.map((x) => <li key={x}>{x}</li>)}</ul></article>
            <article className={`${s.card} ${s.block}`}><h3>{c.cruiseTitle}</h3><p>{c.cruiseText}</p></article>
            <article className={`${s.card} ${s.block}`}><h3>{c.safetyTitle}</h3><p>{c.safety}</p><a className={s.more} href="https://danangfantasticity.com/en/travel-information/key-times-to-save-for-your-da-nang-travel-itinerary" {...ruExt}>Официальный календарь событий Дананга ↗</a></article>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="night-faq">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Вопросы</p><h2 id="night-faq" className={s.orn}>{c.faqTitle}</h2></div>
          <div className={s.faq}>{c.faq.map(({ q, a }, i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
          <div className={s.head} style={{ marginTop: 34 }}><h2>Другие индивидуальные впечатления</h2></div>
          <Others />
          <details className={s.fine} style={{ textAlign: "left", marginTop: 18 }}><summary>{c.credit}</summary><ul>{NIGHT_PHOTOS.map((p) => <li key={p.file}><a href={p.href} {...ruExt}>{p.file} — {p.author}</a> · {p.license}</li>)}</ul></details>
        </div>
      </section>

      <Final title={c.planningCTA} text={c.ctaHint} wa={wa} src={src} />
      <RuFooter />
      <RuBar source={src} whatsapp={wa} />
    </main>
  );
}
