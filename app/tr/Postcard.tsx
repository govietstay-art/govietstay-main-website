"use client";

import { preload } from "react-dom";
import { useEffect, useRef, useState } from "react";
import s from "../in/Hub.module.css";

const photos: Record<string, string> = {
  hero: "Hoi An’da gün batımı",
  hue: "Hue · İmparatorluk Şehri",
  danang: "Da Nang · Ejderha Köprüsü",
  "x-4islands": "Hon Thom teleferiği",
  "gr-bana": "Altın Köprü",
  "gr-basket": "Hoi An · Sepet tekne",
  central: "Son Tra Yarımadası",
  haivan: "Hai Van Geçidi",
  "x-hoian": "Hoi An’ın tarihî merkezi",
  "r-north": "Ha Long Körfezi",
  "x-bana": "Bà Nà Hills · Altın Köprü",
  "x-cham": "Cham Adaları",
  phuquoc: "Phu Quoc kıyıları",
  saigon: "Ho Chi Minh şehri",
  "s-airport": "Havalimanında karşılama",
  "gr-hoian": "Hoi An · Japon Köprüsü",
  "day-dragon": "Ejderha Köprüsü gösterisi",
  "g/guest-da-nang-dragon-bridge-family-640w": "Da Nang’da aile gezisi",
};
export default function Postcard({ slides }: { slides: string[] }) {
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
    <figure className={`postcard ${s.show}`} aria-label="Vietnam fotoğrafları">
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
          aria-label={playing ? "Duraklat" : "Devam et"}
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
          aria-label="Sonraki fotoğraf"
          onClick={() => {
            setPlaying(false);
            setCurrent((current + 1) % count);
          }}
        >
          Sonraki →
        </button>
        <span className="pm">
          {current + 1} / {count}
        </span>
      </figcaption>
    </figure>
  );
}
