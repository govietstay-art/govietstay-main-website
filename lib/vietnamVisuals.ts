/**
 * Ảnh cho thị trường Việt Nam (/vi).
 *
 * Quy tắc bắt buộc — docs/market-hub/image-uniqueness-standard.md và chỉ thị CEO 20/12/2026:
 *  1. Một trang, một ảnh đầu. 31 URL tiếng Việt có 31 ảnh khác nhau; không trang nào dùng lại ảnh đầu của trang khác.
 *  2. Ảnh trùng khuôn hình tính là một. Nơi cùng một khuôn hình có nhiều file (Linh Ứng, Ngọ Môn, Hải Vân,
 *     tàu qua cầu cạn, mì Quảng, biển Mỹ Khê) chỉ một file được dùng trong toàn bộ map này.
 *  3. Không dùng ảnh sai thị trường hay ảnh khách chưa có hồ sơ đồng ý. Đã gỡ khỏi /vi:
 *     /happy-travelers/02462467f09771c928865.jpg (poster quảng cáo tiếng Nga),
 *     "Russian Banahill.jpg" (băng rôn tiếng Kazakh), "Russian Phu Quoc.jpg", "Isreal Danang.jpg",
 *     và /tour/ba-na-hills/reviews/*-google.png (ảnh chụp màn hình đánh giá của người khác).
 *     Đánh giá nay dẫn thẳng hồ sơ Google Maps chính chủ.
 *  4. Chưa có ảnh gia đình Việt được phép sử dụng, nên theo chỉ thị CEO ưu tiên ảnh phong cảnh và
 *     ẩm thực đúng điểm đến. Không dùng ảnh minh hoạ như thể khách đã mua dịch vụ.
 *  5. Alt tiếng Việt mô tả đúng nơi chốn; không gán quốc tịch cho người trong ảnh.
 */

export type VietnamVisualSet = {
  /** Ảnh đầu trang. Duy nhất cho từng URL. */
  hero: string;
  /** Alt tiếng Việt của ảnh đầu. */
  alt: string;
  /** Chú thích dưới ảnh. */
  caption: string;
  /** Nhóm vùng, dùng để chọn kho ảnh phụ. */
  area: "mien-trung" | "phu-quoc";
};

const PQ = "/tour/phuquoc/";

