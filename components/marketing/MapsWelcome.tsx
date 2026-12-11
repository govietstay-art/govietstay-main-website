"use client";

// Shown only on the landing page a Google Maps visitor reaches through /go/maps
// (proxy.ts sets x-govietstay-entry=google_maps for /, /ru and /tw with utm_source=google_maps).
// Reuses the existing contact channels; adds no new backend. Clicks are recorded through the
// existing first-party tracker (event "other") and GTM dataLayer; WhatsApp clicks are also
// picked up by the tracker's own whatsapp_click handler.

import { useState } from "react";

const WA_NUMBER = "84937762607";
// Official GoVietStay bot (lib/ecosystemRegistry.ts "telegram-bot"). The Mini App opens from the
// bot menu; there is no public startapp link. Never the personal-type @GoVietStay account.
// The bot (govietstay-telegram-miniapp api/telegram.js) accepts `/start <source>` matching
// [A-Za-z0-9_-]{1,64}; a ru_/en_ prefix sets the reply language. The payload marks the
// Google Maps handoff; the bot keeps it in conversation context only (not persisted yet).
const TELEGRAM_BOT = "https://t.me/govietstay_travel_bot";
const telegramFromMaps = (lang: "ru" | "en") => `${TELEGRAM_BOT}?start=${lang}_google_maps`;
const LINE_CONTACT = "https://line.me/ti/p/VWxCn8-3Tz";
const LINE_COMMUNITY = "https://line.me/ti/g/RSdhNFnsh3";

const PRIMARY_COLOR: Record<string, string> = { whatsapp: "#25D366", line: "#06C755", telegram_bot: "#229ED9" };

type Cta = { channel: string; label: string; href: string; primary?: boolean; external?: boolean };
type Copy = { lang: string; title: string; body: string; dismiss: string; ctas: Cta[] };

const wa = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

const COPY: Record<string, Copy> = {
  en: {
    lang: "en",
    title: "Welcome from Google Maps",
    body: "Trusted local team in Da Nang: private tours, family trips and cruise shore excursions.",
    dismiss: "Close",
    ctas: [
      { channel: "whatsapp", label: "WhatsApp a local expert", href: wa("Hi GoVietStay! I found you on Google Maps and would like help planning a private tour."), primary: true, external: true },
      { channel: "telegram_bot", label: "Telegram assistant", href: telegramFromMaps("en"), external: true },
      { channel: "website_cruise", label: "Cruise shore excursions", href: "/en/cruise-port-shore-excursions" },
    ],
  },
  ru: {
    lang: "ru",
    title: "Добро пожаловать из Google Карт",
    body: "Местная команда в Дананге: индивидуальные туры, отдых с детьми, круизные экскурсии.",
    dismiss: "Закрыть",
    ctas: [
      // Telegram First for Russian-speaking guests; WhatsApp is the secondary channel.
      { channel: "telegram_bot", label: "Написать в Telegram", href: telegramFromMaps("ru"), primary: true, external: true },
      { channel: "whatsapp", label: "WhatsApp", href: wa("Здравствуйте, GoVietStay! Нашёл(ла) вас в Google Картах, хочу подобрать индивидуальный тур."), external: true },
      { channel: "website_cruise", label: "Круизные экскурсии", href: "/ru/cruise-port-shore-excursions" },
    ],
  },
  "zh-TW": {
    lang: "zh-TW",
    title: "歡迎從 Google 地圖來到 GoVietStay",
    body: "峴港在地團隊：私人包車、親子旅遊、郵輪岸上觀光。",
    dismiss: "關閉",
    ctas: [
      { channel: "line", label: "LINE 諮詢", href: LINE_CONTACT, primary: true, external: true },
      { channel: "line_community", label: "加入 LINE 社群", href: LINE_COMMUNITY, external: true },
      { channel: "website", label: "填表規劃行程", href: "#plan" },
    ],
  },
};

function track(channel: string, locale: string) {
  try {
    const w = window as unknown as {
      dataLayer?: unknown[];
      __gvsLoadGtm?: () => void;
      GoVietStayTracking?: { event: (name: string, extra: unknown) => void };
    };
    w.__gvsLoadGtm?.();
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: "gvs_maps_cta_click", gvs_cta_channel: channel, gvs_cta_locale: locale, gvs_entry: "google_maps" });
    w.GoVietStayTracking?.event("other", { metadata: { action: "maps_welcome_cta", cta_channel: channel, entry: "google_maps" } });
  } catch {
    /* analytics must never block navigation */
  }
}

export default function MapsWelcome({ locale }: { locale: string }) {
  const copy = COPY[locale];
  const [open, setOpen] = useState(true);
  if (!copy || !open) return null;
  return (
    <aside
      lang={copy.lang}
      aria-label={copy.title}
      data-gvs-maps-welcome=""
      style={{
        background: "linear-gradient(135deg,#0d3b31,#17352e)",
        color: "#fff",
        padding: "10px 14px",
        position: "relative",
        zIndex: 40,
        fontFamily: "inherit",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto", paddingRight: 36 }}>
        <p style={{ margin: 0, fontWeight: 800, fontSize: 15, lineHeight: 1.3 }}>
          <span aria-hidden="true">📍 </span>
          {copy.title}
        </p>
        <p style={{ margin: "2px 0 8px", fontSize: 13, lineHeight: 1.4, opacity: 0.88 }}>{copy.body}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {copy.ctas.map((cta) => (
            <a
              key={cta.channel}
              href={cta.href}
              {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => track(cta.channel, locale)}
              data-gvs-cta={cta.channel}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: 40,
                padding: "6px 14px",
                borderRadius: 999,
                fontWeight: 800,
                fontSize: 13,
                textDecoration: "none",
                background: cta.primary ? PRIMARY_COLOR[cta.channel] || "#25D366" : "rgba(255,255,255,0.12)",
                color: "#fff",
                border: cta.primary ? "none" : "1px solid rgba(255,255,255,0.35)",
              }}
            >
              {cta.label}
            </a>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label={copy.dismiss}
        style={{
          position: "absolute",
          top: 8,
          right: 8,
          width: 36,
          height: 36,
          border: 0,
          borderRadius: 999,
          background: "rgba(255,255,255,0.12)",
          color: "#fff",
          fontSize: 20,
          lineHeight: 1,
          cursor: "pointer",
        }}
      >
        ×
      </button>
    </aside>
  );
}
