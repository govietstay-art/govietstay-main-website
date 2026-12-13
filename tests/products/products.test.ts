import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { buildRegistry } from "../../lib/products/builder";
import { displayPrice, getProduct, listProducts, listPublishedPrices, resolveProductId, resolveProductIds, tierPerPerson } from "../../lib/products";
import { PHU_QUOC_PUBLISHED_RATES } from "../../lib/phuQuocPublishedRates";
import { BW_RATES } from "../../lib/phuQuocBlueWaves";
import { getTour, tourSlugs } from "../../lib/tour-landing-data";
import { getKazakhstanPage } from "../../lib/kazakhstanSeoPages";

const root = join(__dirname, "..", "..");
const dataDir = join(root, "data", "products");
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9Ѐ-ӿ]+/g, "");
const PHASE_B = ["ba-na-hills","cham-island","hoi-an-coconut","hoi-an-memory","hue-day-tour","linh-ung-marble-hoi-an","airport-transfer","phu-quoc","phu-quoc-3-islands","phu-quoc-3-islands-cable-car","phu-quoc-4-islands","phu-quoc-airport-private-car","phu-quoc-north-island","phu-quoc-safari","phu-quoc-south-island","phu-quoc-sunset-squid-fishing","phu-quoc-vinwonders","phu-quoc-vinwonders-safari"];

test("committed JSON equals a fresh build (no drift; run scripts/build-product-registry.ts)", () => {
  const { products, prices } = buildRegistry();
  for (const p of products) assert.deepEqual(JSON.parse(readFileSync(join(dataDir, `${p.id}.json`), "utf8")), JSON.parse(JSON.stringify(p)), p.id);
  assert.deepEqual(JSON.parse(readFileSync(join(dataDir, "published-prices.json"), "utf8")), JSON.parse(JSON.stringify(prices)));
  const files = readdirSync(dataDir).filter((f) => f.endsWith(".json") && f !== "published-prices.json");
  assert.equal(files.length, products.length, "stale product file on disk");
});

test("ids are unique, kebab-case; the 18 Phase B slugs are present and unchanged", () => {
  const ids = listProducts().map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/, id);
  for (const s of PHASE_B) { assert.ok(getProduct(s), s); assert.equal(getProduct(s)!.opsSlug, s); }
  assert.equal(listProducts().filter((p) => p.opsSlug).length, 18);
});

test("every alias resolves to exactly one product (no collisions after normalization)", () => {
  const owner = new Map<string, string>();
  for (const p of listProducts()) for (const a of [p.id, ...(p.opsSlug ? [p.opsSlug] : []), ...p.aliases]) {
    const k = norm(a);
    const prev = owner.get(k);
    assert.ok(!prev || prev === p.id, `alias "${a}" of ${p.id} collides with ${prev}`);
    owner.set(k, p.id);
    assert.equal(resolveProductId(a), p.id, a);
  }
  assert.equal(resolveProductId("TRIP 3"), "pq-johns-trip-3");
  assert.equal(resolveProductId("trip_3"), "pq-johns-trip-3");
  assert.equal(resolveProductId("PQ-03"), "pq-bw-03");
  assert.equal(resolveProductId("pq 03"), "pq-bw-03");
  assert.equal(resolveProductId("cham_island"), "cham-island");
  assert.equal(resolveProductId("hue_city"), "hue-day-tour");
  assert.equal(resolveProductId("combo1"), "dn-combo-1");
  assert.equal(resolveProductId("does-not-exist"), null);
});

test("family codes resolve only when unique", () => {
  assert.equal(resolveProductId("dn-ba-na-rieng"), "ba-na-hills");
  assert.deepEqual(resolveProductIds("cau-muc").sort(), ["phu-quoc-sunset-squid-fishing", "pq-johns-option-2"]);
  assert.equal(resolveProductId("cau-muc"), null);
});

