import {guides as romanianGuides} from "./ro/guides";
import {guides as dutchGuides} from "./nl/guides";
import {guides as ukrainianGuides} from "./uk/guides";
import type { MetadataRoute } from "next";
import { CONNECT_LOCALES, CONNECT_PATH } from "../lib/social/connectContent";
import { israelSeoPages } from "../lib/israelSeoPages";
import {israelSeoEditorial} from "../lib/israelSeoEditorial";
import { italySeoPages } from "../lib/italySeoPages";
import { turkeySeoPages } from "../lib/turkeySeoPages";
import { philippinesSeoPages } from "../lib/philippinesSeoPages";
import { chinaSeoPages } from "../lib/chinaSeoPages";
import { kazakhstanSeoPages } from "../lib/kazakhstanSeoPages";
import { vietnamSeoPages } from "../lib/vietnamSeoPages";
import { englishSeoGuides } from "../lib/englishSeoGuides";
import { taiwanSeoGuides } from "../lib/taiwanSeoGuides";
import { indiaSeoGuides } from "../lib/indiaSeoGuides";
import { koreanSeoGuides } from "../lib/koreanSeoGuides";
import { aktualnoArticles } from "../lib/aktualnoArticles";
import { russianSeoIndexableLandings } from "../lib/russian-seo-landings";
import { secretGems } from "./secret/data";
import { NORTH_TOURS } from "../lib/northTours";
import { POLICY_META, POLICY_ORDER } from "../lib/policies";
import { policyLocales, policyPath } from "../lib/policyI18n";

import { germanSeoPages } from "./de/seo";
import { withHreflang } from "../lib/seo/hreflangClusters";
import { getGermanForEnglish, getEnglishForGerman } from "../lib/seo/germanPairs";
const BASE_URL = "https://www.govietstay.com";
const SITE_UPDATED = new Date("2026-08-22T00:00:00.000Z");

const homepageAlternates={languages:{en:BASE_URL,ru:`${BASE_URL}/ru`,"it-IT":`${BASE_URL}/it`,"x-default":BASE_URL}};

