import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { japan2027AddonsByPath } from "../../app/ja/_shared/japan2027Addons";

const MAIN_JA_PATHS = ["/ja", "/ja/da-nang", "/ja/hoi-an", "/ja/hue", "/ja/phu-quoc"] as const;

test("Japan 2027 addons cover all 5 main Japanese canonical paths", () => {
  for (const p of MAIN_JA_PATHS) {
    const addon = japan2027AddonsByPath[p];
    assert.ok(addon, `Missing addon config for ${p}`);
    assert.ok(addon.cards.length >= 2, `Expected >=2 practical cards for ${p}`);
    assert.ok(addon.southLinks.some((l) => l.href === "https://saigon.govietstay.com/ja"));
    assert.ok(addon.southLinks.some((l) => l.href === "https://longthanh.govietstay.com/ja"));
  }
});

test("Japan 2027 verified existing hero, logo, and gallery assets exist with bounded sizes", () => {
  const pubDir = path.join(process.cwd(), "public");
  const heroes = [
    "og/hoi-an.jpg",
    "og/da-nang-dragon-bridge.jpg",
    "og/hue.jpg",
    "og/phu-quoc-islands.jpg",
  ];
  for (const h of heroes) {
    const filePath = path.join(pubDir, h);
    assert.ok(fs.existsSync(filePath), `Missing hero asset: ${h}`);
    const size = fs.statSync(filePath).size;
    assert.ok(size > 10_000 && size <= 210_000, `Hero ${h} size ${size} outside expected range`);
  }
  const logoPath = path.join(pubDir, "ar-assets/logo.webp");
  assert.ok(fs.existsSync(logoPath), "Missing lightweight WebP logo");
  assert.ok(fs.statSync(logoPath).size <= 30_000, "Logo should stay <= 30KB");

  const gallery = [
    "social/airport-welcome.webp",
    "social/private-transfer.webp",
    "social/group-old-town.webp",
    "social/boat-trip.webp",
    "social/local-food.webp",
    "social/group-sea-view.webp",
  ];
  for (const g of gallery) {
    const gPath = path.join(pubDir, g);
    assert.ok(fs.existsSync(gPath), `Missing gallery asset: ${g}`);
  }
});

test("JapaneseLanding preserves all 5 routes, verified hero mappings, and anti-overlap sticky bar", () => {
  const landingPath = path.join(process.cwd(), "app", "ja", "_shared", "JapaneseLanding.tsx");
  const src = fs.readFileSync(landingPath, "utf8");
  assert.ok(!src.includes("/tour/cham.jpg"), "Phu Quoc must not use /tour/cham.jpg hero");
  assert.ok(!src.includes("/hero-hoian-new.png"), "Must not use 2.49MB /hero-hoian-new.png hero");
  assert.ok(!src.includes("02462467f09771c928865.jpg"), "Must not use RU-text overlay Hue hero");
  assert.ok(src.includes("JapaneseStickyBar"), "Must use ItalySupport-style JapaneseStickyBar");
  for (const p of MAIN_JA_PATHS) {
    assert.ok(src.includes(`"${p}"`), `Missing route key ${p} in JapaneseLanding.tsx`);
  }
});
