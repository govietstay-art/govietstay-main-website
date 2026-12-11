// Photos and sources for the Korean (ko-KR) guide pages.
//
// RULES: photos are GoVietStay's own or sent by the owner (approved 2026-12-11).
// Never caption a guest as Korean unless the owner confirmed it.
// Sources: only pages that were opened and checked on the date in VERIFIED.

export type KoGuideImage = { src: string; alt: string; w: number; h: number };
export type KoSource = { label: string; href: string };

export const KO_GUIDE_VERIFIED = "2026-12-11";

const IMG = {
  bridgeGroup: { src: "/ko/hub/hoi-an-japanese-bridge-group.webp", alt: "호이안 내원교 앞에서 GoVietStay와 함께한 여행객 단체", w: 1053, h: 592 },
  lanternShop: { src: "/ko/hub/hoi-an-lanterns.webp", alt: "호이안 등불 가게 앞의 여행객", w: 960, h: 1200 },
  yellowAlley: { src: "/ko/hub/hoi-an-yellow-alley.webp", alt: "호이안 올드타운의 노란 골목", w: 960, h: 1200 },
  coconutBoat: { src: "/ko/hub/hoi-an-coconut-boat.webp", alt: "호이안 코코넛숲 바구니배 위의 여행객", w: 900, h: 1200 },
  goldenHands: { src: "/ko/hub/golden-bridge-hands.webp", alt: "바나힐 골든브릿지의 거대한 손 조형물", w: 900, h: 1200 },
  street: { src: "/ko/hub/da-nang-street.webp", alt: "다낭 시내 거리를 걷는 여행객", w: 1170, h: 1170 },
  food: { src: "/ko/hub/vietnamese-food.webp", alt: "쌀국수와 반쎄오 등 베트남 현지 음식", w: 1170, h: 1170 },
  sup: { src: "/ko/hub/korea-guests-sup-1200.webp", alt: "다낭 만타이 해변에서 SUP를 체험한 한국 여행객", w: 1200, h: 1600 },
  airport: { src: "/social/airport-welcome.webp", alt: "다낭 공항에서 GoVietStay가 맞이한 여행객", w: 1280, h: 761 },
  van: { src: "/social/van-ride-2.webp", alt: "GoVietStay 단독 차량에 탄 여행객", w: 1400, h: 1050 },
  lanternRiver: { src: "/taiwan/hoi-an-lantern-river.webp", alt: "등불 배가 떠 있는 호이안 투본강의 저녁", w: 1068, h: 736 },
  hue: { src: "/taiwan/hue-imperial-city.webp", alt: "후에 왕궁의 정문 오문", w: 1200, h: 799 },
  haiVan: { src: "/taiwan/hai-van-pass.webp", alt: "다낭과 후에 사이의 하이반 고개 도로", w: 640, h: 800 },
  cham: { src: "/taiwan/cham-islands-snorkel.webp", alt: "참섬의 맑은 바다와 바위 해안", w: 950, h: 650 },
  beach: { src: "/taiwan/guides/beach.webp", alt: "맑은 날의 다낭 해변", w: 900, h: 1200 },
  massage: { src: "/taiwan/guides/massage.webp", alt: "다낭 마사지숍의 발마사지 좌석", w: 900, h: 1200 },
  bana: { src: "/taiwan/guides/bana.webp", alt: "구름 위로 이어지는 바나힐 골든브릿지", w: 555, h: 1200 },
  miQuang: { src: "/taiwan/mi-quang.webp", alt: "중부 베트남 국수 미꽝", w: 841, h: 630 },
  pqAerial: { src: "/taiwan/phu-quoc-aerial-1200.webp", alt: "푸꾸옥 해변과 야자숲 항공 사진", w: 1200, h: 900 },
  pqBeach: { src: "/taiwan/phu-quoc-beach.webp", alt: "푸꾸옥의 하얀 모래 해변", w: 1200, h: 675 },
  pqSunset: { src: "/taiwan/phu-quoc-palm-sunset.webp", alt: "푸꾸옥 야자수 너머의 일몰", w: 1200, h: 675 },
  pqCable: { src: "/taiwan/guides/pq-cable-car.webp", alt: "바다 위를 지나는 혼똔 케이블카", w: 1200, h: 910 },
  pqSnorkel: { src: "/taiwan/guides/pq-snorkel-boat.webp", alt: "푸꾸옥 남부 섬 앞바다의 투어 보트", w: 1200, h: 922 },
  pqSunsetTown: { src: "/taiwan/guides/pq-sunset-town.webp", alt: "푸꾸옥 남부 선셋타운", w: 1200, h: 675 },
  pqLongBeach: { src: "/taiwan/guides/pq-long-beach.webp", alt: "푸꾸옥 해안과 야자숲", w: 1200, h: 675 },
  pqIsland: { src: "/taiwan/guides/pq-island-aerial.webp", alt: "푸꾸옥 남부 작은 섬의 해변 항공 사진", w: 1200, h: 896 },
  pqSpeedboat: { src: "/taiwan/guides/pq-speedboat.webp", alt: "푸꾸옥 남부 섬 투어 스피드보트", w: 1200, h: 749 },
} satisfies Record<string, KoGuideImage>;

