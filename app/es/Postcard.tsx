"use client";

import { preload } from "react-dom";
import { useEffect, useRef, useState } from "react";
import s from "../in/Hub.module.css";

export const photos: Record<string, string> = {
  "/b/img/g/hoi-an-day-trip-from-da-nang.webp":
    "Puente japonés cubierto en el casco antiguo de Hội An",
  "/b/img/g/central-vietnam-itinerary.webp":
    "Barca de cesta entre palmeras en el bosque de cocoteros",
  "/b/img/g/phu-quoc-travel-guide.webp":
    "Playa de arena y palmeras en Phú Quốc",
  "/b/img/g/da-nang-family-travel.webp":
    "Familia en la orilla del mar cerca de Đà Nẵng",
  "/b/img/north/nb-hang-mua-view-640w.webp":
    "Arrozales y picos de caliza desde el mirador de Hang Múa, Ninh Bình",
  "/b/img/guests/ha-long-bay-sunset-guest.webp":
    "Atardecer sobre los islotes de la bahía de Hạ Long",
};
export default function Postcard({
  slides = Object.keys(photos),
}: {
  slides?: string[];
}) {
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
    <figure className={`postcard ${s.show}`} aria-label="Fotos de Vietnam">
      <div className="pc-photo" ref={container}>
        {slides.map((id, i) => (
          <img
            key={id}
            src={id.startsWith("/") ? id : `/b/img/${id}.webp`}
            alt={photos[id]}
            width={960}
            height={640}
            sizes="(max-width: 740px) 100vw, 46vw"
            aria-hidden={current !== i}
            className={i === 0 ? "" : current === i ? "sl on" : "sl"}
            loading={i ? "lazy" : "eager"}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
        <button
          type="button"
          className={s.pause}
          aria-label={playing ? "Pausar" : "Reanudar"}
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
          aria-label="Siguiente foto"
          onClick={() => {
            setPlaying(false);
            setCurrent((current + 1) % count);
          }}
        >
          Siguiente →
        </button>
        <span className="pm">
          {current + 1} / {count}
        </span>
      </figcaption>
    </figure>
  );
}
