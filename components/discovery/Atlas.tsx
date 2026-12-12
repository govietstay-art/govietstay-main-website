import vietnam from "@svg-maps/vietnam";
import Image from "next/image";
import s from "../ru/travelmap.module.css";
import type { Destination } from "../../lib/discovery/types";
const photos: Record<string, [string, string]> = {
  "hoi-an": ["hoi-an", "Лодки с фонариками в Хойане"],
  hue: ["hue", "Ворота Нгомон в Хюэ"],
  "da-nang": ["marble-mountains", "Мраморные горы"],
  "ba-na-hills": ["ba-na-hills", "Золотой мост"],
  "phu-quoc": ["phu-quoc-islands", "Острова у Фукуока"],
};
const areas: Record<string, string> = {
  hanoi: "hanoi",
  "ha-long": "quangninh",
  "phong-nha": "quangbinh",
  hue: "tthue",
  "chan-may": "tthue",
  "da-nang": "danang",
  "ba-na-hills": "danang",
  "hoi-an": "quangnam",
  "nha-trang": "khanhhoa",
  "mui-ne": "binhthuan",
  "ho-tram": "baria",
  "phu-my": "baria",
  "long-thanh": "dongnai",
  saigon: "hcm",
  "phu-quoc": "kiengiang",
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
            src={"/og/" + photo[0] + ".jpg"}
            alt={photo[1]}
          />
        )}
        <svg
          viewBox="0 0 812 900"
          role="img"
          aria-label="Вьетнам, включая архипелаги Хоангша и Чыонгша"
        >
          {vietnam.locations.map((l: { id: string; path: string }) => (
            <path
              key={l.id}
              d={l.path}
              fill={
                current && areas[current.id] === l.id ? "#ffca68" : "#f6e6be"
              }
              stroke="#f6e6be"
              strokeWidth={l.id.endsWith("sa") ? 3 : 1}
            />
          ))}
          <g fill="white" fontSize="31">
            <text x="505" y="345">
              Hoàng Sa
            </text>
            <text x="475" y="632">
              Trường Sa
            </text>
          </g>
        </svg>
        <small>{photo?.[1] ?? current?.name.vi}</small>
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
        <a
          href="https://github.com/VictorCazanave/svg-maps/tree/master/packages/vietnam"
          rel="noreferrer"
        >
          SVG Maps · Вьетнам · StephenTruong110 · CC BY 4.0 · адаптация
          GoVietStay
        </a>
      </div>
    </div>
  );
}
