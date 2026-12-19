import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL, buildCompareMessage, countLabel, filterItems, toggleSelection } from "../../components/market-hub/finder";
import { italyFinderItems, italyJourney, journeyRegistryCoverage } from "../../lib/markets/italy/hub";
import { italySeoPages } from "../../lib/italySeoPages";
import { italyMarketConfig } from "../../lib/italyMarketConfig";

test("filter by region and format", () => {
  assert.equal(filterItems(italyFinderItems, ALL, ALL).length, italyFinderItems.length);
  const pq = filterItems(italyFinderItems, "phuquoc", ALL);
  assert.ok(pq.length > 0 && pq.every((i) => i.region === "phuquoc"));
  const std = filterItems(italyFinderItems, "centrale", "standard");
  assert.ok(std.every((i) => i.region === "centrale" && i.format === "standard"));
});

test("selection is capped at 3 and toggles", () => {
  let sel: string[] = [];
  for (const id of ["a", "b", "c", "d"]) sel = toggleSelection(sel, id);
  assert.deepEqual(sel, ["a", "b", "c"]);
  assert.deepEqual(toggleSelection(sel, "b"), ["a", "c"]);
});

test("compare message lists chosen titles", () => {
  const msg = buildCompareMessage(italyFinderItems.slice(0, 2), "Ciao", "Date: ...");
  assert.ok(msg.startsWith("Ciao\n• ") && msg.endsWith("Date: ..."));
  assert.equal(countLabel(1, "{n} proposta", "{n} proposte"), "1 proposta");
});

test("every Italian registry landing appears exactly once in the hub journey", () => {
  for (const r of journeyRegistryCoverage()) assert.equal(r.count, 1, r.slug);
  const hrefs = italyJourney.flatMap((s) => s.groups.flatMap((g) => g.links.map((l) => l.href)));
  assert.equal(new Set(hrefs).size, hrefs.length, "duplicate journey link");
});

test("finder only links existing landings and shows only verified prices", () => {
  for (const i of italyFinderItems) {
    const p = italySeoPages.find((x) => `/it/${x.slug}` === i.href);
    assert.ok(p, `unknown landing ${i.href}`);
    if (p.priceKey) {
      const vnd = italyMarketConfig.prices[p.priceKey].vnd;
      assert.ok(i.priceText.includes(new Intl.NumberFormat("it-IT").format(vnd)), `price mismatch ${i.id}`);
    } else assert.equal(i.priceText, "Preventivo privato", `invented price ${i.id}`);
  }
});