/** Khoá theo slug; chuỗi rỗng là hub /vi. */
const VISUALS: Record<string, VietnamVisualSet> = {
  "": {
    hero: "/tour/omakase.jpg",
    alt: "Chùa Linh Ứng và tượng Quán Thế Âm trên bán đảo Sơn Trà, nhìn ra vịnh Đà Nẵng",
    caption: "Chùa Linh Ứng, bán đảo Sơn Trà — Đà Nẵng",
    area: "mien-trung",
  },
  "tour-ba-na-hills": {
    hero: "/og/ba-na-hills.jpg",
    alt: "Cầu Vàng với đôi bàn tay đá trên đỉnh Bà Nà Hills",
    caption: "Cầu Vàng, Bà Nà Hills — Đà Nẵng",
    area: "mien-trung",
  },
  "gia-ve-ba-na-hills": {
    hero: "/tour/bana.jpg",
    alt: "Lối đi trên Cầu Vàng, Bà Nà Hills",
    caption: "Cầu Vàng, Bà Nà Hills — Đà Nẵng",
    area: "mien-trung",
  },
  "tour-cu-lao-cham": {
    hero: "/og/cham-island.jpg",
    alt: "Vùng nước trong và ghềnh đá ở Cù Lao Chàm, nơi khách lặn ngắm san hô",
    caption: "Cù Lao Chàm — Quảng Nam",
    area: "mien-trung",
  },
  "tour-hoi-an-rung-dua": {
    hero: "/og/coconut-forest.jpg",
    alt: "Cổng vào rừng dừa Bảy Mẫu ở Cẩm Thanh, Hội An",
    caption: "Rừng dừa Bảy Mẫu, Cẩm Thanh — Hội An",
    area: "mien-trung",
  },
  "tour-hue-tu-da-nang": {
    hero: "/og/hue.jpg",
    alt: "Ngọ Môn, cổng chính của Đại Nội Huế, lúc chiều muộn",
    caption: "Ngọ Môn, Đại Nội — Huế",
    area: "mien-trung",
  },
  "don-san-bay-da-nang": {
    hero: "/og/da-nang-dragon-bridge.jpg",
    alt: "Cầu Rồng bắc qua sông Hàn, Đà Nẵng, lên đèn buổi tối",
    caption: "Cầu Rồng, sông Hàn — Đà Nẵng",
    area: "mien-trung",
  },
  "thue-xe-da-nang-hoi-an": {
    hero: "/og/da-nang.jpg",
    alt: "Biển Đà Nẵng nhìn về phía nam, hướng đi Hội An",
    caption: "Bờ biển Đà Nẵng, hướng đi Hội An",
    area: "mien-trung",
  },
  "tour-3-dao-phu-quoc": {
    hero: "/tour/phuquoc/johns/trip3-may-rut-trong.jpg",
    alt: "Bãi biển và vùng nước nông ở nhóm đảo phía nam Phú Quốc nhìn từ trên cao",
    caption: "Nhóm đảo phía nam — Phú Quốc",
    area: "phu-quoc",
  },
  "tour-4-dao-phu-quoc-cap-treo": {
    hero: "/tour/phuquoc/tour-05-3.jpg",
    alt: "Cabin cáp treo Hòn Thơm đi trên mặt biển phía nam Phú Quốc",
    caption: "Cáp treo Hòn Thơm — Phú Quốc",
    area: "phu-quoc",
  },
  "don-san-bay-phu-quoc": {
    hero: "/taiwan/phu-quoc-aerial-1200.webp",
    alt: "Dải bờ biển dài và hàng dừa ở Phú Quốc nhìn từ trên cao",
    caption: "Bờ biển Phú Quốc",
    area: "phu-quoc",
  },
  "thue-xe-phu-quoc": {
    hero: "/tour/phuquoc/tour-07-2.jpg",
    alt: "Khu Sunset Town ở phía nam đảo Phú Quốc nhìn từ trên cao",
    caption: "Sunset Town, nam đảo — Phú Quốc",
    area: "phu-quoc",
  },
  "combo-da-nang-3-tour": {
    hero: "/tour/hoi-an-coconut-forest/gallery/lantern-boat-guests.webp",
    alt: "Khách của GoVietStay ngồi trên thuyền đèn lồng ở Hội An",
    caption: "Thuyền đèn lồng buổi tối — Hội An",
    area: "mien-trung",
  },
  "combo-da-nang-3n2d": {
    hero: "/local-food/dragon-bridge-food.jpg",
    alt: "Mâm đồ ăn miền Trung dọn bên sông Hàn, phía sau là cầu Rồng",
    caption: "Ăn tối bên sông Hàn — Đà Nẵng",
    area: "mien-trung",
  },
  "combo-da-nang-4n3d": {
    hero: "/og/hai-van.jpg",
    alt: "Những khúc cua của đèo Hải Vân nhìn từ trên cao",
    caption: "Đèo Hải Vân — giữa Đà Nẵng và Huế",
    area: "mien-trung",
  },
  "combo-da-nang-gia-dinh": {
    hero: "/social/van-ride-2.webp",
    alt: "Gia đình khách của GoVietStay trên xe riêng có tài xế",
    caption: "Xe riêng đưa đón cả nhà — ảnh GoVietStay",
    area: "mien-trung",
  },
  "combo-phu-quoc-3n2d": {
    hero: "/tour/phuquoc/tour-01-3.jpg",
    alt: "Bãi cát trắng, hàng dừa và ghềnh đá ở Phú Quốc",
    caption: "Một bãi biển ở Phú Quốc",
    area: "phu-quoc",
  },
  "combo-phu-quoc-4n3d": {
    hero: "/taiwan/phu-quoc-beach.webp",
    alt: "Vịnh nhỏ nhiều cây xanh và nước lặng ở Phú Quốc",
    caption: "Một vịnh nhỏ ở Phú Quốc",
    area: "phu-quoc",
  },
  "combo-phu-quoc-gia-dinh": {
    hero: "/tour/phuquoc/tour-06-3.jpg",
    alt: "Công viên nước với cầu trượt và hồ bơi ở Phú Quốc",
    caption: "Công viên nước — Phú Quốc",
    area: "phu-quoc",
  },
  "tour-rieng-da-nang-gia-dinh": {
    hero: "/tour/hoi-an-coconut-forest/gallery/basket-boat-guests.webp",
    alt: "Khách của GoVietStay đi thuyền thúng ở rừng dừa Bảy Mẫu, Hội An",
    caption: "Thuyền thúng rừng dừa Bảy Mẫu — Hội An",
    area: "mien-trung",
  },
  "tour-rieng-hoi-an": {
    hero: "/og/hoi-an.jpg",
    alt: "Phố cổ Hội An bên sông Hoài lúc chạng vạng",
    caption: "Phố cổ bên sông Hoài — Hội An",
    area: "mien-trung",
  },
  "tour-rieng-hue": {
    hero: "/og/heritage-train.jpg",
    alt: "Đoàn tàu chạy trên cầu cạn ven biển giữa Đà Nẵng và Huế",
    caption: "Cung đường sắt ven biển Đà Nẵng – Huế",
    area: "mien-trung",
  },
  "tour-rieng-phu-quoc-gia-dinh": {
    hero: "/tour/phuquoc/partner-2026/pq-08.jpg",
    alt: "Thuyền buồm hai thân neo trên vùng nước nông ở Phú Quốc",
    caption: "Thuyền buồm — Phú Quốc",
    area: "phu-quoc",
  },
  "du-lich-da-nang-tu-tuc": {
    hero: "/tour/hoaphuthanh.jpg",
    alt: "Khách chèo bè trên suối ở khu du lịch Hoà Phú Thành, phía tây Đà Nẵng",
    caption: "Hoà Phú Thành, phía tây — Đà Nẵng",
    area: "mien-trung",
  },
  "lich-trinh-da-nang-4-ngay-3-dem": {
    hero: "/og/hoi-an-lanterns.jpg",
    alt: "Thuyền đèn lồng trên sông Hoài, Hội An, lúc trời vừa tối",
    caption: "Thuyền đèn lồng sông Hoài — Hội An",
    area: "mien-trung",
  },
  "chi-phi-du-lich-da-nang": {
    hero: "/local-food/banh-xeo.jpg",
    alt: "Đĩa bánh xèo miền Trung ăn kèm rau sống",
    caption: "Bánh xèo miền Trung",
    area: "mien-trung",
  },
  "da-nang-gia-dinh-co-tre-em": {
    hero: "/og/marble-mountains.jpg",
    alt: "Tượng Phật trong hang động ở Ngũ Hành Sơn, Đà Nẵng",
    caption: "Hang động Ngũ Hành Sơn — Đà Nẵng",
    area: "mien-trung",
  },
  "du-lich-phu-quoc-tu-tuc": {
    hero: "/tour/phuquoc/tour-10-1.jpg",
    alt: "Dãy nhà bên kênh đào ở phía nam đảo Phú Quốc",
    caption: "Kênh đào nam đảo — Phú Quốc",
    area: "phu-quoc",
  },
  "lich-trinh-phu-quoc-4-ngay-3-dem": {
    hero: "/tour/phuquoc/partner-2026/pq-01.jpg",
    alt: "Vùng rạn san hô nông ngoài khơi Phú Quốc nhìn từ trên cao",
    caption: "Vùng rạn ngoài khơi — Phú Quốc",
    area: "phu-quoc",
  },
  "chi-phi-du-lich-phu-quoc": {
    hero: "/local-food/seafood.jpg",
    alt: "Mâm hải sản gồm tôm, mực và cua",
    caption: "Hải sản miền biển",
    area: "phu-quoc",
  },
  "phu-quoc-mua-nao-dep": {
    hero: "/taiwan/phu-quoc-palm-sunset.webp",
    alt: "Hàng dừa nghiêng trên bãi biển Phú Quốc lúc hoàng hôn",
    caption: "Hoàng hôn — Phú Quốc",
    area: "phu-quoc",
  },
};

