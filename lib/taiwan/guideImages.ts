export type GuideImage = { src: string; alt: string; w: number; h: number };

const IMG = {
  train: { src: "/taiwan/guides/heritage-train.webp", alt: "海雲嶺一帶沿著中越海岸行駛的火車", w: 1200, h: 630 },
  bana: { src: "/taiwan/guides/bana.webp", alt: "巴拿山黃金佛手橋", w: 555, h: 1200 },
  coconut: { src: "/taiwan/guides/coconut.webp", alt: "會安迦南島水椰林入口", w: 960, h: 720 },
  cham: { src: "/taiwan/guides/cham.webp", alt: "占婆島清澈的海水與礁岩", w: 950, h: 650 },
  beach: { src: "/taiwan/guides/beach.webp", alt: "峴港晴天的海灘與藍天", w: 900, h: 1200 },
  massage: { src: "/taiwan/guides/massage.webp", alt: "峴港按摩店的足部按摩座位", w: 900, h: 1200 },
  hue: { src: "/taiwan/hue-imperial-city.webp", alt: "順化皇城午門", w: 1200, h: 799 },
  lantern: { src: "/taiwan/hoi-an-lantern-river.webp", alt: "會安古城秋盆河上的燈籠船", w: 1068, h: 736 },
  pqBeach: { src: "/taiwan/phu-quoc-beach.webp", alt: "富國島的海灘", w: 1200, h: 675 },
  pqAerial: { src: "/taiwan/phu-quoc-aerial-1200.webp", alt: "富國島白沙灘與椰子林空拍", w: 1200, h: 900 },
  pqSunset: { src: "/taiwan/phu-quoc-palm-sunset.webp", alt: "富國島椰林與夕陽", w: 1200, h: 675 },
  haiVan: { src: "/taiwan/hai-van-pass.webp", alt: "海雲嶺蜿蜒的山路", w: 640, h: 800 },
  pqCable: { src: "/taiwan/guides/pq-cable-car.webp", alt: "富國島香島纜車跨海路段", w: 1200, h: 910 },
  pqSnorkel: { src: "/taiwan/guides/pq-snorkel-boat.webp", alt: "富國島南部群島清澈海水與出海船", w: 1200, h: 922 },
  pqSunsetTown: { src: "/taiwan/guides/pq-sunset-town.webp", alt: "富國島南島日落小鎮", w: 1200, h: 675 },
  pqLongBeach: { src: "/taiwan/guides/pq-long-beach.webp", alt: "富國島海灣與椰林", w: 1200, h: 675 },
  pqIsland: { src: "/taiwan/guides/pq-island-aerial.webp", alt: "富國島南部小島海灘空拍", w: 1200, h: 896 },
  pqSpeedboat: { src: "/taiwan/guides/pq-speedboat.webp", alt: "富國島南部群島的快艇", w: 1200, h: 749 },
  miQuang: { src: "/taiwan/mi-quang.webp", alt: "中越的廣南麵", w: 841, h: 630 },
} satisfies Record<string, GuideImage>;

/** hero image + photos placed between article sections, per guide slug */
export const TAIWAN_GUIDE_IMAGES: Record<string, { hero: GuideImage; inline: GuideImage[] }> = {
  "danang-free-travel": { hero: IMG.train, inline: [IMG.bana, IMG.coconut] },
  "danang-5d4n-itinerary": { hero: IMG.hue, inline: [IMG.lantern, IMG.cham] },
  "vietnam-evisa-taiwan": { hero: IMG.pqBeach, inline: [IMG.hue] },
  "danang-airport-transfer": { hero: IMG.beach, inline: [IMG.haiVan] },
  "danang-private-car": { hero: IMG.haiVan, inline: [IMG.train, IMG.hue] },
  "ba-na-hills-golden-bridge": { hero: IMG.bana, inline: [IMG.miQuang] },
  "hoi-an-basket-boat": { hero: IMG.coconut, inline: [IMG.lantern, IMG.miQuang] },
  "cham-island-snorkeling": { hero: IMG.cham, inline: [IMG.beach] },
  "danang-family-travel": { hero: IMG.beach, inline: [IMG.bana, IMG.coconut] },
  "danang-massage-guide": { hero: IMG.massage, inline: [IMG.miQuang] },
  "phu-quoc-free-travel": { hero: IMG.pqAerial, inline: [IMG.pqSunset, IMG.pqBeach] },
  "phu-quoc-visa-free-entry": { hero: IMG.pqLongBeach, inline: [IMG.pqSunsetTown] },
  "phu-quoc-where-to-stay": { hero: IMG.pqAerial, inline: [IMG.pqLongBeach, IMG.pqSunsetTown] },
  "phu-quoc-airport-transfer": { hero: IMG.pqBeach, inline: [IMG.pqLongBeach] },
  "phu-quoc-south-islands-snorkeling": { hero: IMG.pqSnorkel, inline: [IMG.pqSpeedboat, IMG.pqIsland] },
  "phu-quoc-hon-thom-cable-car": { hero: IMG.pqCable, inline: [IMG.pqSunsetTown, IMG.pqIsland] },
  "phu-quoc-5d4n-itinerary": { hero: IMG.pqIsland, inline: [IMG.pqSnorkel, IMG.pqSunsetTown] },
};

export const guideImages = (slug: string) => TAIWAN_GUIDE_IMAGES[slug] ?? { hero: IMG.lantern, inline: [] };
