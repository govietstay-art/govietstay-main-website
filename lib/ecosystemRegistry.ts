/**
 * GoVietStay Ecosystem Registry: the single source of truth for official
 * channels, products and websites (GoVietStay Connect brief, section 21).
 *
 * Rules
 * - Add an entry only with a URL found in the repository, on Vercel, or
 *   confirmed by the owner. Never guess a URL.
 * - `status` drives visibility: only "active" entries with publicVisible=true
 *   are rendered on public pages. "pending-verification" entries stay hidden.
 * - Update `lastVerified` and `verificationSource` whenever a link is checked.
 * - Pages migrate to this registry gradually; do not mass-edit old pages.
 */

export type RegistryStatus =
  | "active"
  | "pending-verification"
  | "beta"
  | "in-development"
  | "temporarily-unavailable"
  | "archived"
  | "internal-only";

export type RegistryCategory =
  | "contact"
  | "social"
  | "community"
  | "travel-support"
  | "local-discovery"
  | "travel-service"
  | "customer-experience"
  | "pi-ecosystem"
  | "partner"
  | "website"
  | "verification";

export type ContactKind = "human" | "ai-assistant" | "direct-message" | "public-community" | "group-invite";

export type Ownership = "business" | "founder-personal";

export type Access = "free" | "paid" | "free-with-conditions" | "booked-guests" | "partners" | "pi-users";

export type RegistryEntry = {
  id: string;
  name: string;
  category: RegistryCategory;
  url: string;
  /** App deep link when it differs from url. */
  deepLink?: string;
  fallbackUrl?: string;
  icon?: string;
  markets?: string[];
  locales?: string[];
  contactKind?: ContactKind;
  ownership: Ownership;
  access?: Access;
  status: RegistryStatus;
  publicVisible: boolean;
  /** schema.org sameAs: only official profiles that represent the business itself. */
  sameAs?: boolean;
  lastVerified?: string;
  verificationSource: string;
  trackingKey: string;
  contentOwner: string;
  note?: string;
};

const OWNER = "David Tran";

