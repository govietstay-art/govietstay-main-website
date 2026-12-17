import type { L10n, Locale, PlacePoint } from "./types";

/** Text for a locale; falls back to English, never to machine translation. */
export function pick<T = string>(v: L10n<T> | undefined, locale: Locale): T | undefined {
  if (!v) return undefined;
  return v[locale] ?? v.en;
}

/** A point is shown in a locale only when that locale's text was reviewed (or the locale falls back to a reviewed English). */
export function isShownIn(p: Pick<PlacePoint, "locales" | "title">, locale: Locale): boolean {
  const state = p.locales[locale];
  if (state === "reviewed") return true;
  if (state === "draft") return false;
  return p.locales.en === "reviewed" && !!p.title.en;
}

/** Lower-case, strip diacritics, fold yo/e and punctuation: search works for "Нячанг", "nha trang", "Đà Nẵng". */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/đ/g, "d")
    .replace(/ё/g, "е")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
