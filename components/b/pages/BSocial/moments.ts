/**
 * "A moment in Vietnam" postcards for /social.
 * Only real photos already on the site (guests' and the team's own, no stock or AI images), each linked to a page of ours.
 * Keep the text to what the linked page already says or to well-known facts; no prices, no offers.
 */
export type MomentKind = "ocean" | "food" | "culture" | "hidden";

export type Moment = {
  id: string;
  kind: MomentKind;
  place: string;
  region: string;
  img: string;
  alt: string;
  story: string;
  detail: string;
  href: string;
  linkLabel: string;
};

export const MOMENT_KINDS: { id: MomentKind; label: string }[] = [
  { id: "ocean", label: "Ocean" },
  { id: "food", label: "Food" },
  { id: "culture", label: "Culture" },
  { id: "hidden", label: "Hidden places" },
];

export const MOMENTS: Moment[] = [
  {
    id: "ha-long-sunset",
    kind: "ocean",
    place: "Ha Long Bay",
    region: "Northern Vietnam",
    img: "/b/img/guests/ha-long-bay-sunset-guest.webp",
    alt: "Sunset over Ha Long Bay, with boats among the limestone islands",
    story: "Close to two thousand limestone islands rise out of the bay. At sunset the boats slow down and everyone on deck goes quiet.",
    detail: "Ha Long Bay is a UNESCO World Heritage site. Boats can stop for weather, so a land plan is worth having.",
    href: "/travel/hanoi-to-ha-long-bay",
    linkLabel: "Hanoi to Ha Long guide",
  },
  {
    id: "phu-quoc-sunset",
    kind: "ocean",
    place: "Phu Quoc",
    region: "Southern island",
    img: "/b/img/guests/phu-quoc-sunset-family.webp",
    alt: "A family on a Phu Quoc beach at sunset",
    story: "The island's west coast faces open sea, so the sun sets straight into the water. Families stay on the sand until the sky turns orange.",
    detail: "Sunset Town, on the south-west coast, is one of the easiest places to watch it.",
    href: "/travel/phu-quoc-sunset-town",
    linkLabel: "Sunset Town guide",
  },
  {
    id: "phu-quoc-fishing",
    kind: "ocean",
    place: "A fishing morning, Phu Quoc",
    region: "Southern island",
    img: "/b/secret/img/pq-fishing-boat-day-card.webp",
    alt: "A guest holding two fish on a Phu Quoc fishing boat",
    story: "Out on a small boat, the first catch of the morning gets a photo before anything else.",
    detail: "Phu Quoc is also known across Vietnam for its fish sauce, made from anchovies caught around the island.",
    href: "/travel/phu-quoc-travel-guide",
    linkLabel: "Phu Quoc travel guide",
  },
  {
    id: "da-nang-table",
    kind: "food",
    place: "A Da Nang lunch",
    region: "Central Vietnam",
    img: "/b/img/guests/da-nang-local-dishes.webp",
    alt: "Local dishes on a table in Da Nang",
    story: "Lunch in Da Nang often means a few dishes in the middle of the table: crispy fried rolls, noodles and a pile of fresh herbs.",
    detail: "For breakfast, try Mì Quảng: wide rice noodles with a little rich broth, peanuts and a rice cracker to break over the top.",
    href: "/local-food",
    linkLabel: "Local food guide",
  },
  {
    id: "shared-table",
    kind: "food",
    place: "A shared table",
    region: "On a GoVietStay day",
    img: "/social/local-food.webp",
    alt: "GoVietStay guests sharing local food at one table",
    story: "Vietnamese meals are shared. The dishes go in the middle, everyone takes a little of each, and someone always orders one more plate.",
    detail: "Tell us about allergies before the trip. The local food guide has a card you can show in Vietnamese.",
    href: "/local-food",
    linkLabel: "Local food guide",
  },
  {
    id: "hoi-an-lanterns",
    kind: "culture",
    place: "Hoi An at night",
    region: "Central Vietnam",
    img: "/b/img/guests/hoi-an-lantern-boat-couple.webp",
    alt: "A couple on a lantern boat in Hoi An at night",
    story: "After dark the old town fills with silk lanterns, and small boats carry visitors along the river with paper lanterns in their hands.",
    detail: "Letting a lantern float on the water is a local way to make a wish.",
    href: "/en/travel-kit/hoi-an",
    linkLabel: "Hoi An city guide",
  },
  {
    id: "hoi-an-ao-dai",
    kind: "culture",
    place: "Áo dài in Hoi An",
    region: "Central Vietnam",
    img: "/b/img/guests/hoi-an-ao-dai-family.webp",
    alt: "A family in matching áo dài in Hoi An old town",
    story: "A whole family in matching áo dài, the long Vietnamese tunic, on an evening walk through the old town.",
    detail: "The áo dài is Vietnam's national dress, worn for weddings, Tết and school ceremonies.",
    href: "/en/travel-kit/hoi-an",
    linkLabel: "Hoi An city guide",
  },
  {
    id: "hue-khai-dinh",
    kind: "culture",
    place: "Khai Dinh Tomb, Hue",
    region: "Central Vietnam",
    img: "/b/img/guests/hue-khai-dinh-tomb-guest.webp",
    alt: "A traveller beside the stone guardians at Khai Dinh Tomb in Hue",
    story: "Stone mandarins, horses and elephants stand guard on the stairs of the tomb of Emperor Khải Định, one of the last Nguyễn emperors.",
    detail: "Inside, the walls are decorated with pieces of broken porcelain and glass, a mosaic style Hue is known for.",
    href: "/en/travel-kit/hue",
    linkLabel: "Hue city guide",
  },
  {
    id: "son-tra-douc",
    kind: "hidden",
    place: "Son Tra Peninsula",
    region: "Da Nang",
    img: "/b/secret/img/san-vooc-douc-family.webp",
    alt: "A red-shanked douc langur mother and baby in the trees on Son Tra",
    story: "Sơn Trà is home to rare red-shanked douc langurs. You may see them in the morning, if nature allows.",
    detail: "Locals call them voọc chà vá chân nâu. Keep your distance and never feed them.",
    href: "/secret/san-vooc",
    linkLabel: "Douc langur guide",
  },
  {
    id: "son-tra-banyan",
    kind: "hidden",
    place: "The thousand-year banyan",
    region: "Son Tra, Da Nang",
    img: "/b/secret/img/cay-da-banyan-roots.webp",
    alt: "The huge roots of the old banyan tree on Son Tra",
    story: "Locals call it the thousand-year banyan. It is estimated to be hundreds of years old, with roots that make people feel very small.",
    detail: "In Vietnamese villages, old banyan trees are treated with respect, and some have a small shrine at their roots.",
    href: "/secret/cay-da-ngan-nam",
    linkLabel: "Banyan tree guide",
  },
  {
    id: "ban-co",
    kind: "hidden",
    place: "Ban Co Peak",
    region: "Son Tra, Da Nang",
    img: "/b/secret/img/ban-co-peak-statue-guest.webp",
    alt: "A traveller in a raincoat beside the chess statue on Ban Co Peak",
    story: "Bàn Cờ means chessboard. A stone statue of an old sage at a chessboard sits on the peak, and on a clear day mountains, sea and city meet below.",
    detail: "Mornings are often the clearest. On a misty day, like this one, the peak sits inside the clouds.",
    href: "/secret/ban-co",
    linkLabel: "Ban Co Peak guide",
  },
];
