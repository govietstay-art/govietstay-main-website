// Camera and route player for one food trail. No React in here: FoodMap owns the map, this class drives it.
import type { GeoJSONSource, Map as MlMap, Marker } from "maplibre-gl";
import { bearing, cumulative, easeInOut, legSeconds, pointAt, turn, type LngLat } from "../../lib/localFood/routeMath";
import type { FoodPlace } from "../../lib/localFood/finder";
import s from "./FoodJourney.module.css";

export type Trail = {
  id: string;
  city: string;
  stops: string[];
  stopIndex: number[];
  legs: { m: number; via: string[] }[];
  coords: LngLat[];
};
export type JourneyState = { phase: "intro" | "stop" | "walk" | "done"; stop: number; playing: boolean };

const SRC = "food-journey";
const DWELL = 5200;
const PITCH = 58;

export class FoodJourney {
  private cum: number[];
  private stopM: number[];
  private total: number;
  private pos = 0;
  private leg = 0;
  private legT = 0;
  private raf = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private puck: Marker;
  private pins: { el: HTMLButtonElement; marker: Marker }[] = [];
  private state: JourneyState = { phase: "intro", stop: 0, playing: false };
  private dead = false;
  private layers: string[] = [];

  constructor(
    private map: MlMap,
    lib: typeof import("maplibre-gl"),
    private trail: Trail,
    private places: FoodPlace[],
    private opts: {
      reduced: boolean;
      padding: () => { top: number; bottom: number; left: number; right: number };
      onState: (st: JourneyState) => void;
      onProgress: (leg: number, t: number) => void;
    },
  ) {
    this.cum = cumulative(trail.coords);
    this.total = this.cum[this.cum.length - 1];
    this.stopM = trail.stopIndex.map((i) => this.cum[i]);
    this.addRoute();
    this.places.forEach((p, i) => this.pins.push(this.makePin(lib, p, i)));
    const el = document.createElement("div");
    el.className = s.puck;
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<span><img src="/ar-assets/logo.webp" alt="" width="34" height="34"></span>';
    this.puck = new lib.Marker({ element: el, anchor: "center" }).setLngLat(trail.coords[0]).addTo(map);
    for (const ev of ["dragstart", "zoomstart", "rotatestart", "pitchstart"] as const) map.on(ev, this.onUser);
    document.addEventListener("visibilitychange", this.onHidden);
    this.paint();
  }

  // ---------- controls ----------
  start() {
    this.set({ phase: "intro", stop: 0, playing: true });
    if (this.opts.reduced) return this.arrive(0);
    const lng = this.trail.coords.map((c) => c[0]);
    const lat = this.trail.coords.map((c) => c[1]);
    this.map.fitBounds([[Math.min(...lng), Math.min(...lat)], [Math.max(...lng), Math.max(...lat)]], {
      pitch: 42, bearing: -12, duration: 1900, padding: this.opts.padding(), maxZoom: 16,
    });
    this.timer = setTimeout(() => this.arrive(0), 2500);
  }

  play = () => {
    if (this.state.playing) return;
    if (this.state.phase === "done") return this.goTo(0, true);
    this.set({ playing: true });
    if (this.state.phase === "walk") this.walk();
    else if (this.state.phase === "intro") this.arrive(0);
    else this.depart();
  };

  pause = () => {
    if (!this.state.playing) return;
    this.halt();
    this.set({ playing: false });
  };

  goTo(i: number, playing = this.state.playing) {
    this.halt();
    this.state = { ...this.state, playing };
    this.arrive(Math.max(0, Math.min(this.places.length - 1, i)));
  }

  next = () => this.goTo(this.state.stop + 1);
  prev = () => this.goTo(this.state.phase === "walk" ? this.leg : this.state.stop - 1);

