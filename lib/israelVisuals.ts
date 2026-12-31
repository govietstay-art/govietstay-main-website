export function getIsraelVisual(slug: string, destination: string) {
  if (slug.includes("bana"))
    return {
      hero: "/b/img/g/ba-na-hills-golden-bridge-guide.webp",
      gallery: [
        "/b/img/g/ba-na-hills-golden-bridge-guide.webp",
        "/b/img/guests/golden-bridge-guest.webp",
        "/b/img/guests/golden-bridge-guest-family.webp",
      ],
    };
  if (slug.includes("cham"))
    return {
      hero: "/b/img/x-cham.webp",
      gallery: [
        "/b/img/x-cham.webp",
        "/b/img/g/da-nang-to-hoi-an.webp",
        "/b/img/guests/han-river-love-lock-bridge.webp",
      ],
    };
  if (
    slug.includes("hoi-an") ||
    slug.includes("coconut") ||
    slug.includes("my-son")
  )
    return {
      hero: "/b/img/guests/hoi-an-covered-bridge-guest.webp",
      gallery: [
        "/b/img/guests/hoi-an-covered-bridge-guest.webp",
        "/b/img/g/da-nang-to-hoi-an.webp",
        "/b/img/guests/hoi-an-lantern-boat-couple.webp",
      ],
    };
  if (slug.includes("hue"))
    return {
      hero: "/b/img/g/hue-day-trip-from-da-nang.webp",
      gallery: [
        "/b/img/g/hue-day-trip-from-da-nang.webp",
        "/b/img/guests/hue-khai-dinh-tomb-guest.webp",
        "/b/img/x-hue.webp",
      ],
    };
  if (slug.includes("phu-quoc-3"))
    return {
      hero: "/b/img/g/guest-phu-quoc-vinwonders-gate-family-640w.webp",
      gallery: [
        "/tour/phuquoc/tour-05-1.jpg",
        "/tour/phuquoc/tour-05-2.jpg",
        "/tour/phuquoc/tour-05-3.jpg",
      ],
    };
  if (slug.includes("phu-quoc-4"))
    return {
      hero: "/b/img/g/guest-phu-quoc-grand-world-canal-front-640w.webp",
      gallery: [
        "/tour/phuquoc/tour-06-1.jpg",
        "/tour/phuquoc/tour-06-2.jpg",
        "/tour/phuquoc/tour-06-3.jpg",
      ],
    };
  if (slug.includes("phu-quoc") || destination.includes("פו קווק"))
    return {
      hero: "/b/img/g/phu-quoc-grand-world-clock-tower-night-640w.webp",
      gallery: [
        "/tour/phuquoc/tour-01-1.jpg",
        "/tour/phuquoc/tour-03-1.jpg",
        "/tour/phuquoc/tour-05-1.jpg",
      ],
    };
  if (slug.includes("hanoi") || slug.includes("tel-aviv"))
    return {
      hero: "/b/img/north/hn-noi-bai-terminal-2-640w.webp",
      gallery: [
        "/b/img/north/hn-noi-bai-terminal-2-640w.webp",
        "/b/img/north/hn-ethnology-museum-guests-640w.webp",
        "/b/img/g/guest-ha-long-rowing-boat-cave-640w.webp",
      ],
    };
  return {
    hero: "/b/img/g/da-nang-itinerary-4-days.webp",
    gallery: [
      "/b/img/g/da-nang-itinerary-4-days.webp",
      "/b/img/g/things-to-do-in-da-nang.webp",
      "/b/img/guests/da-nang-local-dishes.webp",
    ],
  };
}
export const israelGuests = [
  "/b/img/guests/hoi-an-covered-bridge-guest.webp",
  "/b/img/guests/golden-bridge-guest.webp",
  "/b/img/g/guest-ha-long-rowing-boat-guests-640w.webp",
  "/b/img/g/guest-sapa-mountain-view-640w.webp",
  "/b/img/guests/saigon-city-hall-guest.webp",
];