export const vietnamVisualSlugs = Object.keys(VISUALS);

export function getVietnamVisuals(slug: string, _destination?: string): VietnamVisualSet {
  // Không đoán ảnh: slug lạ dùng ảnh hub thay vì mượn ảnh của trang khác.
  return VISUALS[slug] ?? VISUALS[""];
}

/**
 * Kho ảnh phụ: ảnh thật, đúng điểm đến, không ảnh nào đang là ảnh đầu của một trang nào.
 * Trang con lấy từ đây và bỏ ảnh đã xuất hiện trên chính trang đó.
 */
export const vietnamGalleryPool: Record<VietnamVisualSet["area"], string[]> = {
  "mien-trung": [
    "/local-food/hero-food.jpg",
    "/tour/hoi-an-coconut-forest/gallery/hoi-an-ancient-house.webp",
    "/social/cultural-visit.webp",
    "/social/group-old-town.webp",
  ],
  "phu-quoc": [
    "/tour/phuquoc/tour-01-1.jpg",
    "/tour/phuquoc/tour-10-3.jpg",
    "/tour/phuquoc/partner-2026/pq-10.webp",
    "/tour/phuquoc/johns/luxury-speedboat.jpg",
  ],
};

/** Alt tiếng Việt cho từng ảnh trong kho. Mô tả đúng nơi chốn, không suy từ tên file. */
export const vietnamGalleryAlt: Record<string, string> = {
  "/local-food/hero-food.jpg": "Mâm hải sản và món miền Trung dọn cho cả nhóm",
  "/tour/hoi-an-coconut-forest/gallery/hoi-an-ancient-house.webp": "Nhà cổ trong phố cổ Hội An",
  "/social/cultural-visit.webp": "Khách của GoVietStay giao lưu cùng bà con địa phương",
  "/social/group-old-town.webp": "Nhóm khách của GoVietStay trong phố cổ",
  "/tour/phuquoc/tour-01-1.jpg": "Ngọn hải đăng ở phía nam đảo Phú Quốc",
  "/tour/phuquoc/tour-10-3.jpg": "Khu vui chơi trong nhà ở Phú Quốc",
  "/tour/phuquoc/partner-2026/pq-10.webp": "Chèo ván đứng trên vùng nước nông ở Phú Quốc",
  "/tour/phuquoc/johns/luxury-speedboat.jpg": "Ca nô đưa khách ra đảo, neo trên vùng nước trong ở Phú Quốc",
  "/tour/hoianmemories.jpg": "Sân khấu ngoài trời của chương trình biểu diễn buổi tối ở Hội An",
  "/local-food/my-quang.jpg": "Tô mì Quảng, món ăn quen của miền Trung",
  "/tour/phuquoc/tour-04-2.jpg": "Chương trình biểu diễn buổi tối với pháo hoa ở Phú Quốc",
  "/tour/phuquoc/partner-2026/pq-14.jpg": "Tàu tham quan neo trước một hòn đảo phủ cây xanh ở Phú Quốc",
  "/social/beach-family.webp": "Gia đình khách của GoVietStay trên bãi biển miền Trung",
  "/local-food/hoi-an-food.jpg": "Mâm cơm miền Trung dọn bên sông ở Hội An",
};

