import type { CSSProperties } from "react";

const telegramUrl = "https://t.me/govietstay_travel_bot";
const base: CSSProperties = {
  display: "flex", alignItems: "center", justifyContent: "center",
  flex: "1 1 0", minHeight: 48, padding: "8px 10px",
  borderRadius: 12, fontSize: 14, fontWeight: 750,
  lineHeight: 1.25, textAlign: "center", color: "#fff",
  textDecoration: "none",
};

/** Shared dual-channel contact bar for the Italian hub and every SEO landing.
 * Direct Telegram link intentionally avoids unsupported bot start payloads.
 * Existing WhatsApp inquiry links and attribution remain intact.
 */
export default function ItalySupport({ whatsappUrl }: { whatsappUrl: string }) {
  return <nav aria-label="Contatta GoVietStay" style={{
    position: "fixed", zIndex: 90, right: 10,
    bottom: "max(10px, env(safe-area-inset-bottom))",
    width: "min(350px, calc(100% - 20px))", display: "flex", gap: 8,
    padding: 6, background: "#fff", border: "1px solid #dce6df",
    borderRadius: 16, boxShadow: "0 6px 24px rgba(0,0,0,.18)",
  }}>
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
      aria-label="Contatta il team locale su WhatsApp"
      style={{...base, background: "#096747", color: "#fff"}}>WhatsApp</a>
    <a href={telegramUrl} target="_blank" rel="noopener noreferrer"
      aria-label="Apri GoVietStay Assistant su Telegram per informazioni gratuite"
      style={{...base, background: "#176a95", color: "#fff"}}>Telegram Assistant</a>
  </nav>;
}
