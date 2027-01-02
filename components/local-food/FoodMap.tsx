"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { CITY_LABEL, FOOD_PLACES, type City, type FoodPlace } from "../../lib/localFood/finder";
import type { FoodJourney, JourneyState, Trail } from "./foodJourney";
import JourneyPanel from "./JourneyPanel";
import s from "./FoodJourney.module.css";

type Pin = { place: FoodPlace; index: number };

// Da Nang + Hoi An only, so the tile map never zooms out to the whole country
// (same rule as components/discovery/LocalMap.tsx).
const BOUNDS: [number, number, number, number] = [107.98, 15.78, 108.42, 16.17];
/** Where "3D" lands when the map is still zoomed out: Hai Chau and Hoi An Old Town. */
const CENTRE: Record<City, [number, number]> = { "da-nang": [108.2215, 16.0672], "hoi-an": [108.3285, 15.8785] };
const CITIES: City[] = ["da-nang", "hoi-an"];

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Old phones and data-saver: keep the tilt, skip the 3D buildings. */
const lightDevice = () => {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (n.deviceMemory ?? 8) <= 2 || n.connection?.saveData === true;
};

const PAINT = ["fill-extrusion-color", "fill-extrusion-opacity"] as const;
const plainPaint = new WeakMap<object, [unknown, unknown]>();

/** Warm paper-coloured buildings. Heights are the ones OpenStreetMap has; nothing is made up. */
function setBuildings(m: import("maplibre-gl").Map, on: boolean) {
  const layers = m.getStyle().layers;
  let id = layers.find((l) => l.type === "fill-extrusion")?.id;
  if (!id && on && m.getSource("openmaptiles")) {
    id = "food-buildings-3d";
    m.addLayer(
      { id, type: "fill-extrusion", source: "openmaptiles", "source-layer": "building", minzoom: 14, paint: { "fill-extrusion-height": ["coalesce", ["get", "render_height"], 0], "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0] } },
      layers.find((l) => l.type === "symbol")?.id,
    );
  }
  if (!id) return;
  m.setLayoutProperty(id, "visibility", on && lightDevice() ? "none" : "visible");
  if (!plainPaint.has(m)) plainPaint.set(m, [m.getPaintProperty(id, PAINT[0]), m.getPaintProperty(id, PAINT[1])]);
  const plain = plainPaint.get(m)!;
  const warm = ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 0], 0, "#fdf5e6", 15, "#f8e6c5", 40, "#f3d5a3", 120, "#ecc186"];
  m.setPaintProperty(id, PAINT[0], on ? warm : plain[0]);
  m.setPaintProperty(id, PAINT[1], on ? 0.8 : plain[1]);
  m.setLight(on ? { anchor: "viewport", color: "#fff6e3", intensity: 0.22, position: [1.3, 200, 35] } : { anchor: "viewport", color: "#ffffff", intensity: 0.5, position: [1.15, 210, 30] });
}

