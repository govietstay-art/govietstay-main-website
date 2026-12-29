"use client";

import { useEffect, useRef, useState } from "react";
import s from "../in/Hub.module.css";

const photos: Record<string, string> = {
  hero: "暮色中的会安古城",
  "pc-2": "巴拿山 · 金桥",
  "x-4islands": "富国岛 · 香岛跨海缆车",
  "pc-4": "会安 · 锦清椰林簸箕船",
  "pc-5": "顺化皇城",
  "pc-6": "富国岛跳岛游",
  "r-pq": "富国岛南部",
  "r-central": "会安日本桥",
  "guests/phu-quoc-boat-couple": "富国岛海上",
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
    <figure className={`postcard ${s.show}`} aria-label="越南旅行相册">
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
          aria-label={playing ? "暂停轮播" : "继续轮播"}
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
          aria-label="下一张照片"
          onClick={() => {
            setPlaying(false);
            setCurrent((current + 1) % count);
          }}
        >
          下一张 →
        </button>
        <span className="pm">
          {current + 1} / {count}
        </span>
      </figcaption>
    </figure>
  );
}