export const ECOSYSTEM_REGISTRY: RegistryEntry[] = [
  // Direct contact
  { id: "whatsapp", name: "WhatsApp", category: "contact", url: "https://wa.me/84937762607", icon: "whatsapp", contactKind: "direct-message", ownership: "business", status: "active", publicVisible: true, verificationSource: "schema telephone + homepage; wa.me blocked for tools", trackingKey: "contact_whatsapp", contentOwner: OWNER },
  { id: "telegram-contact", name: "Telegram Contact", category: "contact", url: "https://t.me/GoVietStay", icon: "telegram", contactKind: "direct-message", ownership: "business", status: "active", publicVisible: true, lastVerified: "2026-12-10", verificationSource: "t.me preview: user account 'Viet Nam GoVietStay'", trackingKey: "contact_telegram", contentOwner: OWNER, note: "Personal-type account, not a channel." },
  { id: "telegram-bot", name: "GoVietStay Telegram Bot", category: "contact", url: "https://t.me/govietstay_travel_bot", icon: "telegram", contactKind: "ai-assistant", ownership: "business", access: "free", status: "active", publicVisible: true, lastVerified: "2026-12-10", verificationSource: "t.me preview: bot 'GoVietStay • Вьетнам: советы и поддержка'", trackingKey: "telegram_bot_open", contentOwner: OWNER, note: "Mini App opens from the bot menu; no public startapp link." },
  { id: "line-contact", name: "LINE Contact", category: "contact", url: "https://line.me/ti/p/VWxCn8-3Tz", icon: "line", markets: ["TW"], contactKind: "direct-message", ownership: "business", status: "active", publicVisible: true, lastVerified: "2026-12-10", verificationSource: "line.me add-friend page loads", trackingKey: "contact_line", contentOwner: OWNER },
  { id: "line-community-tw", name: "LINE Taiwan Community", category: "community", url: "https://line.me/ti/g/RSdhNFnsh3", icon: "line", markets: ["TW"], contactKind: "group-invite", ownership: "business", status: "active", publicVisible: true, lastVerified: "2026-12-10", verificationSource: "line.me join-group page loads", trackingKey: "community_join_line_tw", contentOwner: OWNER },
  { id: "kakaotalk-team-chat", name: "KakaoTalk", category: "community", url: "https://invite.kakao.com/tc/dr58xzejiG", icon: "kakaotalk", markets: ["KR"], contactKind: "group-invite", ownership: "business", status: "pending-verification", publicVisible: false, lastVerified: "2026-12-10", verificationSource: "invite page = 'KakaoTalk Team Chat'", trackingKey: "community_join_kakao", contentOwner: OWNER, note: "Group invite, not a 1:1 channel. Owner to confirm intended use." },
  { id: "email", name: "Email", category: "contact", url: "mailto:govietstay@gmail.com", contactKind: "human", ownership: "business", status: "active", publicVisible: true, verificationSource: "homepage footer", trackingKey: "contact_email", contentOwner: OWNER },
  { id: "google-maps", name: "Google Maps", category: "verification", url: "https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic", ownership: "business", status: "pending-verification", publicVisible: false, sameAs: true, verificationSource: "schema sameAs + footer; not opened by tools yet", trackingKey: "google_reviews_open", contentOwner: OWNER },

  // Social profiles
  { id: "youtube", name: "YouTube", category: "social", url: "https://www.youtube.com/@govietstay", icon: "youtube", ownership: "business", status: "active", publicVisible: true, sameAs: true, lastVerified: "2026-12-10", verificationSource: "channel page 'GoVietStay | Вьетнам на русском'", trackingKey: "social_youtube", contentOwner: OWNER },
  { id: "ok", name: "Odnoklassniki", category: "social", url: "https://ok.ru/group/70000058262645", icon: "odnoklassniki", markets: ["RU", "CIS"], ownership: "business", status: "active", publicVisible: true, sameAs: true, lastVerified: "2026-12-10", verificationSource: "group page, admin Thang Tran", trackingKey: "social_ok", contentOwner: OWNER },
  { id: "instagram", name: "Instagram", category: "social", url: "https://www.instagram.com/govietstay/", icon: "instagram", ownership: "business", status: "active", publicVisible: true, sameAs: true, lastVerified: "2026-12-11", verificationSource: "owner confirmed 2026-12-09 and 2026-12-11", trackingKey: "social_instagram", contentOwner: OWNER },
  { id: "threads", name: "Threads", category: "social", url: "https://www.threads.net/@govietstay", icon: "threads", ownership: "business", status: "active", publicVisible: true, sameAs: true, lastVerified: "2026-12-11", verificationSource: "owner confirmed 2026-12-09 and 2026-12-11", trackingKey: "social_threads", contentOwner: OWNER },
  { id: "facebook-govietstay-tw", name: "Facebook GoVietStay 越安心", category: "social", url: "https://www.facebook.com/share/1CrWPDXt6V/", icon: "facebook", markets: ["TW"], ownership: "business", status: "active", publicVisible: true, lastVerified: "2026-12-11", verificationSource: "owner confirmed 2026-12-09 and 2026-12-11", trackingKey: "social_facebook_tw", contentOwner: OWNER },
  { id: "facebook-hotram", name: "Facebook Ho Tram Travel", category: "social", url: "https://www.facebook.com/share/1D36KX8urY/", icon: "facebook", markets: ["VN-HoTram"], ownership: "business", status: "active", publicVisible: true, lastVerified: "2026-12-11", verificationSource: "owner confirmed 2026-12-11", trackingKey: "social_facebook_hotram", contentOwner: OWNER },
  { id: "facebook-community", name: "Vietnam Travel Community | GoVietStay", category: "community", url: "https://www.facebook.com/share/g/1DQWhGsc6h/", icon: "facebook", contactKind: "public-community", ownership: "business", status: "active", publicVisible: true, verificationSource: "Owner supplied group link on 2026-10-21; live Facebook access not independently verified", trackingKey: "community_join_facebook", contentOwner: OWNER },
  { id: "naver-blog", name: "Naver Blog", category: "social", url: "https://blog.naver.com/govietstay", markets: ["KR"], ownership: "business", status: "pending-verification", publicVisible: false, sameAs: true, verificationSource: "/ko pages + owner brief; blocked for tools", trackingKey: "social_naver", contentOwner: OWNER },
  { id: "dzen", name: "Dzen", category: "social", url: "https://dzen.ru/govietstay", icon: "dzen", markets: ["RU", "CIS"], ownership: "business", status: "active", publicVisible: true, sameAs: true, lastVerified: "2026-12-11", verificationSource: "owner confirmed in project thread 2026-12-11; page blocked for tools", trackingKey: "social_dzen", contentOwner: OWNER },
  { id: "pikabu", name: "Pikabu · GoVietStay", category: "social", url: "https://pikabu.ru/@GoVietStay", icon: "pikabu", markets: ["RU", "CIS"], ownership: "founder-personal", status: "active", publicVisible: true, verificationSource: "Public search-indexed profile GoVietStay and matching Russian travel posts, checked 2026-12-15; direct access not independently verified", trackingKey: "social_pikabu", contentOwner: OWNER },
  { id: "kakaostory", name: "KakaoStory", category: "social", url: "https://story.kakao.com/govietstay", icon: "kakao", markets: ["KR"], ownership: "business", status: "pending-verification", publicVisible: false, verificationSource: "owner brief; profile not visible to tools", trackingKey: "social_kakaostory", contentOwner: OWNER },
  { id: "tiktok-founder", name: "TikTok (founder)", category: "social", url: "https://www.tiktok.com/@trongthang.tran2607", icon: "tiktok", ownership: "founder-personal", status: "active", publicVisible: true, verificationSource: "existing repository and owner brief; owner requested TikTok inclusion on 2026-12-14; live profile not independently checked", trackingKey: "social_tiktok", contentOwner: OWNER },
  { id: "x-founder", name: "X (founder)", category: "social", url: "https://x.com/Thangtran267", icon: "x", ownership: "founder-personal", status: "active", publicVisible: true, verificationSource: "Owner confirmed @Thangtran267 in prior conversation and requested public listing 2026-12-15; live profile not independently checked", trackingKey: "social_x", contentOwner: OWNER },

  // Products and tools (links back to the canonical pages; nothing rebuilt here)
  { id: "travel-kit", name: "Vietnam Travel Kit", category: "travel-support", url: "https://www.govietstay.com/en/travel-kit", locales: ["en", "ru", "it"], ownership: "business", access: "free", status: "active", publicVisible: true, verificationSource: "route app/(travel-kit)", trackingKey: "ecosystem_travel_kit", contentOwner: OWNER, note: "Includes weather, currency, safety, maps, phrases, family planner." },
  { id: "free-esim", name: "Free eSIM", category: "travel-support", url: "https://www.govietstay.com/en/free-vietnam-esim", locales: ["en", "ru", "it"], ownership: "business", access: "free-with-conditions", status: "active", publicVisible: true, verificationSource: "route app/en/free-vietnam-esim", trackingKey: "ecosystem_esim", contentOwner: OWNER },
  { id: "visa", name: "Vietnam Visa", category: "travel-support", url: "https://www.govietstay.com/visa", ownership: "business", access: "paid", status: "active", publicVisible: true, verificationSource: "route app/visa", trackingKey: "ecosystem_visa", contentOwner: OWNER },
  { id: "secret", name: "Secret Local Explorer", category: "local-discovery", url: "https://www.govietstay.com/secret", ownership: "business", access: "free", status: "active", publicVisible: true, verificationSource: "route app/secret", trackingKey: "ecosystem_secret", contentOwner: OWNER },
  { id: "local-food", name: "Local Food Guide", category: "local-discovery", url: "https://www.govietstay.com/local-food", ownership: "business", access: "free", status: "active", publicVisible: true, verificationSource: "route app/local-food", trackingKey: "ecosystem_local_food", contentOwner: OWNER },
  { id: "stories", name: "GoVietStay Stories", category: "local-discovery", url: "https://www.govietstay.com/community", ownership: "business", access: "free", status: "active", publicVisible: true, verificationSource: "route app/community", trackingKey: "customer_story_open", contentOwner: OWNER },
  { id: "local-experiences", name: "Local Experiences", category: "local-discovery", url: "https://www.govietstay.com/local-experiences", ownership: "business", access: "paid", status: "active", publicVisible: true, verificationSource: "route app/local-experiences", trackingKey: "ecosystem_local_experiences", contentOwner: OWNER },
  { id: "private-tours", name: "Private tours, transfers and tickets", category: "travel-service", url: "https://www.govietstay.com/", ownership: "business", access: "paid", status: "active", publicVisible: true, verificationSource: "homepage", trackingKey: "ecosystem_tours", contentOwner: OWNER },
  { id: "flights", name: "Flight Search", category: "travel-service", url: "https://www.govietstay.com/flights", ownership: "business", access: "free", status: "active", publicVisible: true, verificationSource: "route app/flights", trackingKey: "ecosystem_flights", contentOwner: OWNER },
  { id: "hotels", name: "Hotel Search", category: "travel-service", url: "https://www.govietstay.com/hotels", ownership: "business", access: "free", status: "active", publicVisible: true, verificationSource: "route app/hotels", trackingKey: "ecosystem_hotels", contentOwner: OWNER },
  { id: "group-deals", name: "Small Group Deals", category: "travel-service", url: "https://www.govietstay.com/group-deals", ownership: "business", access: "paid", status: "active", publicVisible: true, verificationSource: "route app/group-deals", trackingKey: "ecosystem_group_deals", contentOwner: OWNER },
  { id: "cruise", name: "Cruise Shore Excursions", category: "travel-service", url: "https://www.govietstay.com/en/cruise-port-shore-excursions", locales: ["en", "ru", "zh-CN", "zh-TW"], ownership: "business", access: "paid", status: "active", publicVisible: true, verificationSource: "routes app/{en,ru,cn,tw}/cruise-port-shore-excursions", trackingKey: "ecosystem_cruise", contentOwner: OWNER },
  { id: "my-vietnam-journey", name: "My Vietnam Journey", category: "customer-experience", url: "https://www.govietstay.com/", ownership: "business", access: "booked-guests", status: "active", publicVisible: true, verificationSource: "homepage JourneyModal (stored on guest's device)", trackingKey: "ecosystem_journey", contentOwner: OWNER },
  { id: "pi-community", name: "GoVietStay × Pi Community", category: "pi-ecosystem", url: "https://pi.govietstay.com/", ownership: "business", access: "pi-users", status: "active", publicVisible: true, lastVerified: "2026-12-10", verificationSource: "site: planner, passport, stays, benefits, marketplace", trackingKey: "ecosystem_pi", contentOwner: OWNER, note: "Not a government ID; no Mainnet payment claims." },
  { id: "pi-testnet", name: "Pi Testnet", category: "pi-ecosystem", url: "https://testnet.govietstay.com/", ownership: "business", status: "internal-only", publicVisible: false, verificationSource: "Vercel branch domain staging-testnet", trackingKey: "ecosystem_pi_testnet", contentOwner: OWNER },
  { id: "hotel-alliance", name: "Independent Hotel Alliance", category: "partner", url: "https://www.govietstay.com/hotel-alliance", ownership: "business", access: "partners", status: "active", publicVisible: true, verificationSource: "route app/hotel-alliance", trackingKey: "partner_program_open", contentOwner: OWNER },
  { id: "partner-program", name: "Partner program", category: "partner", url: "https://www.govietstay.com/partner", ownership: "business", access: "partners", status: "active", publicVisible: true, verificationSource: "route app/partner", trackingKey: "partner_program_open", contentOwner: OWNER },
  { id: "supplier-registration", name: "Supplier registration", category: "partner", url: "https://www.govietstay.com/cooperate", ownership: "business", access: "partners", status: "active", publicVisible: true, verificationSource: "route app/cooperate", trackingKey: "partner_program_open", contentOwner: OWNER },

  // Destination subdomains
  { id: "site-hotram", name: "Ho Tram", category: "website", url: "https://hotram.govietstay.com/", ownership: "business", status: "active", publicVisible: true, verificationSource: "Vercel domain (branch feature/hotram-root-foundation)", trackingKey: "language_website_open", contentOwner: OWNER },
  { id: "site-muine", name: "Mui Ne", category: "website", url: "https://muine.govietstay.com/", ownership: "business", status: "active", publicVisible: true, verificationSource: "Vercel domain govietstay-south-staging", trackingKey: "language_website_open", contentOwner: OWNER },
  { id: "site-saigon", name: "Saigon", category: "website", url: "https://saigon.govietstay.com/", ownership: "business", status: "active", publicVisible: true, verificationSource: "Vercel domain govietstay-south-staging", trackingKey: "language_website_open", contentOwner: OWNER },
  { id: "site-phumy", name: "Phu My cruise port", category: "website", url: "https://phumy.govietstay.com/", ownership: "business", status: "active", publicVisible: true, verificationSource: "Vercel domain govietstay-south-staging", trackingKey: "language_website_open", contentOwner: OWNER },
  { id: "site-longthanh", name: "Long Thanh airport", category: "website", url: "https://longthanh.govietstay.com/", ownership: "business", status: "active", publicVisible: true, verificationSource: "Vercel domain govietstay-south-staging", trackingKey: "language_website_open", contentOwner: OWNER },
];

export function publicEntries(category?: RegistryCategory): RegistryEntry[] {
  return ECOSYSTEM_REGISTRY.filter(
    (e) => e.publicVisible && e.status === "active" && (!category || e.category === category),
  );
}

/** Official business profiles for Organization.sameAs (never founder-personal or product URLs). */
export function organizationSameAs(): string[] {
  return ECOSYSTEM_REGISTRY.filter(
    (e) => e.sameAs && e.ownership === "business" && e.status === "active",
  ).map((e) => e.url);
}
