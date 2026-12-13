import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import type {
  Destination,
  DestinationId,
  Geo,
  PlacePoint,
  Category,
  DiscoveryFeedV1,
} from "../lib/discovery/types";
import { checkGeo, status, community } from "../lib/discovery/validate";
import destinationsRaw from "../data/discovery/destinations.json";
import extra from "../data/discovery/points/places.json";
import locations from "../data/discovery/points/locations.json";
import reviewed from "../data/discovery/signals/reviewed.json";
import { MAP_POINTS } from "../lib/russia/map-points";
import { ENTRIES } from "../lib/russia/knowledge";
import { PRODUCTS } from "../lib/russia/discovery";
import { resolveProductId, getProduct } from "../lib/products";
const now = new Date().toISOString(),
  today = now.slice(0, 10),
  checked = "2026-12-12";
const destinations = destinationsRaw as Destination[];
const cities = {
  danang: "da-nang",
  hoian: "hoi-an",
  hue: "hue",
  phuquoc: "phu-quoc",
  nhatrang: "nha-trang",
  saigon: "saigon",
} as const;
const icao: Record<string, string> = {
  dad: "VVDN",
  hui: "VVPB",
  pqc: "VVPQ",
  cxr: "VVCR",
  sgn: "VVTS",
  han: "VVNB",
};
const origin = "https://www.govietstay.com";
const emergency =
  "https://www.gov.uk/foreign-travel-advice/vietnam/getting-help";
const ids = new Set<string>(),
  points: PlacePoint[] = [];
