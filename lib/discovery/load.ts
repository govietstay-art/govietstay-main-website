/** Node-only: reads data/discovery/** and expands per-file defaults. Used by the build script and tests. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { CommunitySignals, Destination, PlacePoint } from "./types";

export const DATA_DIR = join(__dirname, "..", "..", "data", "discovery");

type PointsFile = { defaults?: Record<string, unknown>; points: Record<string, unknown>[] };
const read = <T>(f: string): T => JSON.parse(readFileSync(f, "utf8")) as T;

/** Point defaults: shallow merge, `verification` merged one level deeper. Point value always wins. */
export function expandPoint(defaults: Record<string, unknown> = {}, p: Record<string, unknown>): PlacePoint {
  const verification = { ...(defaults.verification as object | undefined), ...(p.verification as object | undefined) };
  const merged: Record<string, unknown> = { ...defaults, ...p, verification };
  return merged as unknown as PlacePoint;
}

export function loadAll(dir = DATA_DIR) {
  const destinations = read<Destination[]>(join(dir, "destinations.json"));
  const points: PlacePoint[] = [];
  const pdir = join(dir, "points");
  for (const f of readdirSync(pdir).filter((x) => x.endsWith(".json")).sort()) {
    const file = read<PointsFile>(join(pdir, f));
    for (const p of file.points) points.push(expandPoint(file.defaults, p));
  }
  const signals: CommunitySignals[] = [];
  const sdir = join(dir, "signals");
  if (existsSync(sdir)) for (const f of readdirSync(sdir).filter((x) => x.endsWith(".json")).sort()) signals.push(...read<CommunitySignals[]>(join(sdir, f)));
  destinations.sort((a, b) => a.priorityOrder - b.priorityOrder);
  points.sort((a, b) => a.destination.localeCompare(b.destination) || a.priorityOrder - b.priorityOrder || a.id.localeCompare(b.id));
  return { destinations, points, signals };
}
