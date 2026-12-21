/**
 * Lớp nội dung bổ sung cho thị trường Việt Nam (/vi) — GVS-VI-2027.
 *
 * Nguồn dữ liệu (dùng lại, không nhân bản):
 *   - lib/vietnamSeoPages.ts        đăng ký 30 slug, tiêu đề/H1/mô tả đã index  → ĐÓNG BĂNG
 *   - lib/vietnamBusinessConfig.ts  giá bán tiếng Việt, Zalo, hotline            → KHOÁ, không sửa
 *   - lib/vietnamVisuals.ts         ảnh thật, mỗi trang một ảnh
 *   - lib/vietnamItineraries.ts     lịch trình gợi ý
 *   - lib/publicInquiryClient.ts    cổng yêu cầu tư vấn đang dùng chung với KO/TW/FI/PL
 *
 * Mọi thứ trong tệp này là phần THÊM. Không đổi tiêu đề, mô tả, H1, canonical, hreflang,
 * robots, sitemap hay bất kỳ câu nào đã được index.
 */
import { vietnamBusinessConfig } from "../../vietnamBusinessConfig";
import { vietnamSeoPages, type VietnamSeoPage } from "../../vietnamSeoPages";

/* ------------------------------------------------------------------ *
 * 1. Liên hệ và niềm tin
 * ------------------------------------------------------------------ */

export const viPhoneDisplay = "0937 762 607";
/** tel: dùng số quốc tế để máy nào cũng gọi được. */
export const viPhoneHref = `tel:${vietnamBusinessConfig.phone}`;
export const viZalo = vietnamBusinessConfig.zaloUrl;
export const viMaps = vietnamBusinessConfig.googleReviewsUrl;
export const viSocial = "https://www.govietstay.com/social";
export const viCommunity = "https://www.govietstay.com/community";

/**
 * Khối kiểm chứng. Khách Việt lo nhất là lừa đảo và phát sinh chi phí, nên ở đây chỉ nói
 * những gì kiểm tra được ngay. Không nêu pháp nhân, mã số thuế hay giấy phép khi chưa đối chiếu hồ sơ,
 * và không gọi tài khoản cá nhân là tài khoản doanh nghiệp.
 */
export const viTrustChecks: { title: string; text: string; cta?: { label: string; href: string; external?: boolean } }[] = [
  {
    title: "Xem đánh giá thật trên Google Maps",
    text: "Hồ sơ Google Maps của GoVietStay công khai, ai cũng mở được và đọc được đánh giá của khách đã đi. Bên mình không chèn ảnh chụp màn hình đánh giá lên trang.",
    cta: { label: "Mở hồ sơ Google Maps", href: viMaps, external: true },
  },
  {
    title: "Gọi trực tiếp, không cần điền form",
    text: `Số ${viPhoneDisplay} là số đang dùng cho cả Zalo và điện thoại. Cần hỏi nhanh thì gọi hoặc nhắn, không bắt buộc phải điền gì trước.`,
    cta: { label: `Gọi ${viPhoneDisplay}`, href: viPhoneHref },
  },
  {
    title: "Kênh chính thức của GoVietStay",
    text: "Trang kênh chính thức liệt kê đầy đủ các tài khoản bên mình đang dùng. Nếu có ai nhắn bạn từ tài khoản khác, đối chiếu ở đó trước khi chuyển tiền.",
    cta: { label: "Xem kênh chính thức", href: viSocial },
  },
  {
    title: "Giá nào là giá cuối thì nói rõ",
    text: "Mức trên trang là mức đang áp dụng cho đúng dịch vụ được nêu. Tổng tiền cuối cùng, phần chưa gồm và điều kiện đổi huỷ đều được gửi bằng văn bản trước khi bạn thanh toán.",
  },
];

/** Người phụ trách. Chỉ nêu những gì GoVietStay đã công bố ở các trang khác. */
export const viOperator = {
  name: "David Tran (Trần Trọng Thắng)",
  role: "Người sáng lập GoVietStay · Đà Nẵng",
  intro:
    "GoVietStay do anh David lập năm 2024 sau hơn 15 năm làm khách sạn và du lịch tại Việt Nam. Đội ngũ ở ngay Đà Nẵng và Phú Quốc, nên khi lịch đổi hay thời tiết xấu thì có người xử lý tại chỗ.",
  photo: { src: "/social/founder.webp", alt: "David Tran, người sáng lập GoVietStay", width: 520, height: 960 },
  links: [
    { label: "Kênh chính thức và câu chuyện thương hiệu", href: viSocial },
    { label: "GoVietStay Stories", href: viCommunity },
  ],
};

/* ------------------------------------------------------------------ *
 * 2. Điều kiện theo loại dịch vụ
 * ------------------------------------------------------------------ */

export type ServiceTerms = {
  /** Nhãn ngắn cho thẻ thông tin nhanh. */
  label: string;
  /** Giải thích đúng loại dịch vụ của trang này. */
  text: string;
  /** Trang kinh nghiệm thì trỏ sang nơi có điều kiện thật. */
  seeAlso?: { label: string; href: string };
};

/**
 * Không đổi mức cọc nào. 20% vẫn là 20%, xe tiêu chuẩn vẫn không cần cọc.
 * Việc duy nhất ở đây là nói đúng điều kiện theo loại dịch vụ, và với bài kinh nghiệm
 * thì dẫn sang đúng gói thay vì để khách hiểu nhầm là trang đang bán dịch vụ.
 */
