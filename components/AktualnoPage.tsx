"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { AktualnoArticle } from "../lib/aktualnoArticles";
import { aktualnoCategories } from "../lib/aktualnoArticles";
import Image from "next/image";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "./ru/RuShell";

const HERO_FIX: Record<string, string> = {
  "/tour/bana.jpg": "/social/golden-bridge-group.webp",
  "/tour/cham.jpg": "/tour/cham-island/guest-on-island.jpg",
  "/tour/combo-1-ru-v2.png": "/tour/coconut.jpg",
};

type Props = { articles: AktualnoArticle[] };
type Days = "2" | "3" | "4+";
type TravelStyle = "first" | "sea" | "culture" | "family";
type Guide = "smart" | "ru";

const BASE = "/ru/aktualno";
const PHONE = "84937762607";

const plans = {
  classic: { label: "Классический Дананг", route: "Бана Хиллс · Кокосовый лес · Хойан", days: "2 экскурсионных дня", price: "2 660 000 VND / гость", note: "Лучший старт для первого знакомства с Центральным Вьетнамом." },
  sea: { label: "Море и наследие", route: "Остров Чам · Снорклинг · Хойан", days: "2 экскурсионных дня", price: "2 090 000 VND / гость", note: "Море и вечерняя культура в одном спокойном ритме." },
  top: { label: "ТОП-3 Центрального Вьетнама", route: "Бана Хиллс · Остров Чам · Хойан", days: "3 экскурсионных дня", price: "3 500 000 VND / гость", note: "Горы, море и древний город — с днями отдыха между поездками." },
  heritage: { label: "Культурное путешествие", route: "Бана Хиллс · Хойан · Императорский Хюэ", days: "3 экскурсионных дня", price: "3 995 000 VND / гость", note: "Маршрут для тех, кому важны история, архитектура и живой рассказ." },
};

export function AktualnoHeader() {
  return (
    <header className="akt-header">
      <div className="akt-shell akt-nav-shell">
        <Link className="akt-brand" href="/ru">
          <img src="https://www.govietstay.com/logo.png" alt="GoVietStay" />
          <span><strong>GoVietStay</strong><small>Vietnam Signal</small></span>
        </Link>
        <nav className="akt-nav" aria-label="Навигация Актуально">
          <Link href={`${BASE}#radar`}>Vietnam Radar</Link>
          <Link href={`${BASE}#planner`}>Маршрут за 30 сек</Link>
          <Link href={`${BASE}#stories`}>Travel Pulse</Link>
          <Link href={`${BASE}#latest`}>Материалы</Link>
        </nav>
        <a className="akt-nav-cta" href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer"><i /> WhatsApp</a>
      </div>
    </header>
  );
}

export function AktualnoFooter() {
  return (
    <footer className="akt-footer">
      <div className="akt-shell akt-footer-grid">
        <div className="akt-footer-brand"><img src="https://www.govietstay.com/logo.png" alt="GoVietStay" /><div><strong>GoVietStay</strong><p>Trusted Local Support · Da Nang · Hoi An · Hue</p></div></div>
        <div><span>РУССКАЯ ВЕРСИЯ</span><a href="https://www.govietstay.com/ru">govietstay.com/ru ↗</a></div>
        <div><span>ПОДДЕРЖКА</span><a href={`https://wa.me/${PHONE}`}>WhatsApp +84 937 762 607 ↗</a></div>
      </div>
      <div className="akt-shell akt-footer-bottom"><span>© 2026 GoVietStay</span><span>We create experiences and build trust.</span></div>
    </footer>
  );
}

