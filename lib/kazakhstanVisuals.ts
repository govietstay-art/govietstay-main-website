export type KazakhstanVisual={hero:string;gallery:string[];label:string};
const T="/tour/",PQ="/tour/phuquoc/",P26="/tour/phuquoc/partner-2026/";
// One distinct hero per page (no repeated photo, no look-alike crops of the same shot). See docs/market-hub/image-uniqueness-standard.md
const V:Record<string,KazakhstanVisual>={
"danang-tours-russian":{hero:T+"haivan.jpg",gallery:["/og/da-nang-dragon-bridge.jpg","/og/da-nang.jpg"],label:"Дананг"},
"ba-na-hills-golden-bridge":{hero:T+"bana.jpg",gallery:["/happy-travelers/Russian Banahill.jpg"],label:"Бана Хиллс"},
"cham-island-tour":{hero:T+"cham.jpg",gallery:[T+"cham-island/guest-on-island.jpg",T+"cham-island/guest-pickup.jpg","/happy-travelers/02e412c4c634476a1e258.jpg"],label:"Чамские острова"},
"hoi-an-coconut-forest":{hero:T+"coconut.jpg",gallery:[T+"hoi-an-coconut-forest/gallery/basket-boat-guests.webp",T+"hoi-an-coconut-forest/gallery/lantern-boat-guests.webp"],label:"Хойан"},
"hoi-an-memories-show":{hero:T+"hoianmemories.jpg",gallery:["/b/img/g/guest-hoi-an-hoai-river-sunset-couple-1200w.webp",T+"hoian.jpg","/tommy/hoi-an-night-hero.png"],label:"Хойан"},
"hue-from-danang":{hero:T+"hue.jpg",gallery:[T+"haivan.jpg",T+"huebytrain.jpg"],label:"Хюэ"},
"son-tra-marble-mountains":{hero:T+"marble.jpg",gallery:[T+"omakase.jpg","/og/da-nang.jpg"],label:"Дананг"},
"private-tours-danang":{hero:T+"omakase.jpg",gallery:[T+"marble.jpg",T+"haivan.jpg"],label:"Центральный Вьетнам"},
"family-tours-danang":{hero:T+"hoaphuthanh.jpg",gallery:["/og/da-nang.jpg",T+"omakase.jpg"],label:"Дананг"},
"danang-airport-transfer":{hero:"/og/da-nang-dragon-bridge.jpg",gallery:["/og/da-nang.jpg",T+"haivan.jpg"],label:"Дананг"},
"phu-quoc-tours-russian":{hero:PQ+"johns/trip3-may-rut-trong.jpg",gallery:["/b/img/g/guest-phu-quoc-vinwonders-gate-family-1200w.webp",PQ+"tour-05-1.jpg",PQ+"tour-02-2.jpg"],label:"Фукуок"},
"phu-quoc-island-discovery":{hero:PQ+"tour-01-1.jpg",gallery:["/b/img/g/guest-phu-quoc-sunset-town-arches-couple-1200w.webp",PQ+"tour-01-2.jpg",PQ+"tour-10-1.jpg"],label:"Фукуок"},
"phu-quoc-north-snorkeling":{hero:P26+"pq-01.jpg",gallery:["/b/img/g/guest-phu-quoc-snorkel-pier-guests-1200w.webp",PQ+"johns/trip3-snorkeling.jpg",PQ+"tour-05-1.jpg"],label:"Фукуок"},
"phu-quoc-sunset-boat":{hero:PQ+"tour-03-1.jpg",gallery:["/og/phu-quoc-sunset.jpg",PQ+"tour-03-2.jpg"],label:"Фукуок"},
"phu-quoc-squid-fishing":{hero:"/ru/fishing/pro-cuttlefish.webp",gallery:["/ru/fishing/day-catch-sunset.webp","/ru/fishing/pro-catch-big.webp"],label:"Фукуок"},
"phu-quoc-three-islands":{hero:P26+"pq-14.jpg",gallery:[PQ+"tour-05-1.jpg",PQ+"johns/trip3-may-rut-trong.jpg"],label:"Фукуок"},
"phu-quoc-four-islands-hon-thom":{hero:PQ+"tour-05-3.jpg",gallery:["/taiwan/phu-quoc-aerial-1200.webp",PQ+"tour-02-2.jpg"],label:"Фукуок"},
"phu-quoc-hon-thom-kiss-show":{hero:PQ+"tour-04-2.jpg",gallery:["/b/img/g/guest-phu-quoc-hon-thom-cable-car-1200w.webp",PQ+"tour-10-3.jpg",PQ+"tour-07-2.jpg"],label:"Фукуок"},
"phu-quoc-private-sailing":{hero:P26+"pq-08.jpg",gallery:[PQ+"johns/luxury-speedboat.jpg",PQ+"tour-03-2.jpg"],label:"Фукуок"},
"phu-quoc-nemo-yacht":{hero:P26+"pq-11.jpg",gallery:[P26+"pq-12.jpg",P26+"pq-14.jpg"],label:"Фукуок"},
"vietnam-from-kazakhstan":{hero:"/tommy/hoi-an-night-hero.png",gallery:[T+"hoian.jpg","/og/da-nang.jpg"],label:"Вьетнам"},
"danang-from-almaty":{hero:"/travel-kit/da-nang-lady-buddha.webp",gallery:[T+"omakase.jpg",T+"haivan.jpg"],label:"Дананг"},
"danang-from-astana":{hero:T+"huebytrain.jpg",gallery:["/og/da-nang-dragon-bridge.jpg","/og/da-nang.jpg"],label:"Дананг"},
"phu-quoc-from-almaty":{hero:PQ+"tour-02-2.jpg",gallery:["/b/img/g/guest-phu-quoc-sunset-beach-1200w.webp",PQ+"tour-03-2.jpg",PQ+"tour-05-1.jpg"],label:"Фукуок"},
"phu-quoc-from-astana":{hero:PQ+"tour-03-2.jpg",gallery:["/b/img/g/guest-phu-quoc-sunset-town-fountain-1200w.webp",PQ+"tour-05-1.jpg",PQ+"tour-02-2.jpg"],label:"Фукуок"},
"vietnam-visa-free-kazakhstan":{hero:PQ+"tour-07-2.jpg",gallery:[T+"hoian.jpg",PQ+"tour-02-2.jpg"],label:"Вьетнам"},
"danang-first-time-kazakhstan":{hero:T+"hoian.jpg",gallery:[T+"haivan.jpg",T+"omakase.jpg"],label:"Дананг"},
"vietnam-with-kids-kazakhstan":{hero:PQ+"tour-06-3.jpg",gallery:["/b/img/g/guest-phu-quoc-safari-gate-family-1200w.webp",PQ+"tour-05-1.jpg",PQ+"tour-02-2.jpg"],label:"Вьетнам"},
"halal-vietnam-danang-phu-quoc":{hero:PQ+"tour-10-1.jpg",gallery:[PQ+"tour-02-2.jpg",T+"haivan.jpg"],label:"Вьетнам"},
"danang-or-phu-quoc":{hero:"/og/phu-quoc-islands.jpg",gallery:["/og/da-nang.jpg",PQ+"tour-05-1.jpg"],label:"Дананг и Фукуок"},
};
export const kazakhstanHubVisuals={hero:T+"bana.jpg",danang:T+"omakase.jpg",hoiAn:T+"hoian.jpg",phuQuoc:PQ+"tour-05-1.jpg"};
export const kazakhstanGuestPhotos=["/happy-travelers/Russian Banahill.jpg","/tour/cham-island/guest-on-island.jpg","/tour/hoi-an-coconut-forest/gallery/basket-boat-guests.webp","/happy-travelers/Russian Phu Quoc.jpg","/happy-travelers/02462467f09771c928865.jpg"];
export function getKazakhstanVisual(slug:string,destination:string):KazakhstanVisual{const v=V[slug];if(v)return v;return destination.includes("Фукуок")?{hero:PQ+"tour-05-1.jpg",gallery:[PQ+"tour-02-2.jpg"],label:"Фукуок"}:{hero:T+"haivan.jpg",gallery:["/og/da-nang.jpg"],label:"Дананг"};}
/** Real, non-identifying scenery per region, used to fill galleries without ever repeating a photo on one page. */
export const kazakhstanGalleryPool:{danang:string[];phuquoc:string[]}={
danang:[T+"haivan.jpg",T+"omakase.jpg","/og/da-nang.jpg","/og/da-nang-dragon-bridge.jpg",T+"hoian.jpg",T+"marble.jpg",T+"huebytrain.jpg",T+"hoianmemories.jpg","/tommy/hoi-an-night-hero.png",T+"hoaphuthanh.jpg",T+"hue.jpg","/travel-kit/da-nang-lady-buddha.webp"],
phuquoc:[PQ+"tour-02-2.jpg",PQ+"tour-05-1.jpg",PQ+"tour-03-2.jpg","/og/phu-quoc-sunset.jpg",PQ+"tour-01-2.jpg",PQ+"tour-10-1.jpg",PQ+"tour-10-3.jpg",PQ+"johns/luxury-speedboat.jpg",PQ+"johns/trip3-snorkeling.jpg",P26+"pq-12.jpg","/taiwan/phu-quoc-aerial-1200.webp",PQ+"tour-07-2.jpg",PQ+"johns/trip3-may-rut-trong.jpg"],
};
/** SEO freeze: og:image / twitter:image keep the original per-page preview images (not the new on-page photos). */
export function getKazakhstanOgImage(slug:string,destination:string):string{
if(slug.includes("ba-na"))return T+"bana.jpg";if(slug.includes("cham"))return T+"cham.jpg";if(slug.includes("hoi-an")||slug.includes("coconut"))return T+"coconut.jpg";if(slug.includes("hue"))return T+"hue.jpg";if(slug.includes("marble")||slug.includes("son-tra"))return T+"marble.jpg";if(slug.includes("phu-quoc")||destination.includes("Фукуок"))return PQ+"tour-05-1.jpg";return T+"bana.jpg";}
