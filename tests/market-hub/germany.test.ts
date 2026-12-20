import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { germanSeoPages } from "../../app/de/seo";
import {
  germanChildPaths,
  germanDirectory,
  germanFinderFormats,
  germanFinderItems,
  germanPaths,
  germanQuickAnswers,
  germanRegions,
  getGermanExtras,
  getGermanPrices,
  germanPriceText,
} from "../../lib/markets/germany/hub";
import { germanGalleryAlt, germanGalleryPool, germanHubVisuals, germanVisualPaths, getGermanVisual } from "../../lib/germanVisuals";
import { germanCentralTours, germanPhuQuocTours } from "../../lib/germanMarketConfig";
import { PHU_QUOC_PUBLISHED_RATES } from "../../lib/phuQuocPublishedRates";
import { getTour } from "../../lib/tour-landing-data";

test("the registry still holds exactly the 13 indexed German URLs", () => {
  assert.equal(germanSeoPages.length, 13);
  assert.equal(new Set(germanPaths).size, 13);
  assert.ok(germanPaths.includes(""));
  assert.equal(germanChildPaths.length, 12);
});

test("every German URL has a visual, extras and unique local advice", () => {
  const tips = new Set<string>();
  for (const path of germanPaths) {
    const x = getGermanExtras(path);
    const v = getGermanVisual(path);
    assert.ok(x.tip.length > 60, `tip too short: ${path}`);
    assert.ok(x.prepare.length >= 3, `prepare list too short: ${path}`);
    assert.ok(x.essentials.length === 3, `essentials must be 3: ${path}`);
    assert.ok(v.alt.length > 15 && v.caption.length > 10, `alt/caption missing: ${path}`);
    tips.add(x.tip);
  }
  assert.equal(tips.size, germanPaths.length, "every page needs its own advice, no template");
});

test("one page, one hero: no German URL reuses another page's photo", () => {
  const heroes = germanVisualPaths.map((p) => getGermanVisual(p).hero);
  assert.equal(new Set(heroes).size, heroes.length);
  assert.deepEqual([...germanVisualPaths].sort(), [...germanPaths].sort());
});

test("gallery pools never contain a page hero and hold no duplicates", () => {
  const heroes = new Set(germanVisualPaths.map((p) => getGermanVisual(p).hero));
  for (const area of ["zentral", "phuquoc"] as const) {
    for (const src of germanGalleryPool[area]) assert.ok(!heroes.has(src), `gallery photo is also a page hero: ${src}`);
    assert.equal(new Set(germanGalleryPool[area]).size, germanGalleryPool[area].length);
  }
});

test("the hub shows every photo at most once", () => {
  const onHub = [
    getGermanVisual("").hero,
    ...Object.values(germanHubVisuals.destinations).map((d) => d.src),
    ...germanChildPaths.map((p) => getGermanVisual(p).hero), // finder cards
    ...germanHubVisuals.strip.map((p) => p.src),
    germanHubVisuals.support.src,
    germanHubVisuals.founder.src,
    germanHubVisuals.final.src,
  ];
  const seen = new Set<string>();
  for (const src of onHub) {
    assert.ok(!seen.has(src), `photo shown twice on /de: ${src}`);
    seen.add(src);
  }
});

test("every referenced photo exists on disk and carries German alt text", () => {
  const files = new Set<string>();
  for (const p of germanVisualPaths) files.add(getGermanVisual(p).hero);
  for (const area of ["zentral", "phuquoc"] as const) germanGalleryPool[area].forEach((f) => files.add(f));
  Object.values(germanHubVisuals.destinations).forEach((d) => files.add(d.src));
  germanHubVisuals.strip.forEach((p) => files.add(p.src));
  files.add(germanHubVisuals.support.src);
  files.add(germanHubVisuals.founder.src);
  files.add(germanHubVisuals.final.src);
  germanFinderItems.forEach((i) => files.add(i.image));
  for (const f of files) assert.ok(fs.existsSync("public" + f), `missing file: ${f}`);
  for (const area of ["zentral", "phuquoc"] as const) {
    for (const src of germanGalleryPool[area]) assert.ok((germanGalleryAlt[src] ?? "").length > 15, `alt missing: ${src}`);
  }
});