export function getServiceTerms(page: VietnamSeoPage): ServiceTerms {
  const toPhuQuoc = page.destination.includes("Phú Quốc");
  if (page.slug === "tour-ba-na-hills" || page.slug === "gia-ve-ba-na-hills") {
    return {
      label: "Vé tham quan",
      text: "Vé được giữ sau khi bên mình kiểm tra còn vé và xác nhận mức giá cho đúng ngày đi. Xe và hướng dẫn viên là dịch vụ riêng, báo giá riêng.",
    };
  }
  if (page.type === "guide") {
    return {
      label: "Bài kinh nghiệm",
      text: "Trang này là bài chia sẻ kinh nghiệm, không phải trang bán một gói cụ thể. Điều kiện đặt và đặt cọc đi theo đúng dịch vụ mà nhà mình chọn.",
      seeAlso: toPhuQuoc
        ? { label: "Xem điều kiện ở trang tour Phú Quốc", href: "/vi/tour-3-dao-phu-quoc" }
        : { label: "Xem điều kiện ở trang vé Bà Nà", href: "/vi/tour-ba-na-hills" },
    };
  }
  if (page.depositPercent === 0) {
    return {
      label: "Xe riêng",
      text: "Xe tiêu chuẩn không cần đặt cọc. Bên mình xác nhận loại xe, giờ đón và giá theo chuyến trước, thanh toán theo thoả thuận trong xác nhận.",
    };
  }
  return {
    label: page.type === "private" ? "Tour riêng" : page.type === "combo" ? "Combo" : "Tour / dịch vụ",
    text: `Sau khi bên mình xác nhận ngày, số khách và dịch vụ, nhà mình đặt cọc ${page.depositPercent}% để giữ chỗ. Phần còn lại và điều kiện đổi huỷ ghi rõ trong xác nhận trước khi thanh toán.`,
  };
}

/* ------------------------------------------------------------------ *
 * 3. Vé Bà Nà — hai loại vé tách bạch
 * ------------------------------------------------------------------ */

export type BanaTicketOption = {
  id: "buffet" | "khong-buffet" | "chua-chac";
  label: string;
  /** Mô tả ngắn hiển thị dưới lựa chọn. */
  hint: string;
  /**
   * Chỉ loại vé đã có mức giá xác thực trong vietnamBusinessConfig mới được tạm tính.
   * Loại chưa có mức xác thực thì KHÔNG tạm tính và KHÔNG gửi mã của loại kia.
   */
  unitPriceVnd: number | null;
};

/**
 * Nội dung trang đang nêu vé cáp treo không buffet "từ 960.000đ", nhưng trong
 * vietnamBusinessConfig chỉ có khoá `bana` cho vé kèm buffet (1.200.000đ, verified).
 * Vì chưa có mức giá xác thực riêng cho vé không buffet nên lựa chọn đó chuyển sang hỏi giá:
 * không tạm tính, không tự tạo mã sản phẩm mới, không gửi mã của vé buffet.
 */
export const banaTicketOptions: BanaTicketOption[] = [
  {
    id: "buffet",
    label: "Vé cáp treo + buffet trưa",
    hint: "Mức đang áp dụng cho người lớn. Bên mình xác nhận còn vé và giá theo ngày đi.",
    unitPriceVnd: (vietnamBusinessConfig.prices as Record<string, { sellPrice: number }>).bana.sellPrice,
  },
  {
    id: "khong-buffet",
    label: "Vé cáp treo, không buffet",
    hint: "Loại vé này bên mình báo giá theo ngày đi, chưa tạm tính trên trang.",
    unitPriceVnd: null,
  },
  {
    id: "chua-chac",
    label: "Chưa chắc, nhờ tư vấn giúp",
    hint: "Nhà mình chưa quyết ăn trưa trên núi hay tự tìm quán cũng không sao.",
    unitPriceVnd: null,
  },
];

/** Dịch vụ tách khỏi vé. Luôn báo giá riêng, không cộng vào tạm tính vé. */
export const banaExtraServices = [
  { id: "xe-rieng", label: "Xe riêng đưa đón" },
  { id: "huong-dan-vien", label: "Hướng dẫn viên" },
];

export const banaTicketNote =
  "Hai lựa chọn trên đều là vé tham quan. Xe và hướng dẫn viên là dịch vụ riêng, bên mình báo giá riêng và không tự cộng vào giá vé.";

/* ------------------------------------------------------------------ *
 * 4. Liên kết cùng điểm đến
 * ------------------------------------------------------------------ */

const page = (slug: string) => vietnamSeoPages.find((p) => p.slug === slug);

/**
 * Giữ nguyên mọi liên kết cũ theo yêu cầu đóng băng. Đây là khối THÊM, đặt cạnh lịch trình,
 * để trang Phú Quốc không còn chỉ dẫn sang combo và tour riêng của Đà Nẵng.
 * Mọi nhãn đều ghi rõ tên điểm đến.
 */
