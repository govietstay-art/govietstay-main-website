"use client";
// E2 Favorites: saved tours, places and guides live ONLY in this device's
// localStorage. No account, no server call, no cookies, nothing is sent anywhere.
import { useSyncExternalStore } from "react";

export type FavoriteKind = "tour" | "place" | "guide" | "page";
export type Favorite = { href: string; title: string; kind: FavoriteKind; savedAt: number };

const KEY = "gvs.ru.favorites.v1";
const MAX = 40;
const EVENT = "gvs-ru-favorites";
const EMPTY: Favorite[] = [];

/**
 * Only same-site /ru/<slug>... paths may be saved. Each segment is strictly
 * [A-Za-z0-9][A-Za-z0-9_-]*: no dots (so no "." / ".." / "%2e%2e"), no "%"
 * (no encoded slashes or dots), no backslash, no empty segment, no scheme.
 * The input is checked as given and also after one decode, and must not change.
 */
export function normalizeHref(raw: string): string | null {
  if (typeof raw !== "string" || raw.length > 200) return null;
  let decoded = raw;
  try { decoded = decodeURIComponent(raw); } catch { return null; }
  if (decoded !== raw) return null;
  const path = raw.split("#")[0].split("?")[0].replace(/\/+$/, "");
  const parts = path.split("/");
  if (parts[0] !== "" || parts[1] !== "ru" || parts.length < 3 || parts.length > 6) return null;
  for (const seg of parts.slice(2)) if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,80}$/.test(seg)) return null;
  return path;
}

const SAVEABLE_PREFIXES = [
  "/ru/tours", "/ru/phu-quoc", "/ru/danang", "/ru/hoi-an", "/ru/hue", "/ru/ba-na-hills", "/ru/cham-island",
  "/ru/transfer-danang", "/ru/aktualno", "/ru/local-experiences", "/ru/medovyy-mesyats-vo-vetname",
  "/ru/cruise-port-shore-excursions", "/ru/free-vietnam-esim", "/ru/visa-vietnam", "/ru/morskaya-rybalka-danang-phu-quoc",
  "/ru/group-deals", "/ru/phu-quoc-help",
];

export function isSaveable(path: string) {
  const p = normalizeHref(path);
  return !!p && SAVEABLE_PREFIXES.some((x) => p === x || p.startsWith(x + "/"));
}

export function kindFor(path: string): FavoriteKind {
  if (path.startsWith("/ru/aktualno")) return "guide";
  if (path.startsWith("/ru/local-experiences")) return "place";
  if (path.startsWith("/ru/tours") || path.includes("tour") || path.startsWith("/ru/cruise") || path.startsWith("/ru/group-deals")) return "tour";
  return "page";
}

export function cleanTitle(t: string) {
  return t.replace(/\s*[|—–-]\s*GoVietStay.*$/i, "").replace(/\s+/g, " ").trim().slice(0, 120);
}

function parse(raw: string | null): Favorite[] {
  if (!raw) return EMPTY;
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return EMPTY;
    const out: Favorite[] = [];
    for (const x of arr) {
      const href = normalizeHref(x?.href);
      const title = typeof x?.title === "string" ? cleanTitle(x.title) : "";
      if (!href || !title) continue;
      const kind: FavoriteKind = ["tour", "place", "guide", "page"].includes(x.kind) ? x.kind : "page";
      out.push({ href, title, kind, savedAt: Number(x.savedAt) || 0 });
    }
    return out.slice(0, MAX);
  } catch {
    return EMPTY;
  }
}

let cacheRaw: string | null | undefined;
let cache: Favorite[] = EMPTY;
function snapshot(): Favorite[] {
  let raw: string | null = null;
  try { raw = window.localStorage.getItem(KEY); } catch { return EMPTY; }
  if (raw !== cacheRaw) { cacheRaw = raw; cache = parse(raw); }
  return cache;
}
function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(EVENT, cb); };
}
function write(list: Favorite[]) {
  try { window.localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch { /* private mode: nothing saved */ }
  window.dispatchEvent(new Event(EVENT));
}

export function useFavorites() {
  const list = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  return {
    list,
    has: (href: string) => { const h = normalizeHref(href); return !!h && list.some((f) => f.href === h); },
    toggle: (item: { href: string; title: string; kind?: FavoriteKind }) => {
      const href = normalizeHref(item.href);
      const title = cleanTitle(item.title);
      if (!href || !title) return;
      const cur = snapshot();
      if (cur.some((f) => f.href === href)) write(cur.filter((f) => f.href !== href));
      else write([{ href, title, kind: item.kind ?? kindFor(href), savedAt: Date.now() }, ...cur]);
    },
    remove: (href: string) => write(snapshot().filter((f) => f.href !== href)),
    clear: () => write([]),
  };
}
