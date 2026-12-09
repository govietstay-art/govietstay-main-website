/**
 * Light (1200x630, under 300 KB) link-preview images in /public/og, picked by
 * the topic of a page. Used for Open Graph / Twitter only, never for on-page
 * images, so shared links show the right place instead of a generic photo.
 */
const TOPICS: Array<[RegExp, string]> = [
  [/visa|виз|签证|簽證|thị thực|vize|визa/i, "/brand/govietstay-official-logo.jpg"],
  [/phu[- ]?quoc|phú quốc|фукуок|富国|富國|푸꾸옥|フーコック|פו קוק|فو كوك|hon[- ]?thom|sunset[- ]?town|an thoi/i, "/og/phu-quoc.jpg"],
  [/ba[- ]?na|bà nà|бана|巴拿|바나|golden[- ]?bridge|金桥|金橋/i, "/og/ba-na-hills.jpg"],
  [/cham[- ]?island|cù lao chàm|чам|占婆|참섬/i, "/og/cham-island.jpg"],
  [/coconut|rừng dừa|кокос|椰林|코코넛/i, "/og/coconut-forest.jpg"],
  [/marble|ngũ hành|мрамор|五行山/i, "/og/marble-mountains.jpg"],
  [/hai[- ]?van|hải vân|хайван|海云|海雲/i, "/og/hai-van.jpg"],
  [/train|tàu|поезд|火车|火車/i, "/og/heritage-train.jpg"],
  [/\bhue\b|huế|хюэ|顺化|順化|후에|フエ/i, "/og/hue.jpg"],
  [/hoi[- ]?an|hội an|хойан|会安|會安|호이안|ホイアン/i, "/og/hoi-an.jpg"],
  [/da[- ]?nang|đà nẵng|дананг|岘港|峴港|다낭|ダナン/i, "/og/da-nang.jpg"],
];

export const DEFAULT_PREVIEW_IMAGE = "/og/hoi-an-lanterns.jpg";

/** Pick a preview image from the page slug first, then its title. */
export function topicPreviewImage(slug: string, title = ""): string {
  for (const text of [slug, title]) {
    for (const [pattern, image] of TOPICS) if (pattern.test(text)) return image;
  }
  return DEFAULT_PREVIEW_IMAGE;
}

/** Absolute URL form, for files that write absolute image URLs. */
export function topicPreviewImageUrl(slug: string, title = ""): string {
  return `https://www.govietstay.com${topicPreviewImage(slug, title)}`;
}

/** Large photos (often 2-3 MB) mapped to their light 1200x630 preview copy. */
const LIGHT_PREVIEW: Record<string, string> = {
  "/hero-hoian-new.png": "/og/hoi-an.jpg",
  "/tour/hoian.jpg": "/og/hoi-an-lanterns.jpg",
  "/tour/coconut.jpg": "/og/coconut-forest.jpg",
  "/tour/phuquoc/tour-05-1.jpg": "/og/phu-quoc.jpg",
  "/phu-quoc/ru-cluster/hero-sunset.png": "/og/phu-quoc-sunset.jpg",
  "/phu-quoc/ru-cluster/hero-islands.png": "/og/phu-quoc-islands.jpg",
  "/tour/cham.jpg": "/og/cham-island.jpg",
  "/tour/marble.jpg": "/og/marble-mountains.jpg",
  "/tour/bana.jpg": "/og/ba-na-hills.jpg",
  "/tour/hue.jpg": "/og/hue.jpg",
  "/tour/haivan.jpg": "/og/hai-van.jpg",
  "/tour/huebytrain.jpg": "/og/heritage-train.jpg",
  "/tour/cham-island/guest-on-island.jpg": "/og/tour-cham-island-guest-on-island.jpg",
  "/tour/phuquoc/tour-01-1.jpg": "/og/tour-phuquoc-tour-01-1.jpg",
  "/tour/phuquoc/tour-06-1.jpg": "/og/tour-phuquoc-tour-06-1.jpg",
  "/heritage-train/heritage-train-bridge-hai-van.jpeg": "/og/heritage-train-heritage-train-bridge-hai-van.jpg",
  "/tour/phuquoc/johns/trip3-may-rut-trong.jpg": "/og/tour-phuquoc-johns-trip3-may-rut-trong.jpg",
  "/secret/hoabac.png": "/og/secret-hoabac.jpg",
  "/tour/phuquoc/johns/luxury-speedboat.jpg": "/og/tour-phuquoc-johns-luxury-speedboat.jpg",
  "/tour/combo-1-ru-v2.png": "/og/tour-combo-1-ru-v2.jpg",
  "/partner/cham.jpg": "/og/partner-cham.jpg",
  "/updates/car-price.jpg": "/og/updates-car-price.jpg",
  "/travelers/kazakhstan.jpg": "/og/travelers-kazakhstan.jpg",
  "/secret/bairang.png": "/og/secret-bairang.jpg",
  "/secret/banco.png": "/og/secret-banco.jpg",
  "/secret/caydangannam.png": "/og/secret-caydangannam.jpg",
  "/secret/ghenhbang.png": "/og/secret-ghenhbang.jpg",
  "/secret/haivanquan.png": "/og/secret-haivanquan.jpg",
  "/secret/muinghe.png": "/og/secret-muinghe.jpg",
  "/secret/Namo.png": "/og/secret-namo.jpg",
  "/secret/nuichua.png": "/og/secret-nuichua.jpg",
  "/secret/sanvooc.png": "/og/secret-sanvooc.jpg",
  "/tour/phuquoc/tour-09-1.jpg": "/og/tour-phuquoc-tour-09-1.jpg",
  "/tour/phuquoc/tour-07-1.jpg": "/og/tour-phuquoc-tour-07-1.jpg",
};

/**
 * Swap a heavy photo for its light preview copy (relative or absolute URL).
 * Anything without a light copy is returned unchanged. OG/Twitter only.
 */
export function lightPreviewImage(url: string): string {
  const origin = "https://www.govietstay.com";
  const absolute = url.startsWith(origin);
  const path = decodeURI(absolute ? url.slice(origin.length) : url).split("?")[0];
  const light = LIGHT_PREVIEW[path];
  if (!light) return url;
  return absolute ? origin + light : light;
}
