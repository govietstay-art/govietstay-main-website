"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Locale, TourLanding } from "../lib/tour-landing-data";
import PublicInquiryForm from "./PublicInquiryForm";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "./ru/RuShell";

// /ru/tours/[slug] (currently Cham Island). 2027 design, same family as the /ru home.
// Content, prices and cancellation terms are unchanged; only layout and the
// Cham sections (previously shown in English on the Russian page) are localized.

const PHONE = "84937762607";
const money = (value: number) => new Intl.NumberFormat("en-US").format(value) + " VND";
const HERO: Record<string, { src: string; alt: string }> = {
  "cham-island": { src: "/tour/cham-island/guest-on-island.jpg", alt: "Гостья GoVietStay на пляже острова Чам" },
};

type BookingState = { date: string; adults: string; children: string; childDetails: string; hotel: string; language: string; addOn: string };

export default function TourLandingPage({ tour, locale }: { tour: TourLanding; locale: Locale }) {
  const isRu = locale === "ru";
  const isCham = tour.slug === "cham-island";
  const [booking, setBooking] = useState<BookingState>({ date: "", adults: "2", children: "0", childDetails: "", hotel: "", language: isRu ? "Русский" : "English", addOn: "none" });
  const selectedAddOn = tour.addOns?.find((item) => item.id === booking.addOn);
  const message = `Здравствуйте, GoVietStay! Я хочу проверить места на экскурсию «${tour.title}».\n\nДата: ${booking.date || "не указана"}\nВзрослые: ${booking.adults || "не указано"}\nДети: ${booking.children || "0"}\nВозраст/рост детей: ${booking.childDetails || "нет"}\nОтель: ${booking.hotel || "не указан"}\nДополнительная активность: ${selectedAddOn ? `${selectedAddOn.title} (+${money(selectedAddOn.price)} за участника)` : "не выбрана"}\nЯзык поддержки: ${booking.language}\nИсточник: TikTok / страница GoVietStay\n\nПожалуйста, подтвердите наличие мест, трансфер, погоду, возможность участия и точную стоимость до оплаты.`;
  const whatsapp = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  const src = `tour_${tour.slug}`;
  const hero = HERO[tour.slug] ?? { src: tour.image, alt: tour.title };
  const cancellationTerms = [
    "Отмена не позднее чем за 24 часа до отправления — бесплатно.",
    "При отмене за 12–24 часа до отправления взимается 50% полной стоимости бронирования.",
    "При отмене менее чем за 12 часов, отмене непосредственно перед отправлением или неявке взимается 100% полной стоимости бронирования.",
  ];
  const field = (name: keyof BookingState, value: string) => setBooking({ ...booking, [name]: value });

  return (
    <main className={s.page} lang="ru">
      <RuHeader source={src} />

      <section className={s.hero} aria-labelledby="tour-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}>
              <Link href="/ru">Главная</Link><span aria-hidden="true">/</span><Link href="/ru/danang">Дананг</Link><span aria-hidden="true">/</span><span aria-current="page">Экскурсия</span>
            </nav>
            <p className={s.pill}>{tour.eyebrow}</p>
            <h1 id="tour-title">{tour.title}</h1>
            <p className={s.lead}>{tour.promise}</p>
            <div className={s.chips}><span>{tour.duration}</span><span>{tour.location}</span><span>от {money(tour.adultPrice)}</span></div>
            <div className={s.actions}>
              <a className={s.btnGhost} href="#book">Проверить дату и цену</a>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Спросить в Telegram</a>
            </div>
            <ul className={s.assure}>
              <li>Проверка мест бесплатна</li>
              <li>Погода, трансфер и итоговая сумма — до оплаты</li>
            </ul>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src={hero.src} alt={hero.alt} width={1200} height={1050} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.section} aria-label="Программа и бронирование">
        <div className={s.wrap}>
          <div className={s.tourGrid}>
            <div className={s.tourMain}>
              <article className={`${s.card} ${s.block}`}><h2>Главное</h2><ul className={s.check}>{tour.highlights.map((i) => <li key={i}>{i}</li>)}</ul></article>
              <article className={`${s.card} ${s.block}`}>
                <h2>Программа</h2>
                <ol className={s.steps}>{tour.itinerary.map((item, i) => <li key={item}><b>{i + 1}</b><span>{item}</span></li>)}</ol>
              </article>
              <div className={s.grid2}>
                <article className={`${s.card} ${s.block}`}><h2>Включено</h2><ul className={s.check}>{tour.included.map((i) => <li key={i}>{i}</li>)}</ul></article>
                <article className={`${s.card} ${s.block}`}><h2>Не включено</h2><ul className={s.check}>{tour.excluded.map((i) => <li key={i}>{i}</li>)}</ul></article>
              </div>
              <article className={`${s.card} ${s.block}`}>
                <h2>Важные условия</h2>
                <ul className={s.check}>{[...tour.policies, ...cancellationTerms].map((i) => <li key={i}>{i}</li>)}</ul>
                <p style={{ marginTop: 12 }}><Link className={s.more} href="/ru/cancellation-policy">Условия отмены →</Link></p>
              </article>
            </div>

            <aside id="book" className={`${s.card} ${s.bookCard}`} style={{ scrollMarginTop: 80 }}>
              <p className={s.eyebrow}>Цена от</p>
              <p className={s.price}>Взрослый: <b>{money(tour.adultPrice)}</b></p>
              <p className={s.price}>Ребёнок: <strong>{money(tour.childPrice)}</strong></p>
              <p className={s.priceNote}>{tour.priceNote}</p>
              {isCham && (
                <div className={s.fields}>
                  <h2>Проверьте вашу дату</h2>
                  <label>Дата поездки<input type="date" value={booking.date} onChange={(e) => field("date", e.target.value)} /></label>
                  <div className={s.fields2}>
                    <label>Взрослые<input inputMode="numeric" value={booking.adults} onChange={(e) => field("adults", e.target.value)} /></label>
                    <label>Дети<input inputMode="numeric" value={booking.children} onChange={(e) => field("children", e.target.value)} /></label>
                  </div>
                  <label>Возраст и рост детей<input value={booking.childDetails} onChange={(e) => field("childDetails", e.target.value)} placeholder="Например: 6 лет, 118 см" /></label>
                  <label>Название отеля<input value={booking.hotel} onChange={(e) => field("hotel", e.target.value)} placeholder="Отель в Дананге или Хойане" /></label>
                  <label>Дополнительная активность
                    <select value={booking.addOn} onChange={(e) => field("addOn", e.target.value)}>
                      <option value="none">Без дополнительной активности</option>
                      {(tour.addOns || []).map((item) => <option key={item.id} value={item.id}>{item.title} (+{money(item.price)})</option>)}
                    </select>
                  </label>
                </div>
              )}
              <div className={s.bookBtns}>
                <a className={s.btnWa} href={whatsapp} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />Проверить места в WhatsApp</a>
                <a className={s.btnTg} href={ruTg(src, "book")} {...ruExt}><RuIco name="telegram" size={20} />Спросить в Telegram</a>
              </div>
              <p className={s.fine}>Проверка мест бесплатна. Бронирование подтверждается только после ответа GoVietStay. Предоплата 30% — после подтверждения.</p>
              <div style={{ marginTop: 16 }}><PublicInquiryForm productCode={tour.slug} productName={tour.title} sourcePage={"/ru/tours/" + tour.slug} locale="ru" compact /></div>
            </aside>
          </div>
        </div>
      </section>

      {isCham && <ChamSections tour={tour} />}

      <section className={s.final} aria-labelledby="tour-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · Дананг · Хойан</p>
          <h2 id="tour-cta" className={s.orn}>Проверим погоду и места до оплаты</h2>
          <p>Отправьте дату, количество гостей и название отеля. Мы ответим на русском и подтвердим каждую деталь.</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <a className={s.btnWa} href={whatsapp} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
          </div>
          <p className={s.small}>WhatsApp: +84 937 762 607</p>
        </div>
      </section>

      <RuFooter />
      <RuBar source={src} whatsapp={whatsapp} />
    </main>
  );
}