export function getSameDestinationLinks(current: VietnamSeoPage): { label: string; href: string; hint: string }[] {
  const toPhuQuoc = current.destination.includes("Phú Quốc");
  const slugs = toPhuQuoc
    ? ["tour-3-dao-phu-quoc", "tour-4-dao-phu-quoc-cap-treo", "combo-phu-quoc-4n3d", "tour-rieng-phu-quoc-gia-dinh", "thue-xe-phu-quoc"]
    : ["tour-ba-na-hills", "tour-hoi-an-rung-dua", "combo-da-nang-3-tour", "tour-rieng-da-nang-gia-dinh", "thue-xe-da-nang-hoi-an"];
  const hints: Record<string, string> = {
    "tour-3-dao-phu-quoc": "Một ngày trên biển Phú Quốc",
    "tour-4-dao-phu-quoc-cap-treo": "Thêm cáp treo Hòn Thơm, ngày dài hơn",
    "combo-phu-quoc-4n3d": "Gom dịch vụ cho chuyến Phú Quốc 4 ngày",
    "tour-rieng-phu-quoc-gia-dinh": "Lịch riêng cho gia đình ở Phú Quốc",
    "thue-xe-phu-quoc": "Xe riêng đi lại trên đảo Phú Quốc",
    "tour-ba-na-hills": "Vé Bà Nà Hills ở Đà Nẵng",
    "tour-hoi-an-rung-dua": "Chiều tối ở Hội An và rừng dừa",
    "combo-da-nang-3-tour": "Gom ba tour quanh Đà Nẵng",
    "tour-rieng-da-nang-gia-dinh": "Lịch riêng cho gia đình ở Đà Nẵng",
    "thue-xe-da-nang-hoi-an": "Xe riêng Đà Nẵng – Hội An",
  };
  return slugs
    .filter((s) => s !== current.slug)
    .map((s) => ({ slug: s, p: page(s) }))
    .filter((x): x is { slug: string; p: VietnamSeoPage } => Boolean(x.p))
    .slice(0, 4)
    .map(({ slug, p }) => ({ label: p.h1.split(":")[0], href: `/vi/${slug}`, hint: hints[slug] ?? p.destination }));
}

export const sameDestinationTitle = (destination: string) =>
  destination.includes("Phú Quốc") ? "Cùng ở Phú Quốc" : "Cùng ở Đà Nẵng – Hội An – Huế";

/* ------------------------------------------------------------------ *
 * 4b. Số khách — một chỗ duy nhất cho cả trang con, công cụ lịch trình và Admin
 * ------------------------------------------------------------------ */

/**
 * Cổng `gvs-public-inquiry` gọi RPC `gvs_submit_public_inquiry`, trong đó có điều kiện
 * `v_adults + v_children not between 1 and 40 -> raise exception 'invalid inquiry'`.
 * Nên tổng số khách của một yêu cầu phải nằm trong 1..40. Vượt quá là cổng từ chối
 * và khách chỉ thấy báo lỗi chung chung, nên phải chặn ngay trên trang.
 */
export const VI_MAX_GUESTS = 40;

/**
 * Bảng lưu yêu cầu chỉ có hai cột `adults` và `children`, không có cột riêng cho
 * ông bà. Nếu để ông bà ra ngoài thì điều hành đọc thiếu người: nhà 2 người lớn,
 * 2 ông bà, 1 bé sẽ vào Admin thành 3 khách thay vì 5. Vì vậy ông bà được tính
 * vào `adults`, còn số ông bà vẫn ghi rõ trong phần mô tả để điều hành biết.
 */
export function viGuestCounts(input: { adults: number; elders?: number; children: number }) {
  const n = (v: unknown) => Math.max(0, Math.floor(Number(v) || 0));
  const elders = n(input.elders);
  const adults = n(input.adults) + elders;
  const children = n(input.children);
  return { adults, children, elders, total: adults + children };
}

/** Câu báo khi nhóm vượt sức chứa của một yêu cầu. Không bịa ra dịch vụ mới. */
export const viTooManyGuests = (total: number) =>
  `Một yêu cầu trên trang nhận tối đa ${VI_MAX_GUESTS} khách, nhà mình đang điền ${total}. ` +
  `Đoàn đông hơn thì nhắn Zalo hoặc gọi ${viPhoneDisplay} để bên mình sắp xếp riêng.`;

/* ------------------------------------------------------------------ *
 * 5. Dữ liệu cho công cụ thiết kế chuyến đi
 * ------------------------------------------------------------------ */

export type PlannerDestination = { id: "da-nang" | "phu-quoc"; label: string; blurb: string };

export const plannerDestinations: PlannerDestination[] = [
  { id: "da-nang", label: "Đà Nẵng – Hội An – Huế", blurb: "Biển, phố cổ, di sản. Đi lại gần nhau nên dễ xếp lịch." },
  { id: "phu-quoc", label: "Phú Quốc", blurb: "Biển đảo và nghỉ dưỡng. Ở bắc hay nam đảo đổi khá nhiều quãng đường." },
];

export type PlannerPace = { id: "thong-tha" | "nhieu-noi"; label: string; blurb: string };

export const plannerPaces: PlannerPace[] = [
  { id: "thong-tha", label: "Đi thong thả", blurb: "Một điểm chính mỗi ngày, giữ buổi trưa để nghỉ." },
  { id: "nhieu-noi", label: "Đi được nhiều nơi hơn", blurb: "Ngày dày hơn, phù hợp khi cả nhà quen đi nhiều." },
];