  destroy() {
    this.dead = true;
    this.halt();
    document.removeEventListener("visibilitychange", this.onHidden);
    for (const ev of ["dragstart", "zoomstart", "rotatestart", "pitchstart"] as const) this.map.off(ev, this.onUser);
    this.puck.remove();
    for (const p of this.pins) p.marker.remove();
    if (!this.map.getStyle()) return;
    for (const l of this.layers) if (this.map.getLayer(l)) this.map.removeLayer(l);
    if (this.map.getSource(SRC)) this.map.removeSource(SRC);
    this.map.setPadding({ top: 0, bottom: 0, left: 0, right: 0 });
  }

  // ---------- steps ----------
  private arrive(i: number) {
    const place = this.places[i].geo!;
    this.pos = this.stopM[i];
    this.leg = Math.min(i, this.trail.legs.length - 1);
    this.legT = 0;
    this.paint();
    const last = i === this.places.length - 1;
    this.set({ phase: last ? "done" : "stop", stop: i, playing: last ? false : this.state.playing });
    const look = last ? this.heading(this.total - 60) : this.heading(this.pos);
    const cam = { center: [place.lng, place.lat] as LngLat, zoom: 17.1, pitch: PITCH, padding: this.opts.padding() };
    if (this.opts.reduced) this.map.jumpTo({ ...cam, bearing: 0, pitch: 0, zoom: 16.5 });
    else {
      const far = this.map.getCenter().distanceTo(this.puck.getLngLat()) > 250;
      if (far) this.map.flyTo({ ...cam, bearing: look - 25, duration: 2000, curve: 1.3, essential: true });
      else this.map.easeTo({ ...cam, bearing: this.map.getBearing() + 22, duration: 2600, essential: true });
    }
    if (this.state.playing) this.timer = setTimeout(() => this.depart(), DWELL);
  }

  private depart() {
    if (this.dead || !this.state.playing) return;
    this.leg = this.state.stop;
    if (this.leg >= this.trail.legs.length) return;
    this.legT = 0;
    if (this.opts.reduced) return this.arrive(this.leg + 1);
    this.set({ phase: "walk" });
    this.walk();
  }

  private walk() {
    const a = this.stopM[this.leg];
    const b = this.stopM[this.leg + 1];
    const secs = legSeconds(b - a);
    const c0 = this.map.getCenter();
    const from = { lng: c0.lng, lat: c0.lat, zoom: this.map.getZoom(), pitch: this.map.getPitch() };
    let look = this.map.getBearing();
    this.map.stop();
    const padding = this.opts.padding();
    let last = performance.now();
    let blend = 0;
    const step = (now: number) => {
      if (this.dead || !this.state.playing) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      this.legT = Math.min(1, this.legT + dt / secs);
      this.pos = a + (b - a) * easeInOut(this.legT);
      this.paint();
      const p = pointAt(this.trail.coords, this.cum, this.pos);
      look += turn(look, this.heading(this.pos)) * (1 - Math.exp(-dt * 1.7));
      blend = Math.min(1, blend + dt / 1.2);
      const k = easeInOut(blend);
      this.map.jumpTo({
        center: [from.lng + (p[0] - from.lng) * k, from.lat + (p[1] - from.lat) * k],
        zoom: from.zoom + (16.8 - from.zoom) * k,
        pitch: from.pitch + (PITCH - from.pitch) * k,
        bearing: look,
        padding,
      });
      if (this.legT < 1) this.raf = requestAnimationFrame(step);
      else this.arrive(this.leg + 1);
    };
    this.raf = requestAnimationFrame(step);
  }

  /** Bearing of the street about 70 m ahead, so the camera does not twitch on small bends. */
  private heading(m: number) {
    const a = pointAt(this.trail.coords, this.cum, Math.max(0, m - 10));
    const b = pointAt(this.trail.coords, this.cum, Math.min(this.total, m + 70));
    return bearing(a, b);
  }

  private halt() {
    clearTimeout(this.timer);
    cancelAnimationFrame(this.raf);
    this.map.stop();
  }

