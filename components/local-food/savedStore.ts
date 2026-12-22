"use client";
// Tiny localStorage store for the guest's saved places (stays on the guest's phone only).
import { useCallback, useMemo, useSyncExternalStore } from "react";

const KEY = "gvs_food_saved_v1";
const EVENT = "gvs-food-saved";

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

export function useSavedPlaces(validIds: Set<string>) {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  const saved = useMemo(() => {
    try {
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.filter((x): x is string => typeof x === "string" && validIds.has(x)) : [];
    } catch {
      return [];
    }
  }, [raw, validIds]);

  const toggle = useCallback(
    (id: string) => {
      const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id].slice(-30);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* private mode: ignore */
      }
      window.dispatchEvent(new Event(EVENT));
      return !saved.includes(id);
    },
    [saved],
  );

  const clear = useCallback(() => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { saved, toggle, clear };
}