export const plannerInterests = [
  "Biển và bơi lội",
  "Phố cổ, di sản",
  "Ăn uống, chợ địa phương",
  "Công viên, trò chơi cho bé",
  "Thiên nhiên, núi rừng",
  "Nghỉ dưỡng ở resort",
];

export const plannerConcerns = [
  "Có bé nhỏ, cần nghỉ trưa",
  "Có ông bà, hạn chế đi bộ",
  "Có người say sóng",
  "Cần ghế cho bé trên xe",
  "Ăn chay hoặc kiêng món",
  "Giờ bay sát, cần canh giờ",
];

/** Gợi ý trong công cụ chỉ lấy từ các trang thật đang có, không bịa dịch vụ mới. */
export type PlannerSuggestion = { slug: string; label: string; why: string };

/* ---- Khung ngày có thật, lấy từ cách bên mình vẫn xếp lịch cho khách ---- */

type DayTemplate = {
  id: string;
  title: string;
  /** Các mốc trong ngày. Không nêu giá, không nói dịch vụ nào đã bao gồm. */
  blocks: { when: string; what: string }[];
  /** Sở thích mà ngày này phục vụ, khớp với plannerInterests. */
  serves: string[];
  /** Mức nặng của ngày. */
  load: "nhe" | "vua" | "day";
  /** Mức đi bộ. */
  walk: "it" | "vua" | "nhieu";
  /** Ngày phải đi tàu hoặc cano. */
  boat?: boolean;
  /** Trang thật tương ứng, nếu có. */
  slug?: string;
};

const DAYS_DA_NANG: DayTemplate[] = [
  {
    id: "bana",
    title: "Một ngày lên Bà Nà",
    blocks: [
      { when: "Sáng sớm", what: "Xe đón tại khách sạn, lên ga cáp treo trước khi đông." },
      { when: "Trong buổi sáng", what: "Cầu Vàng, làng Pháp, khu vườn. Đây là đoạn đi bộ nhiều nhất trong chuyến." },
      { when: "Trưa", what: "Ăn trên núi. Nhà mình chọn loại vé có buffet hoặc tự tìm quán trên đó." },
      { when: "Đầu giờ chiều", what: "Chơi tiếp khu trong nhà nếu trời nắng gắt hoặc mưa." },
      { when: "Chiều", what: "Xuống cáp treo, về thành phố nghỉ trước bữa tối." },
    ],
    serves: ["Thiên nhiên, núi rừng", "Công viên, trò chơi cho bé"],
    load: "day",
    walk: "nhieu",
    slug: "tour-ba-na-hills",
  },
  {
    id: "hoian",
    title: "Chiều tối ở Hội An",
    blocks: [
      { when: "Sáng", what: "Để trống cho cả nhà ngủ dậy muộn hoặc ra biển gần khách sạn." },
      { when: "Đầu giờ chiều", what: "Xe đi Hội An, ghé rừng dừa Bảy Mẫu, đi thuyền thúng." },
      { when: "Chiều muộn", what: "Vào phố cổ khi nắng đã dịu, đi bộ quanh Chùa Cầu và các hội quán." },
      { when: "Tối", what: "Ăn tối trong phố, thả đèn hoa đăng trên sông Hoài rồi về." },
    ],
    serves: ["Phố cổ, di sản", "Ăn uống, chợ địa phương"],
    load: "vua",
    walk: "vua",
    slug: "tour-hoi-an-rung-dua",
  },
  {
    id: "hue",
    title: "Một ngày ra Huế",
    blocks: [
      { when: "Sáng sớm", what: "Khởi hành sớm, qua hầm hoặc lên đèo Hải Vân ngắm vịnh Lăng Cô." },
      { when: "Gần trưa", what: "Vào Đại Nội, đi Ngọ Môn và khu điện chính." },
      { when: "Trưa", what: "Ăn cơm Huế, nghỉ một lúc trong quán cho đỡ nắng." },
      { when: "Chiều", what: "Thêm một lăng hoặc chùa Thiên Mụ, tuỳ sức của cả nhà." },
      { when: "Tối", what: "Về tới Đà Nẵng, đây là ngày về muộn nhất trong chuyến." },
    ],
    serves: ["Phố cổ, di sản"],
    load: "day",
    walk: "nhieu",
    slug: "tour-hue-tu-da-nang",
  },
  {
    id: "cham",
    title: "Một ngày ra Cù Lao Chàm",
    blocks: [
      { when: "Sáng", what: "Ra bến Cửa Đại, đi cano ra đảo. Quãng đi cano khoảng nửa tiếng." },
      { when: "Trong buổi sáng", what: "Lặn ngắm san hô ở khu nước nông, thăm chợ và chùa trên đảo." },
      { when: "Trưa", what: "Ăn trưa trên đảo rồi nghỉ dưới tán cây." },
      { when: "Chiều", what: "Về lại Hội An, tắm tráng và nghỉ sớm." },
    ],
    serves: ["Biển và bơi lội"],
    load: "day",
    walk: "vua",
    boat: true,
    slug: "tour-cu-lao-cham",
  },
  {
    id: "bien",
    title: "Ngày biển và nghỉ",
    blocks: [
      { when: "Sáng", what: "Ra biển Mỹ Khê lúc còn mát, tắm và chơi cát." },
      { when: "Trưa", what: "Về phòng nghỉ trưa dài, không xếp gì thêm." },
      { when: "Chiều muộn", what: "Ngũ Hành Sơn hoặc chùa Linh Ứng trên Sơn Trà, đi nhẹ nhàng." },
      { when: "Tối", what: "Ăn hải sản gần biển rồi về sớm." },
    ],
    serves: ["Biển và bơi lội", "Nghỉ dưỡng ở resort"],
    load: "nhe",
    walk: "it",
    slug: "da-nang-gia-dinh-co-tre-em",
  },
  {
    id: "pho",
    title: "Ngày trong thành phố",
    blocks: [
      { when: "Sáng", what: "Chợ Hàn mua đồ khô, ăn sáng mì Quảng hoặc bún chả cá." },
      { when: "Trưa", what: "Về nghỉ, tránh nắng giữa trưa." },
      { when: "Chiều", what: "Bảo tàng Chăm hoặc cà phê ven sông Hàn." },
      { when: "Tối", what: "Cầu Rồng và cầu Tình Yêu, đi bộ ngắn ven sông." },
    ],
    serves: ["Ăn uống, chợ địa phương", "Phố cổ, di sản"],
    load: "vua",
    walk: "vua",
    slug: "du-lich-da-nang-tu-tuc",
  },
];

