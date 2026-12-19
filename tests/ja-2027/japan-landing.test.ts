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

const PHASE2_JA_PATHS = [
  "/ja/tours/ba-na-hills",
  "/ja/tours/cham-island",
  "/ja/tours/hoi-an-coconut-forest",
  "/ja/tours/hue-day-trip",
  "/ja/tours/heritage-train-da-nang-hue",
  "/ja/tours/marble-mountains-son-tra",
  "/ja/tours/hoi-an-memories",
  "/ja/tours/phu-quoc",
  "/ja/airport-transfer-charter",
] as const;

test("Phase 2 resolves all 21 English/root tour links in JapaneseLanding.tsx to /ja/* routes", () => {
  const landingPath = path.join(process.cwd(), "app", "ja", "_shared", "JapaneseLanding.tsx");
  const src = fs.readFileSync(landingPath, "utf8");
  const toursBlock = src.slice(src.indexOf("const toursByPath"), src.indexOf("const galleryByPath"));
  const hrefs = [...toursBlock.matchAll(new RegExp('href:\\s*"([^"]+)"', "g"))].map((m) => m[1]);
  assert.equal(hrefs.length, 21, `Expected exactly 21 tour links, got ${hrefs.length}`);
  for (const href of hrefs) {
    assert.ok(href.startsWith("/ja/"), `Tour link must stay in Japanese ecosystem (/ja/*), found: ${href}`);
  }
});

test("Phase 2 registers all 9 new Japanese routes in app/sitemap.ts without touching EN/RU/IT/KZ", () => {
  const sm = fs.readFileSync(path.join(process.cwd(), "app", "sitemap.ts"), "utf8");
  for (const p of PHASE2_JA_PATHS) {
    assert.ok(sm.includes(`"${p}"`), `Missing sitemap entry for ${p}`);
  }
});

