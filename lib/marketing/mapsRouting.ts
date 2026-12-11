/**
 * Google Maps (Google Business Profile) entry routing.
 *
 * Used only by proxy.ts for /go/maps and /go/googlemaps. Every other /go/* alias keeps its
 * original behaviour. Pure functions, no I/O, so they can be unit tested.
 *
 * Order of language choice:
 *   1. explicit ?lang= on the link (visitor or marketer choice)
 *   2. the visitor's earlier explicit choice (cookie set only from step 1)
 *   3. browser Accept-Language, in q-value order, first language with an existing landing page
 *   4. English home page
 */

export const MAPS_SOURCE_ALIASES = new Set(["maps", "googlemaps"]);

/** Attribution approved by David on 2026-12-11 (ops-hub issue #12). */
export const MAPS_ATTRIBUTION = {
  utm_source: "google_maps",
  utm_medium: "organic",
  utm_campaign: "gbp_profile",
  utm_content: "profile_link",
} as const;

/** Explicit language choice made through /go/maps?lang=xx. One year. */
export const MAPS_LANG_COOKIE = "gvs_maps_lang_v1";

/**
 * Landing pages that exist today (app/<prefix>/page.tsx). English is the root home page.
 * Keys are lower-case BCP 47 primary tags, or full tags for Chinese scripts/regions.
 */
const LANDING_BY_LANGUAGE: Record<string, string> = {
  en: "/",
  ru: "/ru",
  kk: "/kz",
  "zh-tw": "/tw",
  "zh-hk": "/tw",
  "zh-mo": "/tw",
  "zh-hant": "/tw",
  "zh-cn": "/cn",
  "zh-sg": "/cn",
  "zh-hans": "/cn",
  zh: "/cn",
  ko: "/ko",
  ja: "/ja",
  th: "/th",
  fr: "/fr",
  de: "/de",
  he: "/il",
  iw: "/il",
  ar: "/ar",
  tr: "/tr",
  id: "/id",
  in: "/id",
  ms: "/my",
  mn: "/mn",
  vi: "/vi",
  it: "/it",
};

/** Short codes accepted in ?lang= (path prefixes) in addition to language tags. */
const LANG_PARAM_ALIASES: Record<string, string> = {
  tw: "/tw",
  cn: "/cn",
  kz: "/kz",
  il: "/il",
  my: "/my",
};

export const MAPS_DEFAULT_LANDING = "/";

/** Returns the landing path for one language tag, or null when there is no matching page. */
export function landingForLanguage(tag: string | null | undefined): string | null {
  const raw = String(tag || "").trim().toLowerCase().replace(/_/g, "-");
  if (!raw || raw === "*") return null;
  if (LANG_PARAM_ALIASES[raw]) return LANG_PARAM_ALIASES[raw];
  if (LANDING_BY_LANGUAGE[raw]) return LANDING_BY_LANGUAGE[raw];
  const parts = raw.split("-");
  const primary = parts[0];
  if (primary === "zh") {
    // zh-Hant-TW, zh-Hant, zh-TW, zh-HK => Traditional; anything else Chinese => Simplified.
    if (parts.some((p) => p === "hant" || p === "tw" || p === "hk" || p === "mo")) return "/tw";
    return "/cn";
  }
  return LANDING_BY_LANGUAGE[primary] ?? null;
}

/** Parses Accept-Language into tags sorted by q-value (stable for equal q). */
export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return [];
  return String(header)
    .slice(0, 500)
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      let q = 1;
      for (const p of params) {
        const m = /^\s*q\s*=\s*([0-9.]+)\s*$/i.exec(p);
        if (m) q = Number(m[1]);
      }
      return { tag: tag.trim(), q: Number.isFinite(q) ? q : 0, index };
    })
    .filter((x) => x.tag && x.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index)
    .map((x) => x.tag);
}

export type MapsLanguageChoice = {
  landing: string;
  reason: "lang_param" | "lang_cookie" | "accept_language" | "default";
  /** Value to store in MAPS_LANG_COOKIE when the visitor made an explicit choice. */
  rememberLang: string | null;
};

export function chooseMapsLanding(input: {
  langParam?: string | null;
  langCookie?: string | null;
  acceptLanguage?: string | null;
}): MapsLanguageChoice {
  const param = String(input.langParam || "").trim().slice(0, 35);
  const fromParam = landingForLanguage(param);
  if (fromParam) return { landing: fromParam, reason: "lang_param", rememberLang: param.toLowerCase() };

  const fromCookie = landingForLanguage(input.langCookie);
  if (fromCookie) return { landing: fromCookie, reason: "lang_cookie", rememberLang: null };

  for (const tag of parseAcceptLanguage(input.acceptLanguage)) {
    const landing = landingForLanguage(tag);
    if (landing) return { landing, reason: "accept_language", rememberLang: null };
  }
  return { landing: MAPS_DEFAULT_LANDING, reason: "default", rememberLang: null };
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

/**
 * Builds the destination search string. Incoming UTM values (for example a tracked GBP post
 * link /go/maps?utm_content=post_123) win over the profile defaults; other incoming params
 * (gclid, ref, ...) are kept; the routing-only `lang` param is dropped.
 */
export function buildMapsSearch(incoming: URLSearchParams): URLSearchParams {
  const out = new URLSearchParams();
  incoming.forEach((value, key) => {
    if (key === "lang") return;
    out.append(key, value.slice(0, 200));
  });
  for (const [key, value] of Object.entries(MAPS_ATTRIBUTION)) {
    if (!out.get(key)) out.set(key, value);
  }
  return out;
}

/** Cookie value in the existing gvs_marketing_attribution_v1 format: source|medium|campaign|content. */
export function mapsAttributionCookie(search: URLSearchParams): string {
  const clean = (v: string | null) => String(v || "").replace(/[|;,\s]/g, "_").slice(0, 100);
  return [
    clean(search.get("utm_source")),
    clean(search.get("utm_medium")),
    clean(search.get("utm_campaign")),
    clean(search.get("utm_content")),
  ].join("|");
}

export const MAPS_UTM_KEYS = UTM_KEYS;
