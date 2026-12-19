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

test("Japan 2027 uses unique per-page heroes & galleries with zero /social/ Russian/European guest reuse", () => {
  const landingPath = path.join(process.cwd(), "app", "ja", "_shared", "JapaneseLanding.tsx");
  const src = fs.readFileSync(landingPath, "utf8");
  const pubDir = path.join(process.cwd(), "public");

  assert.ok(!src.includes("/social/"), "Must not reuse /social/ Russian/European guest photos");
  assert.ok(!src.includes("/tour/cham.jpg"), "Phu Quoc must not use /tour/cham.jpg hero");
  assert.ok(!src.includes("/hero-hoian-new.png"), "Must not use 2.49MB /hero-hoian-new.png hero");
  assert.ok(!src.includes("02462467f09771c928865.jpg"), "Must not use RU-text overlay Hue hero");
  assert.ok(src.includes("JapaneseStickyBar"), "Must use ItalySupport-style JapaneseStickyBar");

  // Extract all src: "/..." paths inside heroByPath and galleryByPath
  const srcMatches = [...src.matchAll(new RegExp('src:\\s*"(/[^"]+)"', "g"))].map((m) => m[1]);
  assert.equal(srcMatches.length, 25, `Expected 5 unique heroes + 20 unique gallery images (25 total), got ${srcMatches.length}`);

  const unique = new Set(srcMatches);
  assert.equal(unique.size, 25, "Every hero and gallery image across all 5 /ja pages must be unique (0 duplicates)");

  for (const rel of srcMatches) {
    const filePath = path.join(pubDir, rel.replace(/^\//, ""));
    assert.ok(fs.existsSync(filePath), `Missing image asset: ${rel}`);
    const size = fs.statSync(filePath).size;
    assert.ok(size > 5_000 && size <= 300_000, `Image ${rel} size ${size} outside 5KB..300KB budget`);
  }
});
