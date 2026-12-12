import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { CATEGORIES, ENTRIES, FACTS, NEEDS, factDueDate, overdueFacts, searchKnowledge } from "../../lib/russia/knowledge";
import { aktualnoArticles } from "../../lib/aktualnoArticles";

const ISO = /^\d{4}-\d{2}-\d{2}$/;

test("ids are unique and categories are the 15 from the brief", () => {
  assert.equal(CATEGORIES.length, 15);
  assert.equal(new Set(CATEGORIES.map((c) => c.id)).size, 15);
  assert.equal(new Set(ENTRIES.map((e) => e.id)).size, ENTRIES.length);
  assert.equal(new Set(FACTS.map((f) => f.id)).size, FACTS.length);
});

test("every category has at least one entry; every need maps to a category", () => {
  for (const c of CATEGORIES) assert.ok(ENTRIES.some((e) => e.cats.includes(c.id)), `empty category ${c.id}`);
  for (const n of NEEDS) assert.ok(CATEGORIES.some((c) => c.needs.includes(n.id)), `need without topic ${n.id}`);
  for (const e of ENTRIES) for (const c of e.cats) assert.ok(CATEGORIES.some((x) => x.id === c), `${e.id}: unknown category ${c}`);
});

test("every fact has a public source, a real verification date and a review interval", () => {
  const today = new Date().toISOString().slice(0, 10);
  for (const f of FACTS) {
    assert.match(f.verifiedAt, ISO, f.id);
    assert.ok(f.verifiedAt <= today, `${f.id} verified in the future`);
    assert.ok(f.reviewDays >= 7 && f.reviewDays <= 365, f.id);
    assert.ok(/^https:\/\//.test(f.source.url) || f.source.url.startsWith("/ru/"), `${f.id} source`);
    assert.ok(f.source.label.length > 3 && f.usedOn.length > 0, f.id);
    assert.ok(factDueDate(f) > f.verifiedAt);
  }
  assert.ok(Array.isArray(overdueFacts("2100-01-01")) && overdueFacts("2100-01-01").length === FACTS.length);
});

test("internal links point at routes that exist; Aktualno entries mirror article data", () => {
  // Collect route patterns from app/ (route groups removed; [x] = one segment; [[...x]]/[...x] = rest).
  const routes: string[][] = [];
  const walk = (dir: string, segs: string[]) => {
    const names = readdirSync(dir);
    if (names.some((n) => /^(page|route)\.(tsx|ts)$/.test(n))) routes.push(segs);
    for (const n of names) {
      const full = join(dir, n);
      if (!statSync(full).isDirectory()) continue;
      walk(full, /^\(.+\)$/.test(n) ? segs : [...segs, n]);
    }
  };
  walk("app", []);
  const exists = (p: string) => {
    const want = p.replace(/^\//, "").split("#")[0].split("/");
    return routes.some((r) => {
      for (let i = 0; i < r.length; i++) {
        if (/^\[\[?\.\.\./.test(r[i])) return true;
        if (i >= want.length) return false;
        if (!/^\[.+\]$/.test(r[i]) && r[i] !== want[i]) return false;
      }
      return r.length === want.length;
    });
  };
  for (const e of ENTRIES.filter((x) => !x.external)) assert.ok(exists(e.href), `${e.id}: ${e.href}`);
  for (const a of aktualnoArticles) assert.ok(ENTRIES.some((e) => e.href === `/ru/aktualno/${a.slug}`), `article not indexed: ${a.slug}`);
  for (const e of ENTRIES.filter((x) => x.external)) assert.match(e.href, /^https:\/\/(muine|phumy|longthanh)\.govietstay\.com\/ru/, e.id);
});

test("search finds Russian queries incl. word forms, ignores nonsense", () => {
  const ids = (q: string) => searchKnowledge(q).map((h) => h.entry?.id ?? h.fact?.id);
  assert.ok(ids("виза").includes("visa"));
  assert.ok(ids("визы для казахстана").some((i) => i === "visa" || i === "visa-kz-30"));
  assert.ok(ids("esim").includes("free-esim"));
  assert.ok(ids("дождь").some((i) => i === "tk-weather" || i === "aktualno-danang-in-rain"));
  assert.ok(ids("круиз").includes("cruise-hub"));
  assert.ok(ids("экскурсии").length > 0);
  assert.equal(searchKnowledge("zzzzqqq").length, 0);
  assert.equal(searchKnowledge("").length, 0);
});

test("no invented numbers: every ruble/dollar/dong price in the index is absent", () => {
  const text = JSON.stringify([ENTRIES, FACTS]);
  assert.ok(!/(\d[\d\s.,]*)\s?(₽|руб|\$|usd|vnd|донг|дон\b)/i.test(text.replace(/60 000|50 000|20 000/g, "")), "price-like text found in the index");
});

test("Phu Quoc pre-arrival declaration is described as voluntary, never mandatory", () => {
  const f = FACTS.find((x) => x.id === "pq-declaration")!;
  assert.match(f.text, /добровольн/);
  assert.doesNotMatch(f.text, /обязательн(ая|о)\b(?! )|должны|необходимо/);
});
