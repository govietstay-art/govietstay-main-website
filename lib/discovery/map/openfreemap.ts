import type { MapMarker, MapProvider } from "./provider";
import { MAP_TIMEOUT_MS, webglAvailable } from "./provider";

// OpenFreeMap: free, no key, no SLA (https://openfreemap.org/tos/). Data: OpenStreetMap
// contributors (ODbL), schema: OpenMapTiles. Attribution is mandatory and always shown.
const STYLE = "https://tiles.openfreemap.org/styles/positron";
const ATTRIBUTION = '<a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener noreferrer">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>';

export const openFreeMap: MapProvider = {
  id: "openfreemap",
  attribution: "OpenFreeMap © OpenMapTiles, data © OpenStreetMap contributors",
  async mount(el, o) {
    if (!webglAvailable()) { o.onFail("webgl"); throw new Error("webgl"); }
    const maplibregl = await import("maplibre-gl");
    const map = new maplibregl.Map({
      container: el, style: STYLE, bounds: o.bounds, fitBoundsOptions: { padding: 24 },
      maxBounds: padBounds(o.bounds), minZoom: 8, maxZoom: 18, attributionControl: false, cooperativeGestures: true,
    });
    map.addControl(new maplibregl.AttributionControl({ compact: true, customAttribution: ATTRIBUTION }), "bottom-right");
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    let done = false;
    const fail = (r: "timeout" | "tiles" | "error") => { if (!done) { done = true; o.onFail(r); } };
    const timer = window.setTimeout(() => { if (!map.loaded()) fail("timeout"); }, MAP_TIMEOUT_MS);
    map.once("load", () => { done = true; window.clearTimeout(timer); });
    map.on("error", (e) => { if (!map.loaded() && !done) fail((e as unknown as { error?: { status?: number } })?.error?.status ? "tiles" : "error"); });

    const markers = new Map<string, { m: InstanceType<typeof maplibregl.Marker>; el: HTMLButtonElement }>();
    const clear = () => { markers.forEach((v) => v.m.remove()); markers.clear(); };
    const setMarkers = (list: MapMarker[]) => {
      clear();
      for (const k of list) {
        const b = document.createElement("button");
        b.type = "button"; b.className = "gvs-pin"; b.setAttribute("aria-label", k.label); b.title = k.label;
        b.addEventListener("click", () => o.onSelect(k.id));
        markers.set(k.id, { m: new maplibregl.Marker({ element: b }).setLngLat([k.lon, k.lat]).addTo(map), el: b });
      }
    };
    setMarkers(o.markers);
    return {
      setMarkers,
      setActive(id) { markers.forEach((v, k) => v.el.classList.toggle("gvs-pin-on", k === id)); },
      destroy() { window.clearTimeout(timer); clear(); map.remove(); },
    };
  },
};

/** Keep the camera near the destination: no zoom-out to the whole country or the open sea. */
function padBounds([w, s, e, n]: [number, number, number, number]): [number, number, number, number] {
  const dx = (e - w) * 0.5, dy = (n - s) * 0.5;
  return [w - dx, s - dy, e + dx, n + dy];
}