const SRC = {
  danangWeather: { label: "Vietnam Airlines · 다낭 여행 시기", href: "https://www.vietnamairlines.com/go/en/wcag/useful-information/travel-guide/best-time-to-visit-da-nang-vietnam" },
  pqWeather: { label: "Vietnam Airlines · 푸꾸옥 여행 시기", href: "https://www.vietnamairlines.com/en/useful-information/travel-guide/best-time-to-visit-phu-quoc-vietnam" },
  visa: { label: "Tuoi Tre News · 한국 45일 무비자 (2028년 3월 14일까지)", href: "https://news.tuoitre.vn/vietnam-to-extend-visa-exemption-for-citizens-of-12-countries-until-2028-10385082.htm" },
  evisa: { label: "베트남 e-Visa 공식 사이트", href: "https://evisa.gov.vn/" },
  pqArrival: { label: "Dan Tri · 푸꾸옥 사전 입국 신고 의무화 (2026.6.1)", href: "https://dtinews.dantri.com.vn/print/20260602133753615.htm" },
  vnatVisa: { label: "베트남 관광청 · 비자 요건 (무비자 45일, e-비자 90일)", href: "https://www.vietnam.travel/kr/plan-your-trip/visa-requirements" },
  preArrival: { label: "베트남 사전 입국 신고 공식 사이트", href: "https://prearrival.immigration.gov.vn/" },
} satisfies Record<string, KoSource>;

type Meta = { hero: KoGuideImage; inline: KoGuideImage[]; sources?: KoSource[] };

/** Keyed by path after /ko/ (Da Nang guides) or "phu-quoc/<slug>". */
export const KO_GUIDE_META: Record<string, Meta> = {
  "danang-free-travel": { hero: IMG.bridgeGroup, inline: [IMG.goldenHands, IMG.coconutBoat], sources: [SRC.visa, SRC.danangWeather] },
  "danang-family-travel": { hero: IMG.beach, inline: [IMG.sup, IMG.coconutBoat], sources: [SRC.danangWeather] },
  "cham-island-packing": { hero: IMG.cham, inline: [IMG.beach], sources: [SRC.danangWeather] },
  "danang-airport-pickup": { hero: IMG.airport, inline: [IMG.van], sources: [SRC.visa, SRC.preArrival] },
  "danang-massage-guide": { hero: IMG.massage, inline: [IMG.food] },
  "ba-na-hills-golden-bridge": { hero: IMG.goldenHands, inline: [IMG.bana], sources: [SRC.danangWeather] },
  "hoi-an-basket-boat": { hero: IMG.coconutBoat, inline: [IMG.lanternShop, IMG.yellowAlley] },
  "danang-3n4d-itinerary": { hero: IMG.lanternRiver, inline: [IMG.hue, IMG.cham], sources: [SRC.danangWeather] },
  "danang-with-kids": { hero: IMG.sup, inline: [IMG.beach, IMG.miQuang] },
  "korean-travel-support": { hero: IMG.street, inline: [IMG.airport, IMG.food], sources: [SRC.visa, SRC.evisa] },
  "vietnam-entry-visa": { hero: IMG.airport, inline: [IMG.van, IMG.street], sources: [SRC.visa, SRC.vnatVisa, SRC.evisa, SRC.pqArrival, SRC.preArrival] },
  "danang-weather-by-month": { hero: IMG.beach, inline: [IMG.cham, IMG.bana], sources: [SRC.danangWeather] },
  "danang-to-hoi-an": { hero: IMG.lanternRiver, inline: [IMG.coconutBoat, IMG.yellowAlley] },
  "danang-parents-trip": { hero: IMG.van, inline: [IMG.goldenHands, IMG.massage], sources: [SRC.danangWeather] },
  "vietnam-esim": { hero: IMG.street, inline: [IMG.airport] },
  "phu-quoc/weather": { hero: IMG.pqSunset, inline: [IMG.pqBeach, IMG.pqSnorkel], sources: [SRC.pqWeather] },
  "phu-quoc/where-to-stay": { hero: IMG.pqAerial, inline: [IMG.pqLongBeach, IMG.pqSunsetTown] },
  "phu-quoc/free-travel": { hero: IMG.pqIsland, inline: [IMG.pqCable, IMG.pqSunsetTown], sources: [SRC.pqArrival, SRC.preArrival, SRC.visa] },
  "phu-quoc/family-travel": { hero: IMG.pqBeach, inline: [IMG.pqCable, IMG.pqLongBeach], sources: [SRC.pqArrival, SRC.pqWeather] },
  "phu-quoc/3n4d-itinerary": { hero: IMG.pqCable, inline: [IMG.pqSnorkel, IMG.pqSunsetTown], sources: [SRC.pqArrival, SRC.preArrival] },
  "phu-quoc/3-islands-vs-4-islands": { hero: IMG.pqSnorkel, inline: [IMG.pqSpeedboat, IMG.pqIsland], sources: [SRC.pqWeather] },
};

export const koGuideMeta = (key: string): Meta => KO_GUIDE_META[key] ?? { hero: IMG.lanternRiver, inline: [] };
