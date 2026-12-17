// Manual/CI-optional browser check: with tiles blocked the map falls back to the list.
// Needs a build with NEXT_PUBLIC_DISCOVERY_MAP=on and a destination that has bounds + a verified point.
// Run: BASE=http://localhost:3111 node tests/discovery/map-fallback.cjs
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:3111";
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  let bad = 0;
  for (const [name, w, h] of [["mobile", 390, 844], ["desktop", 1440, 900]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
    const reqs = [];
    p.on("request", (r) => reqs.push(r.url()));
    await p.route(/openfreemap\.org/, (r) => r.abort()); // tiles down
    await p.goto(`${BASE}/ru/map?d=da-nang`, { waitUntil: "networkidle" });
    const lazy = reqs.filter((u) => /maplibre/i.test(u)).length === 0;
    await p.getByRole("button", { name: "Карта", exact: true }).click();
    await p.waitForSelector("text=Карта недоступна", { timeout: 15000 });
    const cards = await p.locator("ul[class*=grid] > li").count();
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const ok = lazy && cards > 0 && ov === 0;
    if (!ok) bad++;
    console.log(name, { lazyBeforeMapView: lazy, cardsAfterFailure: cards, overflow: ov, ok });
  }
  await b.close();
  process.exit(bad ? 1 : 0);
})();