function ChamSections({ tour }: { tour: TourLanding }) {
  return (
    <>
      <section className={s.sectionIvory} aria-labelledby="cham-guests">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Реальные гости GoVietStay</p>
            <h2 id="cham-guests" className={s.orn}>От встречи у отеля до дня на пляже</h2>
            <p>Настоящие моменты поездки: встреча гостей перед выездом и море на острове Чам.</p>
          </div>
          <div className={s.photos}>
            <figure><img src="/tour/cham-island/guest-pickup.jpg" alt="Гости GoVietStay перед трансфером на остров Чам" width={1536} height={2048} loading="lazy" /><figcaption>Встреча и трансфер</figcaption></figure>
            <figure><img src="/tour/cham-island/guest-on-island.jpg" alt="Гостья GoVietStay на пляже острова Чам" width={1536} height={2048} loading="lazy" /><figcaption>Реальный день на острове</figcaption></figure>
          </div>
        </div>
      </section>

      {tour.addOns?.length ? (
        <section className={s.section} aria-labelledby="cham-addons">
          <div className={s.wrap}>
            <div className={s.head}>
              <p className={s.eyebrow}>Дополнительно под водой</p>
              <h2 id="cham-addons" className={s.orn}>Sea Walk или дайвинг с инструктором</h2>
              <p>Каждая активность оплачивается дополнительно к стандартному туру. Бронируйте заранее: количество мест в день ограничено.</p>
            </div>
            <div className={s.grid2}>
              {tour.addOns.map((item) => (
                <article key={item.id} className={`${s.card} ${s.block}`}>
                  <h3>{item.title}</h3>
                  <p className={s.addPrice}>+ {money(item.price)}</p>
                  <p className={s.cond}>за участника · к цене тура</p>
                  <p>{item.description}</p>
                  <ul className={s.check}>{item.notes.map((n) => <li key={n}>{n}</li>)}</ul>
                </article>
              ))}
            </div>
            <p className={s.notice}><strong>Безопасность.</strong> Участие подтверждается только после проверки возраста и здоровья. Погода, состояние моря и решение оператора или инструктора — в приоритете. Заранее сообщите о беременности, болезнях сердца, давлении, астме, недавних операциях и других состояниях.</p>
          </div>
        </section>
      ) : null}

      {tour.reviews?.length ? (
        <section className={s.sectionIvory} aria-labelledby="cham-reviews">
          <div className={s.wrap}>
            <div className={s.head}>
              <p className={s.eyebrow}>Проверенные сообщения</p>
              <h2 id="cham-reviews" className={s.orn}>Что пишут гости после поездки</h2>
              <p>Настоящие ответы гостей в WhatsApp. Оригиналы можно открыть. <a className={s.more} href="https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic" {...ruExt}>Отзывы GoVietStay в Google ↗</a></p>
            </div>
            <div className={s.grid3}>
              {tour.reviews.map((r) => (
                <article key={r.image} className={`${s.card} ${s.block}`}>
                  <p className={s.quote}>«{r.quote}»</p>
                  {r.context && <p>{r.context}</p>}
                  <p className={s.quoteMeta}><b>{r.name}</b> · WhatsApp · остров Чам · <a href={r.image} {...ruExt}>оригинал сообщения</a></p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className={s.section} aria-labelledby="cham-why">
        <div className={s.wrap}>
          <div className={s.grid2}>
            <article className={`${s.card} ${s.block}`}>
              <p className={s.eyebrow}>Почему GoVietStay</p>
              <h2 id="cham-why">Больше, чем билет: местная поддержка на каждом шаге</h2>
              <ul className={s.check}>{(tour.whyBook || []).map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
            <article className={`${s.card} ${s.block}`}>
              <p className={s.eyebrow}>Что взять с собой</p>
              <h2>Список на день у моря</h2>
              <ul className={s.check}>{(tour.packing || []).map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      {tour.faqs?.length ? (
        <section className={s.sectionIvory} aria-labelledby="cham-faq">
          <div className={s.wrap}>
            <div className={s.head}>
              <p className={s.eyebrow}>Вопросы и ответы</p>
              <h2 id="cham-faq" className={s.orn}>Частые вопросы</h2>
            </div>
            <div className={s.faq}>
              {tour.faqs.map((item, i) => (
                <details key={item.question} open={i === 0}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
