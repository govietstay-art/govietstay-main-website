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
    hero: "/community/hero-da-nang.webp",
    alt: "Bán đảo Sơn Trà và tượng Quán Thế Âm nhìn từ trên cao, Đà Nẵng",
    caption: "Sơn Trà, Đà Nẵng · ảnh GoVietStay",
    area: "mien-trung",
  },
  "tour-ba-na-hills": {
    hero: "/tour/bana.jpg",
    alt: "Cầu Vàng trên đỉnh Bà Nà Hills",
    caption: "Cầu Vàng, Bà Nà Hills · ảnh GoVietStay",
    area: "mien-trung",
  },
  "tour-cu-lao-cham": {
    hero: "/tour/cham.jpg",
    alt: "Vùng nước trong để lặn ngắm san hô ở Cù Lao Chàm",
    caption: "Cù Lao Chàm · ảnh GoVietStay",
    area: "mien-trung",
  },
  "tour-hoi-an-rung-dua": {
    hero: "/tour/coconut.jpg",
    alt: "Cổng vào rừng dừa Bảy Mẫu, Cẩm Thanh, Hội An",
    caption: "Rừng dừa Bảy Mẫu, Hội An · ảnh GoVietStay",
    area: "mien-trung",
  },
  "tour-hue-tu-da-nang": {
    hero: "/taiwan/hue-imperial-city.webp",
    alt: "Ngọ Môn, cổng chính của Đại Nội Huế, lúc chiều muộn",
    caption: "Ngọ Môn, Đại Nội Huế · ảnh GoVietStay",
    area: "mien-trung",
  },
  "don-san-bay-da-nang": {
    hero: "/og/da-nang-dragon-bridge.jpg",
    alt: "Cầu Rồng bắc qua sông Hàn, Đà Nẵng, lên đèn buổi tối",
    caption: "Cầu Rồng, Đà Nẵng · ảnh GoVietStay",
    area: "mien-trung",
  },
  "thue-xe-da-nang-hoi-an": {
    hero: "/community/ghenhbang.webp",
    alt: "Bờ biển đá và hòn đảo nhỏ trên cung đường ven biển miền Trung",
    caption: "Cung đường ven biển miền Trung · ảnh GoVietStay",
    area: "mien-trung",
  },
  "tour-3-dao-phu-quoc": {
    hero: PQ + "johns/trip3-may-rut-trong.jpg",
    alt: "Bãi biển và vùng nước nông ở nhóm đảo phía nam Phú Quốc nhìn từ trên cao",
    caption: "Nhóm đảo phía nam Phú Quốc · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "tour-4-dao-phu-quoc-cap-treo": {
    hero: PQ + "tour-05-3.jpg",
    alt: "Cabin cáp treo Hòn Thơm đi trên mặt biển phía nam Phú Quốc",
    caption: "Cáp treo Hòn Thơm · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "don-san-bay-phu-quoc": {
    hero: "/taiwan/phu-quoc-aerial-1200.webp",
    alt: "Dải bờ biển dài và hàng dừa ở Phú Quốc nhìn từ trên cao",
    caption: "Bờ biển Phú Quốc · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "thue-xe-phu-quoc": {
    hero: PQ + "tour-07-2.jpg",
    alt: "Khu Sunset Town ở phía nam Phú Quốc nhìn từ trên cao",
    caption: "Sunset Town, nam Phú Quốc · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "combo-da-nang-3-tour": {
    hero: "/og/da-nang.jpg",
    alt: "Biển Đà Nẵng nhìn về phía bán đảo Sơn Trà",
    caption: "Biển Đà Nẵng · ảnh GoVietStay",
    area: "mien-trung",
  },
  "combo-da-nang-3n2d": {
    hero: "/community/banco.webp",
    alt: "Thành phố Đà Nẵng bên sông Hàn lúc bình minh",
    caption: "Đà Nẵng lúc bình minh · ảnh GoVietStay",
    area: "mien-trung",
  },
  "combo-da-nang-4n3d": {
    hero: "/community/bairang.webp",
    alt: "Hoàng hôn trên vùng biển và mỏm núi ven Đà Nẵng",
    caption: "Hoàng hôn ven biển Đà Nẵng · ảnh GoVietStay",
    area: "mien-trung",
  },
  "combo-da-nang-gia-dinh": {
    hero: "/tour/hoianmemories.jpg",
    alt: "Sân khấu ngoài trời của chương trình biểu diễn buổi tối ở Hội An",
    caption: "Chương trình biểu diễn buổi tối ở Hội An · ảnh GoVietStay",
    area: "mien-trung",
  },
  "combo-phu-quoc-3n2d": {
    hero: PQ + "tour-01-3.jpg",
    alt: "Bãi cát trắng, hàng dừa và ghềnh đá ở Phú Quốc",
    caption: "Một bãi biển ở Phú Quốc · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "combo-phu-quoc-4n3d": {
    hero: "/taiwan/phu-quoc-beach.webp",
    alt: "Vịnh nhỏ nhiều cây xanh và nước lặng ở Phú Quốc",
    caption: "Một vịnh nhỏ ở Phú Quốc · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "combo-phu-quoc-gia-dinh": {
    hero: PQ + "tour-06-3.jpg",
    alt: "Công viên nước với cầu trượt và hồ bơi ở Phú Quốc",
    caption: "Công viên nước ở Phú Quốc · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "tour-rieng-da-nang-gia-dinh": {
    hero: "/og/hoi-an.jpg",
    alt: "Phố cổ Hội An bên sông Thu Bồn lúc chạng vạng",
    caption: "Phố cổ Hội An lúc chạng vạng · ảnh GoVietStay",
    area: "mien-trung",
  },
  "tour-rieng-hoi-an": {
    hero: "/og/hoi-an-lanterns.jpg",
    alt: "Thuyền đèn lồng trên sông Hoài, Hội An, lúc trời vừa tối",
    caption: "Thuyền đèn lồng trên sông Hoài · ảnh GoVietStay",
    area: "mien-trung",
  },
  "tour-rieng-hue": {
    hero: "/tour/huebytrain.jpg",
    alt: "Đoàn tàu chạy trên cầu cạn ven biển giữa Đà Nẵng và Huế",
    caption: "Cung đường sắt ven biển Đà Nẵng – Huế · ảnh GoVietStay",
    area: "mien-trung",
  },
  "tour-rieng-phu-quoc-gia-dinh": {
    hero: PQ + "partner-2026/pq-08.jpg",
    alt: "Thuyền buồm hai thân neo trên vùng nước nông ở Phú Quốc",
    caption: "Thuyền buồm ở Phú Quốc · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "du-lich-da-nang-tu-tuc": {
    hero: "/tour/marble.jpg",
    alt: "Tượng Phật trong hang động ở Ngũ Hành Sơn, Đà Nẵng",
    caption: "Hang động ở Ngũ Hành Sơn · ảnh GoVietStay",
    area: "mien-trung",
  },
  "lich-trinh-da-nang-4-ngay-3-dem": {
    hero: "/tour/haivan.jpg",
    alt: "Những khúc cua của đèo Hải Vân nhìn từ trên cao",
    caption: "Đèo Hải Vân · ảnh GoVietStay",
    area: "mien-trung",
  },
  "chi-phi-du-lich-da-nang": {
    hero: "/local-food/banh-xeo.jpg",
    alt: "Đĩa bánh xèo miền Trung ăn kèm rau sống",
    caption: "Bánh xèo miền Trung · ảnh GoVietStay",
    area: "mien-trung",
  },
  "gia-ve-ba-na-hills": {
    hero: "/og/ba-na-hills.jpg",
    alt: "Đôi bàn tay đá đỡ Cầu Vàng ở Bà Nà Hills",
    caption: "Cầu Vàng, Bà Nà Hills · ảnh GoVietStay",
    area: "mien-trung",
  },
  "da-nang-gia-dinh-co-tre-em": {
    hero: "/community/hoabac.webp",
    alt: "Thung lũng và dãy núi phía tây Đà Nẵng trong sương sớm",
    caption: "Vùng núi phía tây Đà Nẵng · ảnh GoVietStay",
    area: "mien-trung",
  },
  "du-lich-phu-quoc-tu-tuc": {
    hero: PQ + "tour-10-1.jpg",
    alt: "Dãy nhà bên kênh đào ở phía nam Phú Quốc",
    caption: "Kênh đào ở nam Phú Quốc · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "lich-trinh-phu-quoc-4-ngay-3-dem": {
    hero: PQ + "partner-2026/pq-01.jpg",
    alt: "Vùng rạn san hô nông ngoài khơi Phú Quốc nhìn từ trên cao",
    caption: "Vùng rạn ngoài khơi Phú Quốc · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "chi-phi-du-lich-phu-quoc": {
    hero: "/local-food/seafood.jpg",
    alt: "Mâm hải sản gồm tôm, mực và cua",
    caption: "Hải sản miền biển · ảnh GoVietStay",
    area: "phu-quoc",
  },
  "phu-quoc-mua-nao-dep": {
    hero: "/taiwan/phu-quoc-palm-sunset.webp",
    alt: "Hàng dừa nghiêng trên bãi biển Phú Quốc lúc hoàng hôn",
    caption: "Hoàng hôn ở Phú Quốc · ảnh GoVietStay",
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
    "/tour/food.jpg",
    "/local-food/hoi-an-food.jpg",
    "/community/sanvooc.webp",
    "/community/muinghe.webp",
    "/tour/cruise.jpg",
  ],
  "phu-quoc": [
    PQ + "tour-01-1.jpg",
    PQ + "tour-04-2.jpg",
    PQ + "tour-10-3.jpg",
    PQ + "partner-2026/pq-10.webp",
    PQ + "partner-2026/pq-11.jpg",
    PQ + "partner-2026/pq-14.jpg",
  ],
};

