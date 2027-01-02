// Same machine, same throttling (4x CPU, 1.6 Mbps, 150 ms), main against the draft. Median of 3.
import { launch, PHONE, DESK } from "./lib.mjs";
const b = await launch(); const med = (a) => a.sort((x, y) => x - y)[a.length >> 1];
for (const [label, url] of [["main", "http://localhost:3001/local-food"], ["draft", "http://localhost:3000/local-food"]])
  for (const [dev, opt] of [["phone", PHONE], ["desktop", DESK]]) {
    const R = { lcp: [], tbt: [], kb: [], js: [], map: [] };
    for (let i = 0; i < 3; i++) {
      const c = await b.newContext(opt); const p = await c.newPage(); const s = await c.newCDPSession(p);
      await s.send("Network.enable"); await s.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 90000 }); await s.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      const type = new Map(); let kb = 0, js = 0, map = 0;
      s.on("Network.responseReceived", (e) => type.set(e.requestId, [e.type, e.response.url])); s.on("Network.loadingFinished", (e) => { const t = type.get(e.requestId); kb += e.encodedDataLength; if (t?.[0] === "Script") js += e.encodedDataLength; if (/openfreemap/.test(t?.[1] ?? "")) map += e.encodedDataLength; });
      await p.addInitScript(() => { window.__l = 0; window.__t = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__l = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true }); new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__t += Math.max(0, e.duration - 50)))).observe({ type: "longtask", buffered: true }); });
      await p.goto(url, { waitUntil: "load", timeout: 90000 }); await p.waitForTimeout(7000);
      const v = await p.evaluate(() => [window.__l, window.__t]); R.lcp.push(v[0]); R.tbt.push(v[1]); R.kb.push(kb / 1024); R.js.push(js / 1024); R.map.push(map / 1024); await c.close();
    }
    console.log(`PERF ${label} ${dev}: LCP ${Math.round(med(R.lcp))} ms, blocking ${Math.round(med(R.tbt))} ms, all ${Math.round(med(R.kb))} KB, JS ${Math.round(med(R.js))} KB, map tiles ${Math.round(med(R.map))} KB`);
  }
await b.close();
const get = async (u) => { const h = await (await fetch(u)).text(); const pick = (re) => (h.match(re) ?? []).sort().join("\n"); return { title: pick(/<title>.*?<\/title>/g), meta: pick(/<meta [^>]*>/g), links: pick(/<link [^>]*rel="(?:canonical|alternate)"[^>]*>/g), jsonld: pick(/<script type="application\/ld\+json">.*?<\/script>/gs), h: pick(/<h[1-3][^>]*>.*?<\/h[1-3]>/gs) }; };
const a = await get("http://localhost:3001/local-food"), d = await get("http://localhost:3000/local-food");
for (const k of Object.keys(a)) console.log(`SEO ${k}: ${a[k] === d[k] ? "identical" : "DIFFERENT"} (${a[k].length} chars)`);
// JSON-LD: everything except the coordinates must match main; every coordinate must be a verified pin.
const { readFileSync } = await import("node:fs");
const pins = Object.fromEntries([...readFileSync("lib/localFood/verifiedGeo.ts", "utf8").matchAll(/"([\w-]+)": \{ lat: ([\d.]+), lng: ([\d.]+) \}/g)].map((m) => [m[2] + "," + m[3], m[1]]));
const items = (s) => s.split("\n").map((x) => JSON.parse(x.replace(/^<script[^>]*>|<\/script>$/g, ""))).find((x) => x["@type"] === "ItemList").itemListElement;
const bare = (s) => JSON.stringify(s.split("\n").map((x) => JSON.parse(x.replace(/^<script[^>]*>|<\/script>$/g, "")))).replace(/,"geo":\{[^}]*\}/g, "");
console.log("SEO jsonld without coordinates:", bare(a.jsonld) === bare(d.jsonld) ? "identical" : "DIFFERENT");
const ga = items(a.jsonld).filter((x) => x.item.geo), gd = items(d.jsonld).filter((x) => x.item.geo); const names = new Set(gd.map((x) => x.item.name));
console.log(`SEO coordinates: main ${ga.length}, draft ${gd.length}, all verified: ${gd.every((x) => pins[x.item.geo.latitude + "," + x.item.geo.longitude])}`);
console.log("SEO coordinates removed:", ga.filter((x) => !names.has(x.item.name)).map((x) => x.item.name).join("; "));
