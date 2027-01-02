/**
 * Builds the verified pins and the two walking trails of /local-food.
 *
 *   npx tsx scripts/food-journey/build-journeys.ts <folder with poi.json, addr.json, roads-*.json>
 *
 * Input: OpenStreetMap data (© OpenStreetMap contributors, ODbL 1.0), downloaded with the Overpass API.
 * Output: lib/localFood/verifiedGeo.ts, lib/localFood/journeys.json, docs/local-food/FOOD-JOURNEY-DATA.md
 *
 * A place gets a pin only when an OpenStreetMap object with its name (or its exact house number) also
 * agrees with the address in finder.ts:
 *   address  = same house number and same street
 *   street   = same name, and the street in our address is the named street next to the object
 *   landmark = same name, inside the hotel named in our address
 * Anything else keeps opening Maps by name and address. Nothing is estimated.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { FOOD_PLACES, distanceKm, normalize } from "../../lib/localFood/finder";
import { STRUCTURED_DATA_GEO as OLD } from "../../lib/localFood/structuredDataGeo";

type El = { type: string; id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags: Record<string, string>; geometry?: { lat: number; lon: number }[] };
type LL = { lat: number; lng: number };
const dir = process.argv[2];
const load = (f: string) => JSON.parse(readFileSync(`${dir}/${f}.json`, "utf8")) as { elements: El[]; osm3s: { timestamp_osm_base: string } };
const poi = load("poi");
const els = new Map<string, El>();
for (const e of [...poi.elements, ...load("addr").elements]) els.set(e.type[0] + e.id, e);
const roads = { "da-nang": load("roads-da-nang").elements, "hoi-an": load("roads-hoi-an").elements };
const osmDate = poi.osm3s.timestamp_osm_base.slice(0, 10);

/** place id -> OpenStreetMap object, chosen by name. The check below decides whether it is used. */
const MATCH: Record<string, string> = {
  "dn-my-quang-hong-van": "n12372824402", "dn-bun-cha-ca-109": "n5484764821", "dn-bun-cha-ca-hon": "n12350543701", "dn-nam-danh-seafood": "n6151186386",
  "dn-cho-con": "w204790989", "ha-cao-lau-thanh": "n7147171785", "ha-com-ga-ba-buoi": "n4120953690", "ha-com-ga-ba-nga": "w565592783",
  "ha-white-rose": "n6114429391", "ha-banh-mi-phuong": "n4279536690", "ha-madam-khanh": "n9938321717", "dn-limoncello": "n10295139993",
  "dn-olivias": "n13288700377", "dn-cucina-luca": "n12850675088", "dn-my-casa": "n4778581323", "dn-luk-lak": "n12433230010", "dn-madame-lan": "n4352309392",
  "dn-bep-cuon": "n12841001961", "dn-be-ni-2": "n12372814701", "dn-my-hanh-seafood": "n12857894331", "dn-be-man": "n4281430501", "dn-moc-quan": "n7064981285",
  "dn-mi-quang-1a": "n4430077491", "dn-mi-quang-co-sau": "n12337003901", "dn-nu-do-kitchen": "n11684513272", "dn-bun-cha-ca-ba-hoa": "n12372824403",
  "dn-bun-bo-ba-roi": "n12372816702", "dn-bun-bo-ba-dieu": "n6147088185", "dn-banh-xeo-co-ba": "n6469566385", "dn-di-hoa": "n14348370922", "dn-phu-hong": "n4931152321",
  "dn-quan-nhan": "n12606953537", "dn-co-chu-nho": "n12372805702", "dn-thia-go": "n10875254005", "dn-shamballa": "n11934061598", "dn-ngoc-chi": "n13288511161",
  "dn-rang": "n12361006001", "dn-indian-aroma": "n12369648101", "dn-himalaya": "n4965284322", "dn-maharaja": "n12828171064", "dn-patakka": "n12843891485",
  "dn-maazi": "n13917253901", "dn-yalla-halal": "n13286322242", "dn-amaya-cafe": "n14489259101", "dn-lazeez": "n11878408547", "dn-benaras": "n12168408876",
  "dn-umi-izakaya": "n12804215601", "dn-korea-bbq-house": "n12830575038", "dn-golden-meat": "w1314684507", "dn-the-galbi": "n6109404588", "dn-crystal-jade": "n13202605155",
  "dn-phi-lu": "n5684863921", "ha-ganesh": "n4352237791", "dn-pizza-4ps": "n11434545361", "dn-torino": "n7253450585", "dn-si-dining": "n13306417601",
  "dn-le-comptoir": "n13009347078", "dn-la-maison-1888": "w1330858333", "ha-good-morning-vietnam": "n4333838495", "ha-luna-dautunno": "n4347046685",
  "ha-mix": "n7082640385", "ha-hill-station": "n5236633921", "dn-burger-bros": "n4352266389", "dn-section-30": "n10902657909", "dn-taco-ngon": "n6297025485",
  "ha-chops": "n11841019755", "dn-roots": "n10749874405", "dn-loving-vegan": "w1208690134", "dn-chickpea": "n12617970402", "dn-sangha": "n12909458932",
  "dn-khong-vegan": "n11521146169", "ha-minh-hien": "n12466871301", "ha-ba-dam": "n6310610390", "ha-chickpea": "n10736260563", "ha-v-vegan": "n11840976337",
  "dn-mi-quang-ba-mua": "n10600872413", "dn-bep-hen": "n10111546117", "dn-noi-cafe": "n6146988786", "dn-danasol": "n12357498701",
};
/** Addresses that write the alley differently: "113/3 X" and "K113/18 X" are "3" and "18" on "Kiệt 113 X". */
const LANDMARK: Record<string, string> = { "dn-la-maison-1888": "w360113559" };