test("no photo is labelled by nationality and no guest-portrait file is used", () => {
  const alts = [
    ...germanVisualPaths.map((p) => getGermanVisual(p).alt),
    ...Object.values(germanGalleryAlt),
    ...Object.values(germanHubVisuals.destinations).map((d) => d.alt),
    ...germanHubVisuals.strip.map((p) => p.alt),
    germanHubVisuals.support.alt,
    germanHubVisuals.final.alt,
  ];
  for (const alt of alts) assert.ok(!/deutsch|österreich|schweiz|russisch|gäste aus/i.test(alt), alt);
  const files = [
    ...germanVisualPaths.map((p) => getGermanVisual(p).hero),
    ...germanGalleryPool.zentral,
    ...germanGalleryPool.phuquoc,
    ...germanHubVisuals.strip.map((p) => p.src),
  ];
  for (const f of files) assert.ok(!/happy-travelers|\/travelers\//.test(f), `guest photo without documented consent: ${f}`);
});

test("the finder lists every child page exactly once and uses the real registry links", () => {
  assert.equal(germanFinderItems.length, 12);
  assert.equal(new Set(germanFinderItems.map((i) => i.href)).size, 12);
  const regions = new Set(germanRegions.map((r) => r.id));
  const formats = new Set(germanFinderFormats.map((f) => f.id));
  for (const item of germanFinderItems) {
    const path = item.href.replace("/de/", "");
    assert.ok(germanChildPaths.includes(path), item.href);
    assert.ok(regions.has(item.region) && formats.has(item.format), item.href);
    assert.equal(item.image, getGermanVisual(path).hero);
    assert.equal(item.priceText, germanPriceText(path).text);
    assert.ok(item.summary.length > 60 && item.points.length >= 2, item.href);
  }
});

test("prices come from the verified sources only, never written by hand", () => {
  assert.equal(germanPhuQuocTours.find((t) => t.key === "pq-3-islands")!.adultVnd, PHU_QUOC_PUBLISHED_RATES["TRIP 3"].adult);
  assert.equal(germanPhuQuocTours.find((t) => t.key === "pq-4-islands")!.adultVnd, PHU_QUOC_PUBLISHED_RATES["CABLE CAR TRIP"].adult);
  assert.equal(germanCentralTours.find((t) => t.key === "bana")!.adultVnd, getTour("ba-na-hills", "en")!.adultPrice);
  assert.equal(germanCentralTours.find((t) => t.key === "cham")!.childVnd, getTour("cham-island", "en")!.childPrice);
  for (const t of [...germanPhuQuocTours, ...germanCentralTours]) assert.ok(t.note.length > 60, t.key);
});

test("a page offers the booking form only when every listed tour has a published code", () => {
  for (const path of germanPaths) {
    const x = getGermanExtras(path);
    const prices = getGermanPrices(path);
    if (x.booking) assert.ok(prices.some((p) => p.bookingCode), `booking without a bookable tour: ${path}`);
    if (!prices.length) assert.ok(!x.booking, `booking without any price: ${path}`);
  }
  // Central Vietnam tours are quoted, not booked through the Phú Quốc request flow.
  for (const t of germanCentralTours) assert.equal(t.bookingCode, undefined);
});

test("pages without a verified price never show a number", () => {
  for (const path of germanChildPaths) {
    if (getGermanPrices(path).length === 0) {
      const { text } = germanPriceText(path);
      assert.ok(!/\d/.test(text), `${path} shows a figure without a verified source: ${text}`);
    }
  }
});

test("the hub directory and the quick answers only link to existing German routes or anchors", () => {
  const known = new Set(germanChildPaths);
  for (const group of germanDirectory) for (const p of group.paths) assert.ok(known.has(p), p);
  assert.equal(germanDirectory.flatMap((g) => g.paths).length, 12);
  assert.equal(new Set(germanDirectory.flatMap((g) => g.paths)).size, 12);
  for (const topic of germanQuickAnswers) {
    assert.ok(topic.href.startsWith("#") || known.has(topic.href.replace("/de/", "")), topic.href);
    assert.ok(topic.answer.length > 80, topic.question);
  }
});

test("no new copy promises a German-speaking guide", () => {
  const copy = [
    ...germanQuickAnswers.map((t) => `${t.question} ${t.answer}`),
    ...germanPaths.map((p) => `${getGermanExtras(p).tip} ${getGermanExtras(p).summary}`),
  ].join(" ");
  const promises = copy.match(/deutschsprachige[rn]? (Guide|Reiseleiter|Begleitung) (ist|sind) (immer|inklusive|enthalten)/gi);
  assert.equal(promises, null, `unverified promise: ${promises}`);
});
