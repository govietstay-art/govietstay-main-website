"use client";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef } from "react";
import { openFreeMap } from "../../lib/discovery/map/openfreemap";
import type { MapBounds, MapHandle, MapMarker } from "../../lib/discovery/map/provider";
import { pick } from "../../lib/discovery/l10n";
import type { Locale, PlacePoint } from "../../lib/discovery/types";
import s from "./discovery.module.css";

/** Lazy-loaded (next/dynamic, ssr:false) and mounted only in Map view. Only verified geo becomes a pin. */
export default function DiscoveryMap({ points, bounds, locale, activeId, onSelect, onFail }: {
  points: PlacePoint[]; bounds: MapBounds; locale: Locale; activeId: string | null; onSelect: (id: string) => void; onFail: () => void;
}) {
  const el = useRef<HTMLDivElement>(null);
  const h = useRef<MapHandle | null>(null);
  const cb = useRef({ onSelect, onFail });
  useEffect(() => { cb.current = { onSelect, onFail }; });
  const markers: MapMarker[] = points.flatMap((p) => (p.geo && p.geo.precision !== "area" ? [{ id: p.id, lat: p.geo.lat, lon: p.geo.lon, label: pick(p.title, locale) ?? p.slug }] : []));
  const mk = useRef(markers);
  useEffect(() => { mk.current = markers; });

  useEffect(() => {
    let dead = false;
    openFreeMap.mount(el.current!, { bounds, markers: mk.current, onSelect: (id) => cb.current.onSelect(id), onFail: () => cb.current.onFail() })
      .then((x) => { if (dead) x.destroy(); else h.current = x; })
      .catch(() => { /* provider already called onFail */ });
    return () => { dead = true; h.current?.destroy(); h.current = null; };
  }, [bounds]);
  useEffect(() => { h.current?.setMarkers(markers); }, [markers.map((m) => m.id).join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { h.current?.setActive(activeId); }, [activeId]);

  return <div ref={el} className={s.map} role="region" aria-label={openFreeMap.attribution} />;
}
