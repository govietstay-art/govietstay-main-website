// SEO FREEZE check.
//   capture: node scripts/market-qa/freeze.mjs capture <origin> <urls.txt> <out.json> [headersJson]
//   compare: node scripts/market-qa/freeze.mjs compare <base.json> <new.json>
// Captures per URL: title, description, canonical, hreflang, robots, og/twitter meta, raw JSON-LD,
// all h1-h4 texts, every visible text block (p/li/summary/figcaption/a/span), internal+external links.
// "compare" fails when anything in the baseline is missing from the new capture (additions are allowed).
import fs from "fs";
const [mode, a, b, c, d] = process.argv.slice(2);
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const strip = (s) => dec(s.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const meta = (h, re) => { const m = h.match(re); return m ? dec(m[1]) : null; };

if (mode === "capture") {
  const paths = fs.readFileSync(b, "utf8").trim().split("\n").map((u) => u.replace("https://www.govietstay.com", "").trim()).filter(Boolean);
  const headers = d ? JSON.parse(d) : {};
  const out = {};
  for (const p of paths) {
    const r = await fetch(a + p, { redirect: "manual", headers });
    const h = await r.text();
    // `<${tag}[^>]*>` also matched <link> for "li" and <path> for "p"; require a space or ">" after the tag name.
    const blocks = (tag) => [...h.matchAll(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "g"))].map((m) => strip(m[1])).filter(Boolean);
    out[p] = {
      status: r.status,
      xrobots: r.headers.get("x-robots-tag"),
      title: meta(h, /<title>([^<]*)<\/title>/),
      description: meta(h, /<meta name="description" content="([^"]*)"/),
      canonical: meta(h, /<link rel="canonical" href="([^"]*)"/),
      hreflang: [...h.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/g)].map((m) => m[1] + "=" + m[2]).sort(),
      robots: meta(h, /<meta name="robots" content="([^"]*)"/),
      og: [...h.matchAll(/<meta property="(og:[^"]+)" content="([^"]*)"/g)].map((m) => m[1] + "=" + dec(m[2])).sort(),
      twitter: [...h.matchAll(/<meta name="(twitter:[^"]+)" content="([^"]*)"/g)].map((m) => m[1] + "=" + dec(m[2])).sort(),
      jsonld: [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
      headings: ["h1", "h2", "h3", "h4"].flatMap((t) => blocks(t).map((x) => `${t}:${x}`)),
      text: [...new Set(["p", "li", "summary", "figcaption", "dd", "dt"].flatMap((t) => blocks(t)))],
      links: [...new Set([...h.matchAll(/<a[^>]*href="([^"]+)"/g)].map((m) => dec(m[1])).filter((l) => !l.startsWith("#")))].sort(),
    };
  }
  fs.writeFileSync(c, JSON.stringify(out, null, 1));
} else if (mode === "compare") {
  const base = JSON.parse(fs.readFileSync(a, "utf8")), now = JSON.parse(fs.readFileSync(b, "utf8"));
  let bad = 0, added = { headings: 0, text: 0, links: 0 };
  const fail = (p, what, x) => { bad++; console.log(`FAIL ${p} ${what}: ${typeof x === "string" ? x.slice(0, 160) : JSON.stringify(x).slice(0, 160)}`); };
  for (const p of Object.keys(base)) {
    const o = base[p], n = now[p];
    if (!n) { fail(p, "missing url"); continue; }
    if (n.status !== 200) fail(p, "status", n.status);
    for (const k of ["title", "description", "canonical", "robots"]) if (o[k] !== n[k]) fail(p, k, `${o[k]}  =>  ${n[k]}`);
    for (const k of ["hreflang", "og", "twitter"]) if (JSON.stringify(o[k]) !== JSON.stringify(n[k])) fail(p, k, `${JSON.stringify(o[k])} => ${JSON.stringify(n[k])}`);
    // JSON-LD compared structurally (order-insensitive per script)
    const canon = (s) => { try { return JSON.stringify(JSON.parse(s)); } catch { return s; } };
    const oj = o.jsonld.map(canon).sort(), nj = n.jsonld.map(canon).sort();
    if (JSON.stringify(oj) !== JSON.stringify(nj)) fail(p, "jsonld", "changed");
    for (const x of o.headings) if (!n.headings.includes(x)) fail(p, "heading lost", x);
    for (const x of o.text) if (!n.text.includes(x)) fail(p, "text lost", x);
    for (const x of o.links) if (!n.links.includes(x)) fail(p, "link lost", x);
    added.headings += n.headings.filter((x) => !o.headings.includes(x)).length;
    added.text += n.text.filter((x) => !o.text.includes(x)).length;
    added.links += n.links.filter((x) => !o.links.includes(x)).length;
  }
  console.log(`checked ${Object.keys(base).length} urls; failures ${bad}; additions`, added);
  process.exit(bad ? 1 : 0);
}
