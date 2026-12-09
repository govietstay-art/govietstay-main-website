// Deterministic, per-language reminder drafts built ONLY from saved booking data.
// Nothing is invented: missing fields are omitted and reported in `missing`/`reasons`.
// Internal notes and the Vietnamese internal itinerary are never copied into guest text.

import { resolveLanguage, type Lang, type LangSource } from "./language";

export type Snapshot = {
  booking_code?: string; service_date: string; pickup_time?: string; start_time?: string;
  hotel?: string; hotel_address?: string; adults?: number; children?: number;
  tour_name?: string; itinerary?: string; internal_itinerary_vi?: string; booking_notes?: string; customer_notes?: string;
  customer_name?: string; customer_phone?: string; customer_whatsapp?: string; customer_country?: string;
  customer_language?: string; guide_language?: string; payment_status?: string;
};

export type Draft = {
  language: Lang | null; languageSource: LangSource; needsReview: boolean;
  reasons: string[]; message: string | null; missing: string[];
};

type Pack = {
  greet: (n: string) => string; intro: (tour: string, date: string) => string;
  pickup: (t: string) => string; hotel: (h: string) => string; guests: (a: number, c: number) => string;
  itinerary: string; close: string; locale: string; askHotel: string; pickupPending: string; verifyIntro: (tour: string, date: string) => string; verifyClose: string;
};

