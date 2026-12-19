import { test } from "node:test";
import assert from "node:assert/strict";
import { kazakhstanSeoPages } from "../../lib/kazakhstanSeoPages";
import { kazakhstanPrices } from "../../lib/kazakhstanPrices";
import { kazakhstanFinderItems, kazakhstanPriceText, getKazakhstanExtras, kazakhstanGuestGallery } from "../../lib/markets/kazakhstan/hub";
import { getKazakhstanVisual } from "../../lib/kazakhstanVisuals";
import fs from "node:fs";

test("registry still has 30 satellites (31 URLs with the hub)", () => {
  assert.equal(kazakhstanSeoPages.length, 30);
  assert.equal(new Set(kazakhstanSeoPages.map((p) => p.slug)).size, 30);
});

test("every satellite has unique native advice and a prepare list", () => {
  const tips = new Set<string>();
  for (const p of kazakhstanSeoPages) {
    const x = getKazakhstanExtras(p);
    assert.ok(x.tip.length > 40 && x.prepare.length >= 3, p.slug);
    tips.add(x.tip);
  }
  assert.equal(tips.size, 30);
});

test("finder items point at registry landings and show the verified price strings only", () => {
  const slugs = new Set(kazakhstanSeoPages.map((p) => p.slug));
  for (const it of kazakhstanFinderItems) {
    const slug = it.href.replace("/kz/", "");
    assert.ok(slugs.has(slug), slug);
    assert.equal(it.priceText, kazakhstanPriceText(slug));
    const p = kazakhstanSeoPages.find((x) => x.slug === slug)!;
    if (p.priceKey) {
      const px = kazakhstanPrices[p.priceKey];
      assert.equal(it.priceText, px.kind === "dual" ? px.standardAdult : px.adult);
    } else assert.equal(it.priceText, "Запросить цену");
  }
});

test("private sailing price is unchanged from the indexed hub (3 250 000 VND)", () => {
  assert.equal(kazakhstanPriceText("phu-quoc-private-sailing"), "3 250 000 VND");
});

test("all mapped photos exist and none is a third-party review screenshot", () => {
  const files = new Set<string>();
  for (const p of kazakhstanSeoPages) { const v = getKazakhstanVisual(p.slug, p.destination); files.add(v.hero); v.gallery.forEach((g) => files.add(g)); }
  kazakhstanGuestGallery.forEach((g) => files.add(g.src));
  kazakhstanFinderItems.forEach((i) => files.add(i.image));
  for (const f of files) {
    assert.ok(fs.existsSync("public" + f), f);
    assert.ok(!/reviews\//.test(f) && !/-google\./.test(f), f);
  }
  for (const g of kazakhstanGuestGallery) assert.ok(!/казахстан|русск/i.test(g.alt.replace(/баннер на казахском языке/i, "")), g.alt);
});
