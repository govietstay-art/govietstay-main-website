// Guest language resolution for follow-up reminders.
// Priority: explicit booking/contact language > language evidenced in saved notes >
// phone calling-code hint (always flagged for manual review) > unknown (manual review).
// A phone country code NEVER decides the language on its own.

export const SUPPORTED_LANGUAGES = ["en", "ru", "it", "zh-TW", "ko", "ja", "de", "vi"] as const;
export type Lang = (typeof SUPPORTED_LANGUAGES)[number];
export type LangSource = "booking" | "notes" | "phone_hint" | "none";

export type LangResult = {
  language: Lang | null;
  source: LangSource;
  needsReview: boolean;
  reasons: string[];
};

const ALIASES: Record<string, Lang> = {
  en: "en", eng: "en", english: "en", "en-us": "en", "en-gb": "en",
  ru: "ru", rus: "ru", russian: "ru", "русский": "ru", "tiếng nga": "ru",
  it: "it", ita: "it", italian: "it", italiano: "it",
  zh: "zh-TW", "zh-tw": "zh-TW", "zh-hant": "zh-TW", "zh-hant-tw": "zh-TW", cht: "zh-TW",
  chinese: "zh-TW", "traditional chinese": "zh-TW", "繁體中文": "zh-TW", "中文": "zh-TW",
  ko: "ko", kr: "ko", kor: "ko", korean: "ko", "한국어": "ko",
  ja: "ja", jp: "ja", jpn: "ja", japanese: "ja", "日本語": "ja",
  de: "de", ger: "de", german: "de", deutsch: "de",
  vi: "vi", vn: "vi", vie: "vi", vietnamese: "vi", "tiếng việt": "vi",
};

export function normalizeLanguage(raw: string | null | undefined): Lang | "unsupported" | null {
  const v = (raw ?? "").trim().toLowerCase();
  if (!v) return null;
  return ALIASES[v] ?? "unsupported";
}

// Longest prefixes first. These are HINTS only.
const CALLING_CODE_HINT: [string, Lang][] = [
  ["886", "zh-TW"], ["82", "ko"], ["81", "ja"], ["84", "vi"], ["49", "de"], ["43", "de"],
  ["39", "it"], ["7", "ru"], ["44", "en"], ["61", "en"], ["1", "en"],
];

export function phoneHint(phone: string | null | undefined): Lang | null {
  const digits = (phone ?? "").replace(/[^\d+]/g, "");
  if (!digits.startsWith("+") && !digits.startsWith("00")) return null;
  const d = digits.replace(/^\+|^00/, "");
  for (const [code, lang] of CALLING_CODE_HINT) if (d.startsWith(code)) return lang;
  return null;
}

// Traditional-only characters that differ from Simplified (small, high-signal set).
const TRADITIONAL = /[體們來這個說話謝還華臺灣為會時間點與對於號請從過後裡參觀車飯]/;
const SIMPLIFIED = /[体们来这个说话谢还华为会时间点与对号请从过后里参观车饭]/;

function languageFromText(text: string): { lang: Lang | null; ambiguous?: boolean } {
  if (!text) return { lang: null };
  // Explicit statement, e.g. "Language: Russian", "guest speaks Italian".
  const explicit = text.match(/(?:language|lang|ngôn ngữ|ngon ngu|speaks?|tiếng)\s*[:\-]?\s*([A-Za-zÀ-ỹ ]{2,20})/i);
  if (explicit) {
    const n = normalizeLanguage(explicit[1].trim().split(/\s+/)[0]);
    if (n && n !== "unsupported") return { lang: n };
  }
  if (/[가-힯]/.test(text)) return { lang: "ko" };
  if (/[぀-ヿ]/.test(text)) return { lang: "ja" };
  if (/[Ѐ-ӿ]/.test(text)) return { lang: "ru" };
  if (/[一-鿿]/.test(text)) {
    if (TRADITIONAL.test(text) && !SIMPLIFIED.test(text)) return { lang: "zh-TW" };
    return { lang: "zh-TW", ambiguous: true }; // Han text, cannot tell Traditional from Simplified
  }
  return { lang: null };
}

export function resolveLanguage(s: {
  customer_language?: string | null;
  guide_language?: string | null;
  booking_notes?: string | null;
  customer_notes?: string | null;
  customer_phone?: string | null;
  customer_whatsapp?: string | null;
  customer_country?: string | null;
}): LangResult {
  const reasons: string[] = [];
  const mainland = /^(cn|china|中国|中國)$/i.test((s.customer_country ?? "").trim()) ||
    [s.customer_phone, s.customer_whatsapp].some((p) => /^(\+|00)86/.test((p ?? "").replace(/[^\d+]/g, "")));

  // 1. Explicit booking / contact language.
  for (const raw of [s.customer_language, s.guide_language]) {
    const n = normalizeLanguage(raw);
    if (n === "unsupported") {
      return { language: null, source: "booking", needsReview: true, reasons: [`unsupported_language:${raw}`] };
    }
    if (n) {
      if (n === "zh-TW" && mainland) reasons.push("chinese_variant_unclear_mainland_contact");
      if (n === "zh-TW" && /^(zh|chinese|中文)$/i.test((raw ?? "").trim())) reasons.push("chinese_variant_not_specified_assumed_traditional");
      return { language: n, source: "booking", needsReview: reasons.length > 0, reasons };
    }
  }
  // 2. Evidence in saved notes / copied conversations.
  const fromNotes = languageFromText([s.booking_notes, s.customer_notes].filter(Boolean).join("\n"));
  if (fromNotes.lang) {
    if (fromNotes.ambiguous) reasons.push("chinese_variant_unclear");
    if (fromNotes.lang === "zh-TW" && mainland) reasons.push("chinese_variant_unclear_mainland_contact");
    return { language: fromNotes.lang, source: "notes", needsReview: reasons.length > 0, reasons };
  }
  // 3. Phone calling code: hint only, always needs a human decision.
  const hint = phoneHint(s.customer_whatsapp) ?? phoneHint(s.customer_phone);
  if (hint) return { language: hint, source: "phone_hint", needsReview: true, reasons: ["language_from_phone_country_only"] };
  return { language: null, source: "none", needsReview: true, reasons: ["language_unknown"] };
}
