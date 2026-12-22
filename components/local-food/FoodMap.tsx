"use client";
import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import type { FoodPlace } from "../../lib/localFood/finder";

type Pin = { place: FoodPlace; index: number };

// Da Nang + Hoi An only, so the tile map never zooms out to the whole country
// (same rule as components/discovery/LocalMap.tsx).
const BOUNDS: [number, number, number, number] = [107.98, 15.78, 108.42, 16.17];

export default function FoodMap({
  pins,
  selectedId,
  onSelect,
  me,
  onFail,
}: {
  pins: Pin[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  me: { lat: number; lng: number } | null;
  onFail?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("maplibre-gl").Map | null>(null);
  const libRef = useRef<typeof import("maplibre-gl") | null>(null);
  const markersRef = useRef<import("maplibre-gl").Marker[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const onSelectRef = useRef(onSelect);
  const onFailRef = useRef(onFail);
  useEffect(() => {
    onSelectRef.current = onSelect;
    onFailRef.current = onFail;
  }, [onSelect, onFail]);

  useEffect(() => {
    if (!ref.current) return;
    const container = ref.current;
    let stopped = false;
    const fail = () => {
      if (stopped) return;
      stopped = true;
      mapRef.current?.remove();
      mapRef.current = null;
      setState("failed");
      onFailRef.current?.();
    };
    const timer = setTimeout(fail, 15000);
    import("maplibre-gl")
      .then((lib) => {
        if (stopped) return;
        libRef.current = lib;
        const m = new lib.Map({
          container,
          style: "https://tiles.openfreemap.org/styles/liberty",
          center: [108.24, 16.0],
          zoom: 10.5,
          minZoom: 10,
          maxZoom: 17,
          maxBounds: BOUNDS,
          scrollZoom: false,
          dragRotate: false,
          attributionControl: { compact: true },
        });
        mapRef.current = m;
        m.addControl(new lib.NavigationControl({ showCompass: false }));
        m.once("load", () => {
          if (stopped) return;
          clearTimeout(timer);
          container.dataset.mapState = "ready";
          setState("ready");
        });
        m.on("error", () => {
          if (!stopped && !m.loaded()) queueMicrotask(fail);
        });
      })
      .catch(fail);
    return () => {
      clearTimeout(timer);
      stopped = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const m = mapRef.current;
    const lib = libRef.current;
    if (!m || !lib || state !== "ready") return;
    for (const mk of markersRef.current) mk.remove();
    markersRef.current = [];
    const points: [number, number][] = [];
    for (const { place, index } of pins) {
      if (!place.geo) continue;
      const el = document.createElement("button");
      el.type = "button";
      el.textContent = String(index);
      el.setAttribute("aria-label", `${index}. ${place.name}`);
      const active = place.id === selectedId;
      el.style.cssText = `width:${active ? 38 : 30}px;height:${active ? 38 : 30}px;border-radius:999px;border:2px solid #1e2a22;font:900 13px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35);background:${active ? "#d9412b" : place.pick ? "#2e7d57" : "#ffffff"};color:${active || place.pick ? "#ffffff" : "#1e2a22"};`;
      el.addEventListener("click", () => onSelectRef.current(place.id));
      markersRef.current.push(new lib.Marker({ element: el }).setLngLat([place.geo.lng, place.geo.lat]).addTo(m));
      points.push([place.geo.lng, place.geo.lat]);
    }
    if (me) {
      const el = document.createElement("div");
      el.setAttribute("aria-label", "You are here");
      el.style.cssText = "width:18px;height:18px;border-radius:999px;background:#3b82f6;border:3px solid #fff;box-shadow:0 0 0 6px rgba(59,130,246,.3)";
      if (me.lng > BOUNDS[0] && me.lng < BOUNDS[2] && me.lat > BOUNDS[1] && me.lat < BOUNDS[3]) {
        markersRef.current.push(new lib.Marker({ element: el }).setLngLat([me.lng, me.lat]).addTo(m));
        points.push([me.lng, me.lat]);
      }
    }
    const sel = pins.find((p) => p.place.id === selectedId)?.place.geo;
    if (sel) {
      m.flyTo({ center: [sel.lng, sel.lat], zoom: 15, duration: 600 });
    } else if (points.length) {
      const b = new lib.LngLatBounds(points[0], points[0]);
      for (const p of points) b.extend(p);
      m.fitBounds(b, { padding: 50, maxZoom: 15, duration: 500 });
    }
  }, [pins, selectedId, me, state]);

  return (
    <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-[28px] border border-[#e8dcc6] bg-[#efe6d4]">
      {/* Inline position: maplibre-gl.css sets .maplibregl-map { position: relative } outside any CSS layer,
          which beats Tailwind's layered "absolute inset-0" and collapsed the map to 0 px high. */}
      <div
        ref={ref}
        style={{ position: "absolute", inset: 0 }}
        aria-label="Food map of Da Nang and Hoi An"
        aria-busy={state === "loading"}
      />
      {state === "loading" && (
        <p role="status" className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-sm text-[#5c6b61]">
          Loading the food map…
        </p>
      )}
      {state === "failed" && (
        <p role="status" className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center text-sm text-[#5c6b61]">
          The map could not load. Every place below still opens in Google Maps.
        </p>
      )}
    </div>
  );
}
