import type { Locale, PlacePoint } from "./types";

export type MapLink = { id: "yandex" | "google" | "osm"; label: string; href: string };

/**
 * Deep links into map apps. Coordinates only when the point has verified geo;
 * otherwise a name search (never a guessed pin). `area` precision opens a search too.
 */
export function mapLinksFor(p: Pick<PlacePoint, "geo" | "mapQuery" | "title">, locale: Locale): MapLink[] {
  let y: string, g: string, o: string;
  if (p.geo && p.geo.precision !== "area") {
    const { lat, lon } = p.geo;
    y = `https://yandex.ru/maps/?pt=${lon},${lat}&z=15&l=map`;
    g = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
    o = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`;
  } else if (p.mapQuery?.text) {
    const q = encodeURIComponent(p.mapQuery.text);
    y = `https://yandex.ru/maps/?text=${q}`;
    g = `https://www.google.com/maps/search/?api=1&query=${q}`;
    o = `https://www.openstreetmap.org/search?query=${q}`;
  } else {
    return [];
  }
  const yandex: MapLink = { id: "yandex", label: "Yandex", href: y };
  const google: MapLink = { id: "google", label: "Google Maps", href: g };
  const osm: MapLink = { id: "osm", label: "OpenStreetMap", href: o };
  return locale === "ru" ? [yandex, google, osm] : [google, osm, yandex];
}
