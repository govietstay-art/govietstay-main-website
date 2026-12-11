"use client";

import Image from "next/image";
import Link from "next/link";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "./ru/RuShell";
import { useMemo, useState } from "react";
import PublicInquiryForm from "./PublicInquiryForm";

const PHONE = "84937762607";

const morning = [
  ["07:30–08:00", "Трансфер из отеля", "Встреча в выбранных отелях Дананга."],
  ["09:00", "Канатная дорога", "Прибытие в Sun World Ba Na Hills и подъём на гору."],
  ["09:30–11:30", "Золотой мост и сады", "Золотой мост, Le Jardin D’Amour и пагода Linh Ung."],
  ["11:30–12:45", "Обед «шведский стол»", "Обед согласно подтверждённому пакету экскурсии."],
  ["13:00–15:30", "Французская деревня и Fantasy Park", "Свободное время для посещения объектов стандартной программы."],
  ["15:30–17:00", "Спуск и возвращение", "Спуск по канатной дороге и трансфер обратно в Дананг."],
];

const evening = [
  ["13:00 / 13:30–14:00", "Трансфер из отеля", "Хойан — около 13:00; Дананг — около 13:30–14:00."],
  ["15:00", "Канатная дорога", "Прибытие на станцию и начало дневной программы."],
  ["15:30–16:30", "Золотой мост", "Золотой мост, пагода Linh Ung и цветочные сады."],
  ["16:30–17:15", "Французская деревня", "Прогулка и свободное время на высоте 1 487 метров."],
  ["17:15–18:45", "Ужин «шведский стол»", "Ужин в Beer Plaza, вечерние фотографии и прогулка."],
  ["18:45–19:20", "Спуск по канатной дороге", "Сбор на станции, спуск и посадка в автомобиль."],
  ["20:30 / 21:15", "Возвращение в отель", "Ориентировочное прибытие в Дананг / Хойан."],
];

const included = [
  "Трансфер из отеля и обратно в подтверждённой зоне",
  "Англоговорящий гид",
  "Билет на канатную дорогу туда и обратно",
  "Вход в Ba Na Hills и на Золотой мост",
  "Обед или ужин «шведский стол» по выбранной программе",
  "Бутилированная вода",
  "НДС (VAT)",
];

const excluded = [
  "Музей восковых фигур и винный погреб",
  "Билеты без очереди или приоритетный вход",
  "Игры с призами и платные развлечения",
  "Alpine Coaster и другие платные активности",
  "Личные расходы и услуги, не указанные выше",
  "Чаевые гиду",
];

const faqs = [
  ["Какая программа менее многолюдна?", "Дневная и вечерняя программа иногда бывает спокойнее, но гарантировать это невозможно. Ba Na Hills — очень популярное место, и количество посетителей быстро меняется."],
  ["Может ли GoVietStay гарантировать время на Золотом мосту?", "Нет. Гид следует расписанию и фактической ситуации. Очереди, погода, работа канатной дороги и движение группы могут изменить время на каждом объекте."],
  ["На каком языке говорит гид?", "В стандартной групповой экскурсии работает англоговорящий гид. Русскоязычного гида или сопровождение необходимо запросить и подтвердить отдельно."],
  ["Подходит ли экскурсия детям?", "Да. До бронирования сообщите возраст и рост каждого ребёнка: тариф определяется действующими правилами оператора по росту."],
  ["Что произойдёт при изменении погоды?", "Погода в горах быстро меняется. Программа может корректироваться из-за безопасности, видимости, работы канатной дороги или официальных указаний. Погода и видимость не гарантируются."],
];