/** Alt tiếng Việt cho từng ảnh trong kho. */
export const vietnamGalleryAlt: Record<string, string> = {
  "/tour/food.jpg": "Tô mì Quảng, món ăn quen của miền Trung",
  "/local-food/hoi-an-food.jpg": "Mâm cơm miền Trung dọn bên sông ở Hội An",
  "/community/sanvooc.webp": "Voọc chà vá chân nâu trên bán đảo Sơn Trà",
  "/community/muinghe.webp": "Mũi đất nhô ra biển ở Đà Nẵng lúc trời chiều",
  "/tour/cruise.jpg": "Thuyền buồm hai thân ngoài khơi Đà Nẵng",
  [PQ + "tour-01-1.jpg"]: "Ngọn hải đăng ở phía nam Phú Quốc",
  [PQ + "tour-04-2.jpg"]: "Chương trình biểu diễn buổi tối với pháo hoa và đài phun nước ở Phú Quốc",
  [PQ + "tour-10-3.jpg"]: "Khu vui chơi trong nhà ở Phú Quốc",
  [PQ + "partner-2026/pq-10.webp"]: "Chèo ván đứng trên vùng nước nông ở Phú Quốc",
  [PQ + "partner-2026/pq-11.jpg"]: "Du thuyền tham quan neo gần một hòn đảo ở Phú Quốc",
  [PQ + "partner-2026/pq-14.jpg"]: "Tàu tham quan neo trước một hòn đảo phủ cây xanh ở Phú Quốc",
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
  destinations: {
    daNang: { src: "/community/muinghe.webp", alt: vietnamGalleryAlt["/community/muinghe.webp"] },
    hoiAn: { src: "/local-food/hoi-an-food.jpg", alt: vietnamGalleryAlt["/local-food/hoi-an-food.jpg"] },
    phuQuoc: { src: PQ + "partner-2026/pq-14.jpg", alt: vietnamGalleryAlt[PQ + "partner-2026/pq-14.jpg"] },
  },
  planner: { src: "/community/nuichua.webp", alt: "Hoàng hôn trên vùng biển và mỏm núi ven Đà Nẵng, phía bắc thành phố" },
  strip: [
    { src: "/tour/food.jpg", alt: vietnamGalleryAlt["/tour/food.jpg"] },
    { src: "/tour/cruise.jpg", alt: vietnamGalleryAlt["/tour/cruise.jpg"] },
    { src: PQ + "tour-01-1.jpg", alt: vietnamGalleryAlt[PQ + "tour-01-1.jpg"] },
    { src: PQ + "tour-10-3.jpg", alt: vietnamGalleryAlt[PQ + "tour-10-3.jpg"] },
  ],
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