export default function AktualnoPage({ articles }: Props) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [days, setDays] = useState<Days>("3");
  const [travelStyle, setTravelStyle] = useState<TravelStyle>("first");
  const [guide, setGuide] = useState<Guide>("smart");

  const visibleArticles = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("ru");
    return articles.filter((article) => {
      const categoryMatch = activeCategory === "all" || article.category === activeCategory;
      const textMatch = !normalized || `${article.title} ${article.excerpt} ${article.location}`.toLocaleLowerCase("ru").includes(normalized);
      return categoryMatch && textMatch;
    });
  }, [activeCategory, articles, query]);

  const selectedPlan = useMemo(() => {
    if (travelStyle === "culture") return plans.heritage;
    if (travelStyle === "sea" && days === "2") return plans.sea;
    if (days === "2") return plans.classic;
    return plans.top;
  }, [days, travelStyle]);

  const plannerMessage = encodeURIComponent(`Здравствуйте! Мой выбор на Vietnam Radar: ${days} дня, стиль ${travelStyle}, гид ${guide}. Рекомендация: ${selectedPlan.label}. Помогите проверить даты и цену.`);
  const articleUrl = (slug: string) => `${BASE}/${slug}`;

  const src = "aktualno";
  const choice = (active: boolean) => `${s.choice} ${active ? s.choiceOn : ""}`;
  return (
    <main className={s.page} lang="ru">
      <RuHeader source={src} />
      <section className={s.hero} aria-labelledby="akt-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">Актуально</span></nav>
            <p className={s.pill}>Местные новости · Центральный Вьетнам</p>
            <h1 id="akt-title">Вьетнам не по каталогу. Вьетнам — сейчас.</h1>
            <p className={s.lead}>Живые сигналы из Дананга, Хойана и Хюэ: море, погода, реальные поездки и маршруты, которые подходят именно вам.</p>
            <div className={s.actions}>
              <a className={s.btnGhost} href="#radar">Что проверить сейчас</a>
              <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Спросить в Telegram</a>
            </div>
            <ul className={s.assure}><li>Остров Чам · ежедневное подтверждение моря</li><li>Бана Хиллс · проверяем погоду на высоте</li><li>Хойан · лучший ритм начинается после 16:00</li></ul>
          </div>
          <div className={s.heroVisual}>
            <Image className={s.heroImg} src="/hero-hoian-new.png" alt="Вечерний Хойан: фонари на лодках у реки" width={1536} height={1024} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>

      <section className={s.section} id="radar" aria-labelledby="akt-radar">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>01 · Vietnam Radar</p><h2 id="akt-radar" className={s.orn}>Не прогноз. Живой контекст поездки.</h2><p>Мы не обещаем идеальную погоду. Мы показываем, что важно проверить до оплаты и как сохранить день, если планы меняются.</p></div>
          <div className={s.grid2}>
            <Link href={articleUrl("cham-island-status")} className={`${s.card} ${s.optCard}`}><p className={s.eyebrow}>Море · проверяем ежедневно</p><h3>Остров Чам</h3><p>Решение о катерах зависит от моря и ответственных служб.</p><span className={s.more}>Как получить подтверждение →</span></Link>
            <Link href={articleUrl("bana-hills-in-rain")} className={`${s.card} ${s.optCard}`}><p className={s.eyebrow}>Горы · высота 1 414 м</p><h3>Бана Хиллс</h3><p>Важен не дождь у отеля, а видимость наверху.</p><span className={s.more}>План на облачный день →</span></Link>
            <Link href={articleUrl("russian-or-english-guide")} className={`${s.card} ${s.optCard}`}><p className={s.eyebrow}>Культура · русский рассказ</p><h3>Хойан + Хюэ</h3><p>Здесь язык гида действительно меняет впечатление.</p><span className={s.more}>Выбрать язык гида →</span></Link>
            <div className={`${s.card} ${s.optCard}`}><p className={s.eyebrow}>RU · KZ · UZ</p><h3>Гости говорят по-русски. Поддержка — на месте.</h3><p><b>24/7</b> — Telegram и WhatsApp во время поездки. Команда — в Центральном Вьетнаме.</p></div>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} id="planner" aria-labelledby="akt-planner">
        <div className={s.wrap}>
          <div className={s.tourGrid}>
            <div>
              <div className={s.head}><p className={s.eyebrow}>02 · Маршрут за 30 секунд</p><h2 id="akt-planner" className={s.orn}>Ваш маршрут за три простых выбора</h2><p>Логичный вариант без обязательных экскурсий подряд.</p></div>
              <fieldset className={s.choiceSet}><legend>Сколько экскурсионных дней?</legend>{(["2", "3", "4+"] as Days[]).map((value) => <button type="button" key={value} className={choice(days === value)} aria-pressed={days === value} onClick={() => setDays(value)}>{value}</button>)}</fieldset>
              <fieldset className={s.choiceSet}><legend>Что вам ближе?</legend>{[["first", "Первый раз", "Главные места"], ["sea", "Море", "Остров и снорклинг"], ["culture", "Культура", "История и города"], ["family", "Семья", "Спокойный ритм"]].map(([value, label, hint]) => <button type="button" key={value} className={choice(travelStyle === value)} aria-pressed={travelStyle === value} onClick={() => setTravelStyle(value as TravelStyle)}><b>{label}</b><small>{hint}</small></button>)}</fieldset>
              <fieldset className={s.choiceSet}><legend>Как выбрать гида?</legend><button type="button" className={choice(guide === "smart")} aria-pressed={guide === "smart"} onClick={() => setGuide("smart")}><b>Умная экономия</b><small>EN для впечатлений · RU для культуры</small></button><button type="button" className={choice(guide === "ru")} aria-pressed={guide === "ru"} onClick={() => setGuide("ru")}><b>Русский по запросу</b><small>Проверим наличие и цену</small></button></fieldset>
            </div>
            <aside className={`${s.card} ${s.bookCard}`} aria-live="polite">
              <p className={s.eyebrow}>Ваш вариант · {selectedPlan.days}</p>
              <h3 style={{ fontSize: 24, margin: "0 0 6px" }}>{selectedPlan.label}</h3>
              <p className={s.cond}>{selectedPlan.route}</p>
              <p style={{ color: "#3e4b44" }}>{selectedPlan.note}</p>
              <p className={s.price}>Ориентир: <b>{selectedPlan.price}</b></p>
              <div className={s.bookBtns}>
                <a className={s.btnTg} href={ruTg(src, "planner")} {...ruExt}><RuIco name="telegram" size={20} />Проверить даты в Telegram</a>
                <a className={s.btnWa} href={`https://wa.me/${PHONE}?text=${plannerMessage}`} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
              </div>
              <p className={s.fine}>Финальная цена и язык гида подтверждаются до бронирования.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className={s.section} id="stories" aria-labelledby="akt-stories">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>03 · Настоящие поездки</p><h2 id="akt-stories" className={s.orn}>Не отзывы. Следы настоящих поездок.</h2><p><a className={s.more} href="https://maps.app.goo.gl/bDyntTvDShBos21A9?g_st=ic" {...ruExt}>Отзывы в Google ↗</a></p></div>
          <div className={s.grid3}>
            <Link href={articleUrl("support-for-kazakhstan-guests")} className={`${s.card} ${s.optCard}`}><p className={s.eyebrow}>KZ · семья</p><h3>6 гостей. Один контакт. Вся поездка.</h3><p>Связь на русском, понятная оплата и помощь в каждом маршруте.</p><span className={s.more}>История поездки →</span></Link>
            <Link href={articleUrl("hoi-an-two-experiences")} className={`${s.card} ${s.optCard}`}><p className={s.eyebrow}>Хойан · 18:20</p><h3>Один день. Два разных Вьетнама.</h3><p>Кокосовый лес днём. История, кухня и фонари вечером.</p><span className={s.more}>Открыть историю →</span></Link>
            <Link href={articleUrl("tour-or-combo")} className={`${s.card} ${s.optCard}`}><p className={s.eyebrow}>Гибкий комбо</p><h3>Поездка. Отдых. Снова эмоции.</h3><p>Экскурсии не обязаны идти подряд — отпуск остаётся отпуском.</p><span className={s.more}>Почему это работает →</span></Link>
          </div>
        </div>
      </section>

      <section className={s.sectionIvory} id="latest" aria-labelledby="akt-latest">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>04 · Разобраться глубже</p><h2 id="akt-latest" className={s.orn}>Все материалы</h2><p>Практические ответы, которые можно сохранить и открыть перед поездкой.</p></div>
          <div className={s.choiceSet} style={{ border: 0, padding: 0 }}>
            <input className={s.search} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти тему…" aria-label="Поиск по материалам" />
            {aktualnoCategories.map((category) => <button type="button" key={category.id} className={choice(activeCategory === category.id)} aria-pressed={activeCategory === category.id} onClick={() => setActiveCategory(category.id)}>{category.label}</button>)}
          </div>
          {visibleArticles.length ? (
            <div className={s.grid3} style={{ marginTop: 18 }}>
              {visibleArticles.map((article) => (
                <Link href={articleUrl(article.slug)} className={`${s.card} ${s.articleCard}`} key={article.slug}>
                  <img src={HERO_FIX[article.image.replace("https://www.govietstay.com", "")] ?? article.image} alt={article.imageAlt} loading="lazy" />
                  <div><p className={s.eyebrow}>{article.categoryLabel} · {article.location}</p><h3>{article.title}</h3><p>{article.excerpt}</p><span className={s.more}>Читать · {article.readingTime} →</span></div>
                </Link>
              ))}
            </div>
          ) : (
            <div className={`${s.card} ${s.block}`} style={{ marginTop: 18 }}><h3>Ничего не найдено</h3><p>Попробуйте другой запрос.</p><button type="button" className={choice(false)} onClick={() => { setQuery(""); setActiveCategory("all"); }}>Показать всё</button></div>
          )}
        </div>
      </section>

      <section className={s.final} aria-labelledby="akt-human">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>Дэвид Тран · основатель GoVietStay · 15+ лет в гостеприимстве</p>
          <h2 id="akt-human" className={s.orn}>«Алгоритм может найти тур. Но только человек понимает, какой день вам нужен.»</h2>
          <p>Расскажите не только куда хотите поехать — расскажите, как хотите себя чувствовать.</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Начать разговор в Telegram</a>
            <a className={s.btnWa} href={`https://wa.me/${PHONE}?text=Здравствуйте%2C%20помогите%20мне%20выбрать%20маршрут%20по%20моему%20стилю%20отдыха.`} {...ruExt}><RuIco name="whatsapp" size={20} color="#1f9d55" />WhatsApp</a>
          </div>
        </div>
      </section>
      <RuFooter />
      <RuBar source={src} />
    </main>
  );
}
