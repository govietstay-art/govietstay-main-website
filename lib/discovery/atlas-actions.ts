import type { DestinationId, PlacePoint } from "./types";

// Label anchors in SVG units only. Geographic dots always use feed coordinates.
export const atlasClusters: { ids: DestinationId[]; x: number; y: number }[] = [
  { ids: ["hanoi", "ha-long"], x: 416, y: 154 },
  { ids: ["phong-nha"], x: 128, y: 255 },
  {
    ids: ["da-nang", "hue", "chan-may", "ba-na-hills", "hoi-an"],
    x: 159,
    y: 363,
  },
  { ids: ["nha-trang", "mui-ne"], x: 164, y: 472 },
  { ids: ["saigon", "long-thanh", "phu-my", "ho-tram"], x: 396, y: 605 },
  { ids: ["phu-quoc"], x: 130, y: 692 },
];

export function directionsFor(point: PlacePoint) {
  const name = point.mapQuery?.text.trim();
  // Never route to an area centroid or imply a confirmed terminal/gate.
  if (
    !name ||
    point.verification.status !== "verified" ||
    (point.category !== "attraction" && point.category !== "beach") ||
    ["cham", "bay"].includes(point.slug)
  )
    return null;
  return (
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(name)
  );
}
