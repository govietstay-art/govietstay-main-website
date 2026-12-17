"use client";
import { useEffect, useMemo, useState } from "react";
import { applyFilters, filtersToQuery, NO_FILTERS, queryToFilters, type Filters } from "../../lib/discovery/filter";
import { pick } from "../../lib/discovery/l10n";
import { PRESET_ORDER, type CruiseWindow, cruiseWindow } from "../../lib/discovery/presets";
import { uiStrings } from "../../lib/discovery/strings";
import type { Category, Destination, Locale, PlacePoint } from "../../lib/discovery/types";
import { ruTelegram } from "../../lib/russia/channels";
import dynamic from "next/dynamic";
import Atlas from "./Atlas";
import CruiseDay from "./CruiseDay";
import PointCard from "./PointCard";
import s from "./discovery.module.css";

const DiscoveryMap = dynamic(() => import("./DiscoveryMap"), { ssr: false, loading: () => <div className={s.mapLoading} aria-hidden="true" /> });

export type ExplorerProps = {
  locale: Locale;
  destinations: Destination[];
  points: PlacePoint[];
  /** existing GoVietStay page per point id (plain data: server -> client) */
  hrefs: Record<string, string>;
  /** Telegram lead source prefix, e.g. "map" -> /start ru_map_<place> */
  tgSource: string;
  wa: string;
  /** NEXT_PUBLIC_DISCOVERY_MAP flag, resolved by the page. Off = list only. */
  mapEnabled?: boolean;
  initialDestination?: string | null;
  lockDestination?: boolean;
};

const CATS: Category[] = ["destination-highlight", "attraction", "beach", "stay-area", "transport-hub", "cruise-port", "money", "food", "support", "medical", "emergency", "photo-spot"];