const P: Record<Lang, Pack> = {
  en: { locale: "en-GB", verifyIntro: (t, d) => `Your ${t} is coming up on ${d}. We are now verifying your pickup details with you.`, verifyClose: "Please reply to confirm that the hotel and pickup time above are correct. Thank you!", askHotel: "Could you please reply with your hotel name and address so we can arrange your pickup?", pickupPending: "Your pickup time has not been confirmed yet. We will message you as soon as it is.", greet: (n) => `Hello ${n},`, intro: (t, d) => `This is a friendly reminder from GoVietStay about your ${t} on ${d}.`,
    pickup: (t) => `Pickup time: ${t}`, hotel: (h) => `Hotel / pickup point: ${h}`, guests: (a, c) => `Guests: ${a} adult(s)${c ? `, ${c} child(ren)` : ""}`,
    itinerary: "Itinerary:", close: "Please reply here to confirm everything is correct or if anything needs to change. Thank you!" },
  ru: { locale: "ru-RU", verifyIntro: (t, d) => `Ваша услуга «${t}» состоится ${d}. Уточняем детали трансфера.`, verifyClose: "Пожалуйста, ответьте, чтобы подтвердить, что отель и время трансфера указаны верно. Спасибо!", askHotel: "Пожалуйста, напишите название и адрес вашего отеля, чтобы мы организовали трансфер.", pickupPending: "Время трансфера пока не подтверждено. Мы напишем вам, как только оно будет подтверждено.", greet: (n) => `Здравствуйте, ${n}!`, intro: (t, d) => `Напоминаем от GoVietStay о вашей услуге «${t}» — ${d}.`,
    pickup: (t) => `Время трансфера: ${t}`, hotel: (h) => `Отель / место встречи: ${h}`, guests: (a, c) => `Гостей: ${a} взр.${c ? `, ${c} дет.` : ""}`,
    itinerary: "Программа:", close: "Пожалуйста, ответьте на это сообщение, чтобы подтвердить, что всё верно, или сообщите об изменениях. Спасибо!" },
  it: { locale: "it-IT", verifyIntro: (t, d) => `Il vostro servizio "${t}" si avvicina: ${d}. Verifichiamo con voi i dettagli del ritiro.`, verifyClose: "Vi preghiamo di rispondere per confermare che hotel e orario di ritiro indicati siano corretti. Grazie!", askHotel: "Potreste rispondere indicando nome e indirizzo del vostro hotel, così da organizzare il ritiro?", pickupPending: "L'orario di ritiro non è ancora confermato. Vi scriveremo non appena sarà confermato.", greet: (n) => `Buongiorno ${n},`, intro: (t, d) => `Un promemoria da GoVietStay per il vostro servizio "${t}" del ${d}.`,
    pickup: (t) => `Orario di ritiro: ${t}`, hotel: (h) => `Hotel / punto di ritiro: ${h}`, guests: (a, c) => `Ospiti: ${a} adulti${c ? `, ${c} bambini` : ""}`,
    itinerary: "Programma:", close: "Vi preghiamo di rispondere qui per confermare che tutto sia corretto o per segnalare eventuali modifiche. Grazie!" },
  "zh-TW": { locale: "zh-TW", verifyIntro: (t, d) => `您預訂的「${t}」即將於 ${d} 進行，我們想與您確認接送資訊。`, verifyClose: "請回覆確認上述飯店與接送時間是否正確，謝謝您！", askHotel: "請回覆您的飯店名稱與地址，以便我們安排接送。", pickupPending: "接送時間尚未確認，確認後會立即通知您。", greet: (n) => `${n} 您好，`, intro: (t, d) => `這是 GoVietStay 的溫馨提醒：您預訂的「${t}」將於 ${d} 進行。`,
    pickup: (t) => `接送時間：${t}`, hotel: (h) => `飯店／接送地點：${h}`, guests: (a, c) => `人數：成人 ${a} 位${c ? `，兒童 ${c} 位` : ""}`,
    itinerary: "行程：", close: "請直接回覆此訊息確認資訊無誤，或告知需要調整之處。謝謝您！" },
  ko: { locale: "ko-KR", verifyIntro: (t, d) => `${d} 예약하신 "${t}" 일정이 다가오고 있습니다. 픽업 정보를 확인드립니다.`, verifyClose: "위의 호텔과 픽업 시간이 맞는지 답장으로 확인해 주세요. 감사합니다!", askHotel: "픽업을 준비할 수 있도록 호텔 이름과 주소를 회신해 주시겠어요?", pickupPending: "픽업 시간은 아직 확정되지 않았습니다. 확정되는 대로 안내드리겠습니다.", greet: (n) => `${n}님, 안녕하세요.`, intro: (t, d) => `GoVietStay에서 ${d} 예약하신 "${t}" 일정을 안내드립니다.`,
    pickup: (t) => `픽업 시간: ${t}`, hotel: (h) => `호텔 / 픽업 장소: ${h}`, guests: (a, c) => `인원: 성인 ${a}명${c ? `, 아동 ${c}명` : ""}`,
    itinerary: "일정:", close: "내용이 맞는지 확인하시거나 변경이 필요하시면 이 메시지로 답장해 주세요. 감사합니다!" },
  ja: { locale: "ja-JP", verifyIntro: (t, d) => `${d}にご予約の「${t}」が近づいてまいりました。お迎え情報を確認させてください。`, verifyClose: "上記のホテルとお迎え時間に間違いがないか、ご返信ください。よろしくお願いいたします。", askHotel: "お迎えの手配のため、ホテル名と住所をご返信いただけますか？", pickupPending: "お迎え時間はまだ確定しておりません。確定次第ご連絡いたします。", greet: (n) => `${n}様、こんにちは。`, intro: (t, d) => `GoVietStayより、${d}にご予約の「${t}」についてのご案内です。`,
    pickup: (t) => `お迎え時間：${t}`, hotel: (h) => `ホテル／お迎え場所：${h}`, guests: (a, c) => `人数：大人${a}名${c ? `、お子様${c}名` : ""}`,
    itinerary: "行程：", close: "内容に間違いがないか、変更が必要な点がないか、このメッセージにご返信ください。よろしくお願いいたします。" },
  de: { locale: "de-DE", verifyIntro: (t, d) => `Ihre Leistung „${t}“ findet am ${d} statt. Wir bestätigen mit Ihnen die Abholdetails.`, verifyClose: "Bitte antworten Sie, um zu bestätigen, dass Hotel und Abholzeit oben stimmen. Vielen Dank!", askHotel: "Könnten Sie uns bitte Namen und Adresse Ihres Hotels mitteilen, damit wir die Abholung organisieren können?", pickupPending: "Die Abholzeit ist noch nicht bestätigt. Wir melden uns, sobald sie feststeht.", greet: (n) => `Guten Tag ${n},`, intro: (t, d) => `Eine freundliche Erinnerung von GoVietStay an Ihre Leistung „${t}“ am ${d}.`,
    pickup: (t) => `Abholzeit: ${t}`, hotel: (h) => `Hotel / Abholort: ${h}`, guests: (a, c) => `Gäste: ${a} Erwachsene${c ? `, ${c} Kinder` : ""}`,
    itinerary: "Programm:", close: "Bitte antworten Sie hier, um zu bestätigen, dass alles stimmt, oder falls sich etwas ändern muss. Vielen Dank!" },
  vi: { locale: "vi-VN", verifyIntro: (t, d) => `Dịch vụ "${t}" của quý khách sắp diễn ra vào ${d}. GoVietStay xin xác nhận lại thông tin đón.`, verifyClose: "Quý khách vui lòng phản hồi để xác nhận khách sạn và giờ đón ở trên là đúng. Cảm ơn quý khách!", askHotel: "Quý khách vui lòng cho biết tên và địa chỉ khách sạn để chúng tôi sắp xếp đón.", pickupPending: "Giờ đón chưa được xác nhận. Chúng tôi sẽ nhắn ngay khi có xác nhận.", greet: (n) => `Xin chào ${n},`, intro: (t, d) => `GoVietStay xin nhắc lịch dịch vụ "${t}" của quý khách vào ${d}.`,
    pickup: (t) => `Giờ đón: ${t}`, hotel: (h) => `Khách sạn / điểm đón: ${h}`, guests: (a, c) => `Số khách: ${a} người lớn${c ? `, ${c} trẻ em` : ""}`,
    itinerary: "Lịch trình:", close: "Quý khách vui lòng phản hồi tin nhắn này để xác nhận thông tin đúng hoặc báo thay đổi. Cảm ơn quý khách!" },
};

