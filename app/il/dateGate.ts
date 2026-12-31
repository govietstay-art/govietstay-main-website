/** Vietnam calendar date (UTC+7), matching ServicePicker in the other markets. */
export const vietnamDate = (now = Date.now()) =>
  new Date(now + 7 * 3600000).toISOString().slice(0, 10);

/** Listed 2026 prices expire after `until`. Missing today keeps the price hidden. */
export function priceExpired(
  until: string | undefined,
  today: string,
  date: string,
) {
  return Boolean(until && (!today || today > until || (date && date > until)));
}

export function isPastDate(date: string, today: string) {
  return Boolean(date && today && date < today);
}
