/** Pure, locale-agnostic finder logic. Unit-tested in tests/market-hub/finder.test.ts. */
import type { FinderItem } from "./types";

export const ALL = "all";
export const COMPARE_MAX = 3;

export function filterItems(items: FinderItem[], region: string, format: string): FinderItem[] {
  return items.filter((i) => (region === ALL || i.region === region) && (format === ALL || i.format === format));
}

/** Add or remove an id; never exceeds `max`, keeps selection order. */
export function toggleSelection(selected: string[], id: string, max = COMPARE_MAX): string[] {
  if (selected.includes(id)) return selected.filter((x) => x !== id);
  if (selected.length >= max) return selected;
  return [...selected, id];
}

/** Prefilled inquiry text. The guest reviews it in WhatsApp before sending. */
export function buildCompareMessage(items: FinderItem[], intro: string, outro: string): string {
  const lines = items.map((i) => `• ${i.title}`);
  return [intro, ...lines, outro].filter(Boolean).join("\n");
}

export function countLabel(n: number, one: string, many: string): string {
  return (n === 1 ? one : many).replace("{n}", String(n));
}