const DAYS_PHU_QUOC: DayTemplate[] = [
  {
    id: "3dao",
    title: "Một ngày ra ba đảo",
    blocks: [
      { when: "Sáng", what: "Xe đón ra bến An Thới, lên cano đi nhóm đảo phía nam." },
      { when: "Trong buổi sáng", what: "Dừng lặn ngắm san hô ở vùng nước nông, bơi ở bãi cát trắng." },
      { when: "Trưa", what: "Ăn trưa trên đảo hoặc trên tàu." },
      { when: "Chiều", what: "Về bờ, tắm tráng, nghỉ ở resort trước bữa tối." },
    ],
    serves: ["Biển và bơi lội"],
    load: "vua",
    walk: "vua",
    boat: true,
    slug: "tour-3-dao-phu-quoc",
  },
  {
    id: "4dao",
    title: "Bốn đảo và cáp treo Hòn Thơm",
    blocks: [
      { when: "Sáng", what: "Cano đi bốn điểm đảo, có chặng lặn ngắm san hô." },
      { when: "Trưa", what: "Ăn trưa rồi sang Hòn Thơm." },
      { when: "Chiều", what: "Đi cáp treo vượt biển, chơi khu bãi tắm bên đảo." },
      { when: "Chiều muộn", what: "Về lại bờ. Đây là ngày dài nhất trong chuyến." },
    ],
    serves: ["Biển và bơi lội", "Công viên, trò chơi cho bé"],
    load: "day",
    walk: "nhieu",
    boat: true,
    slug: "tour-4-dao-phu-quoc-cap-treo",
  },
  {
    id: "resort",
    title: "Ngày ở resort",
    blocks: [
      { when: "Sáng", what: "Bơi ở hồ hoặc bãi biển ngay trong khu nghỉ." },
      { when: "Trưa", what: "Ăn tại chỗ rồi nghỉ, không di chuyển." },
      { when: "Chiều muộn", what: "Đi bộ dọc bãi, ngắm hoàng hôn." },
      { when: "Tối", what: "Ăn tối gần khu ở, về sớm." },
    ],
    serves: ["Nghỉ dưỡng ở resort", "Biển và bơi lội"],
    load: "nhe",
    walk: "it",
    slug: "combo-phu-quoc-gia-dinh",
  },
  {
    id: "congvien",
    title: "Ngày công viên cho các bé",
    blocks: [
      { when: "Sáng", what: "Vào khu vui chơi, chọn trò nhẹ trước cho bé quen." },
      { when: "Trưa", what: "Ăn trong khu, tìm chỗ mát ngồi nghỉ một lúc." },
      { when: "Chiều", what: "Công viên nước hoặc khu thú, tuỳ tuổi của bé." },
      { when: "Tối", what: "Xem chương trình buổi tối rồi về." },
    ],
    serves: ["Công viên, trò chơi cho bé"],
    load: "day",
    walk: "nhieu",
    slug: "combo-phu-quoc-gia-dinh",
  },
  {
    id: "bacdao",
    title: "Ngày đi bắc đảo",
    blocks: [
      { when: "Sáng", what: "Xe riêng đi vườn tiêu và nhà thùng nước mắm." },
      { when: "Gần trưa", what: "Ghé bãi phía bắc, biển thường vắng hơn phía nam." },
      { when: "Trưa", what: "Ăn hải sản ở làng chài rồi quay về." },
      { when: "Chiều", what: "Nghỉ ở resort, để dành sức cho hôm sau." },
    ],
    serves: ["Thiên nhiên, núi rừng", "Ăn uống, chợ địa phương"],
    load: "vua",
    walk: "vua",
    slug: "thue-xe-phu-quoc",
  },
  {
    id: "namdao",
    title: "Chiều tối ở nam đảo",
    blocks: [
      { when: "Sáng", what: "Để trống, nghỉ ở khu ở." },
      { when: "Chiều", what: "Xuống Sunset Town, đi bộ quanh khu quảng trường và cầu." },
      { when: "Chiều muộn", what: "Ngắm hoàng hôn, đây là chỗ xem hoàng hôn quen của đảo." },
      { when: "Tối", what: "Xem chương trình buổi tối rồi về." },
    ],
    serves: ["Ăn uống, chợ địa phương", "Nghỉ dưỡng ở resort"],
    load: "vua",
    walk: "vua",
    slug: "du-lich-phu-quoc-tu-tuc",
  },
];

