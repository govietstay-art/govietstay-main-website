/**
 * GoVietStay Social Media Hub: one source of truth for official channel URLs.
 *
 * Every URL here comes from the repository (WhatsApp, Telegram, Instagram,
 * TikTok, YouTube, X, LINE contact) or from the owner's brief of 2026-12-09
 * (Threads, Dzen, OK, KakaoStory, LINE community). Do not add a channel
 * without a confirmed URL. Facebook pages are left out until the owner
 * confirms their public URLs.
 */

export type SocialLocale = "en" | "ru" | "it" | "zh-TW";

export type ChannelId =
  | "lineContact"
  | "lineCommunity"
  | "whatsapp"
  | "telegramBot"
  | "telegramChannel"
  | "instagram"
  | "tiktok"
  | "youtube"
  | "threads"
  | "x"
  | "dzen"
  | "ok"
  | "kakaoStory";

type Channel = {
  id: ChannelId;
  platform: string;
  icon: string;
  color: string;
  handle: string;
  href: string;
};

const WHATSAPP_NUMBER = "84937762607";

export const CHANNELS: Record<ChannelId, Channel> = {
  lineContact: { id: "lineContact", platform: "LINE", icon: "line", color: "#06C755", handle: "GoVietStay", href: "https://line.me/ti/p/VWxCn8-3Tz" },
  lineCommunity: { id: "lineCommunity", platform: "LINE", icon: "line", color: "#06C755", handle: "GoVietStay Community", href: "https://line.me/ti/g/RSdhNFnsh3" },
  whatsapp: { id: "whatsapp", platform: "WhatsApp", icon: "whatsapp", color: "#25D366", handle: "+84 937 762 607", href: `https://wa.me/${WHATSAPP_NUMBER}` },
  telegramBot: { id: "telegramBot", platform: "Telegram", icon: "telegram", color: "#26A5E4", handle: "@govietstay_travel_bot", href: "https://t.me/govietstay_travel_bot" },
  telegramChannel: { id: "telegramChannel", platform: "Telegram", icon: "telegram", color: "#26A5E4", handle: "@GoVietStay", href: "https://t.me/GoVietStay" },
  instagram: { id: "instagram", platform: "Instagram", icon: "instagram", color: "#E4405F", handle: "@govietstay", href: "https://www.instagram.com/govietstay/" },
  tiktok: { id: "tiktok", platform: "TikTok", icon: "tiktok", color: "#111111", handle: "@trongthang.tran2607", href: "https://www.tiktok.com/@trongthang.tran2607" },
  youtube: { id: "youtube", platform: "YouTube", icon: "youtube", color: "#FF0000", handle: "@govietstay", href: "https://www.youtube.com/@govietstay" },
  threads: { id: "threads", platform: "Threads", icon: "threads", color: "#111111", handle: "@govietstay", href: "https://www.threads.net/@govietstay" },
  x: { id: "x", platform: "X", icon: "x", color: "#111111", handle: "@Thangtran267", href: "https://x.com/Thangtran267" },
  dzen: { id: "dzen", platform: "Dzen", icon: "dzen", color: "#111111", handle: "dzen.ru/govietstay", href: "https://dzen.ru/govietstay" },
  ok: { id: "ok", platform: "OK", icon: "odnoklassniki", color: "#EE8208", handle: "GoVietStay", href: "https://ok.ru/group/70000058262645" },
  kakaoStory: { id: "kakaoStory", platform: "KakaoStory", icon: "kakao", color: "#FFCD00", handle: "govietstay", href: "https://story.kakao.com/govietstay" },
};

/** Public profiles for schema.org sameAs (chat links are not profiles). */
export const SOCIAL_PROFILE_URLS = (
  ["instagram", "tiktok", "youtube", "threads", "x", "dzen", "ok", "kakaoStory", "telegramChannel"] as ChannelId[]
).map((id) => CHANNELS[id].href);

export const SOCIAL_PATHS: Record<SocialLocale, string> = {
  en: "/social",
  ru: "/ru/social",
  it: "/it/social",
  "zh-TW": "/tw/social",
};

type Copy = {
  htmlLang: string;
  langLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  destinations: string;
  chatTitle: string;
  chatLead: string;
  lineTitle: string;
  lineLead: string;
  followTitle: string;
  followLead: string;
  open: string;
  trustTitle: string;
  trustItems: string[];
  backHome: string;
  homeHref: string;
  whatsappText: string;
  labels: Record<ChannelId, { name: string; desc: string }>;
  /** Order of the direct-contact block. LINE leads on the Taiwan page. */
  chatOrder: ChannelId[];
  followOrder: ChannelId[];
};