  private onUser = (e: { originalEvent?: unknown }) => {
    if (!e.originalEvent || !this.state.playing) return;
    clearTimeout(this.timer);
    cancelAnimationFrame(this.raf);
    this.set({ playing: false });
  };
  private onHidden = () => {
    if (document.hidden) this.pause();
  };

  // ---------- drawing ----------
  private set(patch: Partial<JourneyState>) {
    this.state = { ...this.state, ...patch };
    const { phase, stop } = this.state;
    this.pins.forEach(({ el, marker }, i) => {
      const active = i === stop && (phase === "stop" || phase === "done");
      el.dataset.state = active ? "active" : i < stop || (i === stop && phase === "walk") ? "done" : "todo";
      if (active) el.setAttribute("aria-current", "step");
      else el.removeAttribute("aria-current");
      marker.getElement().style.zIndex = active ? "4" : "2";
    });
    this.opts.onState(this.state);
  }

  private paint() {
    const f = Math.max(0.0001, Math.min(0.9999, this.pos / this.total));
    if (this.map.getLayer("food-journey-done"))
      this.map.setPaintProperty("food-journey-done", "line-gradient", ["step", ["line-progress"], "#d9412b", f, "rgba(217,65,43,0)"]);
    this.puck?.setLngLat(pointAt(this.trail.coords, this.cum, this.pos));
    const a = this.stopM[this.leg];
    const b = this.stopM[this.leg + 1] ?? this.total;
    this.opts.onProgress(this.leg, Math.max(0, Math.min(1, (this.pos - a) / (b - a || 1))));
  }

  private addRoute() {
    const data = { type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates: this.trail.coords } };
    const old = this.map.getSource(SRC) as GeoJSONSource | undefined;
    if (old) old.setData(data);
    else this.map.addSource(SRC, { type: "geojson", data, lineMetrics: true, attribution: "Route © OpenStreetMap contributors" });
    const before = this.map.getStyle().layers.find((l) => l.type === "symbol")?.id;
    const layout = { "line-cap": "round" as const, "line-join": "round" as const };
    const add = (id: string, paint: Record<string, unknown>) => {
      if (this.map.getLayer(id)) this.map.removeLayer(id);
      this.map.addLayer({ id, type: "line", source: SRC, layout, paint }, before);
      this.layers.push(id);
    };
    add("food-journey-case", { "line-color": "#fffdf8", "line-width": ["interpolate", ["linear"], ["zoom"], 13, 6, 17, 14], "line-opacity": 0.95 });
    add("food-journey-todo", { "line-color": "#e9a23b", "line-width": ["interpolate", ["linear"], ["zoom"], 13, 2.5, 17, 5], "line-dasharray": [0.1, 1.9] });
    add("food-journey-done", { "line-width": ["interpolate", ["linear"], ["zoom"], 13, 4, 17, 9], "line-gradient": ["step", ["line-progress"], "#d9412b", 0.0001, "rgba(217,65,43,0)"] });
  }

  private makePin(lib: typeof import("maplibre-gl"), place: FoodPlace, i: number) {
    const el = document.createElement("button");
    el.type = "button";
    el.className = s.pin;
    el.dataset.state = "todo";
    el.setAttribute("aria-label", `Stop ${i + 1}: ${place.name}`);
    const head = document.createElement("span");
    head.className = s.pinHead;
    const num = document.createElement("b");
    num.textContent = String(i + 1);
    const label = document.createElement("span");
    label.className = s.pinLabel;
    label.textContent = place.name;
    head.append(num, label);
    const stem = document.createElement("span");
    stem.className = s.pinStem;
    el.append(head, stem);
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      this.goTo(i, false);
    });
    return { el, marker: new lib.Marker({ element: el, anchor: "bottom" }).setLngLat([place.geo!.lng, place.geo!.lat]).addTo(this.map) };
  }
}
