import { useEffect, useRef, useState } from "react";
import { atlasPosition, vietnamOutline } from "./atlas-outline";
import Image from "next/image";
import s from "../ru/travelmap.module.css";
import Link from "next/link";
import { atlasClusters } from "../../lib/discovery/atlas-actions";
import { feed } from "../../lib/discovery/registry.generated";
import type { Destination } from "../../lib/discovery/types";
const photos: Record<string, [string, string]> = {
  "hoi-an": ["/og/hoi-an.jpg", "Лодки с фонариками в Хойане"],
  "nha-trang": ["/ru/nha-trang-aerial-coast.webp", "Побережье Нячанга"],
  "mui-ne": ["/taiwan/mui-ne-white-dunes.webp", "Белые дюны Муйне"],
  saigon: ["/taiwan/saigon-river-blue-hour.webp", "Сайгон у реки"],
  hue: ["/og/hue.jpg", "Ворота Нгомон в Хюэ"],
  "da-nang": ["/og/marble-mountains.jpg", "Мраморные горы"],
  "ba-na-hills": ["/og/ba-na-hills.jpg", "Золотой мост"],
  "phu-quoc": ["/og/phu-quoc-islands.jpg", "Острова у Фукуока"],
};
export function Atlas({
  destinations,
  current,
  pick,
  expand,
}: {
  destinations: Destination[];
  current?: Destination;
  expand: () => void;
  pick: (id: string) => void;
}) {
  const photo = current ? photos[current.id] : photos["hoi-an"];
  return (
    <div className={s.atlas}>
      <div className={s.art}>
        {photo && (
          <picture>
          {photo === photos["hoi-an"] && (
            <source media="(max-width: 700px)" type="image/avif" srcSet="/ru/hoi-an-atlas.avif" />
          )}
          <Image
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width:640px) 95vw, 490px"
            src={photo[0]}
            alt={photo[1]}
          />
          </picture>
        )}
        <Overview destinations={destinations} current={current} pick={pick} />
        <button
          type="button"
          className={s.expandAtlas}
          onClick={expand}
          aria-haspopup="dialog"
        >
          <span aria-hidden="true">⤢</span> На весь экран
        </button>
        <small>
          {photo?.[1] ?? current?.name.vi}
          {current?.id === "nha-trang" && (
            <>
              {" · "}
              <a href="https://commons.wikimedia.org/wiki/File:Nha_Trang_from_under_canopy.jpg">
                Kevin King
              </a>
              {", "}
              <a href="https://creativecommons.org/licenses/by/2.0/">
                CC BY 2.0
              </a>
              {" · цвет скорректирован"}
            </>
          )}
          {" · "}
          <a href="https://www.naturalearthdata.com/about/terms-of-use/">
            Natural Earth
          </a>
        </small>
      </div>
      <div className={s.places}>
        {(["north", "central", "south"] as const).map((region, i) => (
          <div key={region}>
            <strong>{["Север", "Центр", "Юг"][i]}</strong>
            {destinations
              .filter((d) => d.region === region)
              .map((d) => (
                <button
                  key={d.id}
                  aria-pressed={current?.id === d.id}
                  onClick={() => pick(current?.id === d.id ? "" : d.id)}
                >
                  {d.name.ru}
                </button>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Representative islands only, in longitude/latitude order. Sources in docs/discovery/atlas-sources.md.
const groups = [
  {
    name: "Hoàng Sa",
    x: 487,
    y: 280,
    islands: [
      [111.197, 15.787],
      [111.612, 16.533],
      [112.333, 16.837],
    ],
  },
  {
    name: "Trường Sa",
    x: 514,
    y: 531,
    islands: [
      [111.932, 8.642],
      [112.348, 8.935],
      [114.562, 9.905],
      [114.332, 11.429],
    ],
  },
] as const;
type OverviewProps = {
  pick: (id: string) => void;
  destinations: Destination[];
  current?: Destination;
};
function Overview({ destinations, current, pick }: OverviewProps) {
  const [selected, select] = useState<(typeof atlasClusters)[number]>();
  const panel = useRef<HTMLDialogElement>(null);
  function open(cluster: (typeof atlasClusters)[number]) {
    select(cluster);
    panel.current?.showModal();
    if (panel.current) panel.current.scrollTop = 0;
  }
  function choose(id: string) {
    panel.current?.close();
    pick(id);
  }
  return (
    <>
      <svg
        viewBox="25 0 610 740"
        role="group"
        aria-label="Обзорная карта Вьетнама · Hoàng Sa · Trường Sa"
      >
        <path
          d={vietnamOutline}
          fill="#f6e6be"
          stroke="#fff2d2"
          strokeWidth="2"
        />
        {atlasClusters.map((cluster) => {
          const { ids, x, y } = cluster;
          const members = ids.flatMap((id) =>
            destinations.filter((d) => d.id === id),
          );
          const active = members.find((d) => d.id === current?.id);
          const anchor = members[0];
          if (!anchor?.centre) return null;
          const [ax, ay] = atlasPosition(anchor.centre.lon, anchor.centre.lat);
          const label = (active ?? anchor).name.ru;
          return (
            <g
              key={anchor.id}
              className={s.cluster}
              tabIndex={0}
              role="button"
              aria-haspopup="dialog"
              aria-label={members.map((d) => d.name.ru).join(", ")}
              onClick={() => open(cluster)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  open(cluster);
                }
              }}
            >
              <path
                d={`M${x} ${y} L${ax} ${ay}`}
                stroke="#ffda94"
                strokeWidth="3"
              />
              {members.map((d) => {
                if (!d.centre) return null;
                const [cx, cy] = atlasPosition(d.centre.lon, d.centre.lat);
                return (
                  <circle
                    key={d.id}
                    cx={cx}
                    cy={cy}
                    r={d === active ? 12 : 7}
                    fill="#eaae59"
                    stroke="#103e35"
                    strokeWidth="2"
                  />
                );
              })}
              <rect
                x={x - 100}
                y={y - 48}
                width="200"
                height="96"
                fill="transparent"
              />
              <rect
                x={x - 98}
                y={y - 32}
                rx="32"
                width="196"
                height="64"
                fill={active ? "#ffe1a3" : "#103e35"}
                stroke="#ffe1a3"
                strokeWidth="2"
              />
              <text
                x={x}
                y={y + 9}
                fontSize={String(label).length > 8 ? 23 : 26}
                textAnchor="middle"
                fontWeight="600"
                fill={active ? "#103e35" : "#fff9e6"}
              >
                {label}
                {members.length > 1 ? " +" + (members.length - 1) : ""}
              </text>
            </g>
          );
        })}
        <g
          fill="#fff9e6"
          fontSize="27"
          fontWeight="600"
          textAnchor="middle"
          paintOrder="stroke"
          stroke="#063b33"
          strokeWidth="5"
          strokeLinejoin="round"
        >
          {groups.map(({ name, x, y, islands }) => (
            <g key={name}>
              <text x={x} y={y} lang="vi">
                {name}
              </text>
              {islands.map(([lon, lat]) => {
                const [cx, cy] = atlasPosition(lon, lat);
                return (
                  <circle
                    key={lon}
                    cx={cx}
                    cy={cy}
                    r="5.5"
                    strokeWidth="3"
                    fill="#ffdf9c"
                  />
                );
              })}
            </g>
          ))}
        </g>
      </svg>
      <dialog
        ref={panel}
        className={s.picker}
        aria-label="Места на карте"
        onClose={() => select(undefined)}
      >
        <div className={s.pickerTop}>
          <strong>Куда поедем?</strong>
          <button type="button" onClick={() => panel.current?.close()}>
            Назад
          </button>
        </div>
        <div className={s.quickCities}>
          {selected?.ids.map((id) => {
            const d = destinations.find((d) => d.id === id);
            return (
              d && (
                <button key={id} type="button" onClick={() => choose(id)}>
                  {d.name.ru} →
                </button>
              )
            );
          })}
        </div>
        {selected?.ids.map((id) => {
          const d = destinations.find((d) => d.id === id);
          if (!d) return null;
          return (
            <section key={id}>
              <h3>
                {d.name.ru} · <span lang="vi">{d.name.vi}</span>
              </h3>
              {feed.points
                .filter(
                  (p) => p.destination === id && p.category !== "emergency",
                )
                .map((p) => (
                  <Link
                    key={p.id}
                    prefetch={false}
                    href={`/ru/map/${id}/${p.slug}`}
                  >
                    {p.title.ru}
                  </Link>
                ))}
            </section>
          );
        })}
      </dialog>
    </>
  );
}

export function AtlasDialog({
  destinations,
  current,
  close,
  pick,
}: OverviewProps & { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const viewport = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  function resize(next: number) {
    const box = viewport.current;
    if (!box) return;
    const x = (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
    const y = (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    setZoom(next);
    requestAnimationFrame(() => {
      box.scrollLeft = box.scrollWidth * x - box.clientWidth / 2;
      box.scrollTop = box.scrollHeight * y - box.clientHeight / 2;
    });
  }
  return (
    <dialog
      className={s.atlasDialog}
      ref={dialog}
      aria-label="Вьетнам"
      onClose={close}
    >
      <div className={s.atlasTools}>
        <button
          type="button"
          disabled={zoom === 1}
          onClick={() => resize(zoom - 0.5)}
          aria-label="Уменьшить"
        >
          −
        </button>
        <button type="button" onClick={() => resize(1)} aria-label="Вся карта">
          {zoom * 100}%
        </button>
        <button
          type="button"
          disabled={zoom === 3}
          onClick={() => resize(zoom + 0.5)}
          aria-label="Увеличить"
        >
          +
        </button>
        <button type="button" onClick={() => dialog.current?.close()}>
          Закрыть
        </button>
      </div>
      <div className={s.atlasViewport} ref={viewport}>
        <div style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
          <Overview destinations={destinations} current={current} pick={pick} />
        </div>
      </div>
      <small>Вьетнам · Natural Earth</small>
    </dialog>
  );
}