const TRAILS = [
  { id: "da-nang", city: "da-nang" as const, stops: ["dn-bun-cha-ca-hon", "dn-noi-cafe", "dn-phu-hong", "dn-my-quang-hong-van", "dn-cho-con"] },
  { id: "hoi-an", city: "hoi-an" as const, stops: ["ha-white-rose", "ha-cao-lau-thanh", "ha-madam-khanh", "ha-com-ga-ba-buoi", "ha-banh-mi-phuong"] },
];

const pos = (e: El): LL => ({ lat: e.lat ?? e.center!.lat, lng: e.lon ?? e.center!.lon });
const street = (s: string) => normalize(s).replace(/^duong\s+/, "").replace(/[^a-z0-9 ]/g, "").trim();
const M_LAT = 110574;
const mLng = (lat: number) => Math.cos((lat * Math.PI) / 180) * 111320;
const metres = (a: LL, b: LL) => Math.hypot((b.lng - a.lng) * mLng(a.lat), (b.lat - a.lat) * M_LAT);

/** Closest point on a segment, in metres from p. */
function project(p: LL, a: LL, b: LL) {
  const k = mLng(p.lat);
  const ax = (a.lng - p.lng) * k, ay = (a.lat - p.lat) * M_LAT, dx = (b.lng - a.lng) * k, dy = (b.lat - a.lat) * M_LAT;
  const l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l)) : 0;
  return { t, d: Math.hypot(ax + t * dx, ay + t * dy), at: { lat: a.lat + t * (b.lat - a.lat), lng: a.lng + t * (b.lng - a.lng) } };
}
const line = (w: El): LL[] => (w.geometry ?? []).map((g) => ({ lat: g.lat, lng: g.lon }));

function nearestStreets(p: LL, city: "da-nang" | "hoi-an") {
  const m = new Map<string, number>();
  for (const w of roads[city]) {
    if (!w.tags.name) continue;
    const g = line(w);
    for (let i = 1; i < g.length; i++) {
      const { d } = project(p, g[i - 1], g[i]);
      if (d < (m.get(w.tags.name) ?? 100)) m.set(w.tags.name, d);
    }
  }
  return [...m].sort((a, b) => a[1] - b[1]);
}

// ---------- 1. pins ----------
type Row = { id: string; osm: string; geo: LL; check: "address" | "street" | "landmark"; why: string };
const pins: Row[] = [];
const rejected: string[] = [];
for (const p of FOOD_PLACES) {
  const ref = MATCH[p.id];
  if (!ref) continue;
  const e = els.get(ref);
  if (!e) throw new Error(`${p.id}: ${ref} is not in the data`);
  const geo = pos(e);
  const round = { lat: +geo.lat.toFixed(6), lng: +geo.lng.toFixed(6) };
  const add = (check: Row["check"], why: string) => pins.push({ id: p.id, osm: ref, geo: round, check, why });
  if (LANDMARK[p.id]) {
    const h = els.get(LANDMARK[p.id])!;
    const d = metres(geo, pos(h));
    if (d < 250) add("landmark", `${Math.round(d)} m from the centre of ${h.tags.name}`);
    else rejected.push(`${p.name}: too far from its hotel`);
    continue;
  }
  const first = p.address.split(",")[0];
  const m = first.match(/^([\w/–-]*\d[\w/–-]*)\s+(.+)$/);
  let no = (m?.[1] ?? "").toLowerCase().replace("–", "-").replace(/^0/, "");
  let st = street(m?.[2] ?? first);
  const hn = (e.tags["addr:housenumber"] ?? "").toLowerCase();
  const hs = street(e.tags["addr:street"] ?? "");
  const alley = no.match(/^k?(\d+)\/(\d+)$/);
  if (alley && hs === `kiet ${alley[1]} ${st}`) { no = alley[2]; st = hs; }
  if (hn && hn === no && hs === st) { add("address", `OSM address ${e.tags["addr:housenumber"]} ${e.tags["addr:street"]}`); continue; }
  const sameBlock = hn.split("/")[0] === no.split("/")[0];
  if (hn && no && hs === st && !sameBlock) { rejected.push(`${p.name}: OSM says number ${hn}, our address says ${no}`); continue; }
  const near = nearestStreets(geo, p.city);
  const hit = near.find((x) => street(x[0]) === st);
  const rankOk = hit && (near[0] === hit || hit[1] <= 40);
  if (hit && rankOk && hit[1] <= 60 && e.tags.name) add("street", `"${e.tags.name}", ${Math.round(hit[1])} m from ${hit[0]}`);
  else if (hit && sameBlock && hs === st && hn) add("street", `"${e.tags.name}", OSM address ${hn} ${e.tags["addr:street"]}`);
  else rejected.push(`${p.name}: "${e.tags.name}" in OSM is not on ${first}`);
}
const geoOf = Object.fromEntries(pins.map((r) => [r.id, r.geo]));