/**
 * Chọn ảnh phụ cho một trang: lấy từ kho đúng vùng, bỏ mọi ảnh đã có trên trang
 * (ảnh đầu của chính trang và ảnh đầu của các trang liên quan hiển thị bên dưới).
 */
export function pickVietnamGallery(area: VietnamVisualSet["area"], used: string[], count = 2): string[] {
  const taken = new Set(used);
  return vietnamGalleryPool[area].filter((src) => !taken.has(src)).slice(0, count);
}

/** Ảnh dùng riêng cho hub /vi. Không ảnh nào trùng ảnh đầu của 30 trang con. */
export const vietnamHubVisuals = {
  /** Dải ảnh thật: cảnh và trải nghiệm đúng điểm đến, không ảnh nào trùng ảnh đầu của trang nào. */
  strip: [
    { src: "/tour/hoianmemories.jpg", alt: "Sân khấu ngoài trời của chương trình biểu diễn buổi tối ở Hội An" },
    { src: "/local-food/my-quang.jpg", alt: "Tô mì Quảng, món ăn quen của miền Trung" },
    { src: "/tour/phuquoc/tour-04-2.jpg", alt: "Chương trình biểu diễn buổi tối với pháo hoa ở Phú Quốc" },
    { src: "/tour/phuquoc/partner-2026/pq-14.jpg", alt: "Tàu tham quan neo trước một hòn đảo phủ cây xanh ở Phú Quốc" },
  ],
  /** Khối tour riêng gia đình: ảnh gia đình châu Á thật, do GoVietStay chụp và đã đăng công khai. */
  family: {
    src: "/social/beach-family.webp",
    alt: "Gia đình khách của GoVietStay trên bãi biển miền Trung",
  },
  /** Khối liên hệ cuối trang. */
  final: {
    src: "/local-food/hoi-an-food.jpg",
    alt: "Mâm cơm miền Trung dọn bên sông ở Hội An",
  },
};

