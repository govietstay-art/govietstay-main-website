/**
 * Coordinates that the live page already sends to Google in its JSON-LD (since 22 Dec 2026).
 * Frozen on purpose: the owner asked to keep everything search engines read unchanged until he decides.
 * They are NOT used on the map. Most are 120 m to 3.9 km off, see docs/local-food/FOOD-JOURNEY-DATA.md.
 */
export const STRUCTURED_DATA_GEO: Record<string, { lat: number; lng: number }> = {
  "dn-my-quang-hong-van": { lat: 16.06751, lng: 108.2215 },
  "dn-bun-cha-ca-109": { lat: 16.07128, lng: 108.22139 },
  "dn-bun-cha-ca-hon": { lat: 16.0715, lng: 108.22125 },
  "dn-banh-xeo-ba-duong": { lat: 16.06258, lng: 108.2162 },
  "dn-nam-danh-seafood": { lat: 16.07089, lng: 108.2415 },
  "dn-cho-con": { lat: 16.06802, lng: 108.21433 },
  "ha-cao-lau-thanh": { lat: 15.87992, lng: 108.32844 },
  "ha-com-ga-ba-buoi": { lat: 15.87855, lng: 108.32884 },
  "ha-com-ga-ba-nga": { lat: 15.87845, lng: 108.32911 },
  "ha-white-rose": { lat: 15.8815, lng: 108.32785 },
  "ha-banh-mi-phuong": { lat: 15.87823, lng: 108.32939 },
  "ha-madam-khanh": { lat: 15.88152, lng: 108.32712 },
  "dn-limoncello": { lat: 16.0662, lng: 108.22322 },
  "dn-red-sky": { lat: 16.06395, lng: 108.2233 },
  "dn-olivias": { lat: 16.0706, lng: 108.22472 },
  "dn-cucina-luca": { lat: 16.0495, lng: 108.2447 },
  "dn-chops": { lat: 16.049, lng: 108.2442 },
  "dn-my-casa": { lat: 16.07453, lng: 108.23665 },
};