// ---------- 2. trails: shortest walk on OpenStreetMap ways ----------
const NO_WALK = /^(motorway|motorway_link|trunk|trunk_link|construction|proposed|raceway|bus_guideway|corridor|elevator)$/;
const walkable = (t: Record<string, string>) => !NO_WALK.test(t.highway) && !/^(no|private)$/.test(t.foot ?? "") && (!/^(no|private)$/.test(t.access ?? "") || /^(yes|designated|permissive)$/.test(t.foot ?? ""));
const keyOf = (p: LL) => `${p.lat.toFixed(7)},${p.lng.toFixed(7)}`;

function makeGraph(ways: El[]) {
  const at = new Map<string, LL>();
  const adj = new Map<string, { to: string; m: number; name: string }[]>();
  const segs: { a: LL; b: LL; name: string }[] = [];
  const link = (a: LL, b: LL, name: string) => {
    const ka = keyOf(a), kb = keyOf(b), d = metres(a, b);
    at.set(ka, a); at.set(kb, b);
    if (!adj.has(ka)) adj.set(ka, []);
    if (!adj.has(kb)) adj.set(kb, []);
    adj.get(ka)!.push({ to: kb, m: d, name });
    adj.get(kb)!.push({ to: ka, m: d, name });
  };
  for (const w of ways) {
    if (!walkable(w.tags)) continue;
    const g = line(w);
    for (let i = 1; i < g.length; i++) { link(g[i - 1], g[i], w.tags.name ?? ""); segs.push({ a: g[i - 1], b: g[i], name: w.tags.name ?? "" }); }
  }
  return { at, adj, segs, link };
}

function shortest(g: ReturnType<typeof makeGraph>, from: string, to: string) {
  const dist = new Map([[from, 0]]), prev = new Map<string, { k: string; name: string }>(), done = new Set<string>();
  const heap: [number, string][] = [[0, from]];
  while (heap.length) {
    heap.sort((a, b) => b[0] - a[0]);
    const [d, k] = heap.pop()!;
    if (done.has(k)) continue;
    done.add(k);
    if (k === to) break;
    for (const e of g.adj.get(k) ?? []) {
      const nd = d + e.m;
      if (nd < (dist.get(e.to) ?? Infinity)) { dist.set(e.to, nd); prev.set(e.to, { k, name: e.name }); heap.push([nd, e.to]); }
    }
  }
  if (!dist.has(to)) throw new Error("no walking connection");
  const path = [to], names: string[] = [];
  for (let k = to; k !== from; k = prev.get(k)!.k) { path.unshift(prev.get(k)!.k); names.unshift(prev.get(k)!.name); }
  return { points: path.map((k) => g.at.get(k)!), names, m: dist.get(to)! };
}