export type PlanDay = { label: string; title: string; blocks: { when: string; what: string }[]; slug?: string };

export type PlannerPlan = {
  days: PlanDay[];
  /** Những điều bên mình đã đổi vì nhà mình nói trước. */
  adjustments: string[];
  /** Trang thật để đọc thêm. */
  links: PlannerSuggestion[];
  /** Câu về chi phí. Không bao giờ tự tính tổng tiền. */
  budgetNote: string;
};

export type PlannerInput = {
  destination: PlannerDestination["id"];
  pace: PlannerPace["id"];
  days: number;
  kids: number;
  elders: number;
  interests: string[];
  concerns: string[];
  budget: string;
};

/**
 * Dựng khung lịch theo đúng số ngày nhà mình chọn.
 *
 * Quy tắc bắt buộc:
 *  - Không nêu bất kỳ con số tiền nào, kể cả khi khách nhập ngân sách.
 *  - Không nói dịch vụ nào "đã bao gồm".
 *  - Say sóng thì bỏ hẳn ngày đi cano, không chỉ ghi chú.
 *  - Có ông bà thì bỏ bớt ngày đi bộ nhiều và luôn chừa buổi trưa.
 */
export function buildPlannerPlan(input: PlannerInput): PlannerPlan {
  const { destination, pace, kids, elders, interests, concerns, budget } = input;
  const n = Math.max(1, Math.min(7, Math.round(input.days || 1)));
  const pool = destination === "da-nang" ? DAYS_DA_NANG : DAYS_PHU_QUOC;

  const seasick = concerns.includes("Có người say sóng");
  const slowWalk = concerns.includes("Có ông bà, hạn chế đi bộ") || elders > 0;
  const needNap = concerns.includes("Có bé nhỏ, cần nghỉ trưa") || kids > 0;
  const tightFlight = concerns.includes("Giờ bay sát, cần canh giờ");

  const adjustments: string[] = [];
  let usable = pool.filter((d) => !(seasick && d.boat));
  if (seasick && usable.length < pool.length) {
    adjustments.push("Nhà mình có người say sóng nên bên mình bỏ hẳn ngày đi cano ra đảo, không xếp vào khung này.");
  }
  if (slowWalk) {
    const before = usable.length;
    const soft = usable.filter((d) => d.walk !== "nhieu");
    if (soft.length >= Math.max(1, n - 2)) {
      usable = soft;
      if (soft.length < before) adjustments.push("Có ông bà đi cùng nên bên mình ưu tiên những ngày đi bộ ít, bỏ bớt ngày phải leo nhiều.");
    } else {
      adjustments.push("Có ông bà đi cùng nên ngày nào phải đi bộ nhiều bên mình sẽ chừa thêm chỗ ngồi nghỉ và đi chậm lại.");
    }
  }
  if (needNap) adjustments.push("Có bé nhỏ nên mỗi ngày đều giữ buổi trưa để về phòng nghỉ, không xếp điểm vào khung giờ đó.");
  if (pace === "thong-tha") adjustments.push("Nhà mình chọn đi thong thả nên mỗi ngày chỉ có một điểm chính.");
  if (tightFlight) adjustments.push("Giờ bay sát nên ngày đầu và ngày cuối bên mình xếp nhẹ, chừa thời gian ra sân bay.");

  const score = (d: DayTemplate) => {
    let v = 0;
    for (const i of interests) if (d.serves.includes(i)) v += 4;
    if (pace === "thong-tha" && d.load === "day") v -= 3;
    if (pace === "nhieu-noi" && d.load === "day") v += 1;
    if ((needNap || slowWalk) && d.load === "nhe") v += 2;
    if (slowWalk && d.walk === "nhieu") v -= 3;
    if (kids > 0 && d.serves.includes("Công viên, trò chơi cho bé")) v += 2;
    return v;
  };
  const ranked = [...usable].sort((a, b) => score(b) - score(a) || pool.indexOf(a) - pool.indexOf(b));

  const city = destination === "da-nang" ? "Đà Nẵng" : "Phú Quốc";
  const arrivalSlug = destination === "da-nang" ? "don-san-bay-da-nang" : "don-san-bay-phu-quoc";
  const arrival = (extra?: DayTemplate): PlanDay => ({
    label: "Ngày 1",
    title: extra ? `Đến ${city} và ${extra.title.toLowerCase()}` : `Ngày đến ${city}`,
    blocks: [
      { when: "Theo giờ bay", what: `Xe đón tại sân bay ${city}, đưa thẳng về chỗ ở.` },
      { when: "Sau khi nhận phòng", what: needNap ? "Nghỉ một lúc cho các bé lại sức rồi mới ra ngoài." : "Nghỉ một lúc rồi ra ngoài." },
      ...(extra ? extra.blocks.slice(1) : [
        { when: "Chiều muộn", what: destination === "da-nang" ? "Ra biển Mỹ Khê, đi bộ ngắn ven biển." : "Ra bãi biển ngay gần khu nghỉ." },
        { when: "Tối", what: "Ăn tối gần chỗ ở, không đi xa trong ngày đầu." },
      ]),
    ],
    slug: arrivalSlug,
  });
  const departure = (extra?: DayTemplate): PlanDay => ({
    label: `Ngày ${n}`,
    title: extra ? `${extra.title} rồi ra sân bay` : "Ngày về",
    blocks: [
      ...(extra ? extra.blocks.slice(0, 2) : [
        { when: "Sáng", what: "Trả phòng muộn nếu khách sạn cho, mua quà gần chỗ ở." },
      ]),
      { when: "Trước giờ bay", what: "Xe đưa ra sân bay. Bên mình canh giờ theo chuyến bay của nhà mình." },
    ],
    slug: arrivalSlug,
  });

  const days: PlanDay[] = [];
  if (n === 1) {
    const only = ranked[0];
    days.push({
      label: "Trong ngày",
      title: only ? only.title : `Một ngày ở ${city}`,
      blocks: [
        { when: "Theo giờ bay", what: `Xe đón tại sân bay ${city}.` },
        ...(only ? only.blocks.slice(0, 3) : []),
        { when: "Trước giờ bay", what: "Xe đưa ra sân bay." },
      ],
      slug: only?.slug ?? arrivalSlug,
    });
  } else if (n === 2) {
    const light = ranked.find((d) => d.load === "nhe") ?? ranked[ranked.length - 1];
    const main = ranked.find((d) => d.id !== light?.id) ?? ranked[0];
    days.push(arrival(light));
    days.push(departure(main));
  } else {
    days.push(arrival());
    const middle = ranked.slice(0, n - 2);
    // Ngày nặng xếp vào giữa chuyến, ngày nhẹ để sát ngày về.
    const order = { day: 0, vua: 1, nhe: 2 } as const;
    middle.sort((a, b) => order[a.load] - order[b.load]);
    middle.forEach((d, i) => {
      days.push({ label: `Ngày ${i + 2}`, title: d.title, blocks: d.blocks, slug: d.slug });
    });
    days.push(departure());
  }

  const linkSlugs = [
    ...days.map((d) => d.slug).filter((x): x is string => Boolean(x)),
    destination === "da-nang" ? "lich-trinh-da-nang-4-ngay-3-dem" : "lich-trinh-phu-quoc-4-ngay-3-dem",
    kids > 0 && destination === "da-nang" ? "da-nang-gia-dinh-co-tre-em" : "",
    elders > 0 || pace === "thong-tha"
      ? destination === "da-nang" ? "tour-rieng-da-nang-gia-dinh" : "tour-rieng-phu-quoc-gia-dinh"
      : "",
  ].filter(Boolean) as string[];

  const links: PlannerSuggestion[] = [];
  for (const slug of linkSlugs) {
    const p = page(slug);
    if (p && !links.some((x) => x.slug === slug)) {
      links.push({ slug, label: p.h1.split(":")[0], why: p.destination });
    }
    if (links.length >= 5) break;
  }

  const budgetNote = budget.trim()
    ? `Nhà mình nêu ngân sách ${budget.trim()}. Công cụ này không tự tính tổng tiền, nên bên mình chưa khẳng định khung lịch trên có nằm trong mức đó hay không. Bên mình đối chiếu từng dịch vụ rồi gửi bảng giá bằng văn bản, nếu vượt thì nói rõ chỗ nào vượt và bỏ bớt gì được.`
    : "Công cụ này không tự tính tổng tiền. Bên mình dựa trên khung lịch này để gửi bảng giá bằng văn bản sau khi xác nhận ngày và số khách.";

  return { days, adjustments, links, budgetNote };
}