const FOLLOW_DEFAULT: ChannelId[] = ["instagram", "tiktok", "youtube", "threads", "x", "telegramChannel", "dzen", "ok", "kakaoStory"];

export const SOCIAL_COPY: Record<SocialLocale, Copy> = {
  en: {
    htmlLang: "en",
    langLabel: "English",
    metaTitle: "GoVietStay Official Channels: WhatsApp, Telegram, LINE",
    metaDescription:
      "All official GoVietStay channels in one place: WhatsApp, Telegram, LINE contact and LINE community, plus Instagram, TikTok, YouTube, Threads, X and more.",
    eyebrow: "Official channels",
    title: "Talk to GoVietStay, wherever you are",
    lead: "Every official GoVietStay account in one place. Message a real local team before and during your trip, or follow our travel stories from Vietnam.",
    destinations: "Da Nang · Hoi An · Hue · Phu Quoc",
    chatTitle: "Message us directly",
    chatLead: "Pick the app you already use. A local team member replies, not a call centre.",
    lineTitle: "LINE for travellers from Taiwan",
    lineLead: "Chat with us on LINE, or join our LINE community to ask questions and share tips with other travellers.",
    followTitle: "Follow our travel stories",
    followLead: "Short videos, local tips and real trips around Vietnam.",
    open: "Open",
    trustTitle: "How we work",
    trustItems: [
      "We confirm your itinerary, availability and total price before you book or pay.",
      "No mandatory shopping stops.",
      "These are our official accounts. If you are unsure about a message, ask us on WhatsApp.",
    ],
    backHome: "Back to GoVietStay",
    homeHref: "/",
    whatsappText: "Hello GoVietStay! I found you on your channels page. My travel dates / group size / hotel are:",
    labels: {
      lineContact: { name: "Contact GoVietStay on LINE", desc: "Private chat with our team for questions, quotes and bookings." },
      lineCommunity: { name: "Join the GoVietStay LINE Community", desc: "Group chat for travellers to Vietnam: tips, updates and questions." },
      whatsapp: { name: "WhatsApp", desc: "Fastest reply. Plans, quotes, transfers and help during your trip." },
      telegramBot: { name: "Telegram", desc: "Our Telegram travel assistant, with a real team behind it." },
      telegramChannel: { name: "Telegram channel", desc: "News, offers and travel notes from Vietnam." },
      instagram: { name: "Instagram", desc: "Photos and reels from Da Nang, Hoi An, Hue and Phu Quoc." },
      tiktok: { name: "TikTok", desc: "Quick videos of real trips and local moments." },
      youtube: { name: "YouTube", desc: "Longer videos and destination guides." },
      threads: { name: "Threads", desc: "Daily notes and conversations." },
      x: { name: "X", desc: "Updates from our founder." },
      dzen: { name: "Dzen", desc: "Articles about Vietnam in Russian." },
      ok: { name: "OK", desc: "Our Odnoklassniki community group." },
      kakaoStory: { name: "KakaoStory", desc: "Travel stories for Korean travellers." },
    },
    chatOrder: ["whatsapp", "telegramBot", "lineContact", "lineCommunity"],
    followOrder: FOLLOW_DEFAULT,
  },
  ru: {
    htmlLang: "ru",
    langLabel: "Русский",
    metaTitle: "Официальные каналы GoVietStay: WhatsApp, Telegram, LINE",
    metaDescription:
      "Все официальные каналы GoVietStay в одном месте: WhatsApp, Telegram, LINE, а также Instagram, TikTok, YouTube, Дзен, ОК, Threads и X.",
    eyebrow: "Официальные каналы",
    title: "Напишите GoVietStay в удобном мессенджере",
    lead: "Все официальные аккаунты GoVietStay в одном месте. Пишите местной команде до поездки и во время отдыха или следите за нашими историями из Вьетнама.",
    destinations: "Дананг · Хойан · Хюэ · Фукуок",
    chatTitle: "Написать напрямую",
    chatLead: "Выберите приложение, которым Вы уже пользуетесь. Отвечает местная команда, а не колл-центр.",
    lineTitle: "LINE для путешественников из Тайваня",
    lineLead: "Напишите нам в LINE или вступите в сообщество LINE, чтобы задавать вопросы и делиться советами.",
    followTitle: "Наши истории о путешествиях",
    followLead: "Короткие видео, местные советы и реальные поездки по Вьетнаму.",
    open: "Открыть",
    trustTitle: "Как мы работаем",
    trustItems: [
      "До бронирования и оплаты мы подтверждаем программу, наличие мест и итоговую цену.",
      "Без обязательных шопинг-остановок.",
      "Это наши официальные аккаунты. Если сомневаетесь в сообщении, уточните у нас в WhatsApp.",
    ],
    backHome: "На главную GoVietStay",
    homeHref: "/ru",
    whatsappText: "Здравствуйте, GoVietStay! Нашёл Вас на странице каналов. Мои даты / количество человек / отель:",
    labels: {
      lineContact: { name: "Написать GoVietStay в LINE", desc: "Личный чат с командой: вопросы, расчёт и бронирование." },
      lineCommunity: { name: "Сообщество GoVietStay в LINE", desc: "Групповой чат путешественников во Вьетнам: советы и новости." },
      whatsapp: { name: "WhatsApp", desc: "Самый быстрый ответ. Программы, цены, трансферы и помощь в поездке." },
      telegramBot: { name: "Telegram", desc: "Наш помощник в Telegram, за ним стоит живая команда." },
      telegramChannel: { name: "Канал в Telegram", desc: "Новости, предложения и заметки из Вьетнама." },
      instagram: { name: "Instagram", desc: "Фото и Reels из Дананга, Хойана, Хюэ и с Фукуока." },
      tiktok: { name: "TikTok", desc: "Короткие видео реальных поездок." },
      youtube: { name: "YouTube", desc: "Длинные видео и гиды по направлениям." },
      threads: { name: "Threads", desc: "Ежедневные заметки и обсуждения." },
      x: { name: "X", desc: "Новости от основателя." },
      dzen: { name: "Дзен", desc: "Статьи о Вьетнаме на русском." },
      ok: { name: "Одноклассники", desc: "Наша группа в ОК." },
      kakaoStory: { name: "KakaoStory", desc: "Истории для путешественников из Кореи." },
    },
    chatOrder: ["whatsapp", "telegramBot", "lineContact", "lineCommunity"],
    followOrder: ["telegramChannel", "dzen", "ok", "youtube", "instagram", "tiktok", "threads", "x", "kakaoStory"],
  },
  it: {
    htmlLang: "it-IT",
    langLabel: "Italiano",
    metaTitle: "Canali ufficiali GoVietStay: WhatsApp, Telegram, LINE",
    metaDescription:
      "Tutti i canali ufficiali GoVietStay in un unico posto: WhatsApp, Telegram, LINE, Instagram, TikTok, YouTube, Threads, X e altri.",
    eyebrow: "Canali ufficiali",
    title: "Scrivi a GoVietStay, ovunque tu sia",
    lead: "Tutti gli account ufficiali GoVietStay in un unico posto. Scrivi al nostro team locale prima e durante il viaggio, oppure segui le nostre storie dal Vietnam.",
    destinations: "Da Nang · Hoi An · Hue · Phu Quoc",
    chatTitle: "Scrivici direttamente",
    chatLead: "Scegli l'app che usi già. Ti risponde una persona del team locale, non un call center.",
    lineTitle: "LINE per chi viaggia da Taiwan",
    lineLead: "Scrivici su LINE o entra nella community LINE per fare domande e condividere consigli.",
    followTitle: "Segui i nostri racconti di viaggio",
    followLead: "Video brevi, consigli locali e viaggi veri in Vietnam.",
    open: "Apri",
    trustTitle: "Come lavoriamo",
    trustItems: [
      "Prima che tu prenoti o paghi, confermiamo itinerario, disponibilità e prezzo totale.",
      "Nessuna sosta obbligatoria per lo shopping.",
      "Questi sono i nostri account ufficiali. Se hai dubbi su un messaggio, chiedici su WhatsApp.",
    ],
    backHome: "Torna a GoVietStay",
    homeHref: "/it",
    whatsappText: "Ciao GoVietStay! Ti ho trovato nella pagina dei canali. Date del viaggio / numero di persone / hotel:",
    labels: {
      lineContact: { name: "Contatta GoVietStay su LINE", desc: "Chat privata con il team: domande, preventivi e prenotazioni." },
      lineCommunity: { name: "Entra nella community LINE GoVietStay", desc: "Chat di gruppo per chi viaggia in Vietnam: consigli e aggiornamenti." },
      whatsapp: { name: "WhatsApp", desc: "Risposta più veloce. Itinerari, preventivi, transfer e aiuto in viaggio." },
      telegramBot: { name: "Telegram", desc: "Il nostro assistente su Telegram, con un team vero dietro." },
      telegramChannel: { name: "Canale Telegram", desc: "Novità, offerte e note di viaggio dal Vietnam." },
      instagram: { name: "Instagram", desc: "Foto e reel da Da Nang, Hoi An, Hue e Phu Quoc." },
      tiktok: { name: "TikTok", desc: "Video brevi di viaggi veri." },
      youtube: { name: "YouTube", desc: "Video più lunghi e guide alle destinazioni." },
      threads: { name: "Threads", desc: "Note quotidiane e conversazioni." },
      x: { name: "X", desc: "Aggiornamenti dal nostro fondatore." },
      dzen: { name: "Dzen", desc: "Articoli sul Vietnam in russo." },
      ok: { name: "OK", desc: "Il nostro gruppo su Odnoklassniki." },
      kakaoStory: { name: "KakaoStory", desc: "Storie di viaggio per chi viene dalla Corea." },
    },
    chatOrder: ["whatsapp", "telegramBot", "lineContact", "lineCommunity"],
    followOrder: FOLLOW_DEFAULT,
  },
  "zh-TW": {
    htmlLang: "zh-TW",
    langLabel: "繁體中文",
    metaTitle: "GoVietStay 官方頻道｜LINE 官方・LINE 社群・WhatsApp",
    metaDescription:
      "GoVietStay 所有官方頻道：LINE 官方聯絡、LINE 旅遊社群、WhatsApp、Telegram，以及 Instagram、TikTok、YouTube、Threads。",
    eyebrow: "官方頻道",
    title: "用你習慣的 App，直接聯絡 GoVietStay",
    lead: "GoVietStay 所有官方帳號都在這裡。出發前或旅途中都可以直接傳訊息給在地團隊，也歡迎追蹤我們的越南旅行分享。",
    destinations: "峴港 · 會安 · 順化 · 富國島",
    chatTitle: "直接傳訊息給我們",
    chatLead: "選擇你平常使用的 App，由在地團隊成員回覆，不是客服中心。",
    lineTitle: "台灣旅客請用 LINE",
    lineLead: "用 LINE 私訊我們，或加入 LINE 社群，和其他旅客交流越南旅遊問題與經驗。",
    followTitle: "追蹤我們的旅行分享",
    followLead: "短影片、在地建議與真實的越南行程。",
    open: "開啟",
    trustTitle: "我們的做法",
    trustItems: [
      "預訂或付款前，我們會先確認行程、名額與總價。",
      "無強迫購物站。",
      "以下是我們的官方帳號。若對訊息有疑慮，請透過 LINE 向我們確認。",
    ],
    backHome: "回到台灣旅客專區",
    homeHref: "/tw",
    whatsappText: "您好 GoVietStay，我在官方頻道頁面看到你們。我的旅行日期／人數／飯店是：",
    labels: {
      lineContact: { name: "用 LINE 聯絡 GoVietStay", desc: "與團隊一對一聊天：行程問題、報價與預訂。" },
      lineCommunity: { name: "加入 GoVietStay LINE 社群", desc: "前往越南旅客的群組：在地建議、最新資訊與問答。" },
      whatsapp: { name: "WhatsApp", desc: "回覆最快：行程規劃、報價、接送與旅途協助。" },
      telegramBot: { name: "Telegram", desc: "我們的 Telegram 旅遊小幫手，背後是真人團隊。" },
      telegramChannel: { name: "Telegram 頻道", desc: "越南旅遊消息、優惠與筆記。" },
      instagram: { name: "Instagram", desc: "峴港、會安、順化與富國島的照片和 Reels。" },
      tiktok: { name: "TikTok", desc: "真實行程的短影片。" },
      youtube: { name: "YouTube", desc: "較長的影片與目的地介紹。" },
      threads: { name: "Threads", desc: "每日旅遊筆記與交流。" },
      x: { name: "X", desc: "創辦人的最新動態。" },
      dzen: { name: "Dzen", desc: "俄文越南旅遊文章。" },
      ok: { name: "OK", desc: "我們在 Odnoklassniki 的社群。" },
      kakaoStory: { name: "KakaoStory", desc: "給韓國旅客的旅行故事。" },
    },
    chatOrder: ["lineContact", "lineCommunity", "whatsapp", "telegramBot"],
    followOrder: ["instagram", "threads", "youtube", "tiktok", "x", "telegramChannel", "kakaoStory", "dzen", "ok"],
  },
};