const reviews = [
  {
    name: "Mehak Khanna",
    quote: "Сервис 10/10. David и Terry очень профессиональны и всегда готовы помочь. Наша поездка в Ba Na Hills была замечательной благодаря GoVietStay.",
    detail: "Индивидуальная экскурсия · личный автомобиль · поддержка во время поездки",
    image: "/tour/ba-na-hills/reviews/mehak-google.png",
  },
  {
    name: "Ryan",
    quote: "Потрясающая поездка! Наше первое путешествие в Дананг с GoVietStay. Отличный сервис и очень полезная поддержка. Рекомендуем!",
    detail: "Отзыв Google с настоящими фотографиями гостей Ba Na Hills",
    image: "/tour/ba-na-hills/reviews/ryan-google.png",
  },
  {
    name: "Гость GoVietStay",
    quote: "Искренняя благодарность туристической компании, особенно Анне и Дэвиду, которые всё очень понятно объяснили. Они уделили нам время от всего сердца, как родным.",
    detail: "Оригинальный русскоязычный отзыв гостя в Google",
    image: "/tour/ba-na-hills/reviews/russian-family-google.png",
  },
  {
    name: "Dariga Baitleuova",
    quote: "Прекрасный, незабываемый отдых. Спасибо Анне и Дэвиду! Вкусный ужин стал неожиданным сюрпризом — это было вау! Всем рекомендую.",
    detail: "Оригинальный русскоязычный отзыв гостя в Google",
    image: "/tour/ba-na-hills/reviews/dariga-google.png",
  },
];