export default function DiscoveryExplorer(p: ExplorerProps) {
  const { locale, destinations, points } = p;
  const t = uiStrings(locale);
  const tg = (place: string) => ruTelegram(`${p.tgSource}_${place.replace(/[^A-Za-z0-9_-]/g, "_")}`.slice(0, 60));
  const [f, setF] = useState<Filters>({ ...NO_FILTERS, destination: p.initialDestination ?? null });
  const [view, setView] = useState<"list" | "map">("list");
  const [mapFailed, setMapFailed] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [cr, setCr] = useState({ ashore: "08:00", aboard: "17:00" });
  const win: CruiseWindow | null = f.preset === "cruise-day" ? cruiseWindow(cr.ashore, cr.aboard) : null;

  // shareable state: read once on mount, write on change
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydrate from the URL (client only) */
    const q = queryToFilters(window.location.search, destinations.map((d) => d.id as string), PRESET_ORDER, CATS);
    if (!p.lockDestination) setF((cur) => ({ ...q.filters, destination: q.filters.destination ?? cur.destination }));
    else setF((cur) => ({ ...q.filters, destination: cur.destination }));
    if (q.view === "map") setView("map");
    /* eslint-enable react-hooks/set-state-in-effect */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const qs = filtersToQuery(p.lockDestination ? { ...f, destination: null } : f, view);
    window.history.replaceState(null, "", window.location.pathname + qs);
  }, [f, view, p.lockDestination]);

  const shown = useMemo(() => applyFilters(points, destinations, f, locale), [points, destinations, f, locale]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const pt of applyFilters(points, destinations, { ...f, destination: null }, locale)) c[pt.destination as string] = (c[pt.destination as string] ?? 0) + 1;
    return c;
  }, [points, destinations, f, locale]);
  const dm = new Map(destinations.map((d) => [d.id as string, d]));
  const dest = f.destination ? dm.get(f.destination) ?? null : null;
  const geoPoints = shown.filter((x) => x.geo && x.geo.precision !== "area");
  const mapOn = !!p.mapEnabled && !mapFailed && !!dest?.bounds && geoPoints.length > 0;
  const set = (patch: Partial<Filters>) => setF((cur) => ({ ...cur, ...patch }));
  const dirty = f.preset || f.category || f.q || (!p.lockDestination && f.destination);

  return (
    <div className={s.root}>
      {!p.lockDestination && (
        <Atlas destinations={destinations} selected={f.destination} locale={locale} counts={counts} onSelect={(id) => set({ destination: id })} />
      )}
      <div className={s.panel}>
        <h2 className={s.h2}>{t.presetsTitle}</h2>
        <div className={s.presets} role="group" aria-label={t.presetsTitle}>
          {PRESET_ORDER.map((id) => (
            <button key={id} type="button" aria-pressed={f.preset === id} className={`${s.preset} ${id === "help-now" ? s.presetHelp : ""}`} onClick={() => set({ preset: f.preset === id ? null : id })}>
              <b>{t.presets[id].label}</b><small>{t.presets[id].hint}</small>
            </button>
          ))}
        </div>
        {f.preset === "cruise-day" && <CruiseDay locale={locale} ashore={cr.ashore} aboard={cr.aboard} onChange={(a, b) => setCr({ ashore: a, aboard: b })} />}
        {f.preset === "help-now" && <p className={s.helpNote} role="note">{t.helpNowNote}</p>}

        <div className={s.toolbar}>
          <label className={s.field}><span>{t.search}</span>
            <input type="search" value={f.q} placeholder={t.searchPlaceholder} onChange={(e) => set({ q: e.target.value })} />
          </label>
          {!p.lockDestination && (
            <label className={s.field}><span>{t.destination}</span>
              <select value={f.destination ?? ""} onChange={(e) => set({ destination: e.target.value || null })}>
                <option value="">{t.allDestinations}</option>
                {destinations.map((d) => <option key={d.id as string} value={d.id as string}>{pick(d.name, locale)}</option>)}
              </select>
            </label>
          )}
          <label className={s.field}><span>{t.category}</span>
            <select value={f.category ?? ""} onChange={(e) => set({ category: (e.target.value || null) as Category | null })}>
              <option value="">{t.allCategories}</option>
              {CATS.map((c) => <option key={c} value={c}>{t.categories[c]}</option>)}
            </select>
          </label>
          {mapOn && (
            <div className={s.viewSwitch} role="group" aria-label={t.viewSwitch}>
              <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>{t.list}</button>
              <button type="button" aria-pressed={view === "map"} onClick={() => setView("map")}>{t.map}</button>
            </div>
          )}
        </div>
        <p className={s.count} aria-live="polite">{t.count(shown.length)}{dirty ? <> · <button type="button" className={s.reset} onClick={() => setF({ ...NO_FILTERS, destination: p.lockDestination ? f.destination : null })}>{t.reset}</button></> : null}</p>

        {mapFailed && <p className={s.warn} role="status">{t.mapFallback}</p>}
        {mapOn && view === "map" && (
          <div className={s.mapBox}>
            <DiscoveryMap points={shown} bounds={dest!.bounds!} locale={locale} activeId={active}
              onSelect={(id) => { setActive(id); document.getElementById(`pt-${id}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }}
              onFail={() => { setMapFailed(true); setView("list"); }} />
          </div>
        )}

        {shown.length === 0 ? (
          <div className={s.empty}>
            <p>{f.preset ? t.emptyPreset : t.empty}</p>
            <a className={s.ask} href={tg("empty")} target="_blank" rel="noopener noreferrer">{t.helpTelegram}</a>
          </div>
        ) : (
          <ul className={s.grid}>
            {shown.map((pt) => (
              <PointCard key={pt.id} p={pt} dest={dm.get(pt.destination as string)} locale={locale} href={p.hrefs[pt.id]} window={win} tg={tg} active={active === pt.id} onHover={setActive} />
            ))}
          </ul>
        )}

        <aside className={s.help} aria-labelledby="help-h">
          <h3 id="help-h" className={s.cardTitle}>{t.helpTitle}</h3>
          <p className={s.cardText}>{t.helpText}</p>
          <p className={s.helpBtns}>
            <a className={s.ask} href={tg(f.destination ? `d_${f.destination}` : "help")} target="_blank" rel="noopener noreferrer">{t.helpTelegram}</a>
            <a className={s.askWa} href={p.wa} target="_blank" rel="noopener noreferrer">{t.helpWhatsApp}</a>
          </p>
        </aside>
      </div>
    </div>
  );
}
