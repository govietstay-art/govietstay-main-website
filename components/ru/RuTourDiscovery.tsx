"use client";
import Link from "next/link";
import { useState } from "react";
import {
  PRODUCTS,
  LABEL,
  discover,
  type DayPart,
  type Format,
  type Interest,
  type Query,
  type Region,
} from "../../lib/russia/discovery";
import { ruTelegram } from "../../lib/russia/channels";
import ru from "./ru2027.module.css";
import s from "./discovery.module.css";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Group<T extends string>({
  legend,
  items,
  value,
  onPick,
  all = "Любой",
}: {
  legend: string;
  items: Record<string, string>;
  value?: T;
  onPick: (v?: T) => void;
  all?: string;
}) {
  return (
    <fieldset className={ru.choiceSet}>
      <legend className={s.legend}>{legend}</legend>
      <button
        type="button"
        aria-pressed={!value}
        className={`${ru.choice} ${!value ? ru.choiceOn : ""}`}
        onClick={() => onPick(undefined)}
      >
        {all}
      </button>
      {Object.entries(items).map(([k, label]) => (
        <button
          key={k}
          type="button"
          aria-pressed={value === k}
          className={`${ru.choice} ${value === k ? ru.choiceOn : ""}`}
          onClick={() => onPick(k as T)}
        >
          {label}
        </button>
      ))}
    </fieldset>
  );
}

export default function RuTourDiscovery() {
  const [q, setQ] = useState<Query>({});
  const set =
    <K extends keyof Query>(k: K) =>
    (v?: Query[K]) =>
      setQ((p) => ({ ...p, [k]: v }));
  const [ids, compare] = useState<string[]>([]);
  const chosen = PRODUCTS.filter((p) => ids.includes(p.id));
  const shown = discover(q);
  const { unknown, ...dayParts } = LABEL.dayPart;
  void unknown;
  return (
    <>
      <Group<Region>
        legend="Где"
        items={LABEL.region}
        value={q.region}
        onPick={set("region")}
      />
      <Group<Interest>
        legend="Что интересно"
        items={LABEL.interest}
        value={q.interest}
        onPick={set("interest")}
      />
      <Group<DayPart>
        legend="Когда"
        items={dayParts}
        value={q.dayPart}
        onPick={set("dayPart")}
      />
      <Group<Format>
        legend="Формат"
        items={LABEL.format}
        value={q.format}
        onPick={set("format")}
      />
      <p className={s.count} aria-live="polite">
        Подходит экскурсий: {shown.length}
      </p>
      {shown.length === 0 && (
        <div className={s.empty}>
          Точного совпадения нет. Попробуйте убрать один фильтр или{" "}
          <a href={ruTelegram("discover_none")} {...ext}>
            опишите пожелания в Telegram
          </a>
          , подберём вручную.
        </div>
      )}
      <section aria-label="Сравнение экскурсий">
        <h2>Сравнить экскурсии · {chosen.length} / 3</h2>
        {chosen.length > 0 && (
          <>
            <button className={ru.choice} onClick={() => compare([])}>
              Очистить
            </button>
            <div className={s.grid}>
              {chosen.map((p) => (
                <article key={p.id} className={ru.card + " " + s.item}>
                  <h3>{p.title}</h3>
                  <p>{p.duration}</p>
                  <p>
                    {p.formats.map((f) => LABEL.format[f]).join(" · ") ||
                      "Формат уточняется"}
                  </p>
                  <p>Включено · {p.included.join(", ") || "уточняется"}</p>
                  <button
                    className={ru.choice}
                    onClick={() => compare(ids.filter((id) => id !== p.id))}
                  >
                    Убрать
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
      <ul className={s.grid}>
        {shown.map((p) => (
          <li key={p.id} className={`${ru.card} ${s.item}`}>
            <span className={s.tag}>
              {LABEL.region[p.region]} · {LABEL.dayPart[p.dayPart]}
            </span>
            <h3>{p.title}</h3>
            <p className={s.meta}>
              Время: {p.duration}. Формат:{" "}
              {p.formats.length
                ? p.formats.map((f) => LABEL.format[f]).join(" · ")
                : "уточняем при заявке"}
              .
            </p>
            <p>{p.summary}</p>
            <ul className={s.chips}>
              {p.interests.map((i) => (
                <li key={i}>{LABEL.interest[i]}</li>
              ))}
            </ul>
            <p className={s.price}>
              Цена: смотрите на странице экскурсии. Итоговую сумму и наличие
              мест подтверждаем до оплаты.
            </p>
            <button
              className={ru.choice}
              aria-pressed={ids.includes(p.id)}
              disabled={ids.length >= 3 && !ids.includes(p.id)}
              onClick={() =>
                compare(
                  ids.includes(p.id)
                    ? ids.filter((id) => id !== p.id)
                    : [...ids, p.id],
                )
              }
            >
              {ids.includes(p.id) ? "В сравнении" : "Сравнить"}
            </button>
            <div className={s.actions}>
              <Link className={ru.more} href={p.href}>
                Подробнее и цена →
              </Link>
              <a
                className={ru.more}
                href={ruTelegram(`discover_${p.id}`)}
                {...ext}
              >
                Спросить в Telegram
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
