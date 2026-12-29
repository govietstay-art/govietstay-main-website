"use client";

import { preload } from "react-dom";
import { useEffect, useRef, useState } from "react";
import s from "../in/Hub.module.css";

const photos: Record<string, string> = {
  "/ru/phu-quoc-island-bay.webp": "Фукуок · Далайн булан",
  "/kz/hero-ba-na-golden-bridge.webp": "Ба На Хиллс · Алтан гүүр",
  "/ru/nha-trang-aerial-coast.webp": "Нячанг · Далайн эрэг",
  hero: "Хой Ан · Дэнлүүний гэрэл",
  hue: "Хюэ · Хааны хот",
  danang: "Дананг · Луу гүүр",
  "x-4islands": "Хон Тхом · Дүүжин зам",
  "gr-bana": "Алтан гүүрэн дээр",
  "gr-basket": "Хой Ан · Хулсан завь",
  central: "Сон Ча хойг",
  haivan: "Хай Ваны даваа",
  "x-hoian": "Хой Ан · Хуучин хот",
  "g/guest-phu-quoc-sunset-town-fountain-640w": "Sunset Town",
  "g/guest-phu-quoc-grand-world-canal-front-640w": "Grand World",
  "g/guest-phu-quoc-beach-couple-640w": "Фукуокийн эрэг",
  "t/pq-trip-3-three-islands-0": "Фукуок · Арлууд",
  "g/guest-phu-quoc-safari-gate-family-640w": "Фукуок · Safari",
  "r-north": "Халонг булан",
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
    <figure
      className={`postcard ${s.show}`}
      aria-label="Вьетнамын аяллын зураг"
    >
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
          aria-label={playing ? "Түр зогсоох" : "Үргэлжлүүлэх"}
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
          aria-label="Дараагийн зураг"
          onClick={() => {
            setPlaying(false);
            setCurrent((current + 1) % count);
          }}
        >
          Дараах →
        </button>
        <span className="pm">
          {current + 1} / {count}
        </span>
      </figcaption>
    </figure>
  );
}
