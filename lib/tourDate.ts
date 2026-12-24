/**
 * Tour dates follow the calendar in Vietnam (UTC+7, no daylight saving), wherever the guest is.
 * Plain YYYY-MM-DD strings: no Date parsing that would turn 2027-02-30 into 2 March.
 */
const pad = (n: number) => String(n).padStart(2, "0");
const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();

export function vietnamToday(now: number = Date.now()): string {
  return new Date(now + 7 * 3600_000).toISOString().slice(0, 10);
}

/** For useSyncExternalStore: "" in the prerendered page (its build day would be wrong), today in the browser. */
export const noSubscription = () => () => {};
export const noServerDate = () => "";
export const browserToday = () => vietnamToday();

export function isCalendarDate(value: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  return mo >= 1 && mo <= 12 && d >= 1 && d <= daysInMonth(y, mo);
}

/** Two calendar years ahead; 29 February falls back to the 28th, like `interval '2 years'` in Postgres. */
export function lastBookableDate(today: string): string {
  const [y, m, d] = today.split("-").map(Number);
  return `${y + 2}-${pad(m)}-${pad(Math.min(d, daysInMonth(y + 2, m)))}`;
}

export function isBookableDate(value: string, now: number = Date.now()): boolean {
  const today = vietnamToday(now);
  return isCalendarDate(value) && value >= today && value <= lastBookableDate(today);
}