const byId = new Map(destinations.map((d) => [d.id, d]));
assert.equal(byId.size, 15);
assert.equal(destinations.length, 15);
for (const d of destinations) {
  checkGeo(d.centre, today);
  assert(!d.parent || byId.has(d.parent));
  assert.equal(
    Object.keys(d).some((k) =>
      /price|supplier|signal|net|commission|private/i.test(k),
    ),
    false,
  );
  if (d.centre) {
    const [w, s, e, n] = d.bounds!;
    assert(
      w < d.centre.lon &&
        d.centre.lon < e &&
        s < d.centre.lat &&
        d.centre.lat < n &&
        e - w < 1 &&
        n - s < 1,
    );
  }
}
const productIds = Object.fromEntries(
  PRODUCTS.map((p) => {
    const id = resolveProductId(p.id);
    assert(id && getProduct(id)?.status === "active", p.id);
    return [p.id, id];
  }),
);
function add(
  destination: DestinationId,
  slug: string,
  category: Category,
  title: string,
  query: string,
  note: string,
  url: string,
  geo: Geo | null,
) {
  const id = destination + "." + slug,
    port = category === "cruise-port",
    help = category === "emergency",
    beach = category === "beach",
    transport = category === "transport-hub",
    isIndoorMuseum = slug === "cham-museum";
  assert(
    byId.has(destination) &&
      !ids.has(id) &&
      /^[a-z0-9-]+$/.test(slug) &&
      title &&
      note &&
      (query || help),
  );
  ids.add(id);
  checkGeo(geo, today);
  const source = new URL(url, origin);
  assert(
    source.protocol === "https:" &&
      /^(?:[a-z]+\.govietstay\.com|www\.gov\.uk|ourairports\.com|halongport\.vn|vietnam\.travel)$/.test(
        source.hostname,
      ),
  );
  const own = source.hostname.endsWith(".govietstay.com");
  const p: PlacePoint = {
    id,
    destination,
    slug,
    area: slug === "phuoc-an" ? "Đồng Nai" : null,
    category,
    subcategory: null,
    needs: help
      ? ["help-now"]
      : port
        ? ["cruise-day", "arrival"]
        : transport
          ? ["arrival"]
          : beach
            ? ["relax", "independent"]
            : isIndoorMuseum
              ? ["rainy-day", "explore", "independent"]
              : ["explore", "independent"],
    bestFor: port ? ["cruise-guests"] : [],
    title: { ru: title },
    summary: { ru: note },
    aliases: query ? [query] : [],
    whyVisit: {},
    practical: {},
    rainyDay: isIndoorMuseum ? "yes" : "unknown",
    familyFriendly: "unknown",
    timeNeeded: null,
    nearbyTransport: [],
    supportLevel: help ? "info-only" : "advice",
    emergencyRelevance: help ? "critical" : "none",
    geo,
    mapQuery: query ? { text: query, near: destination } : null,
    officialUrl: own || icao[slug] ? null : source.href,
    relatedArticles: ENTRIES.filter(
      (a) => new URL(a.href, origin).href === source.href,
    ).map((a) => a.id),
    relatedProducts:
      slug === "banahills"
        ? [productIds["ba-na-hills"]]
        : slug === "cham"
          ? [productIds["cham-island"]]
          : [],
    verification: {
      status: port || (!geo && !help) ? "partially-verified" : "verified",
      verifiedAt: checked,
      verifiedBy: "chatgpt-research",
      reviewDays: help ? 30 : 180,
      sources: [
        {
          label: own ? "GoVietStay" : source.hostname,
          url: source.href,
          kind: own ? "govietstay-page" : icao[slug] ? "dataset" : "official",
          checkedAt: checked,
        },
      ],
    },
    locales: { ru: "reviewed" },
    priorityOrder: points.length + 1,
    featured: !!geo,
    updatedAt: checked,
  };
  p.verification.status = status(p, today);
  if (p.verification.status === "stale") console.warn("Review", id);
  points.push(p);
}
function airport(slug: string, coords: { lat: number; lon: number }): Geo {
  return {
    ...coords,
    source: "ourairports",
    precision: "area",
    ref: icao[slug],
    verifiedAt: checked,
  };
}
for (const p of MAP_POINTS) {
  const dest = p.id === "banahills" ? "ba-na-hills" : cities[p.city];
  add(
    dest,
    p.id,
    p.need === "help"
      ? "emergency"
      : p.coords || p.id === "anthoi"
        ? "transport-hub"
        : p.need === "beach"
          ? "beach"
          : "attraction",
    p.title,
    p.query,
    p.note.replace(" Источник: FCDO, проверено 16.10.2026.", ""),
    p.coords
      ? "https://ourairports.com/airports/" + icao[p.id] + "/"
      : p.need === "help"
        ? emergency
        : p.href!,
    p.coords
      ? airport(p.id, p.coords)
      : ((locations as Record<string, Geo>)[p.id] ??
          (p.id === "banahills" ? byId.get(dest)!.centre : null)),
  );
}
for (const row of extra) {
  assert.equal(row.length, 7);
  const [d, slug, c, title, q, note, url] = row;
  const dest = d as DestinationId;
  add(
    dest,
    slug,
    c as Category,
    title,
    q,
    note,
    url,
    slug === "han"
      ? airport(slug, { lat: 21.221201, lon: 105.806999 })
      : ["lth", "chanmay-port", "phongnha-cave"].includes(slug)
        ? byId.get(dest)!.centre
        : null,
  );
}
for (const d of destinations) {
  assert(points.some((p) => p.destination === d.id));
  for (const id of d.cruise?.portPointIds ?? [])
    assert(
      points.some(
        (p) =>
          p.id === id && p.destination === d.id && p.category === "cruise-port",
      ),
    );
}
const feed: DiscoveryFeedV1 = {
  version: 1,
  generatedAt: now,
  destinations,
  points,
  community: community(reviewed, ids, today),
  attribution: [
    "OurAirports (public domain)",
    "Wikidata P625 (CC0)",
    "https://xaydungchinhsach.chinhphu.vn/danh-sach-ma-vung-dien-thoai-co-dinh-cac-tinh-thanh-pho-truoc-va-du-kien-sau-sap-xep-119250704163722972.htm",
  ],
};
const dir = "public/data/discovery/v1/";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "feed.json", JSON.stringify(feed));
for (const d of destinations)
  writeFileSync(
    dir + d.id + ".json",
    JSON.stringify({
      ...feed,
      destinations: [d],
      points: points.filter((p) => p.destination === d.id),
      community: feed.community.filter((r) => r.pointId.startsWith(d.id + ".")),
    }),
  );
writeFileSync(
  "lib/discovery/registry.generated.ts",
  '// Generated by scripts/build-discovery.ts\nimport type {DiscoveryFeedV1} from "./types"\nexport const feed:DiscoveryFeedV1=' +
    JSON.stringify(feed) +
    "\nexport const productIds:Record<string,string>=" +
    JSON.stringify(productIds) +
    "\n",
);
console.log(
  destinations.length,
  "destinations",
  points.length,
  "points",
  Object.keys(productIds).length,
  "products",
);