function formatDate(iso: string, locale: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(locale, { dateStyle: "full", timeZone: "UTC" }).format(d);
}

// Stages that have a guest-message template. Anything else returns no draft (admin writes it).
const STAGES_WITH_TEMPLATE = ["d_minus_5", "d_minus_2"];

export function buildDraft(s: Snapshot, stage = "d_minus_5"): Draft {
  if (!STAGES_WITH_TEMPLATE.includes(stage)) {
    return { language: null, languageSource: "none", needsReview: true, reasons: ["stage_not_supported"], message: null, missing: [] };
  }
  const verify = stage === "d_minus_2";
  const lang = resolveLanguage(s);
  const reasons = [...lang.reasons];
  const missing: string[] = [];
  const base = { languageSource: lang.source, reasons, missing };

  if (!lang.language) return { ...base, language: null, needsReview: true, message: null };

  const p = P[lang.language];
  const name = (s.customer_name ?? "").trim();
  // Internal booking labels such as "Booking 1 – " must never reach the guest.
  const tour = (s.tour_name ?? "").trim().replace(/^booking\s*#?\d+\s*[–—-]\s*/i, "").trim();
  if (!name) missing.push("customer_name");
  if (!tour) missing.push("tour_name");
  const pickup = (s.pickup_time ?? "").trim() || (s.start_time ? s.start_time.slice(0, 5) : "");
  if (!pickup) { missing.push("pickup_time"); reasons.push("missing_pickup_time"); }
  const hotel = (s.hotel_address || s.hotel || "").trim();
  if (!hotel) { missing.push("hotel"); reasons.push("missing_hotel"); }
  if (!s.itinerary?.trim()) { missing.push("itinerary"); reasons.push("incomplete_itinerary"); }
  if (s.adults == null) missing.push("guest_count");
  // Notes may hold special requests we must not paraphrase blindly: surface for human check.
  if ((s.booking_notes ?? "").trim() || (s.customer_notes ?? "").trim()) reasons.push("saved_notes_check_special_requests");

  const lines: string[] = [];
  lines.push(name ? p.greet(name) : p.greet(""));
  lines.push("");
  lines.push((verify ? p.verifyIntro : p.intro)(tour || "GoVietStay", formatDate(s.service_date, p.locale)).replace(/\.\.$/, "."));
  if (pickup) lines.push(p.pickup(pickup));
  if (hotel) lines.push(p.hotel(hotel));
  if (s.adults != null) lines.push(p.guests(s.adults, s.children ?? 0));
  // Missing details are asked for, never invented.
  if (!hotel) lines.push(p.askHotel);
  if (!pickup) lines.push(p.pickupPending);
  if (s.itinerary?.trim()) { lines.push(""); lines.push(p.itinerary); lines.push(s.itinerary.trim()); }
  lines.push("");
  lines.push(verify ? p.verifyClose : p.close);

  return {
    ...base, language: lang.language, message: lines.join("\n").replace(/ ,/g, ","),
    needsReview: lang.needsReview || reasons.some((r) => r.startsWith("missing_") || r === "incomplete_itinerary" || r === "saved_notes_check_special_requests"),
  };
}

// wa.me click-to-chat link. Admin presses send; nothing is sent automatically.
export function whatsappLink(s: Pick<Snapshot, "customer_whatsapp" | "customer_phone" | "customer_country">, text: string): string | null {
  const raw = (s.customer_whatsapp || s.customer_phone || "").trim();
  let digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  else if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith("0") && /^(vn|vietnam|việt nam|viet nam)$/i.test((s.customer_country ?? "").trim())) digits = "84" + digits.slice(1);
  else return null; // no verified country code: do not guess
  if (!/^\d{8,15}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
