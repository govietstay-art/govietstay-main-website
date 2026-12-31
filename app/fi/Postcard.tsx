"use client";

import { preload } from "react-dom";
import { useEffect, useRef, useState } from "react";
import s from "../in/Hub.module.css";

export const photos: Record<string, string> = {
  "north/nb-rowing-boats-guests-640w": "Soutuveneitä Ninh Binhissä",
  "g/guest-ha-long-boat-deck-sunset-640w": "Ilta Ha Longin lahdella",
  "north/sapa-bamboo-walk-guests-640w": "Bambumetsässä Sa Passa",
  "north/hn-ba-dinh-square-guests-640w": "Ba Dinhin aukio Hanoissa",
  "north/nb-hang-mua-view-640w": "Näkymä Hang Mualta",
  saigon: "Ho Chi Minhin kaupunki illalla",
  "day-hoian": "Japanilainen silta Hoi Anissa",
  hue: "Huen keisarikaupunki",
  "explore-bana-m": "Kultainen silta Ba Na Hillsissä",
  haivan: "Rannikko Hai Vanin solassa",
  "g/guest-hoi-an-lantern-boat-family-640w": "Lyhtyveneessä Hoi Anissa",
  "g/guest-da-nang-dragon-bridge-family-640w": "Lohikäärmesilta Da Nangissa",
  "g/guest-phu-quoc-beach-couple-640w": "Pariskunta Phu Quocin rannalla",
  "g/guest-phu-quoc-snorkel-pier-guests-640w": "Lähtö snorklausretkelle",
  "g/guest-phu-quoc-sunset-beach-640w": "Auringonlasku Phu Quocissa",
  "g/guest-phu-quoc-grand-world-canal-back-640w": "Grand Worldin kanava",
  "g/guest-phu-quoc-safari-gate-family-640w": "Safarin portilla",
  "g/guest-phu-quoc-sunset-town-fountain-640w": "Sunset Townin suihkulähde",
};
export default function Postcard({ market }: { market: string }) {
  const keys = Object.keys(photos);
  const slides =
    market === "phu-quoc-matkaopas"
      ? keys.slice(12)
      : market === "da-nang-hoi-an-hue"
        ? keys.slice(6, 12)
        : keys.slice(0, 6);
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
    <figure className={`postcard ${s.show}`} aria-label="Kuvia Vietnamista">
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
          aria-label={playing ? "Pysäytä" : "Jatka"}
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
          aria-label="Seuraava kuva"
          onClick={() => {
            setPlaying(false);
            setCurrent((current + 1) % count);
          }}
        >
          Seuraava →
        </button>
        <span className="pm">
          {current + 1} / {count}
        </span>
      </figcaption>
    </figure>
  );
}
