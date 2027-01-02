// Downloads OpenStreetMap data (© OpenStreetMap contributors, ODbL 1.0) through the public Overpass API.
import { mkdirSync, writeFileSync } from "node:fs";
const out = process.argv[2] ?? "out";
mkdirSync(out, { recursive: true });
const HOSTS = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
// south,west,north,east
const AREA = "15.78,107.98,16.17,108.42";
const ROADS = { "da-nang": "16.030,108.195,16.095,108.262", "hoi-an": "15.865,108.310,15.895,108.350" };
async function ask(name, q) {
  for (let round = 0; round < 3; round++)
    for (const h of HOSTS) {
      try {
        const r = await fetch(h, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": "food-map-data-script/1.0" }, body: "data=" + encodeURIComponent(q), signal: AbortSignal.timeout(100000) });
        if (!r.ok) { console.log(name, h, r.status); continue; }
        const j = await r.json();
        if (j.remark) { console.log(name, h, j.remark); continue; }
        writeFileSync(`${out}/${name}.json`, JSON.stringify(j));
        console.log(name, h, j.elements.length, "elements, OSM data of", j.osm3s?.timestamp_osm_base);
        return;
      } catch (e) { console.log(name, h, String(e)); }
      await new Promise((s) => setTimeout(s, 5000));
    }
  throw new Error("no answer for " + name);
}
await ask("poi", `[out:json][timeout:90];(nwr["amenity"~"^(restaurant|cafe|fast_food|bar|pub|food_court|marketplace|ice_cream)$"]["name"](${AREA});nwr["shop"]["name"](${AREA});nwr["tourism"~"hotel"]["name"](${AREA}););out center tags;`);
await ask("addr", `[out:json][timeout:90];nwr["addr:housenumber"]["addr:street"](${AREA});out center tags;`);
for (const [c, b] of Object.entries(ROADS)) await ask("roads-" + c, `[out:json][timeout:90];way["highway"](${b});out geom tags;`);
