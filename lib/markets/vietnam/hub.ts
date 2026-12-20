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

export function buildPlannerSuggestions(
  destination: PlannerDestination["id"],
  pace: PlannerPace["id"],
  days: number,
  hasKids: boolean,
  hasElders: boolean,
): PlannerSuggestion[] {
  const out: PlannerSuggestion[] = [];
  const add = (slug: string, why: string) => {
    const p = page(slug);
    if (p && !out.some((x) => x.slug === slug)) out.push({ slug, label: p.h1.split(":")[0], why });
  };

  if (destination === "da-nang") {
    add("lich-trinh-da-nang-4-ngay-3-dem", "Khung chia ngày để nhà mình hình dung cả chuyến");
    add("tour-ba-na-hills", "Ngày lên núi, thường là điểm cả nhà mong nhất");
    add("tour-hoi-an-rung-dua", "Buổi chiều tối nhẹ nhàng ở Hội An");
    if (pace === "nhieu-noi" && days >= 4) add("tour-hue-tu-da-nang", "Thêm một ngày ra Huế nếu cả nhà còn sức");
    if (pace === "nhieu-noi" && days >= 3) add("tour-cu-lao-cham", "Một ngày ra đảo khi biển êm");
    if (hasKids) add("da-nang-gia-dinh-co-tre-em", "Cách xếp lịch khi đi cùng bé nhỏ");
    if (hasElders || pace === "thong-tha") add("tour-rieng-da-nang-gia-dinh", "Lịch riêng để đi theo sức của cả nhà");
    add("don-san-bay-da-nang", "Xe đón sân bay cho ngày đầu");
  } else {
    add("lich-trinh-phu-quoc-4-ngay-3-dem", "Khung chia ngày cho chuyến Phú Quốc");
    add(pace === "nhieu-noi" ? "tour-4-dao-phu-quoc-cap-treo" : "tour-3-dao-phu-quoc", pace === "nhieu-noi" ? "Thêm cáp treo Hòn Thơm, ngày dài hơn" : "Một ngày biển vừa sức");
    add("du-lich-phu-quoc-tu-tuc", "Chọn khu ở trước rồi mới xếp điểm đi");
    if (hasKids) add("combo-phu-quoc-gia-dinh", "Cách xếp lịch theo tuổi của các bé");
    if (hasElders || pace === "thong-tha") add("tour-rieng-phu-quoc-gia-dinh", "Lịch riêng, giữ buổi trưa ở resort");
    if (days >= 4) add("phu-quoc-mua-nao-dep", "Xem mùa nào hợp với kiểu đi của nhà mình");
    add("don-san-bay-phu-quoc", "Xe đón sân bay theo khu resort");
  }
  return out.slice(0, 6);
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
