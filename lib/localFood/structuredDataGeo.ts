/**
 * Places whose position the page sends to Google in its JSON-LD: the 18 that already had one.
 * The position itself is always the verified pin (./verifiedGeo.ts). A place on this list without a
 * verified pin sends its address only.
 */
export const STRUCTURED_DATA_GEO_IDS = new Set([
  "dn-my-quang-hong-van",
  "dn-bun-cha-ca-109",
  "dn-bun-cha-ca-hon",
  "dn-banh-xeo-ba-duong",
  "dn-nam-danh-seafood",
  "dn-cho-con",
  "ha-cao-lau-thanh",
  "ha-com-ga-ba-buoi",
  "ha-com-ga-ba-nga",
  "ha-white-rose",
  "ha-banh-mi-phuong",
  "ha-madam-khanh",
  "dn-limoncello",
  "dn-red-sky",
  "dn-olivias",
  "dn-cucina-luca",
  "dn-chops",
  "dn-my-casa",
]);