export const plannerCopy = {
  eyebrow: "THIẾT KẾ CHUYẾN ĐI CHO GIA ĐÌNH",
  title: "Nhà mình có mấy ngày và muốn dành nhiều thời gian nhất ở đâu?",
  intro:
    "Trả lời vài câu ngắn, bên mình gợi ý khung lịch phù hợp rồi gửi yêu cầu báo giá về đội tư vấn. Không có bước thanh toán nào ở đây.",
  noPrice:
    "Công cụ này không tự tính tổng tiền. Mức nào đã xác thực thì hiện đúng mức đó, phần còn lại ghi là chờ báo giá — bên mình gửi tổng tiền bằng văn bản sau khi xác nhận ngày và số khách.",
  step1: "Đi đâu và đi mấy ngày",
  step2: "Nhà mình gồm những ai",
  step3: "Lịch gợi ý và gửi yêu cầu",
};

/* ------------------------------------------------------------------ *
 * 6. Câu trả lời ngắn trên hub (GEO/AEO)
 * ------------------------------------------------------------------ */

export const viQuickAnswers: { q: string; a: string; href: string; cta: string }[] = [
  {
    q: "Vé Bà Nà loại nào hợp với nhà mình?",
    a: "Có hai loại: vé cáp treo kèm buffet trưa và vé cáp treo không buffet. Nhà mình muốn ăn trưa trên núi thì chọn loại có buffet, còn muốn tự tìm quán thì chọn loại kia. Xe và hướng dẫn viên là dịch vụ riêng.",
    href: "/vi/gia-ve-ba-na-hills",
    cta: "So hai loại vé",
  },
  {
    q: "Đà Nẵng 4 ngày nên chia thế nào?",
    a: "Ngày đầu nhận phòng và ra biển, ngày hai lên Bà Nà, ngày ba nghỉ sáng rồi chiều tối sang Hội An, ngày cuối mua quà và ra sân bay. Đi 3 ngày thì chọn một điểm chính thay vì ghép tất cả.",
    href: "/vi/lich-trinh-da-nang-4-ngay-3-dem",
    cta: "Xem khung 4 ngày",
  },
  {
    q: "Phú Quốc nên đi 3 đảo hay 4 đảo?",
    a: "Tuyến 3 đảo dành trọn ngày cho biển. Tuyến 4 đảo có thêm Hòn Thơm và cáp treo nên ngày dài hơn. Nhà có bé nhỏ hoặc ông bà thường thấy tuyến ngắn dễ chịu hơn.",
    href: "/vi/tour-4-dao-phu-quoc-cap-treo",
    cta: "So hai tuyến",
  },
  {
    q: "Đi cùng ông bà thì xếp lịch ra sao?",
    a: "Giữ một điểm chính mỗi ngày, chừa buổi trưa để nghỉ, và nói trước quãng đi bộ ở từng điểm. Tour riêng dễ chỉnh giờ hơn tour ghép.",
    href: "/vi/tour-rieng-da-nang-gia-dinh",
    cta: "Xem tour riêng gia đình",
  },
  {
    q: "Có bé nhỏ thì nên tránh gì?",
    a: "Tránh xếp hai điểm lớn trong cùng một ngày và tránh ngày toàn ngồi xe. Cho bên mình biết tuổi và giờ ngủ trưa của bé để xếp lịch quanh giờ nghỉ.",
    href: "/vi/da-nang-gia-dinh-co-tre-em",
    cta: "Đi Đà Nẵng cùng bé",
  },
  {
    q: "Làm sao biết bên mình là thật?",
    a: "Mở hồ sơ Google Maps để đọc đánh giá, gọi thẳng số trên trang, và đối chiếu tài khoản liên hệ ở trang kênh chính thức trước khi chuyển bất kỳ khoản nào.",
    href: viSocial,
    cta: "Xem kênh chính thức",
  },
  {
    q: "Chi phí một chuyến thường gồm những gì?",
    a: "Thường là vé máy bay, phòng, xe đi lại, vé tham quan và ăn uống. Bên mình tách từng khoản khi báo giá, phần nào chưa chốt thì ghi rõ là chờ xác nhận.",
    href: "/vi/chi-phi-du-lich-da-nang",
    cta: "Cách chia từng khoản",
  },
  {
    q: "Gửi form rồi có phải trả tiền ngay không?",
    a: "Không. Form chỉ là yêu cầu kiểm tra. Bên mình xác nhận chỗ, giá cuối và điều kiện bằng văn bản trước, nhà mình đồng ý rồi mới tới bước thanh toán.",
    href: "/vi/tour-ba-na-hills",
    cta: "Xem một trang có form",
  },
];

