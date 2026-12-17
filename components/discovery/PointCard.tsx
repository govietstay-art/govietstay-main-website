"use client";
import Link from "next/link";
import { useState } from "react";
import { canShowPractical, freshness } from "../../lib/discovery/freshness";
import { mapLinksFor } from "../../lib/discovery/links";
import { pick } from "../../lib/discovery/l10n";
import { fitsWindow, type CruiseWindow } from "../../lib/discovery/presets";
import { uiStrings } from "../../lib/discovery/strings";
import type { Destination, Locale, PlacePoint } from "../../lib/discovery/types";
import { isSaveable, useFavorites } from "../../lib/russia/favorites";
import s from "./discovery.module.css";

export default function PointCard({ p, dest, locale, href, window: win, tg, active, onHover }: {
  p: PlacePoint; dest?: Destination; locale: Locale; href?: string; window: CruiseWindow | null;
  tg: (pointId: string) => string; active?: boolean; onHover?: (id: string | null) => void;
}) {
  const t = uiStrings(locale);
  const [open, setOpen] = useState(false);
  const fav = useFavorites();
  const fr = freshness(p);
  const title = pick(p.title, locale) ?? p.slug;
  const links = mapLinksFor(p, locale);
  const practical = canShowPractical(p) ? pick(p.practical, locale) ?? [] : [];
  const why = pick(p.whyVisit, locale);
  const fits = fitsWindow(p, win);
  const chips: string[] = [];
  if (p.rainyDay === "yes" || p.rainyDay === "partly") chips.push(t.rainy[p.rainyDay]);
  if (p.familyFriendly === "yes" || p.familyFriendly === "with-care") chips.push(t.family[p.familyFriendly]);
  const src = p.verification.sources[0];
  const saveable = !!href && isSaveable(href);
  const saved = !!href && fav.has(href);
  const critical = p.emergencyRelevance === "critical";
  return (
    <li id={`pt-${p.id}`} className={`${s.card} ${critical ? s.cardHelp : ""} ${active ? s.cardActive : ""}`}
      onMouseEnter={() => onHover?.(p.id)} onMouseLeave={() => onHover?.(null)}>
      <p className={s.eyebrow}>{pick(dest?.name, locale) ?? p.destination} · {t.categories[p.category]}</p>
      <h3 className={s.cardTitle}>{title}</h3>
      <p className={s.cardText}>{pick(p.summary, locale)}</p>
      <ul className={s.chips} aria-label={t.practical}>
        <li className={s.chipSupport}>{t.support[p.supportLevel]}</li>
        {chips.map((c) => <li key={c}>{c}</li>)}
        {p.timeNeeded && <li>{t.timeNeeded(p.timeNeeded.minMinutes, p.timeNeeded.maxMinutes)}</li>}
        {fits !== null && <li className={fits ? s.chipOk : s.chipWarn}>{fits ? t.cruiseFits : t.cruiseTight}</li>}
      </ul>
      {fr === "stale" && <p className={s.warn}>{t.stale}{!canShowPractical(p) ? ` ${t.staleHidden}` : ""}</p>}
      {(why || practical.length > 0) && (
        <>
          <button type="button" className={s.more} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "−" : "+"} {t.whyVisit}</button>
          {open && (
            <div className={s.detail}>
              {why && <p>{why}</p>}
              {practical.length > 0 && <ul>{practical.map((x) => <li key={x}>{x}</li>)}</ul>}
            </div>
          )}
        </>
      )}
      {links.length > 0 && (
        <p className={s.links}>
          <span>{t.openIn}:</span>
          {links.map((l) => <a key={l.id} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
        </p>
      )}
      <div className={s.cardActions}>
        {href && <Link className={s.linkMore} href={href}>{t.moreOnSite} →</Link>}
        {p.officialUrl && <a className={s.linkMore} href={p.officialUrl} target="_blank" rel="noopener noreferrer">{t.official} ↗</a>}
        {saveable && (
          <button type="button" className={s.save} aria-pressed={saved} onClick={() => fav.toggle({ href: href!, title, kind: "place" })}>
            {saved ? "★ " + t.saved : "☆ " + t.save}
          </button>
        )}
        <a className={s.ask} href={tg(p.id)} target="_blank" rel="noopener noreferrer">{t.helpTelegram}</a>
      </div>
      <small className={s.src}>{t.source}: {src?.label ?? "GoVietStay"} · {t.checked} {p.verification.verifiedAt}</small>
    </li>
  );
}