export default function Home() {
  const [option, setOption] = useState<"morning" | "evening">("morning");
  const [booking, setBooking] = useState({ date: "", adults: "2", children: "0", childInfo: "", hotel: "" });
  const itinerary = option === "morning" ? morning : evening;
  const optionName = option === "morning" ? "Утренняя классическая экскурсия" : "Дневная и вечерняя экскурсия";

  const whatsapp = useMemo(() => {
    const message = `Здравствуйте, GoVietStay! Я хочу проверить наличие мест на экскурсию Ba Na Hills: ${optionName}.

Дата: ${booking.date || "не указана"}
Взрослые: ${booking.adults || "не указано"}
Дети: ${booking.children || "0"}
Возраст/рост детей: ${booking.childInfo || "нет"}
Отель: ${booking.hotel || "не указан"}
Язык гида: английский

Я понимаю, что в Ba Na Hills может быть очень многолюдно и невозможно гарантировать количество посетителей, очереди, погоду, видимость и фактическую ситуацию. Пожалуйста, подтвердите наличие мест, трансфер, питание и точную стоимость до оплаты.`;
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  }, [booking, optionName]);

  const src = "tour_ba_na_hills";
  const pick = (o: "morning" | "evening") => setOption(o);

  return (
    <main className={s.page} lang="ru">
      <RuHeader source={src} />

      <section className={s.hero} aria-labelledby="bana-title">
        <div className={s.heroInner}>
          <div id="top">
            <nav aria-label="Хлебные крошки" className={s.crumbs}>
              <Link href="/ru">Главная</Link><span aria-hidden="true">/</span><Link href="/ru/danang">Дананг</Link><span aria-hidden="true">/</span><span aria-current="page">Ba Na Hills</span>
            </nav>
            <p className={s.pill}>Два варианта поездки в Ba Na Hills</p>
            <h1 id="bana-title">Золотой мост утром или вечером</h1>
            <p className={s.lead}>Выберите классическую дневную программу или более поздний выезд с ужином и вечерней Французской деревней.</p>
            <div className={s.chips}><span>Англоговорящий гид</span><span>От 1 550 000 VND</span><span>Дананг и Хойан</span></div>
            <div className={s.actions}>
              <a className={s.btnGhost} href="#booking">Проверить места и цену</a>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Спросить в Telegram</a>
            </div>
            <ul className={s.assure}><li>Проверка мест бесплатна</li><li>Трансфер, питание и итоговая сумма — до оплаты</li></ul>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src="/social/golden-bridge-group.webp" alt="Гости GoVietStay из Казахстана на Золотом мосту Ba Na Hills" width={1260} height={1400} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="bana-alert">
        <div className={s.wrap}>
          <div className={`${s.card} ${s.block}`} style={{ borderLeft: "3px solid #c9a36a" }}>
            <h2 id="bana-alert">Важная информация перед бронированием Ba Na Hills</h2>
            <p>Ba Na Hills — одна из самых посещаемых достопримечательностей Центрального Вьетнама, особенно утром, в выходные, праздники и высокий сезон. GoVietStay не может гарантировать количество посетителей, время ожидания, видимость, погоду, работу канатной дороги или фактическую ситуацию на горе.</p>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="bana-choose">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Выберите свой вариант</p>
            <h2 id="bana-choose" className={s.orn}>Одна гора. Два разных ритма.</h2>
            <p>Утро — классическая программа и больше дневного времени. Дневной и вечерний вариант — более поздний выезд, прохлада и вечерняя атмосфера. Ни один вариант не может быть гарантированно без очередей.</p>
          </div>
          <div className={s.grid2}>
            {([
              ["morning", "01", "Классический выбор", "Утренняя экскурсия", "07:30–17:00", ["Золотой мост при дневном свете", "Обед «шведский стол»", "Французская деревня и Fantasy Park", "Больше времени днём"], "Выбрать утро →"],
              ["evening", "02", "Поздний выезд", "Днём и вечером", "13:00–20:30/21:15", ["Золотой мост во второй половине дня", "Ужин в Beer Plaza", "Французская деревня после заката", "Прохладная вечерняя атмосфера"], "Выбрать дневной вариант →"],
            ] as const).map(([key, n, tag, title, time, items, cta]) => (
              <button key={key} type="button" onClick={() => pick(key)} aria-pressed={option === key} className={`${s.card} ${s.optCard}`} style={{ textAlign: "left", cursor: "pointer", font: "inherit", color: "inherit", outline: option === key ? "2px solid #c9a36a" : undefined }}>
                <p className={s.eyebrow}>{n} · {tag}</p>
                <h3>{title}</h3>
                <p className={s.cond}>{time}</p>
                <ul className={s.check}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
                <span style={{ marginTop: 14, fontWeight: 700, color: "#a87c3f" }}>{option === key ? "Выбрано ✓" : cta}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="bana-itinerary">
        <div className={s.wrap}>
          <div className={s.stepsGrid}>
            <div className={s.head}>
              <p className={s.eyebrow}>Выбранная программа · {option === "morning" ? "07:30–17:00" : "13:00–20:30/21:15"}</p>
              <h2 id="bana-itinerary" className={s.orn}>{optionName}</h2>
              <p>Программа и время ориентировочные. Гид может изменить порядок и продолжительность в зависимости от очередей, погоды, работы канатной дороги, официальных указаний и фактического движения группы.</p>
            </div>
            <ol className={s.steps}>
              {itinerary.map(([time, title, text], index) => (
                <li key={time} className={s.card}><b>{index + 1}</b><span><strong>{time} · {title}</strong><br />{text}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-label="Что входит">
        <div className={s.wrap}>
          <div className={s.grid2}>
            <article className={`${s.card} ${s.block}`}><p className={s.eyebrow}>Включено</p><h2>Что входит в экскурсию</h2><ul className={s.check}>{included.map((x) => <li key={x}>{x}</li>)}</ul></article>
            <article className={`${s.card} ${s.block}`}><p className={s.eyebrow}>Не включено</p><h2>Оплачивается отдельно</h2><ul className={s.check}>{excluded.map((x) => <li key={x}>{x}</li>)}</ul></article>
          </div>
          <article className={`${s.card} ${s.block}`} style={{ marginTop: 18 }}>
            <p className={s.eyebrow}>Условия отмены</p>
            <h2>Понятные условия до бронирования</h2>
            <ul className={s.check}>
              <li>Отмена не позднее чем за 24 часа до отправления — бесплатно.</li>
              <li>При отмене за 12–24 часа до отправления взимается 50% полной стоимости бронирования.</li>
              <li>При отмене менее чем за 12 часов, отмене непосредственно перед отправлением или неявке взимается 100% полной стоимости бронирования.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className={s.section} id="booking" aria-labelledby="bana-price" style={{ scrollMarginTop: 70 }}>
        <div className={s.wrap}>
          <div className={s.tourGrid}>
            <div>
              <div className={s.head}>
                <p className={s.eyebrow}>Ориентировочная цена групповой экскурсии</p>
                <h2 id="bana-price" className={s.orn}>Понятная цена. Подтверждение до оплаты.</h2>
              </div>
              <div className={s.facts} style={{ gridTemplateColumns: "1fr 1fr" }}>
                <div className={s.fact}><small>Взрослый</small><b>1 550 000 VND</b></div>
                <div className={s.fact}><small>Ребёнок</small><b>1 400 000 VND</b></div>
              </div>
              <p style={{ marginTop: 16, color: "#3e4b44" }}>Детский тариф определяется действующими правилами оператора по росту. Индивидуальную экскурсию для группы от четырёх человек можно запросить и подтвердить отдельно. Предоплата 30% — после подтверждения.</p>
              <div style={{ marginTop: 18 }}><PublicInquiryForm productCode="ba-na-hills-ru" productName="Ba Na Hills & Golden Bridge" sourcePage="/ru/tours/ba-na-hills" locale="ru" /></div>
            </div>
            <aside className={`${s.card} ${s.bookCard}`}>
              <p className={s.price}>Выбрано: <strong>{optionName}</strong></p>
              <div className={s.fields}>
                <label>Дата поездки<input type="date" value={booking.date} onChange={(e) => setBooking({ ...booking, date: e.target.value })} /></label>
                <div className={s.fields2}>
                  <label>Взрослые<input inputMode="numeric" value={booking.adults} onChange={(e) => setBooking({ ...booking, adults: e.target.value })} /></label>
                  <label>Дети<input inputMode="numeric" value={booking.children} onChange={(e) => setBooking({ ...booking, children: e.target.value })} /></label>
                </div>
                <label>Возраст и рост детей<input placeholder="Например: 7 лет, 125 см" value={booking.childInfo} onChange={(e) => setBooking({ ...booking, childInfo: e.target.value })} /></label>
                <label>Название отеля<input placeholder="Отель в Дананге или Хойане" value={booking.hotel} onChange={(e) => setBooking({ ...booking, hotel: e.target.value })} /></label>
              </div>
              <div className={s.bookBtns}>
                <a className={s.btnWa} href={whatsapp} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />Проверить места в WhatsApp</a>
                <a className={s.btnTg} href={ruTg(src, "book")} {...ruExt}><RuIco name="telegram" size={20} />Спросить в Telegram</a>
              </div>
              <p className={s.fine}>Проверка мест бесплатна. Бронирование подтверждается только после ответа GoVietStay.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} aria-labelledby="bana-reviews">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Проверенные отзывы гостей</p>
            <h2 id="bana-reviews" className={s.orn}>Что путешественники говорят о GoVietStay</h2>
            <p>Настоящие отзывы Google. Оригинальные скриншоты доступны для проверки. <a className={s.more} href="https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic" {...ruExt}>Все отзывы в Google ↗</a></p>
          </div>
          <div className={s.grid2}>
            {reviews.map((review) => (
              <article className={`${s.card} ${s.block}`} key={review.image}>
                <p style={{ color: "#c9932e", letterSpacing: 2, margin: "0 0 8px" }} aria-label="Отзыв с пятью звёздами">★★★★★</p>
                <p className={s.quote}>«{review.quote}»</p>
                <p>{review.detail}</p>
                <p className={s.quoteMeta}><b>{review.name}</b> · Отзыв Google · <a href={review.image} {...ruExt}>Открыть оригинал</a></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="bana-faq">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Полезно знать</p>
            <h2 id="bana-faq" className={s.orn}>Вопросы перед бронированием</h2>
          </div>
          <div className={s.faq}>{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className={s.final} aria-labelledby="bana-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · Дананг · Хойан</p>
          <h2 id="bana-cta" className={s.orn}>Выберите время. Мы подтвердим реальные условия.</h2>
          <p>Англоговорящий гид · Поддержка на русском в Telegram и WhatsApp · Все детали до оплаты</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <a className={s.btnWa} href={whatsapp} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />Написать GoVietStay</a>
          </div>
          <p className={s.small}>WhatsApp: +84 937 762 607</p>
        </div>
      </section>

      <RuFooter />
      <RuBar source={src} whatsapp={whatsapp} />
    </main>
  );
}