const trails = TRAILS.map((t) => {
  const g = makeGraph(roads[t.city]);
  const snapped = t.stops.map((id) => {
    const p = geoOf[id];
    if (!p) throw new Error(`${id} has no verified pin`);
    const best = g.segs.map((s) => ({ s, ...project(p, s.a, s.b) })).sort((a, b) => a.d - b.d)[0];
    if (best.d > (MATCH[id][0] === "w" ? 60 : 30)) throw new Error(`${id} is ${Math.round(best.d)} m from a street`);
    g.link(best.s.a, best.at, best.s.name);
    g.link(best.at, best.s.b, best.s.name);
    return { id, at: best.at, gap: best.d };
  });
  const coords: [number, number][] = [];
  const stopIndex = [0];
  const legs: { m: number; via: string[] }[] = [];
  for (let i = 1; i < snapped.length; i++) {
    const r = shortest(g, keyOf(snapped[i - 1].at), keyOf(snapped[i].at));
    const pts = r.points.map((p) => [+p.lng.toFixed(6), +p.lat.toFixed(6)] as [number, number]).filter((c, j, a) => !j || c[0] !== a[j - 1][0] || c[1] !== a[j - 1][1]);
    coords.push(...(coords.length ? pts.slice(1) : pts));
    stopIndex.push(coords.length - 1);
    const by = new Map<string, number>();
    r.names.forEach((n, j) => n && by.set(n, (by.get(n) ?? 0) + metres(r.points[j], r.points[j + 1])));
    legs.push({ m: Math.round(r.m), via: [...by].filter((x) => x[1] >= 40).sort((a, b) => b[1] - a[1]).slice(0, 2).map((x) => x[0].replace(/^Đường /, "")) });
  }
  console.log(t.id, legs, coords.length, "points", snapped.map((x) => `${x.id} ${x.gap.toFixed(0)}m`));
  return { id: t.id, city: t.city, stops: t.stops, stopIndex, legs, coords };
});

// ---------- 3. files ----------
writeFileSync("lib/localFood/journeys.json", JSON.stringify({ source: "OpenStreetMap contributors, ODbL 1.0", osmDate, trails }) + "\n");
writeFileSync(
  "lib/localFood/verifiedGeo.ts",
  `/**\n * Verified map pins. Generated by scripts/food-journey/build-journeys.ts from OpenStreetMap (${osmDate}).\n * © OpenStreetMap contributors, ODbL 1.0. Evidence per place: docs/local-food/FOOD-JOURNEY-DATA.md.\n * Do not edit by hand and never add an estimated position.\n */\nexport const VERIFIED_GEO: Record<string, { lat: number; lng: number }> = {\n${pins.map((r) => `  "${r.id}": { lat: ${r.geo.lat}, lng: ${r.geo.lng} },`).join("\n")}\n};\n`,
);
const nameOf = Object.fromEntries(FOOD_PLACES.map((p) => [p.id, p]));
const url = (o: string) => `https://www.openstreetmap.org/${o[0] === "n" ? "node" : o[0] === "w" ? "way" : "relation"}/${o.slice(1)}`;
mkdirSync("docs/local-food", { recursive: true });
writeFileSync(
  "docs/local-food/FOOD-JOURNEY-DATA.md",
  `# Food Journey 3D: where pins and routes come from\n\nOpenStreetMap data of ${osmDate}, © OpenStreetMap contributors, ODbL 1.0. Rebuild: \`npx tsx scripts/food-journey/build-journeys.ts <data folder>\`. Raw data: branch \`claude/food-journey-osm-data\`, folder \`osm-data\`.\n\n## Pins: ${pins.length} of ${FOOD_PLACES.length} places\n\n- address (${pins.filter((r) => r.check === "address").length}): same house number and street as our address\n- street (${pins.filter((r) => r.check === "street").length}): same name, on the street in our address\n- landmark (${pins.filter((r) => r.check === "landmark").length}): same name, inside the hotel in our address\n\n| Place | Our address | Check | Evidence | OSM | Moved from the live pin |\n|---|---|---|---|---|---|\n${pins.map((r) => `| ${nameOf[r.id].name} | ${nameOf[r.id].address} | ${r.check} | ${r.why} | [${r.osm}](${url(r.osm)}) | ${OLD[r.id] ? Math.round(distanceKm(OLD[r.id], r.geo) * 1000) + " m" : ""} |`).join("\n")}\n\n### Live pins removed, no agreeing source yet\n\n${Object.keys(OLD).filter((id) => !geoOf[id]).map((id) => `- ${nameOf[id].name}, ${nameOf[id].address}`).join("\n")}\n\n### Found in OSM but not used\n\n${rejected.map((r) => `- ${r}`).join("\n")}\n\n## Trails\n\nShortest walk between the stops on OpenStreetMap streets, alleys and footpaths (ways closed to walkers are left out). Not checked on foot.\n\n${trails.map((t) => `### ${t.id}: ${(t.legs.reduce((s, l) => s + l.m, 0) / 1000).toFixed(1)} km\n\n${t.stops.map((id, i) => `${i + 1}. ${nameOf[id].name}${i < t.legs.length ? `, then ${t.legs[i].m} m via ${t.legs[i].via.join(", ") || "the same alley"}` : ""}`).join("\n")}`).join("\n\n")}\n`,
);
console.log({ pins: pins.length, rejected });
