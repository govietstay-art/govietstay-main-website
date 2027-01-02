import { launch, openMap, PHONE, DESK, OUT, URL } from "./lib.mjs";
const log = []; const ok = (n, v, x = "") => log.push(`${v ? "PASS" : "FAIL"} ${n} ${x}`);
const b = await launch();
const go = async (name, opt, phone, fn, br = b) => {
  const c = await br.newContext(opt); const p = await c.newPage(); const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  p.shot = (n) => p.screenshot({ path: `${OUT}/${name}-${n}.jpg`, type: "jpeg", quality: 72 });
  try { await fn(p, c); } catch (e) { ok(name + " ran to the end", false, e.message.split("\n")[0]); await p.shot("fail").catch(() => {}); }
  ok(name + " no page errors", !errs.length, errs.slice(0, 3).join(" | ")); await c.close();
};
const btn = (p, n) => p.getByRole("button", { name: n, exact: typeof n === "string" });
const overflow = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const width = (w, h) => go(`phone-${w}`, { ...PHONE, viewport: { width: w, height: h } }, true, async (p) => {
  await openMap(p, true); await p.waitForTimeout(1500); await p.shot("map");
  ok(`${w}px no sideways scroll (map)`, (await overflow(p)) <= 0);
  await btn(p, /Hoi An food trail/).click(); await p.getByText(/Stop 1 of 5/).waitFor({ timeout: 30000 }); await p.waitForTimeout(3500); await p.shot("trail");
  ok(`${w}px no sideways scroll (trail)`, (await overflow(p)) <= 0);
  const box = await p.getByRole("region", { name: /food trail/ }).boundingBox(); const map = await p.locator("[data-journey]").boundingBox();
  ok(`${w}px panel inside map, at most 62% high`, box.x >= map.x && box.x + box.width <= map.x + map.width + 1 && box.height < map.height * 0.62, `${Math.round(box.height)}/${Math.round(map.height)}`);
  const small = await p.getByRole("region", { name: /food trail/ }).locator("button").evaluateAll((els) => els.filter((e) => e.offsetParent && (e.getBoundingClientRect().height < 44 || e.getBoundingClientRect().width < 36)).length);
  const credit = p.getByRole("region", { name: /food trail/ }).getByRole("link", { name: "OpenStreetMap contributors" }); await p.evaluate(() => window.scrollBy(0, 170)); await p.waitForTimeout(400);
  ok(`${w}x${h} credit and whole-trail links can be tapped after a short scroll`, await p.getByRole("region", { name: /food trail/ }).locator("p a").evaluateAll((els) => els.every((e) => { const b = e.getClientRects()[0]; const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return e === t || e.contains(t); }))); await p.shot("credit"); void credit;
  ok(`${w}px touch targets`, small === 0);
});
await Promise.all([
  width(320, 640), width(390, 844), width(375, 667),
  go("desk", DESK, false, async (p, c) => {
    const ext = new Set(); p.on("request", (r) => ext.add(new globalThis.URL(r.url()).host));
    await openMap(p, false); ok("desktop overflow", (await overflow(p)) <= 0);
    ok("pins count text", await p.getByText("65 of 146 places pinned").isVisible());
    await btn(p, /Da Nang food trail/).click(); await p.getByText(/Stop 1 of 5/).waitFor({ timeout: 30000 });
    await btn(p, "Pause").click(); await p.waitForTimeout(7000); ok("pause holds at stop 1", await p.getByText(/Stop 1 of 5/).isVisible());
    ok("list card follows the stop", await p.locator("#food-dn-bun-cha-ca-hon").evaluate((e) => e.className.includes("shadow-")));
    await btn(p, "Next stop").click(); await p.getByText(/Stop 2 of 5/).waitFor(); await btn(p, "Previous stop").click(); await p.getByText(/Stop 1 of 5/).waitFor(); ok("next and previous", true);
    await btn(p, /Go to stop 4/).click(); await p.getByText(/Stop 4 of 5/).waitFor(); await p.waitForTimeout(3500); await p.shot("stop4");
    ok("choose a stop, hours shown", await p.getByText(/6:00 to 13:00/).first().isVisible());
    const dir = await p.getByRole("region", { name: /food trail/ }).getByRole("link", { name: "Directions" }).getAttribute("href"); ok("directions to the verified pin", /destination=16\.06\d+,108\.22\d+/.test(dir), dir);
    const all = await p.getByRole("link", { name: "Whole trail in Google Maps" }).getAttribute("href"); ok("whole trail link", /travelmode=walking/.test(all) && decodeURIComponent(all).split("|").length === 3);
    await btn(p, "Play").click(); await p.getByText(/^To stop 5/).waitFor({ timeout: 15000 }); await p.waitForTimeout(2500);
    await btn(p, "Pause").click(); const t1 = await p.evaluate(() => document.querySelector('[aria-label="Stops"]').innerHTML); await p.waitForTimeout(1500); const t2 = await p.evaluate(() => document.querySelector('[aria-label="Stops"]').innerHTML); ok("pause mid-walk freezes", t1 === t2); await p.shot("midwalk");
    await btn(p, "Play").click(); await p.waitForTimeout(600);
    const m = await p.locator("[data-journey]").boundingBox(); await p.mouse.move(m.x + 250, m.y + 250); await p.mouse.down(); await p.mouse.move(m.x + 330, m.y + 300, { steps: 6 }); await p.mouse.up(); ok("dragging the map pauses", await btn(p, "Play").isVisible());
    await btn(p, "Play").click(); await p.getByText(/Stop 5 of 5/).waitFor({ timeout: 40000 }); ok("trail ends, replay offered", await btn(p, "Play again").isVisible()); await p.waitForTimeout(3000); await p.shot("end");
    await btn(p, "2D").click(); await p.waitForTimeout(2500); ok("2D closes the trail", !(await p.getByRole("region", { name: /food trail/ }).count())); await p.shot("back-2d");
    await btn(p, "3D").click(); await p.waitForTimeout(3000); const before = await p.locator("#food-finder").boundingBox();
    await p.locator("[data-food-pin]").nth(3).dispatchEvent("click"); await p.waitForTimeout(3500); await p.shot("pin-3d"); ok("pin picks the list card", (await p.locator("li[id^=food-][class*='shadow-']").count()) === 1);
    await btn(p, "Hoi An").click(); await p.waitForTimeout(1500); ok("city filter: one trail", (await btn(p, /food trail/).count()) === 1);
    ok("place without a pin opens Maps by address", /maps\/search/.test(await p.locator("a", { hasText: "Open in Maps" }).first().getAttribute("href")));
    await p.getByRole("button", { name: /^Save / }).first().click(); ok("saved list still works", await p.getByText("1 saved").isVisible());
    log.push("INFO hosts called: " + [...ext].sort().join(", "));
  }),
  go("reduced", { ...PHONE, reducedMotion: "reduce" }, true, async (p) => { await openMap(p, true); await btn(p, /Da Nang food trail/).click(); await p.getByText(/Stop 1 of 5/).waitFor(); await p.waitForTimeout(800); ok("reduced motion: stays flat", await btn(p, "2D").getAttribute("aria-pressed") === "true"); await p.getByText(/Stop 2 of 5/).waitFor({ timeout: 9000 }); ok("reduced motion: steps without flights", true); await p.shot("stop2"); }),
  go("notiles", DESK, false, async (p) => { await p.route(/openfreemap/, (r) => r.abort()); await p.goto(URL); await p.evaluate(() => document.getElementById("food-finder").scrollIntoView()); await p.getByText("The map could not load here").waitFor({ timeout: 20000 }); ok("no tiles: list and message", true); }),
  go("losttiles", DESK, false, async (p) => { let n = 0; await p.route(/openfreemap.*\.pbf|openfreemap.*sprite/, (r) => (++n % 4 === 1 ? r.fulfill({ status: 500, body: "" }) : r.continue())); await openMap(p, false); ok("a few lost tiles and icons: map still opens", await btn(p, "3D").isVisible(), `${n} requests, every 4th failed`); }),
  go("offscreen", PHONE, true, async (p) => { let n = 0; p.on("request", (r) => /openfreemap/.test(r.url()) && n++); await p.goto(URL, { waitUntil: "load" }); await p.waitForTimeout(3000); ok("phone list view loads no map", n === 0, `${n} map requests`); }),
]);
await b.close();
const nb = await launch(false); await go("nowebgl", DESK, false, async (p) => { await p.goto(URL); await p.evaluate(() => document.getElementById("food-finder").scrollIntoView()); await p.getByText("The map could not load here").waitFor({ timeout: 20000 }); ok("no WebGL: list and message", true); }, nb); await nb.close();
console.log(log.join("\n"));
