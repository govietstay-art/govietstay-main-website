"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Hub.module.css";

const photos: Record<string, string> = {
  hero: "夕暮れのホイアン",
  "pc-2": "バーナーヒルズのゴールデンブリッジ",
  "x-4islands": "ホントム島へのロープウェイ",
  "pc-4": "カムタインのかご舟",
  "pc-5": "フエの王宮",
  "pc-6": "島々を目指して",
  "r-pq": "フーコック島南部の島々",
  "r-central": "ホイアンの日本橋",
  "guests/phu-quoc-boat-couple": "フーコック島の海",
};
const sets = {
  vietnam: ["hero", "pc-2", "x-4islands", "pc-4", "pc-5", "pc-6"],
  centre: ["hero", "pc-2", "pc-4", "pc-5", "r-central"],
  island: ["r-pq", "x-4islands", "pc-6", "guests/phu-quoc-boat-couple"],
};

export default function Postcard({
  first = "hero",
  region = "vietnam",
  caption,
}: {
  first?: string;
  region?: keyof typeof sets;
  caption?: string;
}) {
  const slides = [first, ...sets[region].filter((id) => id !== first)];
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
    <figure className={`postcard ${s.show}`} aria-label="ベトナムの風景">
      <div className="pc-photo" ref={container}>
        {slides.map((id, i) => (
          <img
            key={id}
            src={`/b/img/${id}.webp`}
            alt={i === 0 && caption ? caption : photos[id]}
            aria-hidden={current !== i}
            className={i === 0 ? "" : current === i ? "sl on" : "sl"}
            loading={i ? "lazy" : "eager"}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
        <button
          type="button"
          className={s.pause}
          aria-label={playing ? "自動再生を停止" : "自動再生を開始"}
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
        <span>
          {current === 0 && caption ? caption : photos[slides[current]]}
        </span>
        <button
          type="button"
          aria-label="次の写真"
          onClick={() => {
            setPlaying(false);
            setCurrent((current + 1) % count);
          }}
        >
          次へ →
        </button>
        <span className="pm">
          {current + 1} / {count}
        </span>
      </figcaption>
    </figure>
  );
}