const languageAlternates = (englishPath: string, russianPath: string) => ({
  languages: {
    en: `${BASE_URL}${englishPath}`,
    ru: `${BASE_URL}${russianPath}`,
    "x-default": `${BASE_URL}${englishPath}`,
  },
});

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    ...["cn","tw"].map(m=>({
      url: BASE_URL + "/" + m + "/cruise-port-shore-excursions",
      lastModified: new Date("2026-11-26T00:00:00Z"),
      changeFrequency: "weekly" as const,
      priority: 0.95,
      alternates: {languages: {"zh-CN": BASE_URL+"/cn/cruise-port-shore-excursions","zh-TW": BASE_URL+"/tw/cruise-port-shore-excursions"}},
    })),
    {
      url: `${BASE_URL}/tours/heritage-train-da-nang-hue`,
      lastModified: new Date("2026-10-29T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${BASE_URL}/tours/heritage-train-da-nang-hue`,
          ru: `${BASE_URL}/ru/tours/heritage-train-da-nang-hue`,
          "x-default": `${BASE_URL}/tours/heritage-train-da-nang-hue`,
        },
      },
    },
    {
      url: `${BASE_URL}/ru/tours/heritage-train-da-nang-hue`,
      lastModified: new Date("2026-10-29T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${BASE_URL}/tours/heritage-train-da-nang-hue`,
          ru: `${BASE_URL}/ru/tours/heritage-train-da-nang-hue`,
          "x-default": `${BASE_URL}/tours/heritage-train-da-nang-hue`,
        },
      },
    },
    {
      url: `${BASE_URL}/my`,
      lastModified: new Date("2026-10-19T10:25:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: { "ms-MY": `${BASE_URL}/my` } },
    },
    {
      url: `${BASE_URL}/id`,
      lastModified: new Date("2026-10-19T01:30:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: { "id-ID": `${BASE_URL}/id` } },
    },
    ...romanianGuides.map(({slug}) => {
      const url = BASE_URL + (slug ? "/ro/" + slug : "/ro");
      return {url, changeFrequency:"monthly" as const, priority:slug ? 0.86 : 0.9, alternates:{languages:{"ro-RO":url}}};
    }),
    ...dutchGuides.map(({slug}) => {
      const url = BASE_URL + (slug ? "/nl/" + slug : "/nl");
      return {url, changeFrequency:"monthly" as const, priority:slug ? 0.86 : 0.9, alternates:{languages:{"nl-NL":url}}};
    }),
    ...ukrainianGuides.map(({slug}) => {
      const url = BASE_URL + (slug ? "/uk/" + slug : "/uk");
      return {url, changeFrequency:"monthly" as const, priority:slug ? 0.86 : 0.9, alternates:{languages:{"uk-UA":url}}};
    }),
    ...["/fi/vietnam-matkaopas", "/fi/da-nang-hoi-an-hue", "/fi/phu-quoc-matkaopas"].map(path => ({
      url: BASE_URL + path,
      lastModified: new Date("2026-10-19T00:00:00.000Z"),
      changeFrequency: "monthly" as const,
      priority: 0.86,
      alternates: { languages: { "fi-FI": BASE_URL + path } },
    })),
    ...["/cs/stredni-vietnam","/cs/phu-quoc","/cs/ho-tram"].map(path => ({
      url: BASE_URL + path,
      lastModified: new Date("2026-11-04T00:00:00.000Z"),
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: {languages: {"cs-CZ": BASE_URL + path}},
    })),
    ...["/pl", "/pl/phu-quoc-przewodnik", "/pl/phu-quoc-wycieczki-prywatne", "/pl/danang-hoi-an-hue"].map(path => ({
      url: BASE_URL + path,
      lastModified: new Date(path === "/pl" ? "2026-12-30" : "2026-10-11T00:00:00.000Z"),
      changeFrequency: "monthly" as const,
      priority: 0.86,
      alternates: { languages: { "pl-PL": BASE_URL + path } },
    })),
    {
      url: `${BASE_URL}/es`,
      lastModified: new Date("2026-12-31T00:00:00.000Z"),
      changeFrequency: "monthly" as const,
      priority: 0.86,
      alternates: { languages: { es: `${BASE_URL}/es` } },
    },

    ...["/be/phu-quoc", "/be/phu-quoc-tours", "/be/vietnam-travel", "/be/vietnam-payment-guide"].map(path => ({
      url: BASE_URL + path,
      lastModified: new Date("2026-12-31T00:00:00.000Z"),
      changeFrequency: "monthly" as const,
      priority: 0.86,
      alternates: { languages: { "be-BY": BASE_URL + path } },
    })),
    {
      url: BASE_URL + "/ru/phu-quoc/from-minsk",
      lastModified: new Date("2026-12-22T00:00:00.000Z"),
      changeFrequency: "weekly" as const,
      priority: 0.87,
      alternates: { languages: { "ru-BY": BASE_URL + "/ru/phu-quoc/from-minsk" } },
    },
    ...["/be/da-nang-hoi-an", "/be/hue-central-vietnam"].map(path => ({
      url: BASE_URL + path,
      lastModified: new Date("2026-12-31T00:00:00.000Z"),
      changeFrequency: "monthly" as const,
      priority: 0.84,
      alternates: { languages: { "be-BY": BASE_URL + path } },
    })),

    ...[
      "/th",
      "/th/ba-na-hills-private-tour",
      "/th/hoi-an-private-tour",
      "/th/da-nang-private-package-4d3n",
      "/th/request-tour",
      "/th/phu-quoc",
      "/th/da-nang-airport-transfer",
      "/th/da-nang-private-car",
      "/th/attraction-tickets",
      "/th/hue-private-tour",
      "/th/private-family-tour",
      "/th/hoi-an-memories",
      "/th/cham-island",
      "/th/phu-quoc-airport-transfer",
      "/th/vietnam-visa-for-thai",
      "/th/vietnam-esim",
      "/th/ho-chi-minh",
      "/th/ho-tram",
      "/th/mui-ne",
    ].map(path=>({
      url: `${BASE_URL}${path}`,
      lastModified: new Date("2026-12-27T00:00:00.000Z"),
      changeFrequency: "weekly" as const,
      priority: path === "/th" ? 0.9 : 0.8,
      alternates: {languages: {"th-TH": `${BASE_URL}${path}`}},
    })),

    {
      url: `${BASE_URL}/en/cruise-port-shore-excursions`,
      lastModified: new Date("2026-09-12T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${BASE_URL}/en/cruise-port-shore-excursions`,
          ru: `${BASE_URL}/ru/cruise-port-shore-excursions`,
          "x-default": `${BASE_URL}/en/cruise-port-shore-excursions`,
        },
      },
    },
    {
      url: `${BASE_URL}/ru/cruise-port-shore-excursions`,
      lastModified: new Date("2026-09-12T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${BASE_URL}/en/cruise-port-shore-excursions`,
          ru: `${BASE_URL}/ru/cruise-port-shore-excursions`,
          "x-default": `${BASE_URL}/en/cruise-port-shore-excursions`,
        },
      },
    },
    {
      url: `${BASE_URL}/ru/morskaya-rybalka-danang-phu-quoc`,
      lastModified: new Date("2026-12-11T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/ru/vietnam-bez-zabot`,
      lastModified: new Date("2026-12-12T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: BASE_URL,
      lastModified: new Date("2026-10-04T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: homepageAlternates,
    },
    {
      url: `${BASE_URL}/ko`,
      lastModified: new Date("2026-12-11T00:00:00.000Z"),
      changeFrequency: "daily",
      priority: 1,
      alternates: { languages: { "ko-KR": `${BASE_URL}/ko` } },
    },
    {
      url: `${BASE_URL}/ko/cham-island-tour`,
      lastModified: new Date("2026-12-11T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          "ko-KR": `${BASE_URL}/ko/cham-island-tour`,
        },
      },
    },
    {
      url: `${BASE_URL}/ja`,
      lastModified: new Date("2026-10-08T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { "ja-JP": `${BASE_URL}/ja` } },
    },
    {
      url: `${BASE_URL}/ja/da-nang`,
      lastModified: new Date("2026-10-08T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.93,
      alternates: { languages: { "ja-JP": `${BASE_URL}/ja/da-nang` } },
    },
    {
      url: `${BASE_URL}/ja/hoi-an`,
      lastModified: new Date("2026-10-08T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.92,
      alternates: { languages: { "ja-JP": `${BASE_URL}/ja/hoi-an` } },
    },
    {
      url: `${BASE_URL}/ja/hue`,
      lastModified: new Date("2026-10-08T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: { "ja-JP": `${BASE_URL}/ja/hue` } },
    },
    {
      url: `${BASE_URL}/ja/phu-quoc`,
      lastModified: new Date("2026-10-08T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.93,
      alternates: { languages: { "ja-JP": `${BASE_URL}/ja/phu-quoc` } },
    },
    ...[
      "/ja/tours/ba-na-hills",
      "/ja/tours/cham-island",
      "/ja/tours/hoi-an-coconut-forest",
      "/ja/tours/hue-day-trip",
      "/ja/tours/heritage-train-da-nang-hue",
      "/ja/tours/marble-mountains-son-tra",
      "/ja/tours/hoi-an-memories",
      "/ja/tours/phu-quoc",
      "/ja/airport-transfer-charter",
      "/ja/da-nang-last-day",
      "/ja/da-nang-family-itinerary",
    ].map((path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: new Date("2026-12-19T00:00:00.000Z"),
      changeFrequency: "weekly" as const,
      priority: 0.88,
      alternates: { languages: { "ja-JP": `${BASE_URL}${path}` } },
    })),
    {
      url: `${BASE_URL}/ph`,
      lastModified: new Date("2026-08-27T00:00:00.000Z"),
      changeFrequency: "daily",
      priority: 1,
      alternates: { languages: { "en-PH": `${BASE_URL}/ph` } },
    },
    {
      url: `${BASE_URL}/it`,
      lastModified: new Date("2026-08-27T00:00:00.000Z"),
      changeFrequency: "daily",
      priority: 1,
      alternates: homepageAlternates,
    },    {
      url: `${BASE_URL}/tr`,
      lastModified: new Date("2026-08-29T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { "tr-TR": `${BASE_URL}/tr` } },
    },
    {
      url: `${BASE_URL}/il`,
      lastModified: new Date("2026-08-27T00:00:00.000Z"),
      changeFrequency: "daily", priority: 1,
      alternates: { languages: { "he-IL": `${BASE_URL}/il` } },
    },
    {
      url: `${BASE_URL}/cn`,
      lastModified: new Date("2026-08-26T00:00:00.000Z"),
      changeFrequency: "daily",
      priority: 1,
      alternates: { languages: { "zh-CN": `${BASE_URL}/cn` } },
    },
    {
      url: `${BASE_URL}/kz`,
      lastModified: new Date("2026-09-28T00:00:00.000Z"),
      changeFrequency: "daily", priority: 1,
      alternates: { languages: { "ru-KZ": `${BASE_URL}/kz` } },
    },
    {
      url: `${BASE_URL}/vi`,
      lastModified: new Date("2026-10-09T00:00:00.000Z"),
      changeFrequency: "daily", priority: 1,
      alternates: { languages: { "vi-VN": `${BASE_URL}/vi` } },
    },
    {
      url: `${BASE_URL}/travel`,
      lastModified: new Date("2026-08-26T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.92,
      alternates: {
        languages: {
          en: `${BASE_URL}/travel`,
        },
      },
    },
    {
      url: `${BASE_URL}/tw`,
      lastModified: new Date("2026-12-11T00:00:00.000Z"),
      changeFrequency: "daily",
      priority: 1,
      alternates: { languages: { "zh-TW": `${BASE_URL}/tw` } },
    },
    {
      url: `${BASE_URL}/in`,
      lastModified: new Date("2026-08-26T00:00:00.000Z"),
      changeFrequency: "daily",
      priority: 1,
      alternates: {
        languages: {
          "en-IN": `${BASE_URL}/in`,
        },
      },
    },
    {
      url: `${BASE_URL}/ru`,
      lastModified: SITE_UPDATED,
      changeFrequency: "daily",
      priority: 1,
      alternates: homepageAlternates,
    },
    {
      url: `${BASE_URL}/ru/tours/ba-na-hills`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: languageAlternates(
        "/tours/ba-na-hills",
        "/ru/tours/ba-na-hills",
      ),
    },
    {
      url: `${BASE_URL}/ru/tours/cham-island`,
      lastModified: new Date("2026-09-28T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/ru/tours/hoi-an-coconut-forest`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: languageAlternates(
        "/tours/hoi-an-coconut-forest",
        "/ru/tours/hoi-an-coconut-forest",
      ),
    },
    {
      url: `${BASE_URL}/ru/tours/phu-quoc`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: languageAlternates(
        "/tours/phu-quoc",
        "/ru/tours/phu-quoc",
      ),
    },
    {
      url: `${BASE_URL}/ru/map`,
      lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.6,
    },
    {
      url: `${BASE_URL}/ru/discover`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/ru/local-point`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/ru/partner`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.35,
    },
    {
      url: `${BASE_URL}/tours/ba-na-hills`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.75,
      alternates: languageAlternates(
        "/tours/ba-na-hills",
        "/ru/tours/ba-na-hills",
      ),
    },
    // Northern Vietnam (draft 29/12/2026): hub and six tour pages.
    ...["", ...NORTH_TOURS.map((t) => "/" + t.slug)].map((p) => ({
      url: `${BASE_URL}/tours/northern-vietnam${p}`,
      lastModified: new Date("2026-12-29T00:00:00.000Z"),
      changeFrequency: "weekly" as const,
      priority: p ? 0.65 : 0.7,
    })),
    {
      url: `${BASE_URL}/tours/hoi-an-coconut-forest`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: languageAlternates(
        "/tours/hoi-an-coconut-forest",
        "/ru/tours/hoi-an-coconut-forest",
      ),
    },
    {
      url: `${BASE_URL}/tours/phu-quoc`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: languageAlternates(
        "/tours/phu-quoc",
        "/ru/tours/phu-quoc",
      ),
    },
    {
      url: `${BASE_URL}/local-food`,
      lastModified: new Date("2026-09-27T00:00:00.000Z"),
      changeFrequency: "monthly", priority: 0.68,
    },
    {
      url: `${BASE_URL}/group-deals`,
      lastModified: new Date("2026-09-27T00:00:00.000Z"),
      changeFrequency: "weekly", priority: 0.85,
      alternates: languageAlternates("/group-deals","/ru/group-deals"),
    },
    {
      url: `${BASE_URL}/ru/group-deals`,
      lastModified: new Date("2026-09-27T00:00:00.000Z"),
      changeFrequency: "weekly", priority: 0.85,
      alternates: languageAlternates("/group-deals","/ru/group-deals"),
    },
    // /visa belongs to visa-sitemap.xml with its complete reciprocal alternates.
    {
      url: `${BASE_URL}/secret`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.45,
    },
  ];

  const koreanGuidePages: MetadataRoute.Sitemap = koreanSeoGuides.map((guide) => ({
    url: `${BASE_URL}/ko/${guide.slug}`,
    lastModified: new Date(guide.updated),
    changeFrequency: "monthly",
    priority: 0.82,
    alternates: {
      languages: {
        "ko-KR": `${BASE_URL}/ko/${guide.slug}`,
      },
    },
  }));

  const indiaGuidePages: MetadataRoute.Sitemap = indiaSeoGuides.map((guide) => ({
    url: `${BASE_URL}/in/${guide.slug}`,
    lastModified: new Date(guide.updated),
    changeFrequency: "monthly",
    priority: 0.84,
    alternates: {
      languages: {
        "en-IN": `${BASE_URL}/in/${guide.slug}`,
      },
    },
  }));

  const taiwanGuidePages: MetadataRoute.Sitemap = taiwanSeoGuides.map((guide) => ({
    url: `${BASE_URL}/tw/${guide.slug}`,
    lastModified: new Date(guide.updated),
    changeFrequency: "monthly",
    priority: 0.84,
    alternates: { languages: { "zh-TW": `${BASE_URL}/tw/${guide.slug}` } },
  }));

  const philippinesPages: MetadataRoute.Sitemap = philippinesSeoPages.map((page) => ({
    url: `${BASE_URL}/ph/${page.slug}`,
    lastModified: new Date(page.updated),
    changeFrequency: page.type === "product" || page.type === "arrival" ? "weekly" : "monthly",
    priority: page.type === "product" || page.type === "arrival" || page.type === "private" ? 0.93 : 0.86,
    alternates: { languages: { "en-PH": `${BASE_URL}/ph/${page.slug}` } },
  }));

  const turkeyPages: MetadataRoute.Sitemap = turkeySeoPages.map((page) => ({
    url: `${BASE_URL}/tr/${page.slug}`,
    lastModified: new Date(page.updated),
    changeFrequency: page.type === "product" || page.type === "private" ? "weekly" : "monthly",
    priority: page.type === "private" ? 0.95 : page.type === "product" ? 0.93 : 0.9,
    alternates: { languages: { "tr-TR": `${BASE_URL}/tr/${page.slug}` } },
  }));
  const italyPages: MetadataRoute.Sitemap = italySeoPages.map((page) => ({
    url: `${BASE_URL}/it/${page.slug}`,
    lastModified: new Date(page.updated),
    changeFrequency: page.type === "product" || page.type === "private" ? "weekly" : "monthly",
    priority: page.type === "private" ? 0.95 : page.type === "product" ? 0.92 : 0.86,
    alternates: { languages: { "it-IT": `${BASE_URL}/it/${page.slug}` } },
  }));

  const israelPages: MetadataRoute.Sitemap = israelSeoPages.map((page) => ({
    url: `${BASE_URL}/il/${page.slug}`, lastModified: new Date(israelSeoEditorial[page.slug]?.updated ?? page.updated),
    changeFrequency: page.type === "product" || page.type === "private" ? "weekly" : "monthly",
    priority: page.type === "private" ? 0.95 : page.type === "product" ? 0.92 : 0.86,
    alternates: { languages: { "he-IL": `${BASE_URL}/il/${page.slug}` } },
  }));

  const chinaPages: MetadataRoute.Sitemap = chinaSeoPages.map((page) => ({
    url: `${BASE_URL}/cn/${page.slug}`,
    lastModified: new Date(page.updated),
    changeFrequency: page.type === "product" || page.type === "arrival" ? "weekly" : "monthly",
    priority: page.type === "product" || page.type === "arrival" ? 0.94 : 0.88,
    alternates: { languages: { "zh-CN": `${BASE_URL}/cn/${page.slug}` } },
  }));

  const kazakhstanPages: MetadataRoute.Sitemap = kazakhstanSeoPages.map((page) => ({
    url: `${BASE_URL}/kz/${page.slug}`, lastModified: new Date(page.updated),
    changeFrequency: page.type === "product" || page.type === "arrival" ? "weekly" : "monthly",
    priority: page.type === "product" || page.type === "arrival" ? 0.92 : 0.86,
    alternates: { languages: { "ru-KZ": `${BASE_URL}/kz/${page.slug}` } },
  }));

  const vietnamGuidePages: MetadataRoute.Sitemap = vietnamSeoPages.map((page) => ({
    url: `${BASE_URL}/vi/${page.slug}`, lastModified: new Date(page.updated),
    changeFrequency: page.type === "guide" ? "monthly" : "weekly",
    priority: page.type === "product" || page.type === "combo" ? 0.93 : 0.86,
    alternates: { languages: { "vi-VN": `${BASE_URL}/vi/${page.slug}` } },
  }));

  const englishGuidePages: MetadataRoute.Sitemap = englishSeoGuides.map((guide) => ({
    url: `${BASE_URL}/travel/${guide.slug}`,
    lastModified: new Date(guide.updated),
    changeFrequency: "monthly",
    priority:
      guide.slug === "da-nang-travel-guide" ||
      guide.slug === "things-to-do-in-da-nang"
        ? 0.9
        : 0.84,
    alternates: {
      languages: {
        en: `${BASE_URL}/travel/${guide.slug}`,
        ...(getGermanForEnglish(`/travel/${guide.slug}`) ? { "de-DE": `${BASE_URL}${getGermanForEnglish(`/travel/${guide.slug}`)}` } : {}),
      },
    },
  }));


  const phuQuocPriorityPages: MetadataRoute.Sitemap = [
    "phu-quoc-3-islands-vs-4-islands",
    "phu-quoc-airport-transfer-private-car",
    "phu-quoc-with-family",
    "phu-quoc-itinerary-3d2n-4d3n",
    "best-time-to-visit-phu-quoc",
    "where-to-stay-phu-quoc",
    "phu-quoc-private-tour",
    "phu-quoc-snorkeling",
    "phu-quoc-sunset-town",
    "phu-quoc-vinwonders-vs-safari",
    "phu-quoc-rach-vem-starfish-beach",
  ].map((slug) => ({
    url: `${BASE_URL}/travel/${slug}`,
    lastModified: new Date("2026-09-11T00:00:00.000Z"),
    changeFrequency: "weekly" as const,
    priority: 0.92,
    alternates: {
      languages: {
        en: `${BASE_URL}/travel/${slug}`,
        ...(getGermanForEnglish(`/travel/${slug}`) ? { "de-DE": `${BASE_URL}${getGermanForEnglish(`/travel/${slug}`)}` } : {}),
      },
    },
  }));

  const northGuidePages: MetadataRoute.Sitemap = ["hanoi-to-ninh-binh", "hanoi-to-ha-long-bay", "hanoi-to-sapa"].map((slug) => ({
    url: `${BASE_URL}/travel/${slug}`,
    lastModified: new Date("2026-12-29T00:00:00.000Z"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: { languages: { en: `${BASE_URL}/travel/${slug}` } },
  }));

  const aktualnoPages: MetadataRoute.Sitemap = aktualnoArticles.map(
    (article) => ({
      url: `${BASE_URL}/ru/aktualno/${article.slug}`,
      lastModified: new Date(article.modified),
      changeFrequency: article.category === "today" ? "daily" : "monthly",
      priority: article.featured ? 0.82 : 0.72,
    }),
  );

  const russianLandingPages: MetadataRoute.Sitemap = russianSeoIndexableLandings.map(
    (landing) => ({
      url: `${BASE_URL}/ru/${landing.slug}`,
      lastModified: landing.slug === "danang" || landing.slug === "hue" || landing.slug === "visa-vietnam" ? new Date("2026-09-28T00:00:00.000Z") : SITE_UPDATED,
      changeFrequency: "weekly",
      priority: landing.slug === "danang" || landing.slug === "hoi-an" ? 0.9 : 0.82,
    }),
  );

  const germanPages: MetadataRoute.Sitemap = germanSeoPages.map((page) => {
    const deUrl = page.path ? `${BASE_URL}/de/${page.path}` : `${BASE_URL}/de`;
    // Self-reference until exact English counterparts explicitly reciprocate.
    const languages: Record<string, string> = { "de-DE": deUrl };
    const pairedEnglish = getEnglishForGerman(page.path ? `/de/${page.path}` : "/de");
    if (pairedEnglish) languages.en = `${BASE_URL}${pairedEnglish}`;

    return {
      url: deUrl,
      lastModified: new Date(`${page.updated}T00:00:00.000Z`),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    };
  });
  const arabicRoutes = ["","da-nang-hoi-an-private-tour","da-nang-hoi-an-tours","halal-travel-vietnam","phu-quoc-family-tour","phu-quoc-tours","vietnam-11-day-itinerary","vietnam-family-private-tour","vietnam-ground-support-checklist",] as const;
  const arabicPages: MetadataRoute.Sitemap = arabicRoutes.map(path => {
    const url = `${BASE_URL}/ar${path ? `/${path}` : ""}`;
    return { url, ...(path === "" ? { lastModified: new Date("2026-09-28T00:00:00.000Z") } : {}),
      changeFrequency: "monthly" as const, priority: path === "" ? 0.84 : 0.78,
      alternates: { languages: { ar: url } },
    };
  });

  const secretPages: MetadataRoute.Sitemap = secretGems.map((gem) => ({
    url: `${BASE_URL}/secret/${gem.slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly",
    priority: 0.35,
  }));

  // Customer policies (lib/policies.ts). Never list /pay/[token] payment pages here.
  const policyPages: MetadataRoute.Sitemap =
    POLICY_META.status === "published"
      ? POLICY_ORDER.flatMap((slug) => {
          const locales = policyLocales(slug);
          const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, `${BASE_URL}${policyPath(slug, l)}`]));
          languages["x-default"] = `${BASE_URL}${policyPath(slug, "en")}`;
          return locales.map((l) => ({
            url: `${BASE_URL}${policyPath(slug, l)}`,
            lastModified: new Date(`${POLICY_META.updatedDate}T00:00:00Z`),
            changeFrequency: "monthly" as const,
            priority: 0.5,
            ...(locales.length > 1 ? { alternates: { languages } } : {}),
          }));
        })
      : [];

  // GoVietStay Connect (/social) in five languages.
  const connectLanguages: Record<string, string> = Object.fromEntries(CONNECT_LOCALES.map((l) => [l, `${BASE_URL}${CONNECT_PATH[l]}`]));
  connectLanguages["x-default"] = `${BASE_URL}${CONNECT_PATH.en}`;
  const connectPages: MetadataRoute.Sitemap = CONNECT_LOCALES.map((l) => ({
    url: `${BASE_URL}${CONNECT_PATH[l]}`,
    lastModified: new Date("2026-12-11T00:00:00Z"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: { languages: connectLanguages },
  }));

  return withHreflang([
    ...corePages,
    ...policyPages,
    ...connectPages,
    ...vietnamGuidePages,
    ...israelPages,
    ...italyPages,
    ...turkeyPages,
    ...philippinesPages,
    ...chinaPages,
    ...kazakhstanPages,
    ...englishGuidePages,
    ...phuQuocPriorityPages,
    ...northGuidePages,
    ...taiwanGuidePages,
    ...indiaGuidePages,
    ...koreanGuidePages,
    ...russianLandingPages,
    ...germanPages,
    ...arabicPages,
    ...secretPages,
  ]);
}
