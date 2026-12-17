// Map provider abstraction: the UI talks to this interface only. Swapping the
// vendor (OpenFreeMap -> self-hosted PMTiles, another tile host) means adding a
// provider here; no component changes.
export type MapMarker = { id: string; lat: number; lon: number; label: string };
export type MapBounds = [number, number, number, number]; // west, south, east, north

export type MapHandle = {
  setMarkers(m: MapMarker[]): void;
  setActive(id: string | null): void;
  destroy(): void;
};
export type MapOptions = {
  bounds: MapBounds;
  markers: MapMarker[];
  onSelect(id: string): void;
  /** Called once when the map cannot be shown (no WebGL, tiles down, too slow). The UI falls back to the list. */
  onFail(reason: "webgl" | "timeout" | "tiles" | "error"): void;
};
export interface MapProvider {
  id: string;
  /** Required attribution text, rendered by the provider on the map. */
  attribution: string;
  mount(el: HTMLElement, o: MapOptions): Promise<MapHandle>;
}

export const MAP_FLAG_ON = process.env.NEXT_PUBLIC_DISCOVERY_MAP === "on";
/** How long we wait for the first rendered tiles before giving up on the map. */
export const MAP_TIMEOUT_MS = 8000;

export function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
