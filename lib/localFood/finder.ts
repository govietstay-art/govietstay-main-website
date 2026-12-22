/**
 * GoVietStay Local Food Finder: data + search (Da Nang & Hoi An).
 *
 * Rules (same as lib/discovery, docs/discovery/SMART-TRAVEL-MAP-ARCHITECTURE.md):
 * - Every place names the public source it was taken from and the day it was checked.
 * - Coordinates are never guessed. Only places that already carried coordinates on the
 *   live /local-food page have `geo`; every other place opens in map apps by name + address.
 * - Halal wording follows the source exactly: "certified" (Halal Vietnam certificate per the
 *   source), "listed" (independent community registry), "options" (some halal dishes),
 *   "reported" (visitors report halal). Guests are always told to confirm before going.
 * - No prices, no supplier terms, no personal data.
 *
 * Search vocabulary (NEED ids) is also the tracking vocabulary: the site stores only these
 * ids, never the text a guest typed (see app/api/track/route.ts).
 */

export type City = "da-nang" | "hoi-an";

export type NeedId =
  | "michelin"
  | "halal"
  | "vegetarian"
  | "vietnamese"
  | "seafood"
  | "japanese"
  | "korean"
  | "chinese"
  | "indian"
  | "middle-eastern"
  | "central-asian"
  | "italian"
  | "european"
  | "american"
  | "coffee";

export type Need = {
  id: NeedId;
  label: string;
  emoji: string;
  /** Lower-case, accent-free search words in the languages our guests use. */
  keywords: string[];
};

export const NEEDS: Need[] = [
  {
    id: "michelin",
    label: "MICHELIN Guide 2026",
    emoji: "⭐",
    keywords: ["michelin", "bib gourmand", "мишлен", "мишлэн", "米其林", "미쉐린", "미슐랭", "ミシュラン", "best restaurant", "top restaurant", "award"],
  },
  {
    id: "halal",
    label: "Halal",
    emoji: "🕌",
    keywords: ["halal", "muslim", "moslem", "islam", "no pork", "pork free", "халяль", "халал", "мусульман", "清真", "할랄", "ハラール", "halaal", "hallal", "musulman", "musulmano"],
  },
  {
    id: "vegetarian",
    label: "Vegetarian & vegan",
    emoji: "🥗",
    keywords: ["vegetarian", "vegan", "veggie", "plant based", "plant-based", "chay", "вегетариан", "веган", "постн", "vegetariano", "vegano", "vegetarisch", "vegan", "素食", "素", "채식", "비건", "ベジタリアン", "ヴィーガン", "jain"],
  },
  {
    id: "vietnamese",
    label: "Vietnamese local",
    emoji: "🍜",
    keywords: ["vietnamese", "local", "street food", "pho", "mi quang", "banh mi", "banh xeo", "bun", "cao lau", "com ga", "noodle", "вьетнам", "местн", "фо", "лапш", "vietnamita", "locale", "vietnamesisch", "越南", "河粉", "베트남", "쌀국수", "ベトナム", "フォー", "an vat", "dac san"],
  },
  {
    id: "seafood",
    label: "Seafood",
    emoji: "🦐",
    keywords: ["seafood", "fish", "shrimp", "crab", "lobster", "oyster", "squid", "морепродукт", "рыб", "краб", "креветк", "frutti di mare", "pesce", "meeresfruchte", "fisch", "海鲜", "海鮮", "해산물", "シーフード", "hai san"],
  },
  {
    id: "japanese",
    label: "Japanese",
    emoji: "🍣",
    keywords: ["japanese", "japan", "sushi", "sashimi", "ramen", "izakaya", "udon", "soba", "teppanyaki", "omakase", "япон", "суши", "рамен", "giapponese", "japanisch", "日本", "日料", "寿司", "拉面", "일식", "스시", "라멘", "和食", "すし", "ラーメン", "居酒屋", "nhat ban", "do nhat", "mon nhat", "nhat"],
  },
  {
    id: "korean",
    label: "Korean",
    emoji: "🥩",
    keywords: ["korean", "korea", "kbbq", "korean bbq", "kimchi", "bibimbap", "tteokbokki", "samgyeopsal", "корей", "кимчи", "coreano", "koreanisch", "韩国", "韓國", "韓式", "韩式", "烤肉", "한식", "한국", "고기", "삼겹살", "韓国", "焼肉", "han quoc", "do han", "mon han", "han"],
  },
  {
    id: "chinese",
    label: "Chinese & dim sum",
    emoji: "🥟",
    keywords: ["chinese", "china", "dim sum", "dimsum", "cantonese", "sichuan", "hotpot", "hot pot", "dumpling", "taiwanese", "китай", "димсам", "cinese", "chinesisch", "中餐", "中國", "中国", "点心", "點心", "火锅", "火鍋", "台湾", "台灣", "중식", "중국", "딤섬", "中華", "trung hoa", "trung quoc", "do trung"],
  },
  {
    id: "indian",
    label: "Indian & South Asian",
    emoji: "🍛",
    keywords: ["indian", "india", "curry", "masala", "tandoori", "biryani", "naan", "pakistani", "jain", "инди", "карри", "indiano", "indisch", "印度", "咖喱", "인도", "カレー", "インド", "an do"],
  },
  {
    id: "middle-eastern",
    label: "Turkish & Middle Eastern",
    emoji: "🥙",
    keywords: ["turkish", "kebab", "doner", "shawarma", "arabic", "arab", "middle east", "lebanese", "moroccan", "falafel", "malaysian", "malay", "indonesian", "турец", "шаурм", "кебаб", "араб", "turco", "turkisch", "土耳其", "阿拉伯", "터키", "케밥", "トルコ", "ケバブ", "tho nhi ky"],
  },
  {
    id: "central-asian",
    label: "Central Asian & Russian-friendly",
    emoji: "🫓",
    keywords: ["central asian", "uzbek", "kazakh", "georgian", "russian", "plov", "pilaf", "khachapuri", "borsch", "borscht", "pelmeni", "shashlik", "узбек", "казах", "грузин", "русск", "плов", "хачапури", "борщ", "пельмен", "шашлык", "russo", "georgiano", "russisch", "俄罗斯", "俄羅斯", "러시아", "ロシア"],
  },
  {
    id: "italian",
    label: "Italian & pizza",
    emoji: "🍕",
    keywords: ["italian", "italy", "pizza", "pasta", "risotto", "lasagna", "trattoria", "итальян", "пицц", "паст", "italiano", "italiana", "cucina", "italienisch", "意大利", "義大利", "披萨", "披薩", "이탈리", "피자", "イタリア", "ピザ", "do y", "mon y"],
  },
  {
    id: "european",
    label: "French & European",
    emoji: "🥖",
    keywords: ["french", "european", "europe", "mediterranean", "spanish", "greek", "tapas", "wine", "bistro", "fine dining", "western", "франц", "европ", "средиземномор", "испан", "francese", "europeo", "mediterraneo", "franzosisch", "europaisch", "法国", "法國", "西餐", "欧洲", "歐洲", "프랑스", "양식", "フレンチ", "洋食", "au", "do tay"],
  },
  {
    id: "american",
    label: "Burgers, BBQ & steak",
    emoji: "🍔",
    keywords: ["american", "burger", "hamburger", "american bbq", "smokehouse", "texas", "steak", "steakhouse", "ribs", "wings", "fried chicken", "diner", "fries", "mexican", "taco", "tacos", "burrito", "мексик", "тако", "messicano", "mexikanisch", "墨西哥", "멕시코", "タコス", "америк", "бургер", "стейк", "барбекю", "hamburger", "bistecca", "americano", "amerikanisch", "汉堡", "漢堡", "牛排", "美式", "버거", "스테이크", "ハンバーガー", "ステーキ", "do my"],
  },
  {
    id: "coffee",
    label: "Coffee & brunch",
    emoji: "☕",
    keywords: ["coffee", "cafe", "brunch", "breakfast", "egg coffee", "salt coffee", "кофе", "кафе", "завтрак", "бранч", "caffe", "colazione", "kaffee", "fruhstuck", "咖啡", "早午餐", "早餐", "커피", "브런치", "카페", "コーヒー", "カフェ", "ca phe"],
  },
];

