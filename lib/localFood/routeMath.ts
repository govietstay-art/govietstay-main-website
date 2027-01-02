/** Small geometry helpers for the food trails. Flat-earth maths is exact enough inside one city. */
export type LngLat = [number, number];

const RAD = Math.PI / 180;
const M_LAT = 110574;

export function metresBetween(a: LngLat, b: LngLat) {
  return Math.hypot((b[0] - a[0]) * 111320 * Math.cos(a[1] * RAD), (b[1] - a[1]) * M_LAT);
}

/** Distance from the start to every point of a line, in metres. */
export function cumulative(line: LngLat[]) {
  const out = [0];
  for (let i = 1; i < line.length; i++) out.push(out[i - 1] + metresBetween(line[i - 1], line[i]));
  return out;
}

export function pointAt(line: LngLat[], cum: number[], m: number): LngLat {
  const end = cum.length - 1;
  if (m <= 0) return line[0];
  if (m >= cum[end]) return line[end];
  let lo = 0;
  let hi = end;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (cum[mid] <= m) lo = mid;
    else hi = mid;
  }
  const t = (m - cum[lo]) / (cum[hi] - cum[lo] || 1);
  return [line[lo][0] + t * (line[hi][0] - line[lo][0]), line[lo][1] + t * (line[hi][1] - line[lo][1])];
}

/** Compass bearing in degrees, 0 to 360. */
export function bearing(a: LngLat, b: LngLat) {
  const x = (b[0] - a[0]) * Math.cos(a[1] * RAD);
  const y = b[1] - a[1];
  return (Math.atan2(x, y) / RAD + 360) % 360;
}

/** Signed shortest turn from one bearing to another, -180 to 180. */
export function turn(from: number, to: number) {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** How long the walk between two stops plays on screen. Not a walking time for guests. */
export const legSeconds = (m: number) => Math.max(3, Math.min(10, 3 + m / 130));
