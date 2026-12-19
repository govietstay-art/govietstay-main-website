"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const telegramUrl = "https://t.me/govietstay_travel_bot";
const base: CSSProperties = {
  display: "flex", alignItems: "center", justifyContent: "center",
  flex: "1 1 0", minHeight: 48, padding: "8px 10px",
  borderRadius: 12, fontSize: 14, fontWeight: 750,
  lineHeight: 1.25, textAlign: "center", color: "#fff",
  textDecoration: "none",
};

/** Shared dual-channel contact bar for the Italian hub and every Italian landing.
 * Direct Telegram link intentionally avoids unsupported bot start payloads.
 * While an in-page WhatsApp/Telegram link is on screen the bar fades out
 * (same rule as South market-signature.js), so it never covers a contact button.
 * Links stay server-rendered; without JS the bar simply stays visible.
 */
export default function ItalySupport({ whatsappUrl }: { whatsappUrl: string }) {
  const ref = useRef<HTMLElement>(null);
  const [yieldBar, setYieldBar] = useState(false);

  useEffect(() => {
    const bar = ref.current;
    if (!bar || !("IntersectionObserver" in window)) return;
    const inline = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"], a[href*="t.me/"]'))
      .filter((a) => !bar.contains(a) && !a.closest("header"));
    if (!inline.length) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setYieldBar(visible.size > 0);
    }, { threshold: 0.01 });
    inline.forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);

  return <nav ref={ref} aria-label="Contatta GoVietStay" inert={yieldBar || undefined} data-yield={yieldBar || undefined} style={{
    position: "fixed", zIndex: 90, right: 10,
    bottom: "max(10px, env(safe-area-inset-bottom))",
    width: "min(350px, calc(100% - 20px))", display: "flex", gap: 8,
    padding: 6, background: "#fff", border: "1px solid #dce6df",
    borderRadius: 16, boxShadow: "0 6px 24px rgba(0,0,0,.18)",
    opacity: yieldBar ? 0 : 1, visibility: yieldBar ? "hidden" : "visible",
    pointerEvents: yieldBar ? "none" : undefined,
    transition: yieldBar ? "opacity .2s ease, visibility 0s linear .2s" : "opacity .2s ease, visibility 0s",
  }}>
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
      aria-label="Contatta il team locale su WhatsApp"
      style={{...base, background: "#096747", color: "#fff"}}>WhatsApp</a>
    <a href={telegramUrl} target="_blank" rel="noopener noreferrer"
      aria-label="Apri GoVietStay Assistant su Telegram per informazioni gratuite"
      style={{...base, background: "#176a95", color: "#fff"}}>Telegram Assistant</a>
  </nav>;
}
