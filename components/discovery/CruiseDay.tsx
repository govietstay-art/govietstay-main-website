"use client";
import { cruiseWindow, type CruiseWindow } from "../../lib/discovery/presets";
import { fmtMin, uiStrings } from "../../lib/discovery/strings";
import type { Locale } from "../../lib/discovery/types";
import s from "./discovery.module.css";

/** Uses the ship's real times, never a blanket "8 hours". */
export default function CruiseDay({ locale, ashore, aboard, onChange }: {
  locale: Locale; ashore: string; aboard: string; onChange: (a: string, b: string, w: CruiseWindow | null) => void;
}) {
  const t = uiStrings(locale);
  const w = cruiseWindow(ashore, aboard);
  return (
    <section className={s.cruise} aria-labelledby="cruise-h">
      <h3 id="cruise-h" className={s.cardTitle}>{t.cruiseTitle}</h3>
      <div className={s.cruiseRow}>
        <label>{t.cruiseAshore}<input type="time" value={ashore} onChange={(e) => onChange(e.target.value, aboard, cruiseWindow(e.target.value, aboard))} /></label>
        <label>{t.cruiseAboard}<input type="time" value={aboard} onChange={(e) => onChange(ashore, e.target.value, cruiseWindow(ashore, e.target.value))} /></label>
      </div>
      {w && <p className={s.cardText} aria-live="polite">{t.cruiseResult(fmtMin(w.ashoreMinutes, locale === "ru"), fmtMin(w.usableMinutes, locale === "ru"))}</p>}
      <p className={s.src}>{t.cruiseNote}</p>
    </section>
  );
}
