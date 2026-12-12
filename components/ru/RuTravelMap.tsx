"use client";
import Link from "next/link";
import { useState } from "react";
import { MAP_CITIES, MAP_NEEDS, MAP_POINTS, mapLinks, type MapCity, type MapNeed } from "../../lib/russia/map-points";
import ru from "./ru2027.module.css";
import s from "./travelmap.module.css";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function RuTravelMap() {
  const [city, setCity] = useState<MapCity | "all">("all");
  const [need, setNeed] = useState<MapNeed | "all">("all");
  const shown = MAP_POINTS.filter((p) => (city === "all" || p.city === city) && (need === "all" || p.need === need));
  const cities = Array.from(new Set(MAP_POINTS.map((p) => p.city)));
  return (
    <>
      <fieldset className={ru.choiceSet}>
        <legend className={s.legend}>Город</legend>
        {(["all", ...cities] as const).map((c) => (
          <button key={c} type="button" aria-pressed={city === c} className={`${ru.choice} ${city === c ? ru.choiceOn : ""}`} onClick={() => setCity(c)}>
            {c === "all" ? "Все" : MAP_CITIES[c]}
          </button>
        ))}
      </fieldset>
      <fieldset className={ru.choiceSet}>
        <legend className={s.legend}>Что нужно</legend>
        {(["all", "arrive", "sights", "beach", "help"] as const).map((n) => (
          <button key={n} type="button" aria-pressed={need === n} className={`${ru.choice} ${need === n ? ru.choiceOn : ""}`} onClick={() => setNeed(n)}>
            {n === "all" ? "Всё" : MAP_NEEDS[n]}
          </button>
        ))}
      </fieldset>
      <p className={s.count} aria-live="polite">Найдено мест: {shown.length}</p>
      <ul className={s.grid}>
        {shown.map((p) => {
          const l = mapLinks(p);
          return (
            <li key={p.id} className={`${ru.card} ${s.item}`}>
              <span className={s.tag}>{MAP_CITIES[p.city]} · {MAP_NEEDS[p.need]}</span>
              <h3>{p.title}</h3>
              <p>{p.note}</p>
              {l && (
                <p className={s.links}>
                  <a href={l.yandex} {...ext}>Яндекс Карты</a>
                  <a href={l.google} {...ext}>Google Maps</a>
                  <a href={l.osm} {...ext}>OpenStreetMap</a>
                </p>
              )}
              {p.href && <Link className={ru.more} href={p.href}>Подробнее на сайте →</Link>}
              <small className={s.src}>Источник: {p.source}. Проверено: {p.verifiedOn}</small>
            </li>
          );
        })}
      </ul>
    </>
  );
}
