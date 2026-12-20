/**
 * Real GoVietStay photos for the German market (/de).
 *
 * Rules enforced here — see docs/market-hub/image-uniqueness-standard.md:
 *  1. One page, one hero. No hero is reused by a second German page.
 *  2. Look-alikes count. Only ONE file of each shot is referenced anywhere in this map
 *     (e.g. /taiwan/hai-van-pass.webp is the same photo as /tour/haivan.jpg and /og/hai-van.jpg,
 *     so the other two are not used at all; the same holds for the Huế train, the Huế citadel,
 *     the Hội An lantern boats, the Mỹ Khê aerial, the leaning-palm sunset and the island cove).
 *  3. No identifiable guests. Every photo below is scenery or an operations shot; the only
 *     portrait is the founder's own, which GoVietStay already publishes on /ru, /it and /kz.
 *  4. SEO freeze. og:image / twitter:image of the 13 indexed German URLs stay the brand logo
 *     (defined in each page's own `metadata`); nothing here touches social previews.
 *
 * Keys are the registry paths of app/de/seo.ts ("" is the /de hub).
 */

export type GermanVisual = {
  /** Page hero. Unique per German URL. */
  hero: string;
  /** Short German alt text. Never names a nationality. */
  alt: string;
  /** Caption under the hero figure. */
  caption: string;
  /** Region bucket, used to pick a gallery pool. */
  area: "zentral" | "phuquoc";
};

const PQ = "/tour/phuquoc/";

const VISUALS: Record<string, GermanVisual> = {
  "": {
    hero: "/taiwan/hai-van-pass.webp",
    alt: "Serpentinen des Hải-Vân-Passes zwischen Đà Nẵng und Huế von oben",
    caption: "Hải-Vân-Pass zwischen Đà Nẵng und Huế · Foto: GoVietStay",
    area: "zentral",
  },
  "zentralvietnam-private-touren": {
    hero: "/taiwan/hue-train-coast.webp",
    alt: "Zug auf dem Küstenviadukt zwischen Đà Nẵng und Huế",
    caption: "Die Küstenstrecke Đà Nẵng–Huế · Foto: GoVietStay",
    area: "zentral",
  },
  "zentralvietnam-reiseplan": {
    hero: "/tour/omakase.jpg",
    alt: "Halbinsel Sơn Trà mit der Linh-Ứng-Pagode über der Bucht von Đà Nẵng",
    caption: "Sơn Trà über Đà Nẵng · Foto: GoVietStay",
    area: "zentral",
  },
  "da-nang": {
    hero: "/og/da-nang.jpg",
    alt: "Küste von Đà Nẵng mit türkisem Wasser und vorgelagerter Halbinsel",
    caption: "Die Küste von Đà Nẵng · Foto: GoVietStay",
    area: "zentral",
  },
  "da-nang-regenzeit": {
    hero: "/tour/marble.jpg",
    alt: "Buddha-Figur in einer Höhle der Marmorberge bei Đà Nẵng",
    caption: "Höhle in den Marmorbergen — funktioniert auch bei Regen · Foto: GoVietStay",
    area: "zentral",
  },
  "hoi-an": {
    hero: "/og/hoi-an.jpg",
    alt: "Altstadt von Hội An am Fluss in der Abenddämmerung",
    caption: "Hội An am Thu-Bồn-Fluss · Foto: GoVietStay",
    area: "zentral",
  },
  hue: {
    hero: "/taiwan/hue-imperial-city.webp",
    alt: "Ngọ-Môn-Tor der Kaiserstadt Huế im Abendlicht",
    caption: "Ngọ Môn, Kaiserstadt Huế · Foto: GoVietStay",
    area: "zentral",
  },
  "phu-quoc": {
    hero: "/og/phu-quoc-islands.jpg",
    alt: "Vorgelagerte Inseln im Süden von Phú Quốc mit klarem Wasser",
    caption: "Die Inseln vor dem Süden von Phú Quốc · Foto: GoVietStay",
    area: "phuquoc",
  },
  "phu-quoc/beste-reisezeit": {
    hero: "/taiwan/phu-quoc-palm-sunset.webp",
    alt: "Schräg stehende Palmen an einem Strand auf Phú Quốc bei Sonnenuntergang",
    caption: "Abend in der trockeneren Saison · Foto: GoVietStay",
    area: "phuquoc",
  },
  "phu-quoc/3-oder-4-inseln": {
    hero: PQ + "tour-05-3.jpg",
    alt: "Seilbahngondel nach Hòn Thơm über dem Meer südlich von Phú Quốc",
    caption: "Die Seilbahn nach Hòn Thơm · Foto: GoVietStay",
    area: "phuquoc",
  },
  "phu-quoc/mit-kindern": {
    hero: PQ + "tour-06-3.jpg",
    alt: "Wasserpark auf Phú Quốc mit Rutschen und Becken",
    caption: "Wasserpark auf Phú Quốc · Foto: GoVietStay",
    area: "phuquoc",
  },
  "phu-quoc/individuelle-ausfluege": {
    hero: PQ + "partner-2026/pq-08.jpg",
    alt: "Segelkatamaran im flachen Wasser vor Phú Quốc",
    caption: "Privater Segeltörn vor Phú Quốc · Foto: GoVietStay",
    area: "phuquoc",
  },
  "phu-quoc/wo-uebernachten": {
    hero: "/taiwan/phu-quoc-beach.webp",
    alt: "Bucht auf Phú Quốc mit Palmen, Felsen und ruhigem Wasser",
    caption: "Eine der ruhigeren Buchten der Insel · Foto: GoVietStay",
    area: "phuquoc",
  },
};

