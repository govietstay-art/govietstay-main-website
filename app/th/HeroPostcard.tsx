"use client";
import { useEffect, useRef } from "react";

// Same postcard slideshow as the EN homepage hero (BHome): 5 s interval, cross-fade,
// lazy next image, paused while the tab is hidden, static when prefers-reduced-motion.
const slides = [
  { src: "/b/img/hero.webp", alt: "เมืองเก่าฮอยอัน เวียดนาม", cap: "ฮอยอันยามค่ำ" },
  { src: "/b/img/pc-2.webp", alt: "แขกของเราบนสะพานทองที่บานาฮิลล์", cap: "สะพานทอง บานาฮิลล์" },
  { src: "/b/img/x-4islands.webp", alt: "กระเช้าฮอนเทิมเหนือหมู่เกาะทางใต้ของฟูก๊วก", cap: "กระเช้าฮอนเทิม ฟูก๊วก" },
  { src: "/b/img/pc-4.webp", alt: "แขกของเรานั่งเรือกระด้งกับคนพายเรือท้องถิ่น", cap: "นั่งเรือกระด้งกับแขกของเรา" },
  { src: "/b/img/pc-5.webp", alt: "ประตูพระราชวังเว้ยามพระอาทิตย์ตก", cap: "พระราชวังเว้" },
  { src: "/b/img/pc-6.webp", alt: "แขกของเราสวมเสื้อชูชีพบนเรือเร็ว", cap: "แขกของเราออกทะเลด้วยเรือเร็ว" },
];

export default function HeroPostcard() {
  const box = useRef<HTMLDivElement>(null);
  const cap = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = box.current, c = cap.current;
    if (!el || !c) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const imgs = Array.from(el.querySelectorAll("img"));
    let i = 0;
    let t: ReturnType<typeof setInterval> | null = null;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const load = (n: number) => {
      const m = imgs[n];
      if (m && m.dataset.src && !m.getAttribute("src")) m.src = m.dataset.src;
    };
    const show = (n: number) => {
      load((n + 1) % imgs.length);
      imgs.forEach((m, k) => { if (k > 0) m.classList.toggle("on", k === n); });
      c.style.opacity = "0";
      timers.push(setTimeout(() => { c.textContent = imgs[n].dataset.cap || ""; c.style.opacity = "1"; }, 350));
    };
    const next = () => {
      const n = (i + 1) % imgs.length;
      load(n);
      if (n > 0 && !imgs[n].complete) return;
      i = n;
      show(i);
    };
    const start = () => { if (!t) t = setInterval(next, 5000); };
    const stop = () => { if (t) clearInterval(t); t = null; };
    const boot = () => { load(1); start(); };
    if (document.readyState === "complete") boot();
    else window.addEventListener("load", boot);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", vis);
    return () => {
      stop();
      timers.forEach(clearTimeout);
      window.removeEventListener("load", boot);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);
  return (
    <figure className="postcard">
      <div className="pc-photo" ref={box}>
        {slides.map((sl, k) =>
          k === 0 ? (
            <img key={sl.src} src={sl.src} alt={sl.alt} fetchPriority="high" data-cap={sl.cap} />
          ) : (
            <img key={sl.src} className="sl" data-src={sl.src} alt={sl.alt} data-cap={sl.cap} />
          ),
        )}
      </div>
      <figcaption>
        <span id="pcc" ref={cap}>{slides[0].cap}</span>
        <span className="pm">เวียดนาม</span>
      </figcaption>
    </figure>
  );
}
