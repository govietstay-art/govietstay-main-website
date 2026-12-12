import { atlasPosition, vietnamOutline } from "./atlas-outline";
import Image from "next/image";
import s from "../ru/travelmap.module.css";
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
}: {
  destinations: Destination[];
  current?: Destination;
  pick: (id: string) => void;
}) {
  const photo = current ? photos[current.id] : photos["hoi-an"];
  return (
    <div className={s.atlas}>
      <div className={s.art}>
        {photo && (
          <Image
            fill
            priority
            sizes="(max-width:640px) 95vw, 490px"
            src={photo[0]}
            alt={photo[1]}
          />
        )}
        <svg
          viewBox="0 0 650 725"
          role="img"
          aria-label="Обзорная карта Вьетнама"
        >
          <path
            d={vietnamOutline}
            fill="#f6e6be"
            stroke="#fff2d2"
            strokeWidth="2"
          />
          {destinations.map((d) => {
            if (!d.centre) return null;
            const [x, y] = atlasPosition(d.centre.lon, d.centre.lat);
            return (
              <circle
                key={d.id}
                cx={x}
                cy={y}
                r="6"
                fill="#d4984d"
                stroke="#0f3d30"
                strokeWidth="2"
              />
            );
          })}
          {current?.centre &&
            (() => {
              const [x, y] = atlasPosition(
                current.centre.lon,
                current.centre.lat,
              );
              return (
                <circle
                  cx={x}
                  cy={y}
                  r="11"
                  fill="#d4984d"
                  stroke="white"
                  strokeWidth="3"
                />
              );
            })()}
          <g fill="#fff8e7" fontSize="19">
            <text x="436" y="357">
              Hoàng Sa
            </text>
            <text x="444" y="629">
              Trường Sa
            </text>
          </g>
        </svg>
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
                  onClick={() => pick(d.id)}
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
