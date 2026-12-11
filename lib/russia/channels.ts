// Contact and community channels for the Russian (/ru) pages.
//
// RULE: only links that are "active" in lib/ecosystemRegistry.ts or already live
// on /ru. Never add guessed URLs (VK stays hidden until the owner sends it).

const RU_PREFILL =
  "Здравствуйте! Я с сайта GoVietStay (/ru). Даты поездки: … Город/отель: … Сколько взрослых и детей: … Вопрос: …";

const BOT = "https://t.me/govietstay_travel_bot";

/**
 * Telegram bot deep link. The bot (govietstay-telegram-miniapp, api/telegram.js)
 * accepts `/start <source>` with [A-Za-z0-9_-]{1,64}; a source starting with
 * `ru_` opens the conversation in Russian and is stored as the lead source.
 */
export function ruTelegram(source: string) {
  const safe = source.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  return `${BOT}?start=${safe.startsWith("ru_") ? safe : `ru_${safe}`}`;
}

export const RU_CONTACT = {
  telegramBot: BOT,
  /** Personal-type Telegram account of the team (not a channel). */
  telegramContact: "https://t.me/GoVietStay",
  whatsapp: "https://wa.me/84937762607?text=" + encodeURIComponent(RU_PREFILL),
  /** Russian-speaking sales manager Anna Vu (already public on /ru). */
  annaWhatsapp:
    "https://wa.me/84787062460?text=" +
    encodeURIComponent("Здравствуйте, Анна! Нужна консультация по поездке во Вьетнам."),
  googleReviews: "https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic",
  youtube: "https://www.youtube.com/@govietstay",
  instagram: "https://www.instagram.com/govietstay/",
  ok: "https://ok.ru/group/70000058262645",
  /** Owner confirmed 2026-12-11. */
  dzen: "https://dzen.ru/govietstay",
} as const;
