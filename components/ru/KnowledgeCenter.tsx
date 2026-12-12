"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, ENTRIES, FACTS, NEEDS, buildIndex, searchKnowledge, type Entry, type NeedId } from "../../lib/russia/knowledge";
import { RuIco, ruExt, ruStyles as s, ruTg } from "./RuShell";
import k from "./knowledge.module.css";

const KIND: Record<Entry["kind"], string> = { guide: "Гид", aktualno: "Актуально", "travel-kit": "Дорожный набор", tour: "Программа", policy: "Условия", south: "Гид по югу" };
const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const ruDate = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
const SUGGEST = ["виза", "eSIM", "дождь", "трансфер", "с детьми", "обмен денег", "круиз", "Муйне"];

function EntryLink({ e, compact }: { e: Entry; compact?: boolean }) {
  const inner = (
    <>
      <span className={k.tag}>{KIND[e.kind]}</span>
      {e.title}
      {compact ? null : <small>{e.summary}</small>}
    </>
  );
  return e.external ? <a href={e.href} {...ruExt}>{inner}</a> : <Link href={e.href}>{inner}</Link>;
}

export default function KnowledgeCenter() {
  const [need, setNeed] = useState<NeedId | null>(null);
  const [q, setQ] = useState("");
  const index = useMemo(() => buildIndex(), []);
  const hits = useMemo(() => (q.trim().length > 1 ? searchKnowledge(q, index) : []), [q, index]);
  const searching = q.trim().length > 1;
  const cats = need ? CATEGORIES.filter((c) => c.needs.includes(need)) : CATEGORIES;

  return (
    <>
      <section className={s.sectionIvory} aria-labelledby="kb-search-title">
        <div className={s.wrap}>
          <div className={s.head} style={{ textAlign: "center", marginInline: "auto" }}>
            <p className={s.eyebrow} style={{ justifyContent: "center" }}>Поиск по знаниям</p>
            <h2 id="kb-search-title">Что вы хотите узнать?</h2>
          </div>
          <div className={k.searchBox} role="search">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Например: виза, eSIM, дождь, трансфер" aria-label="Поиск по базе знаний" autoComplete="off" enterKeyHint="search" />
          </div>
          {!searching ? (
            <div className={k.chips} aria-label="Частые запросы">
              {SUGGEST.map((x) => <button type="button" key={x} onClick={() => setQ(x)}>{x}</button>)}
            </div>
          ) : null}
          <div aria-live="polite">
            {searching && hits.length > 0 ? (
              <div className={k.results}>
                {hits.map((h, i) =>
                  h.entry ? (
                    <div key={h.entry.id} className={`${s.card} ${k.result}`}>
                      <span className={k.kind}>{KIND[h.entry.kind]}</span>
                      <b>{h.entry.external ? <a href={h.entry.href} {...ruExt}>{h.entry.title} ↗</a> : <Link href={h.entry.href}>{h.entry.title}</Link>}</b>
                      <span>{h.entry.summary}</span>
                    </div>
                  ) : (
                    <div key={`${h.fact!.id}-${i}`} className={`${s.card} ${k.result}`}>
                      <span className={k.kind}>Проверенный факт</span>
                      <b>{h.fact!.text}</b>
                      <span>Источник: {h.fact!.source.label} · проверено {ruDate(h.fact!.verifiedAt)}</span>
                    </div>
                  ),
                )}
              </div>
            ) : null}
            {searching && hits.length === 0 ? (
              <div className={`${s.card} ${k.noHit}`}>
                <p style={{ margin: "0 0 14px" }}><b>Пока не нашли ответ на сайте.</b> Напишите нам: ответим лично, на русском, и подскажем, где проверить.</p>
                <a className={s.btnTg} href={ruTg("kb", "search")} {...ruExt}><RuIco name="telegram" size={20} />Спросить в Telegram</a>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className={s.section} id="needs" aria-labelledby="kb-needs-title">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>Навигация по ситуации</p>
            <h2 id="kb-needs-title" className={s.orn}>С чего начать?</h2>
            <p>Выберите, что вам нужно сейчас. Покажем только подходящие темы.</p>
          </div>
          <ul className={k.needs}>
            {NEEDS.map((n) => (
              <li key={n.id}>
                <button type="button" className={k.need} aria-pressed={need === n.id} onClick={() => setNeed(need === n.id ? null : n.id)}>
                  <b>{n.title}</b><span>{n.hint}</span>
                </button>
              </li>
            ))}
          </ul>
          {need ? <p className={k.reset}><button type="button" onClick={() => setNeed(null)}>Показать все темы</button></p> : null}
        </div>
      </section>

      <section className={s.sectionIvory} id="topics" aria-labelledby="kb-topics-title">
        <div className={s.wrap}>
          <div className={s.head}>
            <p className={s.eyebrow}>15 тем</p>
            <h2 id="kb-topics-title" className={s.orn}>Всё о поездке во Вьетнам</h2>
            <p>Мы собрали существующие материалы GoVietStay по темам. Новое появляется после проверки источников.</p>
          </div>
          <div className={k.cats}>
            {cats.map((c) => {
              const list = ENTRIES.filter((e) => e.cats.includes(c.id));
              const dates = list.map((e) => e.verifiedAt).filter(Boolean) as string[];
              const latest = dates.sort().at(-1);
              return (
                <article key={c.id} id={c.id} className={`${s.card} ${k.cat}`}>
                  <h3>{c.title}</h3>
                  <p className={k.ask}>{c.ask}</p>
                  <p style={{ margin: 0, color: "#3e4b44", fontSize: 15 }}>{c.short}</p>
                  <ul className={k.links}>
                    {list.slice(0, 6).map((e) => <li key={e.id}><EntryLink e={e} /></li>)}
                  </ul>
                  {list.length > 6 ? (
                    <details>
                      <summary style={{ cursor: "pointer", color: "var(--green2)", fontWeight: 700, minHeight: 44, display: "flex", alignItems: "center" }}>Ещё {list.length - 6}</summary>
                      <ul className={k.links}>{list.slice(6).map((e) => <li key={e.id}><EntryLink e={e} /></li>)}</ul>
                    </details>
                  ) : null}
                  {c.state === "growing" ? <p className={k.growing}>Подробный материал по теме дополняем. Нужен точный ответ сейчас: спросите нас, ответим лично.</p> : null}
                  {latest ? <p className={k.verified}>Факты проверены: <time dateTime={latest}>{ruDate(latest)}</time></p> : null}
                  <a className={k.catTg} href={ruTg("kb", c.id)} {...ruExt}>Спросить в Telegram →</a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={s.section} id="verified" aria-labelledby="kb-facts-title">
        <div className={s.wrap} style={{ maxWidth: 940 }}>
          <div className={s.head}>
            <p className={s.eyebrow}>Проверка данных</p>
            <h2 id="kb-facts-title" className={s.orn}>Что и когда мы проверяли</h2>
            <p>Правила, сроки и цены меняются. У каждого факта ниже есть источник и дата проверки; мы сверяем их по графику и обновляем страницы. Перед вылетом проверяйте самое важное в официальном источнике.</p>
          </div>
          <ul className={k.facts}>
            {FACTS.map((f) => (
              <li key={f.id} className={`${s.card} ${k.fact}`}>
                <p>{f.text}</p>
                <small>
                  Источник: {f.source.url.startsWith("/") ? <Link href={f.source.url}>{f.source.label}</Link> : <a href={f.source.url} target="_blank" rel="noopener noreferrer nofollow">{f.source.label} ↗</a>}
                  {" · "}проверено <time dateTime={f.verifiedAt}>{ruDate(f.verifiedAt)}</time>{" · "}пересматриваем каждые {f.reviewDays} дн.
                </small>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
