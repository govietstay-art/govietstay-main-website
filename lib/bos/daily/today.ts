import type {BosBrief, BosDailyTask, BosOpportunityItem} from "./types";
export const DAY = "2026-12-18";
export const ADMIN = {home: "https://www.govietstay.com/admin", inquiries: "https://www.govietstay.com/admin?view=web_inquiries", followup: "https://www.govietstay.com/admin/followup"} as const;
const HANDOFF = "Marketing → Bàn Sales quốc tế → CEO duyệt trước khi đăng. Khách tự bắt đầu cuộc trò chuyện; xin đồng ý trước khi nhắn tiếp. Báo giá chỉ sau khi kiểm giá còn hiệu lực trong Admin. Chưa đăng, chưa gửi.";
export const briefs: BosBrief[] = [
  {id: "brief-1-ru-pq-telegram", market: "RU-PQ", draftMarket: "RU/CIS", channel: "Telegram", name: "Phú Quốc · gia đình · RU", url: "https://www.govietstay.com/ru/phu-quoc/individualnye-ekskursii", cta: "https://t.me/govietstay_travel_bot", ctaLabel: "Telegram bot",
    title: "Планируете Фукуок с семьёй?", body: "Пришлите даты, район отеля, число гостей и возраст детей — мы бесплатно предложим маршрут на день: север, юг или море, без лишних переездов. Состав поездки и итоговую стоимость подтверждаем до оплаты. Без обязательства бронировать.",
    viGloss: "Gửi ngày đi, khu khách sạn, số khách và tuổi trẻ em — GoVietStay đề xuất miễn phí lịch trình riêng trong ngày, xác nhận nội dung và tổng giá trước khi thanh toán, không bắt buộc đặt.", handoff: HANDOFF},
  {id: "brief-2-en-cruise-whatsapp", market: "EN-CRUISE", draftMarket: "EN", channel: "WhatsApp", name: "Cruise shore excursions · EN", url: "https://www.govietstay.com/en/cruise-port-shore-excursions", cta: "https://wa.me/84937762607", ctaLabel: "WhatsApp",
    title: "Going ashore at Chan May, Tien Sa or Phuoc An?", body: "Send your ship name, date, port, docking and all-aboard time on WhatsApp. Our local team will suggest a realistic private day plan counted back from your all-aboard time, and confirm availability and the total price in writing before you book. No obligation.",
    viGloss: "Khách tàu biển gửi tên tàu, ngày, cảng, giờ cập bến và giờ phải lên tàu; đội ngũ đề xuất lịch trình riêng tính ngược từ giờ lên tàu và xác nhận giá bằng văn bản trước khi đặt.", handoff: HANDOFF, note: "Chỉ dùng URL /en/. Subdomain phumy chưa có đo lường (cần CEO duyệt nếu muốn sửa)."},
  {id: "brief-3-tw-car-line", market: "TW-CAR", draftMarket: "Taiwan / 中文", channel: "LINE", name: "Đà Nẵng · xe riêng · TW", url: "https://www.govietstay.com/tw/danang-private-car", cta: "https://line.me/ti/p/VWxCn8-3Tz", ctaLabel: "LINE",
    title: "帶家人來峴港，一天要跑會安、巴拿山好幾個點？", body: "用 LINE 傳旅遊日期、大人＋小孩人數、飯店和最想去的地方，我們用繁體中文幫你看路線是否順、需要哪種車型，並在預訂前確認總價與包含內容。市區短程用 Grab 就夠，不一定要包整天。",
    viGloss: "Khách Đài Loan gửi ngày đi, số người lớn/trẻ em, khách sạn và nơi muốn đi qua LINE; đội ngũ xem lộ trình, loại xe và xác nhận tổng giá trước khi đặt.", handoff: HANDOFF, note: "Chưa có sự kiện đo LINE: đếm tay các cuộc trò chuyện LINE vào."},
  {id: "brief-4-kr-local-existing", market: "KR-LOCAL", draftMarket: "Korea / 한국어", channel: "WhatsApp/Telegram (KR)", name: "Phú Quốc · trải nghiệm địa phương · KR", url: "https://www.govietstay.com/ko/phu-quoc", cta: "https://wa.me/84937762607", ctaLabel: "WhatsApp",
    title: "푸꾸옥, 다낭에서 뻔하지 않은 하루를 원하신다면?", body: "여행 날짜, 인원, 호텔과 함께하고 싶은 체험을 보내 주세요. 숙소 위치를 기준으로 북부·남부 동선을 정리하고, 현재 운영 정보와 포함 사항을 한국어 메시지로 안내해 드립니다. 예약 전 총비용을 먼저 확인해 드립니다.",
    viGloss: "Khách Hàn gửi ngày, số người, khách sạn và trải nghiệm mong muốn; đội ngũ sắp lộ trình theo vị trí khách sạn và báo tổng chi phí trước khi đặt, trả lời bằng tiếng Hàn.", handoff: HANDOFF, note: "KakaoTalk chưa xác minh (nhóm chat, không phải 1:1): dùng WhatsApp/Telegram cho đến khi CEO xác nhận."},
];
export const tasks: BosDailyTask[] = [
  {taskId: "T-20261218-01", date: DAY, briefId: "brief-1-ru-pq-telegram", market: "RU-PQ", assignedTo: "Grok Bot", kind: "opportunity_review", status: "ready-for-human-review", dispatch: "MANUAL_GITHUB_18", nextAction: "Người quyết định có đăng câu trả lời công khai trên TravelAsk không (không DM, không spam)"},
  {taskId: "T-20261218-02", date: DAY, briefId: "brief-1-ru-pq-telegram", market: "RU-PQ", assignedTo: "Claude", kind: "marketing_draft", status: "in_progress", dispatch: "MANUAL_GITHUB_18", nextAction: "Bản nháp Brief 1 trong thẻ Marketing; CEO duyệt trước khi đăng"},
  {taskId: "T-20261218-03", date: DAY, briefId: "brief-1-ru-pq-telegram", market: "RU-PQ", assignedTo: "ChatGPT", kind: "admin_handoff", status: "queued", dispatch: "MANUAL_GITHUB_18", nextAction: "Giao nhân viên xem khách vào qua Telegram/website trong Admin (Yêu cầu website, Follow-up)"},
];
export const backlog = ["EN cruise (Brief 2)", "TW xe riêng (Brief 3)", "KR trải nghiệm địa phương (Brief 4)"];
export const opportunity: BosOpportunityItem = {
  id: "opp-ta-7103895", briefId: "brief-1-ru-pq-telegram", sourceUrl: "https://travelask.ru/questions/7103895_vn_pqc_posovetuyte-kuda-mozhno-shodit-na-fukuoke-byli-na-shou-dvuh", sourcePlatform: "TravelAsk (hỏi đáp công khai)",
  postedAt: "2026-12-08T21:06:41+03:00", verifiedAt: "2026-12-18", author: "public_author_redacted",
  intentSummary: "Du khách nói tiếng Nga đang ở Phú Quốc hỏi nên đi đâu nữa; đã xem 2 show, đảo Sao Biển, Safari, cầu Hôn; không thích công viên nước và các đảo.", language: "ru",
  gate: {destinationMatch: true, languageMatch: true, concreteIntent: true, notWeatherOnly: true, notSpam: true},
  replyDraft: "Если шоу, сафари и мост уже были, а острова и аквапарк не интересны, можно сделать спокойный день «другой Фукуок»: пагода Хо Куок на востоке, водопады и джунгли в национальном парке, тюрьма Фукуок (Кокосовая тюрьма), рыбацкая деревня и закат на западном берегу. Маршрут удобно собрать под район вашего отеля, без лишних переездов. Если захотите индивидуальный день с машиной — на странице https://www.govietstay.com/ru/phu-quoc/individualnye-ekskursii можно бесплатно попросить план под ваши даты.",
  replyGlossVi: "Gợi ý một ngày “Phú Quốc khác”: chùa Hộ Quốc, thác nước/rừng quốc gia, nhà tù Phú Quốc, làng chài, hoàng hôn bờ tây; sắp theo khu khách sạn. Link trang tour riêng tiếng Nga để xin lịch trình miễn phí. Không ghi giá, không visa, không hứa hẹn.",
  status: "ready-for-human-review", outreach_sent: false, consent: "pending_inbound_opt_in", isLead: false, adminHandoffIfInbound: "https://www.govietstay.com/admin?view=web_inquiries",
};