test("published prices equal the literals in their source files", () => {
  const rows = new Map(listPublishedPrices().map((r) => [r.variantId, r.price]));
  for (const [code, r] of Object.entries(PHU_QUOC_PUBLISHED_RATES)) {
    const id = "pq-johns-" + code.toLowerCase().replace(/\s+/g, "-");
    const p = rows.get(`${id}:join`)!;
    assert.equal(p.adult, r.adult, code); assert.equal(p.child, r.child, code);
    assert.equal(p.conflict, false, code);
  }
  for (const [code, r] of Object.entries(BW_RATES)) {
    const id = "pq-bw-" + code.slice(3);
    if (r.adult && r.child) ["center", "north", "south"].forEach((z, i) => {
      const p = rows.get(`${id}:join:${z}`)!;
      assert.equal(p.adult, r.adult![i]); assert.equal(p.child, r.child![i]);
    });
    const priv = rows.get(`${id}:private`);
    if (Object.keys(r.privateRates).length) assert.deepEqual(priv!.groupTiers, Object.entries(r.privateRates).map(([k, v]) => ({ pax: Number(k), perPerson: v })));
  }
  const ba = getTour("ba-na-hills", "en"), ch = getTour("cham-island", "en");
  assert.equal(rows.get("ba-na-hills:join")!.adult, ba.adultPrice);
  assert.equal(rows.get("cham-island:join")!.adult, ch.adultPrice);
});

test("known conflicts are flagged, keep every value, and display as needs-confirmation", () => {
  const cham = getProduct("cham-island")!.variants[0].price;
  assert.equal(cham.adult, 950000);
  assert.deepEqual(cham.conflictFields, ["child"]);
  const vals = cham.candidates!.filter((c) => c.field === "child").map((c) => c.value).sort();
  assert.ok(vals.includes(750000) && vals.includes(800000));
  const d = displayPrice(getProduct("cham-island")!, "cham-island:join", "en");
  assert.equal(d.adult.text, "950,000 VND");
  assert.equal(d.child.state, "needs_confirmation");
  const ba = getProduct("ba-na-hills")!.variants[0].price;
  assert.equal(ba.adult, 1550000); assert.deepEqual(ba.conflictFields, ["child"]);
  assert.ok(ba.candidates!.some((c) => c.value === 1450000));
  const hue = getProduct("hue-day-tour")!.variants[0].price;
  assert.deepEqual(hue.conflictFields.sort(), ["adult", "child"]);
  assert.ok(hue.candidates!.some((c) => c.value === 2750000) && hue.candidates!.some((c) => c.value === 1450000));
  const coc = getProduct("hoi-an-coconut")!.variants[0].price;
  assert.equal(coc.adult, 1250000); assert.deepEqual(coc.conflictFields, ["child"]);
  assert.ok(coc.candidates!.some((c) => c.value === 950000) && coc.candidates!.some((c) => c.value === 1000000));
  assert.equal(displayPrice(getProduct("hue-day-tour")!, null, "ru").adult.state, "needs_confirmation");
});

test("only the four DB-priced tours rows are marked inSupabase", () => {
  const inDb = listProducts().filter((p) => p.variants.some((v) => v.price.inSupabase)).map((p) => p.id).sort();
  assert.deepEqual(inDb, ["ba-na-hills", "cham-island", "hoi-an-coconut", "hue-day-tour"]);
});

test("display rules: from-prefix, quote-only, review date, private tiers", () => {
  assert.equal(displayPrice(getProduct("pq-johns-trip-3")!, null, "en").adult.text, "820,000 VND");
  assert.equal(displayPrice(getProduct("pq-johns-trip-3")!, null, "ru").adult.text.replace(/\s/g, " "), "820 000 VND");
  const bw = getProduct("pq-bw-01")!;
  assert.match(displayPrice(bw, "pq-bw-01:join:center", "en").adult.text, /^from 950,000 VND$/);
  assert.match(displayPrice(bw, "pq-bw-01:join:center", "ru").adult.text, /^от /);
  assert.equal(displayPrice(getProduct("pq-johns-private-trip-2")!, null).adult.state, "quote_only");
  const p = structuredClone(getProduct("pq-johns-trip-3")!); p.variants[0].price.reviewBy = "2026-01-01";
  assert.equal(displayPrice(p, null, "en", new Date("2026-12-12")).adult.state, "needs_confirmation");
  const priv = bw.variants.find((v) => v.mode === "private")!;
  assert.equal(tierPerPerson(priv, 1), 5450000);
  assert.equal(tierPerPerson(priv, 3), 2000000);
  assert.equal(tierPerPerson(priv, 6), null);
});

