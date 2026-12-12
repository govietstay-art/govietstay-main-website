"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, useMemo, useSyncExternalStore } from "react";
import { mapLinks, MAP_POINTS } from "../../lib/russia/map-points";
import { norm } from "../../lib/russia/norm";
import { feed } from "../../lib/discovery/registry.generated";
import { useFavorites } from "../../lib/russia/favorites";
import { ruTelegram } from "../../lib/russia/channels";
import { Atlas } from "../discovery/Atlas";
import ru from "./ru2027.module.css";
import s from "./travelmap.module.css";
const LocalMap = dynamic(() => import("../discovery/LocalMap"), { ssr: false });
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const needs = {
  arrival: "Прилёт и порты",
  "cruise-day": "С лайнера",
  explore: "Достопримечательности",
  relax: "Пляжи",
  independent: "Самостоятельно",
  "help-now": "Нужна помощь",
};
const normalize = (v: string) =>
  norm(
    v
      .toLowerCase()
      .replace(/đ/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""),
  );
const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
};
export default function RuTravelMap({
  initial = "",
  point = "",
}: {
  initial?: string;
  point?: string;
}) {
  const params = new URLSearchParams(
    useSyncExternalStore(
      subscribe,
      () => window.location.search,
      () => "",
    ),
  );
  const [q, search] = useState(""),
    [map, show] = useState(false);
  const fav = useFavorites();
  const city = initial || params.get("d"),
    active = feed.destinations.find((d) => d.id === city);
  const need = params.get("need") || "";
  function change(key: string, value: string) {
    if (value) params.set(key, value);
    else params.delete(key);
    if (key === "d") {
      params.delete("need");
      search("");
    }
    show(false);
    window.history.pushState(
      null,
      "",
      window.location.pathname + (params.size ? "?" + params : ""),
    );
    window.dispatchEvent(new Event("popstate"));
  }
  const shown = useMemo(
    () =>
      feed.points.filter((p) => {
        if (point) return p.slug === point && p.destination === city;
        if (need === "help-now") return p.category === "emergency";
        const d = feed.destinations.find((d) => d.id === p.destination)!;
        if (
          (city && city !== d.id && city !== d.parent) ||
          (need && !p.needs.some((n) => n === need))
        )
          return false;
        if (p.category === "emergency" && city) return false;
        return normalize(
          [
            p.title.ru,
            p.summary.ru,
            ...p.aliases,
            ...Object.values(d.name),
            ...d.aliases,
            d.admin.current,
            d.admin.legacy,
            p.area,
          ].join(" "),
        ).includes(normalize(q));
      }),
    [city, need, q, point],
  );
  return (
    <>
      {!initial && (
        <Atlas
          destinations={feed.destinations}
          current={active}
          pick={(id) => change("d", city === id ? "" : id)}
        />
      )}
      {!point && (
        <>
          <div className={s.filters}>
            <input
              type="search"
              aria-label="Поиск места"
              placeholder="Место, город или провинция"
              value={q}
              onChange={(e) => {
                search(e.target.value);
                show(false);
              }}
            />
            {initial ? (
              <Link href="/ru/map">Все направления</Link>
            ) : (
              <button onClick={() => change("d", "")}>Весь Вьетнам</button>
            )}
            {active && !initial && (
              <Link href={"/ru/map/" + active.id}>{active.name.ru} →</Link>
            )}
            <Link href="/ru/favorites">Избранное · {fav.list.length}</Link>
            <Link href="/ru/discover">Сравнить экскурсии</Link>
          </div>
          <fieldset className={ru.choiceSet}>
            <legend className={s.legend}>Что вам нужно?</legend>
            {Object.entries({ "": "Всё", ...needs }).map(([id, name]) => (
              <button
                key={id}
                aria-pressed={need === id}
                className={ru.choice + " " + (need === id ? ru.choiceOn : "")}
                onClick={() => {
                  search("");
                  change("need", id);
                }}
              >
                {name}
              </button>
            ))}
          </fieldset>
          <p className={s.count} aria-live="polite">
            {active?.name.ru || "Вьетнам"} · Найдено мест: {shown.length}
          </p>
          {!shown.length && (
            <button
              className={ru.choice}
              onClick={() => {
                search("");
                change("need", "");
              }}
            >
              Сбросить фильтры
            </button>
          )}
        </>
      )}
      {(process.env.NEXT_PUBLIC_DISCOVERY_MAP === "on" || (process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" && !process.env.NEXT_PUBLIC_DISCOVERY_MAP)) &&
        active?.bounds &&
        need !== "help-now" &&
        shown.some((p) => p.geo) && (
          <>
            <button
              className={ru.choice}
              aria-expanded={map}
              onClick={() => show(!map)}
            >
              {map ? "Скрыть карту" : "Показать карту района"}
            </button>
            {map && (
              <>
                <p>
                  Показаны только проверенные районы, не места встречи.
                  Остальные места ищите по названию.
                </p>
                <LocalMap key={active.id} destination={active} points={shown} />
              </>
            )}
          </>
        )}
      <ul className={s.grid}>
        {shown.map((p) => {
          const d = feed.destinations.find((x) => x.id === p.destination)!;
          const l = mapLinks({
            query: p.mapQuery?.text ?? "",
            coords: p.geo?.source === "ourairports" ? p.geo : undefined,
          });
          const href = "/ru/map/" + p.destination + "/" + p.slug,
            title = p.title.ru!;
          const source = p.verification.sources[0];
          const more =
            MAP_POINTS.find((x) => x.id === p.slug)?.href ??
            (source.kind === "govietstay-page" ? source.url : undefined);
          const signals = feed.community.find(
            (r) =>
              r.pointId === p.id &&
              r.expiresAt >= new Date().toISOString().slice(0, 10),
          );
          return (
            <li key={p.id} id={p.id} className={ru.card + " " + s.item}>
              <span className={s.tag}>
                {p.category === "emergency" ? "Вьетнам" : d.name.ru} ·{" "}
                {needs[p.needs[0] as keyof typeof needs]}
              </span>
              <h3>{point ? title : <Link href={href}>{title}</Link>}</h3>
              <p>{p.summary.ru}</p>
              {l && (
                <p className={s.links}>
                  <a href={l.yandex} {...ext}>
                    Яндекс Карты
                  </a>
                  <a href={l.google} {...ext}>
                    Google Maps
                  </a>
                  <a href={l.osm} {...ext}>
                    OpenStreetMap
                  </a>
                </p>
              )}
              {more && (
                <a className={ru.more} href={more}>
                  Подробнее на сайте →
                </a>
              )}
              <div className={s.links}>
                <button
                  className={ru.choice}
                  aria-pressed={fav.has(href)}
                  onClick={() => fav.toggle({ href, title, kind: "place" })}
                >
                  {fav.has(href) ? "♥ Сохранено" : "♡ Сохранить"}
                </button>
                <a {...ext} href={ruTelegram("map_" + p.id.replace(".", "_"))}>
                  Telegram
                </a>
              </div>
              <small className={s.src}>
                <a href={source.url} {...ext}>
                  {source.label}
                </a>{" "}
                · {p.verification.verifiedAt}{" "}
                {p.verification.status === "stale" ? "· Уточните данные" : ""}
              </small>
              {signals && (
                <aside className={s.social}>
                  Сообщество · не проверено
                  {signals.signals.map((x, i) => (
                    <p key={i}>
                      {x.platform} · {x.text.ru}
                    </p>
                  ))}
                </aside>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
