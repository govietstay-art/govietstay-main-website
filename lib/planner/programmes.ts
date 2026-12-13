import {
  PRODUCTS,
  dayPartOf,
  type DayPart,
  type Product,
} from "../russia/discovery";

// Parse complete programme ranges only. A pickup window or a lone start is not a tour.
export function programmes(duration: string) {
  return duration.split(/\s+или\s+/).flatMap((text) => {
    const m =
      /^([01]?\d|2[0-3]):([0-5]\d)\s*[–—-]\s*([01]?\d|2[0-3]):([0-5]\d)(?:\/([01]?\d|2[0-3]):([0-5]\d))?$/.exec(
        text.trim(),
      );
    if (!m) return [];
    // Some trips return to two towns at different times. Keep the label
    // intact and reserve enough time for the later drop-off.
    const start = Number(m[1]) * 60 + Number(m[2]);
    const firstEnd = Number(m[3]) * 60 + Number(m[4]);
    const end = m[5] ? Number(m[5]) * 60 + Number(m[6]) : firstEnd;
    if (firstEnd <= start || end < firstEnd) return [];
    const minutes = end - start;
    return [{ text: text.trim(), minutes, part: dayPartOf(text) }];
  });
}

export function matchingTimes(p: Product, part?: DayPart, maxHours = 0) {
  return programmes(p.duration).filter(
    (t) =>
      (!part || part === t.part) && (!maxHours || t.minutes <= maxHours * 60),
  );
}

export function destinationFor(p: Product) {
  return p.region === "danang" ? "da-nang" : "phu-quoc";
}

export function plannerSelection(raw: string) {
  const ids = raw.split(",");
  if (ids.length > 3 || new Set(ids).size !== ids.length) return [];
  const chosen = ids.flatMap((id) => PRODUCTS.filter((p) => p.id === id));
  return chosen.length === ids.length &&
    chosen.every(
      (p) => p.region === chosen[0].region && programmes(p.duration).length,
    )
    ? chosen
    : [];
}

export function programmeFilters(part: unknown, hours: unknown) {
  return {
    part:
      part === "morning" || part === "afternoon" || part === "evening"
        ? (part as DayPart)
        : undefined,
    hours: hours === "3" || hours === "5" || hours === "8" ? Number(hours) : 0,
  };
}