/**
 * Thẻ tour và combo trên hub. Ảnh lấy đúng ảnh đầu của trang đích để khách thấy
 * cùng một hình khi bấm vào — cùng một sản phẩm thì cùng một ảnh.
 */
export const vietnamTourCards = [
  "tour-ba-na-hills",
  "tour-cu-lao-cham",
  "tour-hoi-an-rung-dua",
  "tour-hue-tu-da-nang",
  "tour-3-dao-phu-quoc",
  "tour-4-dao-phu-quoc-cap-treo",
] as const;

export const vietnamComboCards = ["combo-da-nang-3-tour", "combo-da-nang-gia-dinh", "combo-phu-quoc-4n3d"] as const;

/**
 * Thẻ sản phẩm và combo trên hub. Chữ (tag, benefit, kicker, title, note) giữ nguyên như
 * bản đang chạy vì đã được index; chỉ ảnh đổi sang ảnh đầu của chính trang đích,
 * để khách bấm vào là thấy đúng tấm hình vừa xem.
 */
export const vietnamFeaturedProducts = [
  { slug: "tour-ba-na-hills", tag: "VÉ BÀ NÀ + BUFFET", benefit: "Vé cáp treo kèm buffet 1.200.000đ/người lớn; xe riêng báo giá riêng khi cần." },
  { slug: "tour-cu-lao-cham", tag: "CÙ LAO CHÀM", benefit: "Có cano, snorkeling và kiểm tra tình hình biển sát ngày." },
  { slug: "tour-hoi-an-rung-dua", tag: "HỘI AN", benefit: "Đi Rừng Dừa buổi chiều, vào phố cổ đúng lúc lên đèn." },
  { slug: "tour-hue-tu-da-nang", tag: "HUẾ", benefit: "Một ngày vừa sức để xem di sản mà không phải chạy quá nhiều điểm." },
  { slug: "tour-3-dao-phu-quoc", tag: "PHÚ QUỐC 3 ĐẢO", benefit: "Dành trọn một ngày cho biển, cano và snorkeling." },
  { slug: "tour-4-dao-phu-quoc-cap-treo", tag: "4 ĐẢO + HÒN THƠM", benefit: "Xem rõ vé, cano và các quyền lợi trước khi chốt." },
].map((x) => ({ ...x, image: getVietnamVisuals(x.slug).hero, imageAlt: getVietnamVisuals(x.slug).alt }));

export const vietnamComboVisuals = [
  { slug: "combo-da-nang-3-tour", kicker: "COMBO ĐÀ NẴNG", title: "Bà Nà + Hội An + Cù Lao Chàm", note: "Gom chung một booking để dễ xếp lịch và đỡ phải hỏi giá nhiều lần." },
  { slug: "combo-da-nang-gia-dinh", kicker: "COMBO GIA ĐÌNH", title: "Đà Nẵng đi theo sức của cả nhà", note: "Có trẻ nhỏ hay người lớn tuổi thì lịch được sắp nhẹ hơn." },
  { slug: "combo-phu-quoc-4n3d", kicker: "PHÚ QUỐC 4N3Đ", title: "Có biển, có nghỉ, vẫn đủ thời gian khám phá", note: "Xếp điểm theo khu resort để bớt thời gian ngồi xe." },
].map((x) => ({ ...x, image: getVietnamVisuals(x.slug).hero, imageAlt: getVietnamVisuals(x.slug).alt }));
