// Contact and community channels for the Korean (ko-KR) market pages.
//
// RULE: only links the owner has listed as official (GoVietStay Korea standard,
// project chat 2026-12-11). Never add guessed URLs or third-party groups.

const KO_PREFILL = "안녕하세요. GoVietStay 한국어 상담을 받고 싶어요. 여행 날짜 / 인원 / 호텔(지역):";

export const KOREA_CONTACT = {
  /** KakaoTalk chat invite (owner standard). It is a group-chat invite, not a 1:1 channel. */
  kakao: "https://invite.kakao.com/tc/dr58xzejiG",
  /** Official GoVietStay Telegram bot. */
  telegram: "https://t.me/govietstay_travel_bot",
  whatsapp: "https://wa.me/84937762607?text=" + encodeURIComponent(KO_PREFILL),
  naverBlog: "https://blog.naver.com/govietstay",
} as const;

/**
 * Telegram bot link with a source tag (`/start ko_…`) so Korean-page leads can be
 * told apart. The bot keeps choosing the language from the guest's Telegram app.
 */
export function koTelegram(source: "home" | "guide" | "pq" | "cham_island") {
  return `${KOREA_CONTACT.telegram}?start=ko_${source}`;
}

export const KOREA_COMMUNITY = [
  { key: "naver", label: "Naver Blog", note: "다낭·푸꾸옥 현지 소식과 여행 팁", href: KOREA_CONTACT.naverBlog },
  { key: "instagram", label: "Instagram", note: "@govietstay 베트남 풍경과 현지 일상", href: "https://www.instagram.com/govietstay/" },
  { key: "threads", label: "Threads", note: "@govietstay 짧은 현지 소식", href: "https://www.threads.net/@govietstay" },
] as const;