export default function FoodMap({
  pins,
  selectedId,
  onSelect,
  me,
  onFail,
  city = "all",
  saved,
  onSave,
  onFocusPlace,
}: {
  pins: Pin[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  me: { lat: number; lng: number } | null;
  onFail?: () => void;
  city?: City | "all";
  saved: string[];
  onSave: (id: string) => void;
  /** A trail reached this place: mark it in the list without scrolling the page. */
  onFocusPlace: (id: string | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("maplibre-gl").Map | null>(null);
  const libRef = useRef<typeof import("maplibre-gl") | null>(null);
  const markersRef = useRef<import("maplibre-gl").Marker[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const onSelectRef = useRef(onSelect);
  const onFailRef = useRef(onFail);
  const onFocusRef = useRef(onFocusPlace);
  useEffect(() => {
    onSelectRef.current = onSelect;
    onFailRef.current = onFail;
    onFocusRef.current = onFocusPlace;
  }, [onSelect, onFail, onFocusPlace]);

  const [is3d, setIs3d] = useState(false);
  const is3dRef = useRef(false);
  const [far, setFar] = useState(true);
  const [trail, setTrail] = useState<{ trail: Trail; stops: FoodPlace[] } | null>(null);
  const [journey, setJourney] = useState<JourneyState>({ phase: "intro", stop: 0, playing: false });
  const playerRef = useRef<FoodJourney | null>(null);
  const reachedRef = useRef<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const wantRef = useRef(0);

  const tilt = useCallback((on: boolean) => {
    const m = mapRef.current;
    if (!m) return;
    is3dRef.current = on;
    setIs3d(on);
    setBuildings(m, on);
    m.setSky(on ? { "sky-color": "#bfe0ea", "horizon-color": "#fbf0dc", "fog-color": "#f7ecd8", "sky-horizon-blend": 0.6, "horizon-fog-blend": 0.6, "fog-ground-blend": 0.75 } : (undefined as never));
    if (on) {
      m.dragRotate.enable();
      m.touchPitch.enable();
    } else m.dragRotate.disable();
  }, []);

  const closeTrail = useCallback(() => {
    wantRef.current++;
    playerRef.current?.destroy();
    playerRef.current = null;
    reachedRef.current = null;
    setTrail(null);
  }, []);

  const toggle3d = (on: boolean) => {
    const m = mapRef.current;
    if (!m || on === is3dRef.current) return;
    if (!on) closeTrail();
    tilt(on);
    const duration = reducedMotion() ? 0 : 1600;
    if (!on) return void m.easeTo({ pitch: 0, bearing: 0, zoom: Math.min(m.getZoom(), 15.5), duration });
    const near = m.getZoom() >= 14;
    const sel = pins.find((p) => p.place.id === selectedId)?.place.geo;
    const c = m.getCenter();
    const target: City = city !== "all" ? city : c.lat < 15.93 ? "hoi-an" : "da-nang";
    m.flyTo({ center: near ? c : sel ? [sel.lng, sel.lat] : CENTRE[target], zoom: Math.max(m.getZoom(), 15.6), pitch: 55, bearing: -18, duration: duration && (near ? 1200 : 2400) });
  };

  const openTrail = async (c: City) => {
    const m = mapRef.current;
    const lib = libRef.current;
    if (!m || !lib) return;
    closeTrail();
    const want = wantRef.current;
    // Route data and player load only when a guest opens a trail.
    const [data, mod] = await Promise.all([import("../../lib/localFood/journeys.json"), import("./foodJourney")]);
    if (want !== wantRef.current || mapRef.current !== m) return;
    const t = (data.default.trails as unknown as Trail[]).find((x) => x.city === c);
    if (!t) return;
    const stops = t.stops.map((id) => FOOD_PLACES.find((p) => p.id === id)!);
    if (stops.some((p) => !p?.geo)) return;
    bars.current = [];
    onFocusRef.current(null); // an older pick in the list must not count as "the guest chose another place"
    setJourney({ phase: "intro", stop: 0, playing: true });
    setTrail({ trail: t, stops });
    // The panel carries the credits while it is open, so the long credit line folds into its (i) button.
    m.getContainer().querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
    const reduced = reducedMotion();
    tilt(!reduced);
    const player = new mod.FoodJourney(m, lib, t, stops, {
      reduced,
      padding: () => {
        const h = m.getContainer().clientHeight;
        const bottom = Math.min((panelRef.current?.offsetHeight ?? 230) + 20, h * 0.66);
        return { top: Math.min(70, (h - bottom) * 0.35), left: 10, right: 10, bottom };
      },
      onState: (st) => {
        setJourney(st);
        if (st.phase === "stop" || st.phase === "done") {
          reachedRef.current = stops[st.stop].id;
          onFocusRef.current(stops[st.stop].id);
        }
      },
      onProgress: (leg, v) => bars.current.forEach((el, i) => el && (el.style.transform = `scaleX(${i < leg ? 1 : i === leg ? v : 0})`)),
    });
    playerRef.current = player;
    player.start();
  };

  // A trail must not keep playing when the map has been scrolled away or hidden behind the list.
  useEffect(() => {
    if (!trail || !ref.current) return;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && playerRef.current?.pause(), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [trail]);

  // Picking another place in the list or a filter leaves the trail; picking one of its stops goes there.
  useEffect(() => {
    if (!trail || !selectedId || selectedId === reachedRef.current) return;
    const i = trail.trail.stops.indexOf(selectedId);
    if (i >= 0) playerRef.current?.goTo(i, false);
    else queueMicrotask(closeTrail);
  }, [selectedId, trail, closeTrail]);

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
    // Fatal: no WebGL, no style file, or still no map after the wait. One missing tile, icon or font is not.
    let styled = false;
    let timer = setTimeout(() => {
      if (styled) timer = setTimeout(fail, 15000);
      else fail();
    }, 15000);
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
          maxZoom: 18,
          maxPitch: 65,
          pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
          maxBounds: BOUNDS,
          scrollZoom: false,
          dragRotate: false,
          attributionControl: { compact: true },
        });
        mapRef.current = m;
        m.addControl(new lib.NavigationControl({ showCompass: false }));
        m.on("zoomend", () => setFar(m.getZoom() < 13));
        m.once("load", () => {
          if (stopped) return;
          clearTimeout(timer);
          container.dataset.mapState = "ready";
          setState("ready");
        });
        m.once("style.load", () => {
          styled = true;
        });
        m.on("error", () => {
          if (!stopped && !styled) queueMicrotask(fail);
        });
      })
      .catch(fail);
    return () => {
      clearTimeout(timer);
      stopped = true;
      playerRef.current?.destroy();
      playerRef.current = null;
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
      el.dataset.foodPin = "";
      if (active) el.dataset.active = "";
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
    if (playerRef.current) return; // the trail has the camera
    const calm = reducedMotion();
    if (sel && is3dRef.current) {
      m.flyTo({ center: [sel.lng, sel.lat], zoom: 16.6, pitch: 55, bearing: m.getBearing() + 15, duration: calm ? 0 : 1800, curve: 1.3 });
    } else if (sel) {
      m.flyTo({ center: [sel.lng, sel.lat], zoom: 15, duration: 600 });
    } else if (points.length) {
      const b = new lib.LngLatBounds(points[0], points[0]);
      for (const p of points) b.extend(p);
      m.fitBounds(b, { padding: 50, maxZoom: 15, duration: 500, pitch: m.getPitch(), bearing: m.getBearing() });
    }
  }, [pins, selectedId, me, state]);

  const trailCities = city === "all" ? CITIES : [city];
  const pill = "rounded-full px-3.5 text-sm font-black h-11 min-w-11";

  return (
    <div
      className={`${s.map} relative h-full min-h-[300px] w-full overflow-hidden rounded-[28px] border border-[#e8dcc6] bg-[#efe6d4]`}
      data-far={far}
      data-journey={Boolean(trail)}
    >
      {/* Inline position: maplibre-gl.css sets .maplibregl-map { position: relative } outside any CSS layer,
          which beats Tailwind's layered "absolute inset-0" and collapsed the map to 0 px high. */}
      <div
        ref={ref}
        style={{ position: "absolute", inset: 0 }}
        aria-label="Food map of Da Nang and Hoi An"
        aria-busy={state === "loading"}
      />
      {state === "ready" && (
        <>
          <div className="absolute left-3 top-3 z-10 flex rounded-full border border-[#d8cab0] bg-white/95 p-0.5 shadow-md" role="group" aria-label="Map view">
            {([false, true] as const).map((on) => (
              <button key={String(on)} type="button" aria-pressed={is3d === on} onClick={() => toggle3d(on)} className={`${pill} ${is3d === on ? "bg-[#1e2a22] text-white" : "text-[#5c6b61]"}`}>
                {on ? "3D" : "2D"}
              </button>
            ))}
          </div>
          <div ref={panelRef} className={`absolute inset-x-3 z-10 ${trail ? "bottom-9" : "bottom-14 sm:bottom-10"}`}>
            {trail ? (
              <JourneyPanel
                trail={trail.trail}
                stops={trail.stops}
                state={journey}
                saved={saved}
                barRef={(i, el) => {
                  bars.current[i] = el;
                }}
                onPlay={() => playerRef.current?.play()}
                onPause={() => playerRef.current?.pause()}
                onPrev={() => playerRef.current?.prev()}
                onNext={() => playerRef.current?.next()}
                onGo={(i) => playerRef.current?.goTo(i)}
                onSave={onSave}
                onClose={() => {
                  closeTrail();
                  tilt(false);
                  mapRef.current?.easeTo({ pitch: 0, bearing: 0, zoom: 14.5, duration: reducedMotion() ? 0 : 1000 });
                }}
              />
            ) : (
              <div className={`${s.panel} flex flex-wrap items-center gap-2`}>
                {trailCities.map((c) => (
                  <button key={c} type="button" onClick={() => openTrail(c)} className={`${pill} bg-[#d9412b] text-white shadow-[0_10px_24px_-8px_rgba(217,65,43,.9)]`}>
                    <span aria-hidden="true">▶&#xFE0E; </span>
                    {CITY_LABEL[c]} food trail
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}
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
