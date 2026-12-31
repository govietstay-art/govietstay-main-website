"use client";

import { preload } from "react-dom";
import { useEffect, useRef, useState } from "react";
import s from "../in/Hub.module.css";

export const photos: Record<string, string> = {
  "g/guest-ha-long-kayak-cliffs-640w": "На каяку сярод скал Халонга",
  "g/guest-sapa-balcony-morning-mist-640w": "Ранішні туман у Сапе",
  "north/nb-hoa-lu-gate-guests-640w": "Брама Хоалы",
  "north/hn-ethnology-museum-guests-640w": "Музей этналогіі ў Ханоі",
  saigon: "Вячэрні Хашымін",
  "north/sapa-rice-terraces-640w": "Рысавыя тэрасы Сапы",
  "g/guest-hoi-an-hoai-river-sunset-couple-640w": "Над ракой у Хойане",
  "g/guest-da-nang-dragon-bridge-family-640w": "Мост Цмока ў Данангу",
  "explore-bana-m": "Залаты мост у Ба На Хілз",
  "day-hoian": "Японскі мост у Хойане",
  haivan: "Перавал Хайван",
  hue: "Імператарскі горад у Хюэ",
  "g/guest-phu-quoc-sunset-town-arches-couple-640w": "Аркі Sunset Town",
  "g/guest-phu-quoc-grand-world-canal-front-640w": "Канал Grand World",
  "g/guest-phu-quoc-waterfall-family-640w": "Вадаспад на Фукуоку",
  "g/guest-phu-quoc-vinwonders-gate-family-640w": "Ля ўвахода ў VinWonders",
  "g/guest-phu-quoc-sunset-beach-640w": "Заход сонца на Фукуоку",
  "g/guest-phu-quoc-hon-thom-cable-car-640w": "Канатная дарога Хон-Тхом",
  "g/guest-phu-quoc-snorkel-pier-guests-640w": "Перад выездам на снорклінг",
  "g/guest-phu-quoc-safari-gate-family-640w": "Ля ўвахода ў сафары-парк",
  "g/guest-phu-quoc-beach-couple-640w": "Пляж Фукуока",
  "g/guest-phu-quoc-sunset-town-fountain-640w": "Фантан у Sunset Town",
  "g/guest-phu-quoc-grand-world-canal-back-640w":
    "На беразе канала Grand World",
};
export default function Postcard({ market }: { market: string }) {
  const k = Object.keys(photos);
  const slides =
    market === "phu-quoc"
      ? k.slice(12, 18)
      : market === "phu-quoc-tours"
        ? [...k.slice(18), k[17]]
        : market === "da-nang-hoi-an"
          ? k.slice(6, 12)
          : market === "hue-central-vietnam"
            ? k.slice(6, 12).reverse()
            : market === "vietnam-payment-guide"
              ? [k[3], k[13], k[7], k[4], k[10], k[14]]
              : k.slice(0, 6);
  preload(slides[0].startsWith("/") ? slides[0] : `/b/img/${slides[0]}.webp`, {
    as: "image",
    fetchPriority: "high",
  });
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const count = slides.length;
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const images = container.current?.querySelectorAll("img");
      for (let offset = 1; offset < count; offset++) {
        const next = (current + offset) % count;
        if (images?.[next]?.naturalWidth) {
          setCurrent(next);
          break;
        }
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, [playing, current, count]);
  return (
    <figure className={`postcard ${s.show}`} aria-label="Фотаздымкі з В’етнама">
      <div className="pc-photo" ref={container}>
        {slides.map((id, i) => (
          <img
            key={id}
            src={id.startsWith("/") ? id : `/b/img/${id}.webp`}
            alt={photos[id]}
            aria-hidden={current !== i}
            className={i === 0 ? "" : current === i ? "sl on" : "sl"}
            loading={i ? "lazy" : "eager"}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
        <button
          type="button"
          className={s.pause}
          aria-label={playing ? "Прыпыніць" : "Працягнуць"}
          onClick={() => setPlaying(!playing)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d={playing ? "M4 3h3v12H4zM11 3h3v12h-3z" : "M4 2l12 7-12 7z"}
            />
          </svg>
        </button>
      </div>
      <figcaption>
        <span>{photos[slides[current]]}</span>
        <button
          type="button"
          aria-label="Наступнае фота"
          onClick={() => {
            setPlaying(false);
            setCurrent((current + 1) % count);
          }}
        >
          Далей →
        </button>
        <span className="pm">
          {current + 1} / {count}
        </span>
      </figcaption>
    </figure>
  );
}
