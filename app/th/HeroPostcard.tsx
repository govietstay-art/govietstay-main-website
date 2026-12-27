"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import s from "./Hub.module.css";

// Same postcard slideshow as the EN homepage hero (BHome): 5 s interval, cross-fade,
// paused while the tab is hidden, static when prefers-reduced-motion, plus accessible
// manual prev/next controls for mobile and desktop users.
const slides = [
  { src: "/b/img/hero.webp", alt: "เมืองเก่าฮอยอัน เวียดนาม", cap: "ฮอยอันยามค่ำ" },
  { src: "/b/img/pc-2.webp", alt: "แขกของเราบนสะพานทองที่บานาฮิลล์", cap: "สะพานทอง บานาฮิลล์" },
  { src: "/b/img/x-4islands.webp", alt: "กระเช้าฮอนเทิมเหนือหมู่เกาะทางใต้ของฟูก๊วก", cap: "กระเช้าฮอนเทิม ฟูก๊วก" },
  { src: "/b/img/pc-4.webp", alt: "แขกของเรานั่งเรือกระด้งกับคนพายเรือท้องถิ่น", cap: "นั่งเรือกระด้งกับแขกของเรา" },
  { src: "/b/img/pc-5.webp", alt: "ประตูพระราชวังเว้ยามพระอาทิตย์ตก", cap: "พระราชวังเว้" },
  { src: "/b/img/pc-6.webp", alt: "แขกของเราสวมเสื้อชูชีพบนเรือเร็ว", cap: "แขกของเราออกทะเลด้วยเรือเร็ว" },
];

export default function HeroPostcard() {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const reducedMotionRef = useRef(false);

  const ensureLoaded = useCallback((idx: number) => {
    const nextIdx = (idx + 1) % slides.length;
    const prevIdx = (idx - 1 + slides.length) % slides.length;
    setLoaded((prev) => {
      if (prev[idx] && prev[nextIdx] && prev[prevIdx]) return prev;
      return { ...prev, [idx]: true, [nextIdx]: true, [prevIdx]: true };
    });
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    if (reducedMotionRef.current || document.hidden) return;
    stopTimer();
    timerRef.current = setInterval(() => {
      setIndex((curr) => {
        const next = (curr + 1) % slides.length;
        ensureLoaded(next);
        return next;
      });
    }, 5000);
  }, [ensureLoaded, stopTimer]);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ensureLoaded(0);
    if (!reducedMotionRef.current) {
      startTimer();
    }
    const onVisibility = () => {
      if (document.hidden) stopTimer();
      else startTimer();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stopTimer();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ensureLoaded, startTimer, stopTimer]);

  const goTo = useCallback(
    (nextIdx: number) => {
      const normalized = (nextIdx + slides.length) % slides.length;
      ensureLoaded(normalized);
      setIndex(normalized);
      startTimer();
    },
    [ensureLoaded, startTimer],
  );

  return (
    <figure className="postcard" aria-roledescription="carousel" aria-label="ภาพบรรยากาศทริปเวียดนามของ GoVietStay">
      <div className="pc-photo">
        {slides.map((sl, k) => {
          const isLoaded = Boolean(loaded[k]);
          return (
            <img
              key={sl.src}
              src={isLoaded ? sl.src : undefined}
              data-src={sl.src}
              alt={sl.alt}
              fetchPriority={k === 0 ? "high" : undefined}
              className={k === 0 ? undefined : `sl${k === index ? " on" : ""}`}
              aria-hidden={k !== index}
            />
          );
        })}
      </div>
      <figcaption className={s.pcCap}>
        <span id="pcc" className={s.pcCapText}>{slides[index].cap}</span>
        <div className={s.pcControls}>
          <button
            type="button"
            className={s.pcBtn}
            onClick={() => goTo(index - 1)}
            aria-label="ภาพก่อนหน้า"
          >
            ‹
          </button>
          <span className={s.pcCount} aria-live="polite">
            {index + 1} / {slides.length}
          </span>
          <button
            type="button"
            className={s.pcBtn}
            onClick={() => goTo(index + 1)}
            aria-label="ภาพถัดไป"
          >
            ›
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
