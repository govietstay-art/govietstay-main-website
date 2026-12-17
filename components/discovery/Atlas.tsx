"use client";
import vietnamMap from "@svg-maps/vietnam";
import type { Destination } from "../../lib/discovery/types";
import { pick } from "../../lib/discovery/l10n";
import type { Locale } from "../../lib/discovery/types";
import { uiStrings } from "../../lib/discovery/strings";
import { ATLAS_ANCHORS, ATLAS_VIEWBOX } from "./anchors";
import DestGlyph from "./DestGlyph";

const W = 100;
import s from "./discovery.module.css";

type Loc = { id: string; name: string; path: string };
const locs = (vietnamMap as unknown as { locations: Loc[] }).locations;
const land = locs.filter((l) => l.id !== "hoangsa" && l.id !== "truongsa");
const hoangsa = locs.find((l) => l.id === "hoangsa")!;
const truongsa = locs.find((l) => l.id === "truongsa")!;

/**
 * Signature Atlas: our own drawing of Vietnam (data: svg-maps/vietnam, CC BY 4.0) with
 * Hoang Sa and Truong Sa shown as Vietnamese archipelagos. Badges are real links
 * (?d=<id>) so it works without JS; with JS they select the destination.
 */
export default function Atlas({ destinations, selected, locale, onSelect, counts }: {
  destinations: Destination[]; selected: string | null; locale: Locale; onSelect: (id: string | null) => void; counts: Record<string, number>;
}) {
  const t = uiStrings(locale);
  return (
    <figure className={s.atlas}>
      <svg viewBox={ATLAS_VIEWBOX} role="group" aria-label={t.atlasAria} className={s.atlasSvg}>
        <defs>
          <linearGradient id="gvsLand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1d6b55" /><stop offset="1" stopColor="#0f3d30" />
          </linearGradient>
          <filter id="gvsShadow" x="-10%" y="-5%" width="130%" height="115%"><feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#3a2a0e" floodOpacity=".28" /></filter>
        </defs>
        <g filter="url(#gvsShadow)">
          {land.map((l) => <path key={l.id} d={l.path} className={s.atlasLand} fill="url(#gvsLand)" />)}
        </g>
        {/* archipelagos: own insets, labelled as Vietnamese */}
        <rect x="318" y="150" width="160" height="120" rx="14" className={s.isleFrame} />
        <svg x="324" y="156" width="148" height="92" viewBox="515 360 120 100" aria-label="Hoàng Sa"><path d={hoangsa.path} className={s.atlasIsle} /></svg>
        <text x="398" y="262" className={s.atlasIsleLbl} textAnchor="middle">Hoàng Sa · Хоангша</text>
        <rect x="318" y="715" width="160" height="130" rx="14" className={s.isleFrame} />
        <svg x="324" y="721" width="148" height="100" viewBox="360 625 470 265" aria-label="Trường Sa"><path d={truongsa.path} className={s.atlasIsle} /></svg>
        <text x="398" y="836" className={s.atlasIsleLbl} textAnchor="middle">Trường Sa · Чыонгша</text>
        {destinations.map((d) => {
          const a = ATLAS_ANCHORS[d.id as string];
          if (!a) return null;
          const on = selected === d.id;
          const name = pick(d.name, locale) ?? d.id;
          const n = counts[d.id as string] ?? 0;
          return (
            <g key={d.id as string} className={`${s.badge} ${on ? s.badgeOn : ""} ${n === 0 ? s.badgeEmpty : ""}`}>
              <line x1={a.x} y1={a.y} x2={a.lx} y2={a.ly} className={s.leader} />
              <a href={`?d=${d.id}`} aria-label={`${name}${n ? `: ${n}` : ""}`} aria-current={on ? "true" : undefined}
                onClick={(e) => { e.preventDefault(); onSelect(on ? null : (d.id as string)); }}>
                <circle cx={a.x} cy={a.y} r="5" className={s.dot} />
                <g transform={`translate(${a.lx} ${a.ly - 12})`}>
                  <rect x={a.side === "l" ? -W : 0} y="0" width={W} height="24" rx="12" className={s.pill} />
                  <g transform={`translate(${a.side === "l" ? -W + 6 : 6} 3)`} className={s.glyph}><DestGlyph id={d.id as string} size={18} /></g>
                  <text x={a.side === "l" ? -W + 28 : 28} y="16" className={s.pillTxt}>{name.length > 11 ? name.slice(0, 10) + "…" : name}</text>
                </g>
              </a>
            </g>
          );
        })}
      </svg>
      <figcaption className={s.atlasCap}>
        <span>{t.sovereignty}</span>
        <a href="https://github.com/VictorCazanave/svg-maps/tree/master/packages/vietnam" target="_blank" rel="noopener noreferrer">{t.credit}</a>
      </figcaption>
    </figure>
  );
}