test("Phase 2 detail & Phu Quoc catalog images exist on disk, avoid /social/, and avoid adjacent duplicates", () => {
  const pubDir = path.join(process.cwd(), "public");
  const prodSrc = fs.readFileSync(path.join(process.cwd(), "app", "ja", "_shared", "japan2027Products.ts"), "utf8");
  const pqSrc = fs.readFileSync(path.join(process.cwd(), "app", "ja", "tours", "phu-quoc", "page.tsx"), "utf8");

  for (const [label, src] of [["japan2027Products.ts", prodSrc], ["phu-quoc/page.tsx", pqSrc]] as const) {
    assert.ok(!src.includes("/social/"), `${label} must not reuse /social/ Russian/European guest photos`);
    const imgs = [...src.matchAll(new RegExp('(?:heroImage|image):\\s*"(/[^"]+)"', "g"))].map((m) => m[1]);
    assert.ok(imgs.length >= 5, `Expected images in ${label}`);
    for (const rel of imgs) {
      const fp = path.join(pubDir, rel.replace(/^\//, ""));
      assert.ok(fs.existsSync(fp), `Missing image asset in ${label}: ${rel}`);
      const sz = fs.statSync(fp).size;
      assert.ok(sz > 5_000 && sz <= 500_000, `Image ${rel} size ${sz} outside budget`);
    }
  }

  const pqCardImgs = [...pqSrc.matchAll(new RegExp('image:\\s*"(/[^"]+)"', "g"))].map((m) => m[1]);
  assert.equal(pqCardImgs.length, 5, "Expected 5 Phu Quoc package images");
  assert.equal(new Set(pqCardImgs).size, 5, "All 5 Phu Quoc package cards must use distinct images");
});

// ---- Team Leader acceptance follow-up (#7867430032) ----
const PQ_SYNC = [
  ["trip-2", "TRIP 2", 650_000, 450_000],
  ["trip-3", "TRIP 3", 820_000, 570_000],
  ["trip-4", "TRIP 4", 1_600_000, 1_120_000],
  ["cable-car-trip", "CABLE CAR TRIP", 1_700_000, 1_190_000],
  ["bbq-trip", "BBQ TRIP", 1_550_000, 1_050_000],
] as const;

test("Phu Quoc: each package card CTA carries its own tour code and every anchor maps to that code", () => {
  const page = fs.readFileSync(path.join(process.cwd(), "app", "ja", "tours", "phu-quoc", "page.tsx"), "utf8");
  const booking = fs.readFileSync(path.join(process.cwd(), "app", "ja", "_shared", "JapanesePhuQuocBooking.tsx"), "utf8");
  assert.match(page, /data-pq-code=\{pkg\.code\}/, "card CTA must carry its package code");
  for (const pkg of PQ_SYNC) {
    const [id, code] = pkg;
    assert.ok(page.includes(`id: "${id}"`) && page.includes(`code: "${code}"`), `package ${id} -> ${code}`);
    assert.ok(booking.includes(`"${id}": "${code}"`), `hash #${id} must map to ${code}`);
  }
  assert.match(booking, /hashchange/, "must react to hash navigation");
  assert.match(booking, /a\[data-pq-code\]/, "must react to card CTA clicks");
  assert.match(booking, /getElementById\("pq-booking"\)\?\.scrollIntoView/, "must scroll to the booking form");
});

test("Phu Quoc: 2 adults + 1 child total and 30% deposit per package match official published rates", async () => {
  const rates = await import("../../lib/phuQuocPublishedRates");
  for (const [, code, adult, child] of PQ_SYNC) {
    const r = rates.PHU_QUOC_PUBLISHED_RATES[code];
    assert.equal(r.adult, adult, code);
    assert.equal(r.child, child, code);
    const total = adult * 2 + child;
    assert.equal(Math.round(total * 0.3), Math.round((r.adult * 2 + r.child) * 0.3), code);
  }
});

test("Admin intake (mocked, no live records): Japanese booking request sends p_language=Japanese, booking code, server total & 30% deposit for all 5 packages", async () => {
  const ts = await import("typescript");
  const readSrc = (p: string) => fs.readFileSync(path.join(process.cwd(), p), "utf8");
  const cjs = (src: string) => ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const loadMod = (src: string) => {
    const req = (id: string) => {
      if (id === "next/server") return { NextResponse: { json: (b: unknown, i?: { status?: number }) => ({ body: b, status: i?.status ?? 200 }) }, after: () => {} };
      if (id.endsWith("phuQuocPublishedRates")) return loadMod(readSrc("lib/phuQuocPublishedRates.ts"));
      throw new Error("unexpected import " + id);
    };
    const m = { exports: {} as Record<string, unknown> };
    new Function("require", "module", "exports", cjs(src))(req, m, m.exports);
    return m.exports as Record<string, unknown>;
  };
  const POST = loadMod(readSrc("app/api/phu-quoc-booking-request/route.ts")).POST as (r: { json: () => Promise<unknown> }) => Promise<{ status: number; body: { ok?: boolean; booking_code?: string; total_vnd?: number; deposit_due_vnd?: number } }>;
  const realFetch = globalThis.fetch;
  try {
    for (const [, code, adult, child] of PQ_SYNC) {
      let sent: Record<string, unknown> | null = null;
      globalThis.fetch = (async (url: string, init: { body: string }) => {
        if (String(url).includes("phu-quoc-pilot-intake")) sent = JSON.parse(init.body);
        return { ok: true, status: 200, json: async () => ({ booking_code: "GVS-PQ-MOCK-TEST", status: "pending" }) };
      }) as unknown as typeof fetch;
      const res = await POST({ json: async () => ({ tourCode: code, tourDate: "2027-02-10", adults: 2, children: 1, infants: 0, fullName: "QA MOCK", whatsapp: "000", language: "Japanese", languageKey: "ja" }) });
      assert.equal(res.status, 200, code);
      assert.ok(sent, "intake payload captured by mock");
      const p = sent as unknown as Record<string, unknown>;
      assert.equal(p.p_language, "Japanese", code);
      assert.equal(p.p_variant_id, code, code);
      assert.match(String(p.p_booking_code), /^GVS-PQ-\d{8}-[A-Z0-9]{5}$/, code);
      assert.equal(p.p_gross_revenue_vnd, adult * 2 + child, code);
      assert.equal(res.body.booking_code, "GVS-PQ-MOCK-TEST", code);
      assert.equal(res.body.total_vnd, adult * 2 + child, code);
      assert.equal(res.body.deposit_due_vnd, Math.round((adult * 2 + child) * 0.3), code);
    }
  } finally {
    globalThis.fetch = realFetch;
  }
});

test("Japanese contact email matches the existing Phase 1 /ja inbox (no new address introduced)", () => {
  for (const f of ["app/ja/_shared/JapaneseLanding.tsx", "app/ja/_shared/JapaneseDetailPage.tsx", "app/ja/tours/phu-quoc/page.tsx"]) {
    const src = fs.readFileSync(path.join(process.cwd(), f), "utf8");
    assert.ok(src.includes("mailto:govietstay@gmail.com"), f);
    assert.ok(!src.includes("booking@govietstay.com"), f);
  }
});
