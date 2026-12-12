import type { Interest, PlannerIssue, PlannerRequest } from "./contract";

const INTERESTS: readonly Interest[] = [
  "beach", "sightseeing", "culture", "food", "nature",
  "family_fun", "relax", "adventure", "shopping", "cruise_port",
];
const DAY = 86_400_000;

function parseDate(s: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const t = Date.parse(`${s}T00:00:00Z`);
  if (Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== s) return null;
  return t;
}

export function nightsBetween(arrival: string, departure: string): number {
  const a = parseDate(arrival), d = parseDate(departure);
  return a === null || d === null ? 0 : Math.round((d - a) / DAY);
}

/** `today` is injectable for tests (YYYY-MM-DD). */
export function validateRequest(r: PlannerRequest, today: string): PlannerIssue[] {
  const out: PlannerIssue[] = [];
  const add = (field: keyof PlannerRequest, code: PlannerIssue["code"]) => out.push({ field, code });

  if (!r.destination || !r.destination.trim() || r.destination.length > 80) add("destination", "destination_required");

  const a = parseDate(r.arrival), d = parseDate(r.departure), t = parseDate(today);
  if (a === null) add("arrival", "date_invalid");
  if (d === null) add("departure", "date_invalid");
  if (a !== null && d !== null) {
    if (d < a || (d === a && !r.cruise)) add("departure", "date_order");
    else if ((d - a) / DAY > 60) add("departure", "stay_too_long");
  }
  if (a !== null && t !== null && a < t) add("arrival", "date_past");

  if (!Number.isInteger(r.adults) || r.adults < 1 || r.adults > 20) add("adults", "adults_range");
  if (!Array.isArray(r.childAges) || r.childAges.length > 10) add("childAges", "children_range");
  else if (r.childAges.some((x) => !Number.isInteger(x) || x < 0 || x > 17)) add("childAges", "child_age_range");

  if (r.budgetUsdPerPerson !== undefined && (!Number.isFinite(r.budgetUsdPerPerson) || r.budgetUsdPerPerson < 0 || r.budgetUsdPerPerson > 100_000)) add("budgetUsdPerPerson", "budget_range");
  if (!Array.isArray(r.interests) || r.interests.some((i) => !INTERESTS.includes(i))) add("interests", "interest_unknown");
  if (r.childHeightsCm && (r.childHeightsCm.length !== (r.childAges?.length ?? 0) || r.childHeightsCm.some((h) => h !== null && (!Number.isFinite(h) || h < 30 || h > 220))))
    add("childHeightsCm", "child_height_range");
  if (r.cruise) {
    const c = parseDate(r.cruise.date);
    const hhmm = (x?: string) => (x === undefined ? true : /^([01]\d|2[0-3]):[0-5]\d$/.test(x));
    if (c === null || a === null || d === null || c < a || c > d || !hhmm(r.cruise.allAboard) || !hhmm(r.cruise.shipArrival)
      || !r.cruise.allAboard) add("cruise", "cruise_invalid");
  }
  if ((r.specialNeeds ?? "").length > 300) add("specialNeeds", "special_needs_too_long");
  return out;
}

export const ALL_INTERESTS = INTERESTS;
