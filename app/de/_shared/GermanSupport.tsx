"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const base: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flex: "1 1 0",
  minHeight: 48,
  padding: "8px",
  borderRadius: 12,
  fontSize: 14,
  fontWeight: 750,
  lineHeight: 1.2,
  textAlign: "center",
  color: "#fff",
  textDecoration: "none",
};

/**
 * Contact bar for the German hub and its 12 landings.
 * While an in-page WhatsApp link is on screen the bar fades out, so it never covers a
 * contact button at 360/390 px (same rule as the Italian and Kazakh bars).
 * All links are server-rendered; nothing is stored and nothing is tracked.
 */
export default function GermanSupport({ whatsappUrl }: { whatsappUrl: string }) {
  const ref = useRef<HTMLElement>(null);
  const [yieldBar, setYieldBar] = useState(false);

  useEffect(() => {
    const bar = ref.current;
    if (!bar || !("IntersectionObserver" in window)) return;
    const inline = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"], a[href*="t.me/"]')).filter(
      (a) => !bar.contains(a) && !a.closest("header"),
    );
    if (!inline.length) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setYieldBar(visible.size > 0);
      },
      { threshold: 0.01 },
    );
    inline.forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      ref={ref}
      aria-label="GoVietStay kontaktieren"
      inert={yieldBar || undefined}
      data-yield={yieldBar || undefined}
      style={{
        position: "fixed",
        zIndex: 90,
        right: 10,
        bottom: "max(10px, env(safe-area-inset-bottom))",
        width: "min(380px, calc(100% - 20px))",
        display: "flex",
        gap: 8,
        padding: 6,
        background: "#fff",
        border: "1px solid #dce6df",
        borderRadius: 16,
        boxShadow: "0 6px 24px rgba(0,0,0,.18)",
        opacity: yieldBar ? 0 : 1,
        visibility: yieldBar ? "hidden" : "visible",
        pointerEvents: yieldBar ? "none" : undefined,
        transition: yieldBar ? "opacity .2s ease, visibility 0s linear .2s" : "opacity .2s ease, visibility 0s",
      }}
    >
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="GoVietStay über WhatsApp schreiben" style={{ ...base, background: "#096747" }}>
        WhatsApp
      </a>
      <a href="/de/zentralvietnam-private-touren" style={{ ...base, background: "#0f3d30" }}>
        Zentralvietnam
      </a>
      <a href="/de/phu-quoc" style={{ ...base, background: "#176a95" }}>
        Phú Quốc
      </a>
    </nav>
  );
}