export const NEED_IDS = NEEDS.map((n) => n.id);

export type HalalLevel = "certified" | "listed" | "options" | "reported";

export type Source = { label: string; url: string; checked: string };

export type FoodPlace = {
  id: string;
  name: string;
  city: City;
  area: string;
  address: string;
  cuisine: string;
  needs: NeedId[];
  halal?: HalalLevel;
  /** Short, factual note from the source. */
  note?: string;
  /** Only coordinates that were already on the live page. Never guessed. */
  geo?: { lat: number; lng: number };
  /** GoVietStay team pick (the original /local-food list). */
  pick?: boolean;
  /** Named by two or more independent travel guides. */
  popular?: boolean;
  /** MICHELIN Guide Vietnam 2026 distinction (Da Nang list, June 2026). */
  michelin?: "star" | "green" | "bib" | "selected";
  /** Opening hours exactly as the source gives them. */
  hours?: string;
  /** Sources disagree on the address: open maps by name and ask guests to check. */
  addressCheck?: boolean;
  source: Source;
};

const CHECKED = "2026-12-22";
const S = {
  gvs: { label: "GoVietStay local list", url: "https://www.govietstay.com/local-food", checked: CHECKED },
  halalNavi: { label: "Halal Navi, Da Nang guide (10 Dec 2026)", url: "https://www.halal-navi.com/blog/en/halal-food-da-nang-2026-muslim-travel-guide/", checked: CHECKED },
  hcv: { label: "Halal Central Vietnam registry", url: "https://halalcentralvietnam.com/", checked: CHECKED },
  mikazuki: { label: "Mikazuki, Japanese restaurants in Da Nang (Jun 2026)", url: "https://mikazuki.com.vn/en/japanese-restaurants-in-da-nang.html", checked: CHECKED },
  foodtrippers: { label: "2foodtrippers, Da Nang restaurants (Nov 2026)", url: "https://www.2foodtrippers.com/da-nang-restaurants/", checked: CHECKED },
  korean: { label: "VinWonders, Korean food in Da Nang (Jul 2025)", url: "https://vinwonders.com/vi/wonderpedia/news/quan-an-han-quoc-da-nang/", checked: CHECKED },
  dimsum: { label: "Mytour, dim sum in Da Nang (Dec 2026)", url: "https://mytour.vn/en/blog/bai-viet/top-7-delicious-dimsum-restaurants-in-da-nang.html", checked: CHECKED },
  western: { label: "Am Thuc Hien Dai, Western food in Da Nang (Jul 2026)", url: "https://amthuchiendai.vn/en/da-nangs-best-western-comfort-food-restaurants/", checked: CHECKED },
  vegDn: { label: "Vietnam Airlines, vegetarian in Da Nang", url: "https://www.vietnamairlines.com/us/en/plan-book/travel/travel-guide/da-nang-vegetarian-restaurants", checked: CHECKED },
  vegHa: { label: "VinWonders, vegetarian in Hoi An (Nov 2025)", url: "https://vinwonders.com/en/wonderpedia/news/vegetarian-restaurants-in-hoi-an/", checked: CHECKED },
  hoiana: { label: "Hoiana, Western restaurants in Hoi An (May 2025)", url: "https://www.hoiana.com/blog/western-restaurants-in-hoi-an", checked: CHECKED },
  indianHa: { label: "Hoi An Day Trip, Indian in Hoi An (Oct 2026)", url: "https://hoiandaytrip.com/best-indian-restaurants-in-hoi-an-old-town/", checked: CHECKED },
  michelin: { label: "MICHELIN Guide 2026 list, Da Nang tourism portal", url: "https://danangfantasticity.com/en/discovery/complete-guide-to-michelin-recognized-restaurants-in-da-nang-2026", checked: CHECKED },
  michelinAddr: { label: "Visit Da Nang, MICHELIN 2026 with addresses", url: "https://visitdanang.org/michelin-star-restaurants-in-da-nang/", checked: CHECKED },
  indianDn: { label: "VinWonders, Indian in Da Nang (Nov 2025)", url: "https://vinwonders.com/en/wonderpedia/news/indian-restaurants-in-da-nang/", checked: CHECKED },
  spinach: { label: "Spinach guide, Tandoori Trails (Dec 2026)", url: "https://spinach.guide/venues/tandoori-trails-238790/", checked: CHECKED },
  gurutto: { label: "Gurutto Vietnam, Fortune", url: "https://en.gurutto-vietnam.com/detail/6514/index.html", checked: CHECKED },
} satisfies Record<string, Source>;

const DN: City = "da-nang";
const HA: City = "hoi-an";

