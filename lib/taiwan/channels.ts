// Contact and community channels for the Taiwan (zh-TW) market pages.
//
// RULE: only put links here that the owner has confirmed belong to GoVietStay
// (confirmed in the project chat on 2026-12-09). Never add third-party groups or
// guessed URLs. A channel with href null is hidden, so no invented link is shown.

const TW_PREFILL = "您好，我從台灣來，想詢問越南旅行。旅遊日期／人數／想去的地方：";

export const TAIWAN_CONTACT = {
  /** LINE Official / contact (1:1 with the GoVietStay team). */
  line: "https://line.me/ti/p/VWxCn8-3Tz",
  /** LINE community group for Taiwanese travellers. */
  lineCommunity: "https://line.me/ti/g/RSdhNFnsh3",
  whatsapp: "https://wa.me/84937762607?text=" + encodeURIComponent(TW_PREFILL),
  /** Official GoVietStay Telegram bot (Mini App opens from its menu), not the personal-type account. */
  telegram: "https://t.me/govietstay_travel_bot",
} as const;

export type CommunityChannel = {
  key: "threads" | "instagram" | "youtube" | "facebook";
  label: string;
  note: string;
  href: string | null;
};

/** Secondary community channels shown under the two LINE buttons. */
export const TAIWAN_COMMUNITY_CHANNELS: CommunityChannel[] = [
  { key: "threads", label: "Threads", note: "越南旅行日常與即時分享", href: "https://www.threads.net/@govietstay" },
  { key: "instagram", label: "Instagram", note: "越南風景與在地生活", href: "https://www.instagram.com/govietstay/" },
  // YouTube @govietstay is titled "Вьетнам на русском" (Russian content), so it is not shown
  // to Taiwanese visitors until there is a zh-TW playlist or channel.
  { key: "youtube", label: "YouTube", note: "越南旅行影片", href: null },
  // Facebook page "GoVietStay 越安心", link sent by the owner on 2026-12-09.
  { key: "facebook", label: "Facebook", note: "GoVietStay 越安心粉絲專頁", href: "https://www.facebook.com/share/1CrWPDXt6V/" },
];

export const verifiedCommunityChannels = () =>
  TAIWAN_COMMUNITY_CHANNELS.filter((c): c is CommunityChannel & { href: string } => Boolean(c.href));
