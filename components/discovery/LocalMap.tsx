"use client";
import { useEffect, useRef, useState } from "react";
import type { Destination, PlacePoint } from "../../lib/discovery/types";
import "maplibre-gl/dist/maplibre-gl.css";
import s from "../ru/travelmap.module.css";

export default function LocalMap({
  destination,
  points,
}: {
  destination: Destination;
  points: PlacePoint[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, fail] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const { centre, bounds } = destination;
    if (!ref.current || !centre || !bounds) return;
    const container = ref.current;
    let stopped = false,
      map: import("maplibre-gl").Map | undefined;
    const abort = () => {
      if (!stopped) {
        stopped = true;
        map?.remove();
        fail(true);
      }
    };
    const timer = setTimeout(abort, 15000);
    import("maplibre-gl")
      .then(({ Map, Marker, NavigationControl }) => {
        if (stopped) return;
        const m = (map = new Map({
          container,
          style: "https://tiles.openfreemap.org/styles/liberty",
          center: [centre.lon, centre.lat],
          zoom: 11,
          minZoom: 10,
          maxZoom: 16,
          maxBounds: bounds,
          scrollZoom: false,
          attributionControl: { compact: false },
          dragRotate: false,
        }));
        m.addControl(new NavigationControl({ showCompass: false }));
        m.once("load", () => {
          if (stopped) return;
          clearTimeout(timer);
          container.dataset.mapState = "ready";
          setReady(true);
          for (const layer of m.getStyle().layers) {
            if (layer.type === "background")
              m.setPaintProperty(layer.id, "background-color", "#fbf8f2");
            if (layer.type === "fill" && layer.id === "water")
              m.setPaintProperty(layer.id, "fill-color", "#a5d6ce");
          }
        });
        m.on("error", () => {
          if (!stopped) queueMicrotask(abort);
        });
        for (const p of points) {
          if (!p.geo) continue;
          const { lat, lon } = p.geo;
          if (
            lon < bounds[0] ||
            lon > bounds[2] ||
            lat < bounds[1] ||
            lat > bounds[3]
          )
            continue;
          const el = document.createElement("a");
          el.href = "#" + p.id;
          el.className = s.area;
          el.textContent = p.title.ru + " · район";
          new Marker({ element: el }).setLngLat([lon, lat]).addTo(m);
        }
      })
      .catch(abort);
    return () => {
      clearTimeout(timer);
      if (!stopped) {
        stopped = true;
        map?.remove();
      }
    };
  }, [destination, points]);
  return failed ? (
    <p role="status">Карта недоступна. Выберите место в списке ниже.</p>
  ) : (
    <>
      {!ready && (
        <p role="status" className={s.mapStatus}>
          Загружаем карту района…
        </p>
      )}
      <div
        ref={ref}
        className={s.map}
        aria-busy={!ready}
        aria-label="Карта района"
      />
    </>
  );
}
