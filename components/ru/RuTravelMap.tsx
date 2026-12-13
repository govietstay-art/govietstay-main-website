"use client";
import { directionsFor } from "../../lib/discovery/atlas-actions";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, useMemo, useRef, useSyncExternalStore } from "react";
import { mapLinks, MAP_POINTS } from "../../lib/russia/map-points";
import { norm } from "../../lib/russia/norm";
import { feed } from "../../lib/discovery/registry.generated";
import { useFavorites } from "../../lib/russia/favorites";
import { ruTelegram } from "../../lib/russia/channels";
import { Atlas, AtlasDialog } from "../discovery/Atlas";
import ru from "./ru2027.module.css";
import s from "./travelmap.module.css";
const LocalMap = dynamic(() => import("../discovery/LocalMap"), { ssr: false });
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const needs = {
  arrival: "Прилёт и порты",
  "cruise-day": "С лайнера",
  explore: "Достопримечательности",
  "rainy-day": "В дождь",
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
  const router = useRouter();
  const params = new URLSearchParams(
    useSyncExternalStore(
      subscribe,
      () => window.location.search,
      () => "",
    ),
  );
  const [q, search] = useState(""),
    [map, show] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const expand = () => setExpanded(true);
  const results = useRef<HTMLHeadingElement>(null);
  const fav = useFavorites();
  const city = initial || params.get("d"),
    active = feed.destinations.find((d) => d.id === city);
  const tourRegion =
    city === "phu-quoc"
      ? "phuquoc"
      : ["da-nang", "hoi-an", "ba-na-hills"].includes(city ?? "")
        ? "danang"
        : "";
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
  function pickDestination(id: string) {
    change("d", id);
    if (window.matchMedia("(max-width: 700px)").matches) {
      requestAnimationFrame(() => results.current?.focus());
    }
  }
  function fromAtlas(id: string) {
    setExpanded(false);
    if (initial) {
      router.push("/ru/map/" + id);
      return;
    }
    change("d", id);
    requestAnimationFrame(() => {
      results.current?.focus({ preventScroll: true });
      results.current?.scrollIntoView({ block: "start" });
    });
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
  const canShowMap =
    process.env.NEXT_PUBLIC_DISCOVERY_MAP !== "off" &&
    Boolean(active?.bounds && active.centre) &&
    need !== "help-now" &&
    shown.length > 0;
  return (
    <>
      {!point && (
        <div className={s.finder}>
          {!initial ? (
            <label>
              <span id="discovery-destination-label">Направление</span>
              <select
                aria-labelledby="discovery-destination-label"
                value={active?.id ?? ""}
                onChange={(e) => pickDestination(e.target.value)}
              >
                <option value="">Весь Вьетнам</option>
                {feed.destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name.ru}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <Link href="/ru/map">Все направления</Link>
          )}
          <label>
            <span id="discovery-search-label">Поиск места</span>
            <input
              aria-labelledby="discovery-search-label"
              type="search"
              placeholder="Пляж, порт…"
              value={q}
              onKeyDown={(e) => {
                if (e.key === "Enter") results.current?.focus();
              }}
              onChange={(e) => {
                search(e.target.value);
                show(false);
              }}
            />
          </label>
          <Link className={s.savedLink} href="/ru/favorites">
            Избранное · {fav.list.length}
          </Link>
        </div>
      )}
      {expanded && (
        <AtlasDialog
          pick={fromAtlas}
          close={() => setExpanded(false)}
          destinations={feed.destinations}
          current={active}
        />
      )}
      {!initial && (
        <Atlas
          expand={expand}
          destinations={feed.destinations}
          current={active}
          pick={fromAtlas}
        />
      )}
      {!point && (
        <fieldset className={ru.choiceSet + " " + s.needs}>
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
      )}
      <div className={s.resultHeader}>
        <div>
          <h2 tabIndex={-1} ref={results} className={s.resultTitle}>
            {point
              ? "Как добраться и сохранить"
              : active?.name.ru || "Места во Вьетнаме"}
          </h2>
          {!point && (
            <p className={s.count} aria-live="polite">
              Найдено мест: {shown.length}
            </p>
          )}
        </div>
        {canShowMap && (
          <button
            className={s.mapToggle}
            aria-expanded={map}
            aria-controls="discovery-local-map"
            onClick={() => show(!map)}
          >
            {map ? "Скрыть карту" : "Показать карту района"}
          </button>
        )}
      </div>
      {!point && (
        <nav className={s.resultLinks} aria-label="Планирование поездки">
          {active && !initial && (
            <Link href={"/ru/map/" + active.id}>Путеводитель по району →</Link>
          )}
          <Link
            href={
              tourRegion ? "/ru/discover?region=" + tourRegion : "/ru/discover"
            }
          >
            {tourRegion
              ? "Подобрать экскурсию по времени →"
              : "Сравнить экскурсии по Вьетнаму →"}
          </Link>
        </nav>
      )}
      {!shown.length && (
        <div className={s.emptyState}>
          <p>
            По этому запросу мест нет. Попробуйте другой вариант написания или
            сбросьте фильтр.
          </p>
          <button
            className={ru.choice}
            onClick={() => {
              search("");
              change("need", "");
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      )}
      {need === "cruise-day" && (
        <p className={s.cruiseNote}>
          Перед выходом уточните у экипажа причал и время возвращения на борт.
        </p>
      )}
      <div className={map && canShowMap ? s.resultsWithMap : undefined}>
        {map && canShowMap && active && (
          <aside
            className={s.mapPanel}
            id="discovery-local-map"
            aria-label="Карта района"
          >
            <button
              type="button"
              className={s.country}
              onClick={expand}
              aria-haspopup="dialog"
            >
              Весь Вьетнам · Hoàng Sa и Trường Sa
            </button>
            <LocalMap key={active.id} destination={active} points={shown} />
            <p className={s.mapNote}>
              Метки показывают районы. Точное место встречи согласуйте перед
              поездкой.
            </p>
          </aside>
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
            const directions = directionsFor(p);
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
                {directions && (
                  <div className={s.route}>
                    <a href={directions} {...ext}>
                      Построить маршрут ↗
                    </a>
                    <small>Google Maps · Проверьте точку прибытия.</small>
                  </div>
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
                  <a
                    {...ext}
                    href={ruTelegram("map_" + p.id.replace(".", "_"))}
                  >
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
      </div>
    </>
  );
}