test("no supplier-net / cost / commission / margin fields anywhere under data/products", () => {
  const bad = /net|cost|commission|margin|supplier_?price/i;
  const walk = (v: unknown, path: string, file: string) => {
    if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`, file));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) {
      assert.ok(!bad.test(k), `${file}: key "${path}.${k}"`);
      walk(x, `${path}.${k}`, file);
    }
  };
  const all = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? all(join(dir, e.name)) : e.name.endsWith(".json") ? [join(dir, e.name)] : []);
  for (const f of all(dataDir)) walk(JSON.parse(readFileSync(f, "utf8")), "$", f);
});

test("no guest names or contact data in the registry", () => {
  const text = listProducts().map((p) => JSON.stringify(p)).join("\n");
  assert.ok(!/@[a-z0-9-]+\.[a-z]{2,}|\+?\d{9,}/i.test(text.replace(/\d{1,3}(?:,\d{3})+|\d{6,8}/g, "")), "email/phone-like text");
});

test("every url path exists as a route or sitemap entry", () => {
  const sitemap = readFileSync(join(root, "app", "sitemap.ts"), "utf8");
  const routeExists = (path: string): boolean => {
    const segs = path.split("/").filter(Boolean);
    const walk = (dir: string, i: number): boolean => {
      if (i === segs.length) return existsSync(join(dir, "page.tsx")) || existsSync(join(dir, "page.ts"));
      const direct = join(dir, segs[i]);
      if (existsSync(direct) && walk(direct, i + 1)) return true;
      const dyn = existsSync(dir) ? readdirSync(dir).find((d) => /^\[[^\]]+\]$/.test(d)) : undefined;
      return dyn ? walk(join(dir, dyn), i + 1) : false;
    };
    return walk(join(root, "app"), 0);
  };
  for (const p of listProducts()) for (const u of p.urls) {
    assert.ok(u.path.startsWith("/"), u.path);
    const inSitemap = sitemap.includes(`"${u.path}"`) || sitemap.includes(`${u.path}\``);
    assert.ok(routeExists(u.path) || inSitemap, `${p.id}: ${u.path} is neither a route nor a sitemap entry`);
    if (u.path.startsWith("/kz/") && u.path.split("/").length === 3) assert.ok(getKazakhstanPage(u.path.split("/")[2]), u.path);
    if (u.path.startsWith("/ru/tours/") && u.path.split("/").length === 4 && !existsSync(join(root, "app", "ru", "tours", u.path.split("/")[3]))) assert.ok(tourSlugs.includes(u.path.split("/")[3]), u.path);
  }
});

test("no page, component or route imports lib/products yet (no UI change)", () => {
  const hit: string[] = [];
  const scan = (dir: string) => { for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name.startsWith(".")) continue;
    const f = join(dir, e.name);
    if (e.isDirectory()) scan(f);
    else if (/\.(tsx?|mjs|js)$/.test(e.name) && /from\s+["'][^"']*lib\/products|from\s+["']\.\.?\/products/.test(readFileSync(f, "utf8"))) hit.push(f);
  } };
  for (const d of ["app", "components", "lib", "proxy.ts"]) { const p = join(root, d); if (existsSync(p) && !p.endsWith(".ts")) scan(p); }
  assert.deepEqual(hit.filter((f) => !f.includes(join("lib", "products"))), []);
});