/* ------------------------------------------------------------------ *
 * 7. Thông báo cho form (tiếng Việt, giữ dữ liệu khi lỗi)
 * ------------------------------------------------------------------ */

export const viFormMessages = {
  needChildInfo: "Nhà mình cho biết tuổi hoặc chiều cao của bé để bên mình kiểm tra đúng loại vé nhé.",
  needConsent: "Nhà mình tích đồng ý để bên mình được liên hệ lại nhé.",
  needBasics: "Bên mình cần tên và số điện thoại để gọi lại.",
  sendFailed:
    "Bên mình chưa nhận được yêu cầu này. Nhà mình thử gửi lại giúp, hoặc nhắn Zalo cho nhanh — thông tin vừa nhập vẫn còn nguyên trên trang.",
  networkFailed:
    "Mạng đang trục trặc nên chưa gửi được. Thông tin vừa nhập vẫn còn, nhà mình thử lại hoặc nhắn Zalo giúp bên mình.",
  duplicateGuard: "Yêu cầu đang được gửi, nhà mình đợi một chút rồi hẵng bấm lại nhé.",
  noDateHint:
    "Chưa chắc ngày cũng không sao. Nhà mình cứ nhắn Zalo, bên mình giữ thông tin và gợi ý vài ngày đẹp rồi tính sau.",
  channelLabel: "Nhà mình muốn bên mình trả lời qua đâu?",
  channels: [
    { id: "zalo", label: "Zalo" },
    { id: "goi-dien", label: "Gọi điện" },
    { id: "email", label: "Email" },
  ],
};

/** Tin nhắn Zalo mẫu, khách sao chép rồi tự sửa. Không giả định deep link Zalo điền sẵn được. */
export const viZaloTemplate = (what: string) =>
  `Chào GoVietStay, nhà mình đang xem ${what}. Nhà mình đi ngày ____, có ____ người lớn và ____ bé. Nhờ bạn gợi ý lịch và báo tổng tiền cả nhà, ghi riêng phần chưa gồm giúp mình.`;
