/** After `next build`: every page in lib/seo/hreflangClusters.ts must be 200, canonical, indexable,
 *  declare its whole group in HTML, and match the sitemaps. */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";

const BASE = "https://www.govietstay.com", port = 3219, origin = `http://127.0.0.1:${port}`;
const source = await readFile("lib/seo/hreflangClusters.ts", "utf8");
const body = source.slice(source.indexOf("= {", source.indexOf("HREFLANG_CLUSTERS")) + 3, source.indexOf("\n};"));
const groups = [...body.matchAll(/"([^"]+)": \[([\s\S]*?)\]/g)].map(([, name, list]) => [name, [...list.matchAll(/"([^"]+)"/g)].map((m) => m[1])]);
assert.ok(groups.length > 0, "No groups parsed");
const all = groups.flatMap(([, paths]) => paths);
assert.equal(new Set(all).size, all.length, "A URL belongs to more than one group");

const path = (url) => url.replace(BASE, "") || "/";
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, "i"))?.[1];
const server = spawn("node_modules/.bin/next", ["start", "-p", String(port)], { detached: true, stdio: "ignore" });
const errors = [];
try {
  for (let i = 0; i < 60; i++) {
    if (await fetch(origin + "/robots.txt").then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 500));
  }
  const inSitemap = new Map();
  for (const [, url] of (await (await fetch(origin + "/robots.txt")).text()).matchAll(/^sitemap:\s*(\S+)/gim)) {
    const xml = await (await fetch(url.replace(BASE, origin))).text();
    for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = path(entry.match(/<loc>([^<]+)/)[1].trim());
      inSitemap.set(loc, new Set([...entry.matchAll(/<xhtml:link[^>]+>/g)].map(([t]) => `${attr(t, "hreflang")} ${path(attr(t, "href"))}`)));
    }
  }
  for (const [name, paths] of groups) {
    let expected;
    for (const p of paths) {
      const res = await fetch(origin + p, { redirect: "manual" });
      const html = await res.text();
      const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
      const tags = links.filter((t) => attr(t, "rel") === "alternate" && attr(t, "hreflang")).map((t) => `${attr(t, "hreflang")} ${path(attr(t, "href"))}`);
      const canonical = links.find((t) => attr(t, "rel") === "canonical");
      const fail = (message) => errors.push(`[${name}] ${p}: ${message}`);
      if (res.status !== 200) fail(`HTTP ${res.status}`);
      if (!canonical || path(attr(canonical, "href")) !== p) fail("canonical is not itself");
      if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) fail("noindex");
      const real = tags.filter((t) => !t.startsWith("x-default"));
      if (real.length !== paths.length || !paths.every((q) => real.some((t) => t.endsWith(" " + q)))) fail(`declares ${real.length} of ${paths.length} versions`);
      const key = [...tags].sort().join("|");
      expected ??= key;
      if (key !== expected) fail("differs from the rest of its group");
      if (!inSitemap.has(p)) fail("not in any sitemap");
      else if ([...inSitemap.get(p)].sort().join("|") !== key) fail("sitemap and HTML differ");
    }
  }
} finally {
  try { process.kill(-server.pid, "SIGTERM"); } catch { server.kill("SIGTERM"); }
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`PASS: ${groups.length} groups, ${all.length} URLs, reciprocal in HTML and sitemaps.`);