export const FOOD_PLACES: FoodPlace[] = [
  // ---- GoVietStay team picks (original list, coordinates from the live page) ----
  { id: "dn-my-quang-hong-van", name: "Mỳ Quảng Sứa Hồng Vân", city: DN, area: "Hai Chau", address: "59 Lê Hồng Phong, Hải Châu", cuisine: "Mì Quảng with jellyfish", hours: "6:00 to 13:00 (per source)", michelin: "bib", needs: ["vietnamese", "michelin"], geo: { lat: 16.06751, lng: 108.2215 }, pick: true, source: S.gvs },
  { id: "dn-bun-cha-ca-109", name: "Bún Chả Cá 109", city: DN, area: "Hai Chau", address: "109 Nguyễn Chí Thanh, Hải Châu", cuisine: "Fish cake noodle soup", michelin: "bib", needs: ["vietnamese", "seafood", "michelin"], note: "Local breakfast", geo: { lat: 16.07128, lng: 108.22139 }, pick: true, source: S.gvs },
  { id: "dn-bun-cha-ca-hon", name: "Bún Chả Cá Hờn", city: DN, area: "Hai Chau", address: "113/3 Nguyễn Chí Thanh, Hải Châu", cuisine: "Fish cake noodle soup", michelin: "bib", needs: ["vietnamese", "seafood", "michelin"], geo: { lat: 16.0715, lng: 108.22125 }, pick: true, popular: true, source: S.gvs },
  { id: "dn-banh-xeo-ba-duong", name: "Bánh Xèo Bà Dưỡng", city: DN, area: "Hai Chau", address: "K280/23 Hoàng Diệu, Hải Châu", cuisine: "Crispy pancakes", michelin: "selected", needs: ["vietnamese", "michelin"], note: "In a small alley", geo: { lat: 16.06258, lng: 108.2162 }, pick: true, popular: true, source: S.gvs },
  { id: "dn-nam-danh-seafood", name: "Năm Đảnh Seafood", city: DN, area: "Son Tra", address: "K139/H59/38 Trần Quang Khải, Sơn Trà", cuisine: "Local seafood", michelin: "selected", needs: ["seafood", "vietnamese", "michelin"], note: "Hidden in an alley", geo: { lat: 16.07089, lng: 108.2415 }, pick: true, popular: true, source: S.gvs },
  { id: "dn-cho-con", name: "Chợ Cồn", city: DN, area: "Hai Chau", address: "290 Hùng Vương, Hải Châu", cuisine: "Market food stalls", needs: ["vietnamese"], geo: { lat: 16.06802, lng: 108.21433 }, pick: true, source: S.gvs },
  { id: "ha-cao-lau-thanh", name: "Cao Lầu Thanh", city: HA, area: "Old Town", address: "26 Thái Phiên, Hội An", cuisine: "Cao lầu noodles", needs: ["vietnamese"], geo: { lat: 15.87992, lng: 108.32844 }, pick: true, source: S.gvs },
  { id: "ha-com-ga-ba-buoi", name: "Cơm Gà Bà Buội", city: HA, area: "Old Town", address: "22 Phan Châu Trinh, Hội An", cuisine: "Hoi An chicken rice", needs: ["vietnamese"], geo: { lat: 15.87855, lng: 108.32884 }, pick: true, source: S.gvs },
  { id: "ha-com-ga-ba-nga", name: "Cơm Gà Bà Nga", city: HA, area: "Old Town", address: "8 Phan Châu Trinh, Hội An", cuisine: "Hoi An chicken rice", needs: ["vietnamese"], geo: { lat: 15.87845, lng: 108.32911 }, pick: true, source: S.gvs },
  { id: "ha-white-rose", name: "White Rose Restaurant", city: HA, area: "Old Town", address: "533 Hai Bà Trưng, Hội An", cuisine: "White rose dumplings", needs: ["vietnamese"], geo: { lat: 15.8815, lng: 108.32785 }, pick: true, source: S.gvs },
  { id: "ha-banh-mi-phuong", name: "Bánh Mì Phượng", city: HA, area: "Old Town", address: "2B Phan Châu Trinh, Hội An", cuisine: "Bánh mì", needs: ["vietnamese"], geo: { lat: 15.87823, lng: 108.32939 }, pick: true, source: S.gvs },
  { id: "ha-madam-khanh", name: "Madam Khanh", city: HA, area: "Old Town", address: "115 Trần Cao Vân, Hội An", cuisine: "Bánh mì", needs: ["vietnamese"], geo: { lat: 15.88152, lng: 108.32712 }, pick: true, source: S.gvs },
  { id: "dn-limoncello", name: "Limoncello", city: DN, area: "Hai Chau", address: "187 Trần Phú, Hải Châu", cuisine: "Italian", needs: ["italian"], geo: { lat: 16.0662, lng: 108.22322 }, pick: true, source: S.gvs },
  { id: "dn-red-sky", name: "Red Sky Steakhouse", city: DN, area: "Hai Chau", address: "248 Trần Phú, Hải Châu", cuisine: "Steakhouse", needs: ["american"], geo: { lat: 16.06395, lng: 108.2233 }, pick: true, source: S.gvs },
  { id: "dn-olivias", name: "Olivia’s Prime Steakhouse", city: DN, area: "Hai Chau", address: "74 Bạch Đằng, Hải Châu", cuisine: "Steakhouse", michelin: "selected", needs: ["american", "michelin"], geo: { lat: 16.0706, lng: 108.22472 }, pick: true, popular: true, source: S.gvs },
  { id: "dn-cucina-luca", name: "Cucina Luca", city: DN, area: "An Thuong", address: "05 An Thượng 7, Ngũ Hành Sơn", cuisine: "Italian", needs: ["italian"], geo: { lat: 16.0495, lng: 108.2447 }, pick: true, popular: true, source: S.western },
  { id: "dn-chops", name: "Chops Da Nang", city: DN, area: "An Thuong", address: "An Thượng area, Ngũ Hành Sơn", cuisine: "Burgers", needs: ["american"], geo: { lat: 16.049, lng: 108.2442 }, pick: true, source: S.gvs },
  { id: "dn-my-casa", name: "My Casa", city: DN, area: "Son Tra", address: "53 Morrison, Sơn Trà", cuisine: "Spanish & Mediterranean", needs: ["european"], geo: { lat: 16.07453, lng: 108.23665 }, pick: true, popular: true, source: S.gvs },

  // ---- MICHELIN Guide Vietnam 2026, Da Nang (distinction per the city tourism portal, address per Visit Da Nang) ----
  { id: "dn-nen", name: "Nén Danang", city: DN, area: "My An", address: "16 Mỹ Đa Tây 2, Ngũ Hành Sơn", cuisine: "Contemporary Vietnamese tasting menu", michelin: "green", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-the-temptation", name: "The Temptation", city: DN, area: "An Hai", address: "125 Hồ Nghinh, An Hải", cuisine: "French contemporary", michelin: "selected", needs: ["european", "michelin"], source: S.michelinAddr },
  { id: "dn-luk-lak", name: "Luk Lak", city: DN, area: "Hai Chau", address: "28 Bạch Đằng, Hải Châu", cuisine: "Vietnamese classics by the river", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-madame-lan", name: "Madame Lân", city: DN, area: "Hai Chau", address: "4 Bạch Đằng, Hải Châu", cuisine: "Dishes from every region of Vietnam", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-bep-cuon", name: "Bếp Cuốn", city: DN, area: "An Hai", address: "31-33 Trần Bạch Đằng, An Hải", cuisine: "Vietnamese rolls and wraps", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-be-ni-2", name: "Bé Ni 2", city: DN, area: "An Hai", address: "228 Võ Nguyên Giáp, An Hải", cuisine: "Rice dishes by day, shellfish at night", michelin: "bib", hours: "Open 24/7 (per source)", needs: ["seafood", "vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-my-hanh-seafood", name: "Mỹ Hạnh Seafood", city: DN, area: "An Hai", address: "3-5 Võ Nguyên Giáp, An Hải", cuisine: "Beachfront seafood", michelin: "selected", needs: ["seafood", "michelin"], source: S.michelinAddr },
  { id: "dn-be-man", name: "Bé Mặn", city: DN, area: "Son Tra", address: "Lot 9, Võ Nguyên Giáp, Sơn Trà", cuisine: "Seafood", michelin: "selected", needs: ["seafood", "michelin"], source: S.michelinAddr },
  { id: "dn-moc-quan", name: "Mộc Quán Seafood", city: DN, area: "An Hai", address: "26 Tô Hiến Thành, An Hải", cuisine: "Seafood, lobster in garlic butter", michelin: "selected", needs: ["seafood", "michelin"], source: S.michelinAddr },
  { id: "dn-mi-quang-1a", name: "Mì Quảng 1A", city: DN, area: "Hai Chau", address: "1A Hải Phòng, Hải Châu", cuisine: "Mì Quảng with pork, shrimp and chicken", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-mi-quang-co-sau", name: "Mỳ Quảng Cô Sáu", city: DN, area: "An Hai", address: "397 Trần Hưng Đạo, An Hải", cuisine: "Mì Quảng with rice-paper pork belly", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-nu-do-kitchen", name: "Nu Đồ Kitchen", city: DN, area: "My An", address: "11/1 Lưu Quang Thuận, Ngũ Hành Sơn", cuisine: "Four kinds of Mì Quảng", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-bun-cha-ca-ba-hoa", name: "Bún Chả Cá Bà Hoa", city: DN, area: "Hai Chau", address: "27 Lê Hồng Phong, Hải Châu", cuisine: "Fish cake noodle soup", michelin: "selected", needs: ["vietnamese", "seafood", "michelin"], source: S.michelinAddr },
  { id: "dn-bun-rieu-cua-39", name: "Bún Riêu Cua 39", city: DN, area: "Hai Chau", address: "39 Lê Hồng Phong, Hải Châu", cuisine: "Crab noodle soup", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-ba-dong", name: "Bà Đông", city: DN, area: "Hai Chau", address: "Hải Châu (sources give two addresses)", cuisine: "Noodles with fish-sauce dressing", michelin: "bib", addressCheck: true, needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-banh-canh-yen", name: "Bánh Canh Yến", city: DN, area: "Hai Chau", address: "253 Nguyễn Hoàng, Hải Châu", cuisine: "Thick bánh canh noodle soup", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-bun-bo-ba-thuong", name: "Bún Bò Huế Bà Thương", city: DN, area: "Hai Chau", address: "23 Trần Quốc Toản, Hải Châu", cuisine: "Spicy lemongrass beef noodle soup", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-le-gia-khang", name: "Lê Gia Khang", city: DN, area: "My An", address: "19 Lê Quang Đạo, Ngũ Hành Sơn", cuisine: "Huế-style beef noodle soup", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-bun-bo-ba-roi", name: "Bún Bò Bà Rơi", city: DN, area: "Hoa Cuong", address: "5 Phan Thanh Tài, Hòa Cường", cuisine: "Huế-style beef noodle soup", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-bun-bo-ba-dieu", name: "Bún Bò Bà Diệu", city: DN, area: "Thanh Khe", address: "17 Trần Tống, Thanh Khê", cuisine: "Beef noodle soup", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-banh-xeo-76", name: "Bánh Xèo 76", city: DN, area: "My An", address: "85A Lê Văn Hưu, Ngũ Hành Sơn", cuisine: "Bánh xèo and charcoal-grilled pork", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-banh-xeo-co-ba", name: "Bánh Xèo Tôm Nhảy Cô Ba", city: DN, area: "Hoa Cuong", address: "248 Trưng Nữ Vương, Hòa Cường", cuisine: "Thin bánh xèo with shrimp", michelin: "bib", needs: ["vietnamese", "seafood", "michelin"], source: S.michelinAddr },
  { id: "dn-nam-hien", name: "Năm Hiền", city: DN, area: "Thanh Khe", address: "46 Phan Thanh, Thanh Khê", cuisine: "Crispy bánh xèo with beef, squid or shrimp", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-banh-beo-banh-dap", name: "Bánh Bèo – Bánh Đập", city: DN, area: "Hai Chau", address: "251 Phan Châu Trinh, Hải Châu", cuisine: "Central Vietnamese rice cakes", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-di-hoa", name: "Dì Hoa", city: DN, area: "Hoa Cuong", address: "62/2A Núi Thành, Hòa Cường", cuisine: "Da Nang rice-paper snacks", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-phu-hong", name: "Phú Hồng", city: DN, area: "Hai Chau", address: "19 Yên Bái, Hải Châu", cuisine: "Grilled pork noodles", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-quan-nhan", name: "Quán Nhân", city: DN, area: "My An", address: "83 Phan Tứ, Ngũ Hành Sơn", cuisine: "Duck porridge", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-co-chu-nho", name: "Cô Chủ Nhỏ", city: DN, area: "My An", address: "36 Phan Tứ, Ngũ Hành Sơn", cuisine: "Duck porridge and poached duck", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-ba-vui", name: "Bà Vui", city: DN, area: "Hai Chau", address: "55 Lê Hồng Phong, Hải Châu", cuisine: "Chicken noodle soup and chicken sticky rice", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-que-xua", name: "Quê Xưa", city: DN, area: "Hoa Cuong", address: "165-167 Núi Thành, Hòa Cường", cuisine: "Local Vietnamese restaurant", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-an-thoi", name: "Ăn Thôi", city: DN, area: "Hai Chau", address: "Hải Châu (sources give two addresses)", cuisine: "Vietnamese home cooking", michelin: "bib", addressCheck: true, needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-thia-go", name: "Thìa Gỗ", city: DN, area: "My An", address: "53 Phan Thúc Duyện, Ngũ Hành Sơn", cuisine: "Phở in clear beef-bone broth", michelin: "bib", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-com-ga-lan", name: "Cơm Gà Lan", city: DN, area: "Hoa Cuong", address: "520 Trưng Nữ Vương, Hòa Cường", cuisine: "Chicken rice", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-shamballa", name: "Shamballa", city: DN, area: "An Hai", address: "277 Trần Hưng Đạo, An Hải", cuisine: "Vegetarian", michelin: "bib", needs: ["vegetarian", "michelin"], source: S.michelinAddr },
  { id: "dn-ngoc-chi", name: "Ngọc Chi Vegetarian", city: DN, area: "Hoa Cuong", address: "202 Hoàng Diệu, Hòa Cường", cuisine: "Vegetarian Vietnamese", michelin: "bib", needs: ["vegetarian", "vietnamese", "michelin"], source: S.michelinAddr },
  { id: "dn-rang", name: "Rang", city: DN, area: "My An", address: "384 Võ Nguyên Giáp, Ngũ Hành Sơn", cuisine: "Indian, known for biryani", michelin: "bib", needs: ["indian", "michelin"], source: S.michelinAddr },
  { id: "dn-indian-aroma", name: "Indian Aroma", city: DN, area: "My An", address: "69 Hoài Thanh, Ngũ Hành Sơn", cuisine: "Northern Indian", michelin: "bib", needs: ["indian", "michelin"], source: S.michelinAddr },

  // ---- Indian (more) ----
  { id: "dn-tandoori-trails", name: "Tandoori Trails", city: DN, area: "An Thuong", address: "52 An Thượng 29, Ngũ Hành Sơn", cuisine: "North & South Indian: tandoori, biryani, dosa", hours: "11:00 to 23:30 daily (per source)", note: "The GoVietStay team ate here in December 2026", pick: true, needs: ["indian"], source: S.spinach },
  { id: "dn-himalaya", name: "Himalaya Indian Restaurant", city: DN, area: "An Thuong", address: "12 An Thượng 5, Ngũ Hành Sơn", cuisine: "Indian, vegetarian and vegan friendly", needs: ["indian", "vegetarian"], source: S.indianDn },
  { id: "dn-gujarat", name: "Gujarat Indian Restaurant", city: DN, area: "My An", address: "39-41 Đỗ Bá, Ngũ Hành Sơn", cuisine: "100% vegetarian Indian (per source)", needs: ["indian", "vegetarian"], source: S.indianDn },
  { id: "dn-mumtaz", name: "Mumtaz Indian Restaurant", city: DN, area: "An Thuong", address: "4 An Thượng 6, Ngũ Hành Sơn", cuisine: "Indian", halal: "options", note: "Described as halal by the source; please confirm", needs: ["indian", "halal"], source: S.indianDn },
  { id: "dn-maharaja", name: "Maharaja Indian Restaurant", city: DN, area: "An Thuong", address: "9 An Thượng 2, Ngũ Hành Sơn", cuisine: "North Indian", needs: ["indian", "vegetarian"], source: S.indianDn },
  { id: "dn-vedas-kitchen", name: "Veda’s Kitchen", city: DN, area: "An Thuong", address: "29 An Thượng 3, Ngũ Hành Sơn", cuisine: "Indian", needs: ["indian"], source: S.indianDn },
  { id: "dn-patakka", name: "Patakka Indian Restaurant", city: DN, area: "My An", address: "73 Trần Bạch Đằng, Ngũ Hành Sơn", cuisine: "Indian", needs: ["indian", "vegetarian"], source: S.indianDn },
  { id: "dn-maazi", name: "MAAZI Da Nang", city: DN, area: "Hai Chau", address: "264 Trần Phú, Hải Châu", cuisine: "Indian", needs: ["indian"], source: S.indianDn },

  // ---- Halal (wording per source; confirm before going) ----
  { id: "dn-yalla-halal", name: "Yalla Halal Restaurant", city: DN, area: "An Hai", address: "393 Trần Hưng Đạo, An Hải", cuisine: "Arabic & Vietnamese", needs: ["halal", "middle-eastern", "vietnamese"], halal: "certified", note: "Halal Vietnam certificate valid to May 2027 (per source)", source: S.halalNavi },
  { id: "dn-amaya-cafe", name: "Amaya Cà Phê", city: DN, area: "An Hai", address: "179 Đặng Vũ Hỷ, An Hải", cuisine: "Halal Vietnamese brunch & coffee", needs: ["halal", "coffee", "vietnamese"], halal: "certified", note: "No pork, no alcohol (per source)", source: S.halalNavi },
  { id: "dn-lazeez", name: "Lazeez Indian Halal Restaurant", city: DN, area: "An Hai", address: "Lô i09 Phạm Văn Đồng, An Hải", cuisine: "Indian", needs: ["halal", "indian"], halal: "certified", source: S.halalNavi },
  { id: "dn-pho-hub-do-ba", name: "Phở Hub (Đỗ Bá)", city: DN, area: "My An", address: "222 Đỗ Bá, Ngũ Hành Sơn", cuisine: "Halal phở & bánh mì", needs: ["halal", "vietnamese"], halal: "certified", source: S.halalNavi },
  { id: "dn-pho-hub-nct", name: "Phở Hub (Nguyễn Chí Thanh)", city: DN, area: "Hai Chau", address: "181 Nguyễn Chí Thanh, Hải Châu", cuisine: "Halal phở & bún chả", needs: ["halal", "vietnamese"], halal: "certified", source: S.halalNavi },
  { id: "ha-pho-hub-signature", name: "Phở Hub Signature Hội An", city: HA, area: "An Bang", address: "An Bàng area, Hội An", cuisine: "Halal phở", needs: ["halal", "vietnamese"], halal: "certified", addressCheck: true, source: S.halalNavi },
  { id: "dn-istanbul-anatolian", name: "Istanbul Anatolian Kebab House", city: DN, area: "My An", address: "58 Lê Quang Đạo, Ngũ Hành Sơn", cuisine: "Turkish kebab", needs: ["halal", "middle-eastern"], halal: "certified", source: S.halalNavi },
  { id: "dn-istanbul-gourmet", name: "Istanbul Gourmet", city: DN, area: "My An", address: "75 Trần Bạch Đằng, Ngũ Hành Sơn", cuisine: "Turkish", needs: ["halal", "middle-eastern"], halal: "certified", source: S.halalNavi },
  { id: "dn-sultan-istanbul", name: "Sultan Istanbul Kebab", city: DN, area: "Hai Chau", address: "250 Trần Phú, Hải Châu", cuisine: "Turkish kebab", needs: ["halal", "middle-eastern"], halal: "certified", source: S.halalNavi },
  { id: "dn-royale-lounge", name: "Royale Lounge (Peninsula Hotel)", city: DN, area: "Son Tra", address: "Level 28, 84 Võ Nguyên Giáp", cuisine: "Halal buffet & lounge", needs: ["halal"], halal: "certified", source: S.halalNavi },
  { id: "dn-halal-karim", name: "Halal Food Karim", city: DN, area: "An Hai", address: "186 Trần Hưng Đạo, An Hải", cuisine: "Malaysian & Vietnamese", needs: ["halal", "middle-eastern", "vietnamese"], halal: "listed", source: S.hcv },
  { id: "dn-batik", name: "Batik Restro", city: DN, area: "My An", address: "190-192 Đỗ Bá, Ngũ Hành Sơn", cuisine: "Malaysian", needs: ["halal", "middle-eastern"], halal: "listed", source: S.hcv },
  { id: "dn-kababish", name: "Kababish Halal Restaurant", city: DN, area: "My An", address: "69/15 Trần Khánh Dư, Ngũ Hành Sơn", cuisine: "Pakistani", needs: ["halal", "indian"], halal: "reported", source: S.halalNavi },
  { id: "dn-ozturk", name: "Öztürk Halal Turkish Restaurant", city: DN, area: "An Hai", address: "254 Hồ Nghinh, An Hải", cuisine: "Turkish", needs: ["halal", "middle-eastern"], halal: "reported", source: S.halalNavi },
  { id: "dn-ketchup-ha-bong", name: "The Ketchup (Hà Bổng)", city: DN, area: "An Hai", address: "20 Hà Bổng, An Hải", cuisine: "Turkish & Russian", needs: ["halal", "central-asian", "middle-eastern"], halal: "reported", source: S.halalNavi },
  { id: "dn-ketchup-vng", name: "The Ketchup (Võ Nguyên Giáp)", city: DN, area: "My An", address: "298 Võ Nguyên Giáp, Ngũ Hành Sơn", cuisine: "Turkish & Central Asian", needs: ["halal", "central-asian", "middle-eastern"], halal: "reported", source: S.halalNavi },
  { id: "dn-benaras", name: "Benaras Central", city: DN, area: "My An", address: "207 Nguyễn Văn Thoại, An Hải", cuisine: "Indian", needs: ["halal", "indian", "vegetarian"], halal: "options", note: "Halal options, not every dish (per source)", source: S.halalNavi },
  { id: "dn-selera", name: "Selera Halal Danang", city: DN, area: "Hoa Cuong", address: "K664/37 Trưng Nữ Vương, Hòa Cường", cuisine: "Malaysian", needs: ["halal", "middle-eastern"], halal: "reported", source: S.halalNavi },
  { id: "dn-maxim-halal", name: "Maxim Halal Restaurant & Cafe", city: DN, area: "My An", address: "103 An Dương Vương, Ngũ Hành Sơn", cuisine: "Halal cafe & burgers", needs: ["halal", "american", "coffee"], halal: "reported", source: S.halalNavi },
  { id: "dn-rioni", name: "Rioni Georgian Restaurant", city: DN, area: "An Thuong", address: "31-32 Đỗ Bí, Ngũ Hành Sơn", cuisine: "Georgian", needs: ["central-asian", "halal"], halal: "options", note: "Listed as Muslim-friendly (per source)", source: S.hcv },
  { id: "ha-tasty-house", name: "Tasty House", city: HA, area: "Old Town", address: "27 Thoại Ngọc Hầu, Hội An", cuisine: "Vietnamese & Indian", needs: ["halal", "indian", "vietnamese"], halal: "reported", note: "Prayer room upstairs (per source)", source: S.halalNavi },
  { id: "ha-babas-kitchen", name: "Baba’s Kitchen", city: HA, area: "Old Town", address: "Old Town, Hội An (sources give two addresses)", cuisine: "Indian", needs: ["indian", "halal", "vegetarian"], halal: "options", addressCheck: true, source: S.halalNavi },

  // ---- Japanese ----
  { id: "dn-akataiyo", name: "Akataiyo", city: DN, area: "Hai Chau", address: "54 Nguyễn Du, Hải Châu", cuisine: "Sushi, ramen, okonomiyaki", needs: ["japanese"], source: S.mikazuki },
  { id: "dn-dasushi", name: "Dasushi", city: DN, area: "Thanh Khe", address: "268 Nguyễn Văn Linh, Thanh Khê", cuisine: "Casual sushi & Japanese BBQ", needs: ["japanese"], source: S.mikazuki },
  { id: "dn-umi-izakaya", name: "Umi Izakaya", city: DN, area: "Hai Chau", address: "91 Hoàng Văn Thụ, Hải Châu", cuisine: "Izakaya", needs: ["japanese"], source: S.mikazuki },
  { id: "dn-izakaya-idaten", name: "Izakaya Idaten", city: DN, area: "Hai Chau", address: "32 Thái Phiên, Hải Châu", cuisine: "Izakaya", needs: ["japanese"], source: S.mikazuki },
  { id: "dn-sushi-be", name: "Sushi Bê", city: DN, area: "Hai Chau", address: "38 Nguyễn Chí Thanh, Hải Châu", cuisine: "Sushi & seafood bowls", needs: ["japanese", "seafood"], source: S.mikazuki },
  { id: "dn-kanpai", name: "Kanpai Izakaya & Sushi", city: DN, area: "My An", address: "92-96 Đỗ Bá, Ngũ Hành Sơn", cuisine: "Izakaya & sushi, omakase", needs: ["japanese"], source: S.mikazuki },
  { id: "dn-maruten", name: "Maruten Sushi-Soba", city: DN, area: "My An", address: "127 Lê Quang Đạo, Ngũ Hành Sơn", cuisine: "Sushi & soba", needs: ["japanese"], source: S.mikazuki },
  { id: "dn-ramen-yushoken", name: "Ramen Yushoken", city: DN, area: "Hai Chau", address: "21 Hoàng Văn Thụ, Hải Châu", cuisine: "Ramen", needs: ["japanese"], source: S.mikazuki },

  // ---- Korean ----
  { id: "dn-gogubnam", name: "Gogubnam Korean BBQ", city: DN, area: "An Hai", address: "98 Dương Đình Nghệ, An Hải", cuisine: "Korean BBQ", needs: ["korean"], source: S.korean },
  { id: "dn-korea-bbq-house", name: "Korea BBQ House", city: DN, area: "My An", address: "170-172 Trần Bạch Đằng, Ngũ Hành Sơn", cuisine: "Korean BBQ", needs: ["korean"], source: S.korean },
  { id: "dn-3-big", name: "3 Big Korean BBQ & Hotpot", city: DN, area: "Hai Chau", address: "134 Phan Châu Trinh, Hải Châu", cuisine: "Korean BBQ buffet & hotpot", needs: ["korean"], source: S.korean },
  { id: "dn-golden-meat", name: "Golden Meat House", city: DN, area: "My An", address: "100 Trần Bạch Đằng, Ngũ Hành Sơn", cuisine: "Korean BBQ", needs: ["korean"], source: S.korean },
  { id: "dn-from-soul", name: "From Soul", city: DN, area: "Hai Chau", address: "202 Trần Phú, Hải Châu", cuisine: "Korean home food", needs: ["korean"], source: S.korean },
  { id: "dn-dagi", name: "DAGI Korean Food", city: DN, area: "Hai Chau", address: "19 Pasteur, Hải Châu", cuisine: "Korean BBQ & noodles", needs: ["korean"], source: S.korean },
  { id: "dn-the-galbi", name: "The Galbi", city: DN, area: "An Thuong", address: "129-130 Hoàng Kế Viêm, Ngũ Hành Sơn", cuisine: "Korean BBQ", needs: ["korean"], popular: true, source: S.foodtrippers },
  { id: "dn-fortune", name: "Fortune", city: DN, area: "An Thuong", address: "44 An Thượng 32, Ngũ Hành Sơn", cuisine: "Korean & Chinese", needs: ["korean", "chinese"], note: "11:00 to 21:30 (per source)", source: S.gurutto },

  // ---- Chinese & dim sum ----
  { id: "dn-crystal-jade", name: "Crystal Jade Kitchen", city: DN, area: "Son Tra", address: "Vincom, 496 Ngô Quyền, Sơn Trà", cuisine: "Hong Kong dim sum", needs: ["chinese"], source: S.dimsum },
  { id: "dn-mandarin-hk", name: "Mandarin HongKong Hotpot & Dimsum", city: DN, area: "Hai Chau", address: "182 Bạch Đằng, Hải Châu", cuisine: "Hotpot & dim sum", needs: ["chinese"], source: S.dimsum },
  { id: "dn-phi-lu", name: "Phì Lũ", city: DN, area: "Hai Chau", address: "225 Nguyễn Chí Thanh, Hải Châu", cuisine: "Hong Kong dim sum", needs: ["chinese"], source: S.dimsum },
  { id: "dn-golden-dragon", name: "The Golden Dragon (Grand Mercure)", city: DN, area: "Hai Chau", address: "Grand Mercure Danang, Lot A1 Green Island, Hải Châu", cuisine: "Chinese", needs: ["chinese"], source: S.dimsum },
  { id: "dn-chin-meshi", name: "Chin Meshi", city: DN, area: "Hai Chau", address: "23 Thái Phiên, Hải Châu", cuisine: "Japanese & Sichuan", needs: ["chinese", "japanese"], source: S.foodtrippers },
  { id: "dn-bao-fam", name: "Bao Fam", city: DN, area: "Hai Chau", address: "562-564 Trưng Nữ Vương, Hải Châu", cuisine: "Taiwanese steamed buns", needs: ["chinese"], source: S.dimsum },

  // ---- Indian (more) ----
  { id: "ha-ganesh", name: "Ganesh Indian Restaurant", city: HA, area: "Old Town", address: "99 Phan Châu Trinh, Hội An", cuisine: "Indian", needs: ["indian", "vegetarian"], source: S.indianHa },

  // ---- Italian & European ----
  { id: "dn-pizza-4ps", name: "Pizza 4P’s", city: DN, area: "Hai Chau", address: "8 Hoàng Văn Thụ, Hải Châu", cuisine: "Neapolitan-style pizza", needs: ["italian"], popular: true, source: S.foodtrippers },
  { id: "dn-torino", name: "Torino Restaurant & Bakery", city: DN, area: "An Thuong", address: "164 Châu Thị Vĩnh Tế, Ngũ Hành Sơn", cuisine: "Italian", needs: ["italian"], source: S.foodtrippers },
  { id: "dn-si-dining", name: "Si Dining", city: DN, area: "Khue My", address: "1 Giang Châu 2, Ngũ Hành Sơn", cuisine: "Italian fine dining", michelin: "selected", needs: ["italian", "european", "michelin"], source: S.western },
  { id: "dn-le-comptoir", name: "Le Comptoir", city: DN, area: "My An", address: "16 Chế Lan Viên, Ngũ Hành Sơn", cuisine: "French", michelin: "selected", needs: ["european", "michelin"], source: S.western },
  { id: "dn-la-maison-1888", name: "La Maison 1888", city: DN, area: "Son Tra", address: "InterContinental, Sơn Trà Peninsula", cuisine: "French fine dining", michelin: "star", needs: ["european", "michelin"], source: S.foodtrippers },
  { id: "dn-the-gypsy", name: "The Gypsy", city: DN, area: "Hai Chau", address: "Rooftop, New Orient Hotel, 20 Đống Đa, Hải Châu", cuisine: "Modern Mediterranean", needs: ["european"], source: S.western },
  { id: "dn-caliz", name: "Cáliz Wine Bar", city: DN, area: "An Thuong", address: "47-49 An Thượng 3, Ngũ Hành Sơn", cuisine: "Spanish wine bar & tapas", needs: ["european"], source: S.western },
  { id: "dn-seedeats", name: "seedeats", city: DN, area: "An Hai", address: "139 Chính Hữu, An Hải", cuisine: "Mediterranean healthy brunch", needs: ["european", "coffee"], source: S.western },
  { id: "ha-good-morning-vietnam", name: "Good Morning Vietnam", city: HA, area: "Old Town", address: "11 Lê Lợi, Hội An", cuisine: "Italian", needs: ["italian"], source: S.hoiana },
  { id: "ha-luna-dautunno", name: "Luna d’Autunno", city: HA, area: "An Bang", address: "6 Cẩm An, near An Bàng Beach", cuisine: "Italian", needs: ["italian"], source: S.hoiana },
  { id: "ha-le-cabanon", name: "Le Cabanon", city: HA, area: "Old Town", address: "53 Công Nữ Ngọc Hoa, Hội An", cuisine: "French", needs: ["european"], source: S.hoiana },
  { id: "ha-mix", name: "MIX Restaurant", city: HA, area: "Old Town", address: "70 Lê Lợi, Hội An", cuisine: "Greek", needs: ["european"], source: S.hoiana },
  { id: "ha-hill-station", name: "The Hill Station", city: HA, area: "Cam Chau", address: "321 Nguyễn Duy Hiệu, Hội An", cuisine: "European", needs: ["european"], source: S.hoiana },

  // ---- Burgers, BBQ & steak ----
  { id: "dn-burger-bros", name: "Burger Bros.", city: DN, area: "An Thuong", address: "31 An Thượng 4, Ngũ Hành Sơn", cuisine: "Burgers", needs: ["american"], popular: true, source: S.foodtrippers },
  { id: "dn-poombas", name: "Poomba’s Smokehouse", city: DN, area: "My An", address: "195 Lê Quang Đạo, Ngũ Hành Sơn", cuisine: "American BBQ", needs: ["american"], source: S.western },
  { id: "dn-section-30", name: "Section 30", city: DN, area: "An Thuong", address: "An Thượng 30, Ngũ Hành Sơn", cuisine: "Smash burgers & craft beer", needs: ["american"], source: S.western },
  { id: "dn-taco-ngon", name: "Taco NGON", city: DN, area: "Son Tra", address: "80/59 Lê Hữu, An Hải", cuisine: "Mexican-style tacos", needs: ["american"], source: S.foodtrippers },
  { id: "ha-chops", name: "Chops Hội An", city: HA, area: "Old Town", address: "61A Phan Châu Trinh, Hội An", cuisine: "Burgers", needs: ["american"], source: S.hoiana },

  // ---- Vegetarian & vegan ----
  { id: "dn-roots", name: "Roots Plant-based Cafe", city: DN, area: "My An", address: "27 Trần Bạch Đằng, Ngũ Hành Sơn", cuisine: "Vegan cafe", needs: ["vegetarian", "coffee"], popular: true, source: S.vegDn },
  { id: "dn-loving-vegan", name: "Loving Vegan", city: DN, area: "My An", address: "61 Lê Quang Đạo, Ngũ Hành Sơn", cuisine: "Vegan", needs: ["vegetarian"], source: S.vegDn },
  { id: "dn-chickpea", name: "Chickpea Eatery Da Nang", city: DN, area: "An Hai", address: "185 Đặng Vũ Hỷ, An Hải", cuisine: "Vegan", needs: ["vegetarian"], popular: true, source: S.vegDn },
  { id: "dn-sangha", name: "Sangha Vegetarian", city: DN, area: "Hai Chau", address: "84 Hoàng Văn Thụ, Hải Châu", cuisine: "Vegetarian", needs: ["vegetarian", "vietnamese"], source: S.vegDn },
  { id: "dn-khong-vegan", name: "KHONG Vegan Kitchen", city: DN, area: "My An", address: "81 Phan Tôn, Ngũ Hành Sơn", cuisine: "Vegan", needs: ["vegetarian"], source: S.vegDn },
  { id: "dn-kurumi", name: "Kurumi Healthy Vegan", city: DN, area: "My An", address: "175 Bà Huyện Thanh Quan, Ngũ Hành Sơn", cuisine: "Vegan food & desserts", needs: ["vegetarian"], popular: true, source: S.vegDn },
  { id: "ha-minh-hien", name: "Minh Hiền Vegetarian", city: HA, area: "Old Town", address: "26/16 Thái Phiên, Hội An", cuisine: "Vegetarian Vietnamese", needs: ["vegetarian", "vietnamese"], source: S.vegHa },
  { id: "ha-ba-dam", name: "Bà Đậm Vegetarian", city: HA, area: "Old Town", address: "71/20 Phan Châu Trinh, Hội An", cuisine: "Vegetarian Vietnamese", needs: ["vegetarian", "vietnamese"], source: S.vegHa },
  { id: "ha-chickpea", name: "Chickpea Eatery Hội An", city: HA, area: "Old Town", address: "86 Phan Châu Trinh, Hội An", cuisine: "Vegan", needs: ["vegetarian"], popular: true, source: S.vegHa },
  { id: "ha-v-vegan", name: "V Vegan", city: HA, area: "Old Town", address: "108 Nguyễn Thái Học, Hội An", cuisine: "Vegan", needs: ["vegetarian"], source: S.vegHa },
  { id: "ha-nhat-da", name: "Nhật Da Vegan", city: HA, area: "Old Town", address: "98 Phan Châu Trinh, Hội An", cuisine: "Vegan Vietnamese", needs: ["vegetarian", "vietnamese"], source: S.vegHa },
  { id: "ha-rau-oi", name: "Rau Ơi Eatery", city: HA, area: "Cam Chau", address: "110 Trần Nhân Tông, Hội An", cuisine: "Vegetarian", needs: ["vegetarian"], source: S.vegHa },

  // ---- More Vietnamese & coffee ----
  { id: "dn-mi-quang-ba-mua", name: "Mì Quảng Bà Mua", city: DN, area: "An Thuong", address: "40 Ngũ Hành Sơn, Bắc Mỹ Phú", cuisine: "Mì Quảng", needs: ["vietnamese"], source: S.foodtrippers },
  { id: "dn-com-ga-a-hai", name: "Cơm Gà A Hải", city: DN, area: "Hai Chau", address: "94-100 Thái Phiên, Hải Châu", cuisine: "Chicken rice", needs: ["vietnamese"], source: S.foodtrippers },
  { id: "dn-bep-hen", name: "Bếp Hên", city: DN, area: "Hai Chau", address: "47 Lê Hồng Phong, Hải Châu", cuisine: "Vietnamese home cooking", michelin: "selected", needs: ["vietnamese", "michelin"], source: S.foodtrippers },
  { id: "dn-noi-cafe", name: "Nối Cafe", city: DN, area: "Hai Chau", address: "K113/18 Nguyễn Chí Thanh, Hải Châu", cuisine: "Egg coffee", needs: ["coffee"], source: S.foodtrippers },
  { id: "dn-gold-star", name: "Gold Star Coffee", city: DN, area: "Hai Chau", address: "16 Thái Phiên, Hải Châu", cuisine: "Coffee", needs: ["coffee"], source: S.foodtrippers },
  { id: "dn-brewman", name: "Brewman Coffee Concept", city: DN, area: "Hai Chau", address: "21 Thái Phiên, Hải Châu", cuisine: "Specialty coffee", needs: ["coffee"], source: S.foodtrippers },
  { id: "dn-43-factory", name: "43 Factory Coffee", city: DN, area: "My An", address: "Lô 419-422 Ngô Thì Sỹ, Ngũ Hành Sơn", cuisine: "Specialty coffee roastery", needs: ["coffee"], source: S.foodtrippers },
  { id: "dn-danasol", name: "Danasol Eatery & Cafe", city: DN, area: "An Hai", address: "117 Đặng Vũ Hỷ, An Hải", cuisine: "Brunch cafe", needs: ["coffee"], source: S.western },
];

export const PLACE_IDS = FOOD_PLACES.map((p) => p.id);

export const HALAL_LABEL: Record<HalalLevel, string> = {
  certified: "Halal certified (per source)",
  listed: "On a halal registry",
  options: "Halal options",
  reported: "Halal reported by visitors",
};

export const MICHELIN_LABEL: Record<NonNullable<FoodPlace["michelin"]>, string> = {
  star: "MICHELIN Star",
  green: "MICHELIN Green Star",
  bib: "MICHELIN Bib Gourmand",
  selected: "MICHELIN Selected",
};
export const MICHELIN_SOURCE = S.michelin;

export const CITY_LABEL: Record<City, string> = { "da-nang": "Da Nang", "hoi-an": "Hoi An" };

/** Lower-case, strip Vietnamese and Latin accents, keep CJK/Cyrillic as is. */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const NEED_INDEX = NEEDS.map((n) => ({ id: n.id, words: n.keywords.map(normalize).filter((w) => w.length > 1) }));

/** Generic food words: they pick a need but say nothing about a specific place name. */
const NEED_WORDS = new Set(["food", "restaurant", "cafe", "halal", "vegan", "pizza", "burger", "sushi", "pho", "bbq", "korean", "japanese", "chinese", "indian", "italian", "seafood", "coffee"]);

/** Which needs a free-text query asks for. Short words must match a whole word. */
export function needsFromQuery(query: string): NeedId[] {
  const q = normalize(query);
  if (!q) return [];
  const padded = ` ${q} `;
  const found: NeedId[] = [];
  for (const n of NEED_INDEX) {
    const hit = n.words.some((w) => (w.length <= 3 && /^[a-z0-9 ]+$/.test(w) ? padded.includes(` ${w} `) : q.includes(w)));
    if (hit) found.push(n.id);
  }
  return found;
}

export type SearchInput = { query: string; needs: NeedId[]; city: City | "all" };
export type SearchResult = { places: FoodPlace[]; matchedNeeds: NeedId[]; matchedByName: boolean; unmatched: boolean };

export function searchPlaces({ query, needs, city }: SearchInput): SearchResult {
  const fromText = needsFromQuery(query);
  const active = [...new Set([...needs, ...fromText])];
  const q = normalize(query);
  const inCity = FOOD_PLACES.filter((p) => city === "all" || p.city === city);

  let places = active.length ? inCity.filter((p) => active.some((n) => p.needs.includes(n))) : inCity;
  let matchedByName = false;
  if (q && !fromText.length) {
    const words = q.split(" ").filter((w) => w.length > 1);
    const byName = inCity.filter((p) => {
      const hay = normalize(`${p.name} ${p.cuisine}`).replace(/-/g, " ");
      return hay.includes(q) || (words.length > 0 && words.every((w) => hay.includes(w)));
    });
    if (byName.length) {
      places = needs.length ? byName.filter((p) => needs.some((n) => p.needs.includes(n))) : byName;
      matchedByName = true;
    } else {
      places = [];
    }
  }
  const unmatched = Boolean(q) && !fromText.length && !matchedByName;
  const qWords = q.split(" ").filter((w) => w.length > 1);
  const nameHit = (p: FoodPlace) => {
    const n = normalize(`${p.name} ${p.cuisine}`).replace(/-/g, " ");
    const words = ` ${n} `;
    return qWords.filter((w) => !NEED_WORDS.has(w) && (w.length > 2 ? n.includes(w) : words.includes(` ${w} `))).length * 6;
  };
  const rank = (p: FoodPlace) =>
    nameHit(p) +
    (p.halal === "certified" && active.includes("halal") ? 4 : 0) + (p.pick ? 2 : 0) + (p.michelin ? 1.5 : 0) + (p.popular ? 1 : 0) + (p.addressCheck ? -1 : 0);
  places = [...places].sort((a, b) => rank(b) - rank(a));
  return { places, matchedNeeds: active, matchedByName, unmatched };
}

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

export function mapsSearchUrl(p: FoodPlace) {
  const city = p.city === "hoi-an" ? "Hội An" : "Đà Nẵng";
  const q = p.addressCheck ? `${p.name} ${city}` : `${p.name} ${p.address} ${city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function directionsUrl(p: FoodPlace) {
  if (p.geo) return `https://www.google.com/maps/dir/?api=1&destination=${p.geo.lat},${p.geo.lng}`;
  return mapsSearchUrl(p);
}

export const WHATSAPP_NUMBER = "84937762607";
export const TELEGRAM_BOT = "https://t.me/govietstay_travel_bot";

export function askWhatsAppUrl(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