export function getGermanVisual(path: string): GermanVisual {
  const v = VISUALS[path];
  if (!v) throw new Error(`German visuals: unknown registry path "${path}"`);
  return v;
}

export const germanVisualPaths = Object.keys(VISUALS);

/**
 * Gallery pools: real, non-identifying GoVietStay photos that are NOT used as a hero.
 * A page fills its gallery from its pool and drops anything already on the page
 * (own hero, related-card heroes), so no photo is ever shown twice on one page.
 */
export const germanGalleryPool: { zentral: string[]; phuquoc: string[] } = {
  zentral: [
    "/og/da-nang-dragon-bridge.jpg",
    "/og/hoi-an-lanterns.jpg",
    "/tour/coconut.jpg",
    "/tour/food.jpg",
    "/tour/cruise.jpg",
    "/tour/bana.jpg",
    "/tour/hoianmemories.jpg",
  ],
  phuquoc: [
    PQ + "tour-01-1.jpg",
    PQ + "tour-01-3.jpg",
    PQ + "tour-04-2.jpg",
    PQ + "tour-07-2.jpg",
    PQ + "tour-10-1.jpg",
    PQ + "tour-10-3.jpg",
    PQ + "partner-2026/pq-01.jpg",
    PQ + "partner-2026/pq-10.webp",
    PQ + "partner-2026/pq-11.jpg",
    PQ + "partner-2026/pq-14.jpg",
    PQ + "johns/trip3-snorkeling.jpg",
  ],
};

/** German alt text per gallery file. No nationality, no invented detail. */
export const germanGalleryAlt: Record<string, string> = {
  "/og/da-nang-dragon-bridge.jpg": "Drachenbrücke über dem Hàn-Fluss in Đà Nẵng am Abend",
  "/og/hoi-an-lanterns.jpg": "Laternenboote auf dem Fluss in Hội An zur blauen Stunde",
  "/tour/coconut.jpg": "Eingang zum Kokospalmenwald Cẩm Thanh bei Hội An",
  "/tour/food.jpg": "Mì Quảng, das typische Nudelgericht aus Zentralvietnam",
  "/tour/cruise.jpg": "Katamaran vor der Küste von Đà Nẵng",
  "/tour/bana.jpg": "Goldene Brücke in den Bà Nà Hills",
  "/tour/hoianmemories.jpg": "Bühnenbild der Abendshow „Ký ức Hội An“",
  [PQ + "tour-01-1.jpg"]: "Leuchtturm im Süden von Phú Quốc",
  [PQ + "tour-01-3.jpg"]: "Strandabschnitt auf Phú Quốc mit Palmen und Felsen",
  [PQ + "tour-04-2.jpg"]: "Abendshow mit Feuerwerk und Wasserfontänen auf Phú Quốc",
  [PQ + "tour-07-2.jpg"]: "Sunset Town im Süden von Phú Quốc von oben",
  [PQ + "tour-10-1.jpg"]: "Kanal mit Häuserzeile in Sunset Town, Phú Quốc",
  [PQ + "tour-10-3.jpg"]: "Überdachte Freizeitwelt auf Phú Quốc",
  [PQ + "partner-2026/pq-01.jpg"]: "Schnorchelgebiet über Korallen vor Phú Quốc aus der Luft",
  [PQ + "partner-2026/pq-10.webp"]: "Stand-up-Paddeln im flachen Wasser vor Phú Quốc",
  [PQ + "partner-2026/pq-11.jpg"]: "Ausflugsyacht vor einer Insel bei Phú Quốc",
  [PQ + "partner-2026/pq-14.jpg"]: "Ausflugsboot vor einer bewaldeten Insel bei Phú Quốc",
  [PQ + "johns/trip3-snorkeling.jpg"]: "Boot über dem Riff vor einer Insel südlich von Phú Quốc",
};

/** Photos used only on the /de hub (destination chooser, photo strip, support, final CTA). */
export const germanHubVisuals = {
  destinations: {
    zentral: { src: "/og/da-nang-dragon-bridge.jpg", alt: germanGalleryAlt["/og/da-nang-dragon-bridge.jpg"] },
    phuquoc: { src: PQ + "tour-02-2.jpg", alt: "Langer heller Strand auf Phú Quốc aus der Luft" },
    hoianHue: { src: "/og/hoi-an-lanterns.jpg", alt: germanGalleryAlt["/og/hoi-an-lanterns.jpg"] },
  },
  strip: [
    { src: "/tour/coconut.jpg", alt: germanGalleryAlt["/tour/coconut.jpg"] },
    { src: "/tour/food.jpg", alt: germanGalleryAlt["/tour/food.jpg"] },
    { src: "/og/ba-na-hills.jpg", alt: "Die steinernen Hände der Goldenen Brücke in den Bà Nà Hills" },
    { src: "/tour/hoianmemories.jpg", alt: germanGalleryAlt["/tour/hoianmemories.jpg"] },
    { src: PQ + "partner-2026/pq-01.jpg", alt: germanGalleryAlt[PQ + "partner-2026/pq-01.jpg"] },
    { src: PQ + "tour-10-3.jpg", alt: germanGalleryAlt[PQ + "tour-10-3.jpg"] },
  ],
  support: {
    src: "/tour/cruise.jpg",
    alt: germanGalleryAlt["/tour/cruise.jpg"],
    width: 1200,
    height: 900,
  },
  founder: { src: "/social/founder.webp", alt: "David Tran, Gründer von GoVietStay", width: 520, height: 960 },
  final: { src: PQ + "tour-10-1.jpg", alt: germanGalleryAlt[PQ + "tour-10-1.jpg"] },
};
