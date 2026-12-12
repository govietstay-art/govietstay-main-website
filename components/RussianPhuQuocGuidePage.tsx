// gvs-ru-pq-cluster-v1 · 2027 design (same family as the /ru home)
import Image from "next/image";
import Link from "next/link";
import type { RussianPhuQuocPage } from "../lib/russian-phu-quoc-cluster";
import { phuQuocHubOptions, phuQuocHubBookingChecklist, phuQuocHubFAQs } from "../lib/seo/phuQuocRuHub";
import { buildWhatsappInquiryUrl } from "../lib/seo/whatsappInquiry";
import { RU_CONTACT } from "../lib/russia/channels";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "./ru/RuShell";

export default function RussianPhuQuocGuidePage({ page }: { page: RussianPhuQuocPage }) {
  const whatsappText = `Здравствуйте! Я читаю страницу «${page.shortTitle}». Подскажите, пожалуйста. Отель: ___. Даты: ___. Нас: ___. Дети: ___.`;
  const whatsappUrl = buildWhatsappInquiryUrl(page.whatsappText ?? whatsappText);
  const src = page.slug === "index" ? "pq" : `pq_${page.slug}`;
  const hub = page.slug === "index";
  // alternate backgrounds; the hub has one extra block
  const bg = (i: number) => ((i + (hub ? 1 : 0)) % 2 ? s.sectionIvory : s.section);

  return (
    <main className={s.page} lang="ru">
      <RuHeader source={src} />

      <section className={s.hero} aria-labelledby="pq-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}>
              <Link href="/ru">Главная</Link><span aria-hidden="true">/</span>
              {hub ? (
                <span aria-current="page">Фукуок</span>
              ) : (
                <><Link href="/ru/phu-quoc">Фукуок</Link><span aria-hidden="true">/</span><span aria-current="page">{page.shortTitle}</span></>
              )}
            </nav>
            <p className={s.pill}>{page.eyebrow}</p>
            <h1 id="pq-title">{page.title}</h1>
            <p className={s.lead}>{page.lead}</p>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Спросить в Telegram</a>
              <Link className={s.btnGhost} href="/ru/tours/phu-quoc">Экскурсии на Фукуоке</Link>
            </div>
            <ul className={s.assure}>
              <li>Спросить GoVietStay бесплатно</li>
              <li>Цена и условия — письменно, до оплаты</li>
            </ul>
            <p className={s.alt}>Удобнее WhatsApp? <a href={whatsappUrl} {...ruExt}>Написать в WhatsApp</a> · <Link href="/ru/phu-quoc-help">Местная помощь на русском</Link></p>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src={page.image} alt={`${page.shortTitle} — Фукуок, Вьетнам`} width={1200} height={1260} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.section} aria-label="Короткий ответ">
        <div className={s.wrap}>
          <div className={s.answerGrid}>
            <div className={`${s.card} ${s.answer}`}>
              <p className={s.eyebrow}>Короткий ответ</p>
              <p>{page.quickAnswer}</p>
            </div>
            <div className={s.facts}>
              {page.facts.map((fact) => (
                <div key={fact.label} className={s.fact}><small>{fact.label}</small><b>{fact.value}</b></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {hub ? (
        <section className={s.sectionIvory} aria-labelledby="phu-quoc-how-to-choose">
          <div className={s.wrap}>
            <div className={s.head}>
              <p className={s.eyebrow}>Сравнение без лишних продаж</p>
              <h2 id="phu-quoc-how-to-choose" className={s.orn}>Как выбрать экскурсию на Фукуоке под свой отпуск</h2>
              <p>Начните с географии отеля и того, зачем вам нужен организованный маршрут. Иногда удобнее заказать катер или частную машину, а иногда — самостоятельно провести день рядом с гостиницей. Ниже четыре формата, их реальные отличия и вопросы перед оплатой.</p>
            </div>
            <div className={s.grid2}>
              {phuQuocHubOptions.map((option) => (
                <article key={option.title} className={`${s.card} ${s.optCard}`}>
                  <h3>{option.title}</h3>
                  <p><strong>Кому подходит:</strong> {option.bestFor}</p>
                  <p><strong>Как сравнить:</strong> {option.howToChoose}</p>
                  <p className={s.warn}><strong>Проверьте до оплаты:</strong> {option.important}</p>
                  <Link href={option.href} style={{ marginTop: 14 }}>{option.linkText} →</Link>
                </article>
              ))}
            </div>
            <div className={`${s.card} ${s.block}`} style={{ marginTop: 18 }}>
              <h3>Что отправить, чтобы получить точную программу и цену</h3>
              <p>Сначала получите полезный маршрут, а затем сравните полную стоимость. Мы не будем считать групповой катер, частную машину и экскурсию с гидом одинаковыми продуктами.</p>
              <ul className={s.check}>
                {phuQuocHubBookingChecklist.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className={s.actions} style={{ marginTop: 18 }}>
                <a className={s.btnTg} href={ruTg(src, "checklist")} {...ruExt}><RuIco name="telegram" size={20} />Получить рекомендации на русском</a>
                <a className={s.btnWa} href={whatsappUrl} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
              </div>
            </div>
            <div className={s.head} style={{ marginTop: 40, marginBottom: 18 }}>
              <h3 style={{ fontSize: 26, margin: 0 }}>Короткие ответы перед выбором</h3>
            </div>
            <div className={s.faq}>
              {phuQuocHubFAQs.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className={bg(1)} aria-label="Подробно">
        <div className={s.wrap}>
          <div className={s.grid2}>
            {page.sections.map((section) => (
              <article key={section.heading} className={`${s.card} ${s.block}`}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul className={s.check}>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={bg(2)} aria-labelledby="pq-advice">
        <div className={s.wrap}>
          <div className={`${s.card} ${s.answer}`}>
            <p className={s.eyebrow}>Местный взгляд</p>
            <h2 id="pq-advice" className={s.orn} style={{ fontSize: "clamp(24px,2.6vw,34px)", margin: "0 0 16px" }}>{page.adviceTitle}</h2>
            <p>{page.advice}</p>
          </div>
        </div>
      </section>

      <section className={bg(3)} aria-labelledby="pq-checklist">
        <div className={s.wrap}>
          <div className={s.stepsGrid}>
            <div className={s.head}>
              <p className={s.eyebrow}>Перед поездкой</p>
              <h2 id="pq-checklist" className={s.orn}>{page.checklistTitle}</h2>
            </div>
            <ol className={s.steps}>
              {page.checklist.map((item, index) => (
                <li key={item} className={s.card}><b>{index + 1}</b><span>{item}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={bg(4)} aria-labelledby="pq-faq">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Вопросы и ответы</p>
            <h2 id="pq-faq" className={s.orn}>Частые вопросы</h2>
          </div>
          <div className={s.faq}>
            {page.faq.map((item, i) => (
              <details key={item.question} open={i === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={bg(5)} aria-labelledby="pq-related">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Дальше по теме</p>
            <h2 id="pq-related">Продолжить планирование Фукуока</h2>
          </div>
          <div className={s.related}>
            {page.related.map((item) => (
              <Link key={item.href} href={item.href} className={s.card}><b>{item.label} →</b><span>{item.text}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className={bg(6)} aria-labelledby="pq-sources">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Источники</p>
            <h2 id="pq-sources">Информация проверена по русскоязычным и официальным источникам</h2>
            <p>Расписания, билеты, погода и условия на острове меняются. Мы используем источники для проверки фактов и пишем рекомендации своими словами. Перед оплатой перепроверяйте актуальные условия на вашу дату.</p>
          </div>
          <div className={s.related}>
            {page.sources.map((source) => (
              <a key={source.href} href={source.href} {...ruExt} className={s.card}><b>{source.label} ↗</b></a>
            ))}
          </div>
          <p className={s.small}>Обновлено: {hub ? "28 сентября 2026 года" : "10 сентября 2026 года"}.</p>
        </div>
      </section>

      <section className={s.final} aria-labelledby="pq-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · Trusted Local Support</p>
          <h2 id="pq-cta" className={s.orn}>Напишите отель и даты — начнём с полезного совета</h2>
          <p>Не нужно сначала выбирать экскурсию. Опишите поездку — мы подскажем по-русски, что логично именно для вашего района и количества дней.</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram · Помощник 24/7</a>
            <a className={s.btnWa} href={whatsappUrl} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
          </div>
          <p className={s.small}><a href={RU_CONTACT.telegramContact} {...ruExt} style={{ textDecoration: "underline" }}>Написать команде в Telegram</a> · WhatsApp +84 937 762 607</p>
        </div>
      </section>

      <RuFooter />
      <RuBar source={src} whatsapp={whatsappUrl} />
    </main>
  );
}
