"use client";

import { preload } from "react-dom";
import { useEffect, useRef, useState } from "react";
import s from "../in/Hub.module.css";

export const photos: Record<string, string> = {
  "g/guest-hoi-an-lantern-boat-family-640w": "Mezi lampiony v Hoi Anu",
  "g/guest-da-nang-dragon-bridge-family-640w": "Dračí most v Da Nangu",
  hue: "Císařské město v Hue",
  "explore-bana-m": "Zlatý most v Ba Na Hills",
  haivan: "Pobřeží pod průsmykem Hai Van",
  "day-hoian": "Japonský most v Hoi Anu",
  "g/guest-phu-quoc-snorkel-pier-guests-640w": "Výprava za šnorchlováním",
  "g/guest-phu-quoc-sunset-beach-640w": "Západ slunce na Phu Quocu",
  "g/guest-phu-quoc-grand-world-canal-back-640w": "U kanálu v Grand World",
  "g/guest-phu-quoc-safari-gate-family-640w": "Před vstupem do safari",
  "g/guest-phu-quoc-sunset-town-fountain-640w": "U kašny v Sunset Town",
  "g/guest-phu-quoc-beach-couple-640w": "Pláž na Phu Quocu",
  "/b/secret/img/ho-tram-dune-coast-card.webp": "Pobřeží Ho Tramu",
  "/b/secret/img/ho-tram-melaleuca-forest-card.webp":
    "Kajeputový les u Ho Tramu",
  "/b/secret/img/ho-tram-rice-fields-card.webp": "Rýžová pole u Ho Tramu",
  saigon: "Ho Či Minovo Město po setmění",
};
export default function Postcard({ market }: { market: string }) {
  const keys = Object.keys(photos);
  const slides =
    market === "ho-tram"
      ? keys.slice(12)
      : market === "phu-quoc"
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
    <figure className={`postcard ${s.show}`} aria-label="Fotografie z Vietnamu">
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
          aria-label={playing ? "Pozastavit" : "Pokračovat"}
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
          aria-label="Další fotografie"
          onClick={() => {
            setPlaying(false);
            setCurrent((current + 1) % count);
          }}
        >
          Další →
        </button>
        <span className="pm">
          {current + 1} / {count}
        </span>
      </figcaption>
    </figure>
  );
}
