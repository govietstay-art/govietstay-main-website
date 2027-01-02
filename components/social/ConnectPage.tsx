import type { Metadata } from "next";
import { CompactBadge, TrustWall } from "./ReviewWidgets";
import Image from "next/image";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { ECOSYSTEM_REGISTRY, type RegistryEntry } from "../../lib/ecosystemRegistry";
import { SOCIAL_ICON_PATHS } from "../../lib/socialHubIcons";
import { policyPath, type PolicyLocale } from "../../lib/policyI18n";
import {
  CONNECT_COPY,
  CONNECT_LANG_NAME,
  CONNECT_LOCALES,
  CONNECT_PATH,
  type ConnectLocale,
  type EcoId,
  type PhotoId,
} from "../../lib/social/connectContent";

const BASE = "https://www.govietstay.com";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Only active, public registry entries are ever rendered. */
function entry(id: string): RegistryEntry | undefined {
  const e = ECOSYSTEM_REGISTRY.find((x) => x.id === id);
  return e && e.status === "active" && e.publicVisible ? e : undefined;
}

/** Official brand colours (each brand's own guidelines); Instagram, Threads and X use a mono glyph. */
const BRAND_COLOR: Record<string, string> = {
  whatsapp: "#25D366",
  telegram: "#26A5E4",
  line: "#06C755",
  youtube: "#FF0000",
  odnoklassniki: "#EE8208",
  facebook: "#0866FF",
  instagram: "#000000",
  tiktok: "#000000",
  threads: "#000000",
};

function BrandIcon({ icon, size = 28 }: { icon?: string; size?: number }) {
  if (icon === "pikabu") {
    // Text monogram, not an imitation of the official platform logo.
    return <span aria-hidden="true" style={{ fontSize: size, lineHeight: 1, color: "#5B9C39", fontWeight: 700 }}>P</span>;
  }
  if (!icon || !SOCIAL_ICON_PATHS[icon]) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#06251b" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={BRAND_COLOR[icon] ?? "#06251b"}>
      <path d={SOCIAL_ICON_PATHS[icon]} />
    </svg>
  );
}

type Photo = { id: PhotoId; w: number; h: number };
const PHOTOS: Photo[] = [
  { id: "airport-welcome", w: 1280, h: 761 },
  { id: "golden-bridge-group", w: 1260, h: 1400 },
  { id: "boat-trip", w: 1280, h: 960 },
  { id: "local-food", w: 1050, h: 1400 },
  { id: "group-old-town", w: 1400, h: 906 },
  { id: "snorkelling", w: 1050, h: 1400 },
  { id: "beach-family", w: 1400, h: 1050 },
  { id: "cultural-visit", w: 1400, h: 1050 },
  { id: "private-transfer", w: 1050, h: 1400 },
  { id: "van-ride-2", w: 1400, h: 1050 },
  { id: "local-help", w: 1400, h: 1050 },
];

const EMPLOYERS = ["MGM Grand", "Nikko", "Amara", "InterContinental", "Novaland"];

const ECO_ORDER: EcoId[] = ["private-tours", "travel-kit", "free-esim", "visa", "local-food", "local-experiences", "cruise", "stories"];
/** Language home pages that replace the generic homepage link for "private tours". */
const LOCAL_HOME: Partial<Record<ConnectLocale, string>> = { ru: "/ru", it: "/it", de: "/de", "zh-TW": "/tw" };

const POLICY_LOCALE: Record<ConnectLocale, PolicyLocale> = { en: "en", ru: "ru", it: "it", de: "en", "zh-TW": "zh-TW" };

export function connectMetadata(locale: ConnectLocale): Metadata {
  const c = CONNECT_COPY[locale];
  const url = `${BASE}${CONNECT_PATH[locale]}`;
  const languages: Record<string, string> = {};
  for (const l of CONNECT_LOCALES) languages[l] = `${BASE}${CONNECT_PATH[l]}`;
  languages["x-default"] = `${BASE}${CONNECT_PATH.en}`;
  const image = `${BASE}/social/group-sea-view.webp`;
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      siteName: "GoVietStay",
      locale: c.ogLocale,
      title: c.metaTitle,
      description: c.metaDescription,
      images: [{ url: image, width: 1050, height: 1400, alt: c.hero.photoAlt }],
    },
    twitter: { card: "summary_large_image", title: c.metaTitle, description: c.metaDescription, images: [image] },
    robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

function SectionHead({ eyebrow, title, lead, id }: { eyebrow: string; title: string; lead?: string; id: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[3px] text-[#a87c3f]">{eyebrow}</p>
      <h2 id={id} className="gvs-display mt-3 text-3xl font-semibold leading-tight text-[#06251b] md:text-[42px]">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-[#06251b]/75">{lead}</p>}
    </div>
  );
}

// JSON-LD of ConnectPage, for the design B page. Same code as ConnectPage up to its return.
export function ConnectPageSchemas({ locale }: { locale: ConnectLocale }) {
  const c = CONNECT_COPY[locale];
  const tw = locale === "zh-TW";
  const pageUrl = `${BASE}${CONNECT_PATH[locale]}`;

  const wa = entry("whatsapp");
  const tg = entry("telegram-contact");
  const bot = entry("telegram-bot");
  const line = entry("line-contact");
  const email = entry("email");

  type Card = { e: RegistryEntry; title: string; handle: string; text: string; human: boolean };
  const cards: Card[] = [];
  const push = (e: RegistryEntry | undefined, title: string, handle: string, text: string, human = true) => {
    if (e) cards.push({ e, title, handle, text, human });
  };
  if (tw) push(line, "LINE", "GoVietStay 越安心", c.contact.line);
  push(wa, "WhatsApp", "+84 93 776 26 07", c.contact.whatsapp);
  push(tg, "Telegram", "@GoVietStay", c.contact.telegram);
  if (!tw) push(line, "LINE", "GoVietStay 越安心", c.contact.line);
  push(email, "Email", email ? email.url.replace("mailto:", "") : "", c.contact.email);
  push(bot, "Telegram Bot", "@govietstay_travel_bot", c.contact.bot, false);

  const heroPrimary = tw ? line : wa;
  const heroSecondary = tw ? wa : tg;

  const socialIds = ["youtube", "tiktok-founder", "instagram", "threads", "x-founder", "facebook-govietstay-tw", "facebook-hotram", "facebook-community", "ok", "dzen", "pikabu", "line-community-tw"];
  const socialLabel: Record<string, string> = {
    youtube: "@govietstay",
    "tiktok-founder": "@trongthang.tran2607",
    instagram: "@govietstay",
    threads: "@govietstay",
    "x-founder": "@Thangtran267",
    pikabu: "@GoVietStay",
    "facebook-govietstay-tw": "GoVietStay 越安心",
    "facebook-hotram": "Ho Tram Travel",
    "facebook-community": "Vietnam Travel Community | GoVietStay",
    dzen: "GoVietStay",
    ok: "GoVietStay",
    "line-community-tw": c.follow.community,
  };
  const socialName: Record<string, string> = {
    youtube: "YouTube",
    "tiktok-founder": "TikTok · David Tran",
    instagram: "Instagram",
    threads: "Threads",
    "x-founder": "X · David Tran",
    pikabu: locale === "ru" ? "Пикабу" : "Pikabu",
    "facebook-govietstay-tw": "Facebook",
    "facebook-hotram": "Facebook",
    "facebook-community": "Facebook Group",
    dzen: locale === "ru" ? "Дзен" : "Dzen",
    ok: locale === "ru" ? "Одноклассники" : "Odnoklassniki",
    "line-community-tw": "LINE",
  };
  const socials = socialIds.map((id) => entry(id)).filter((e): e is RegistryEntry => !!e);
  if (tw) socials.sort((a, b) => (a.markets?.includes("TW") ? -1 : 0) - (b.markets?.includes("TW") ? -1 : 0));

  const ecoUrl: Record<EcoId, string | undefined> = {
    "private-tours": LOCAL_HOME[locale] ? `${BASE}${LOCAL_HOME[locale]}` : entry("private-tours")?.url,
    "travel-kit": entry("travel-kit")?.url,
    "free-esim": entry("free-esim")?.url,
    visa: entry("visa")?.url,
    "local-food": entry("local-food")?.url,
    "local-experiences": locale === "ru"
      ? `${BASE}/ru/local-experiences/da-nang-night-bites-city-lights`
      : entry("local-experiences")?.url,
    cruise: tw ? `${BASE}/tw/cruise-port-shore-excursions` : entry("cruise")?.url,
    stories: entry("stories")?.url,
  };
  const sites = (["hotram", "muine", "saigon", "phumy", "longthanh"] as const)
    .map((k) => ({ k, e: entry(`site-${k}`) }))
    .filter((s): s is { k: typeof s.k; e: RegistryEntry } => !!s.e);

  const pl = POLICY_LOCALE[locale];
  const policies = [
    { label: c.verify.policies.booking, href: policyPath("booking-policy", pl) },
    { label: c.verify.policies.payment, href: policyPath("payment-policy", pl) },
    { label: c.verify.policies.cancellation, href: policyPath("cancellation-policy", pl) },
    { label: c.verify.policies.privacy, href: policyPath("privacy-policy", pl) },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["AboutPage", "ContactPage"],
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: c.metaTitle,
      description: c.metaDescription,
      inLanguage: locale,
      isPartOf: { "@id": `${BASE}/#website` },
      about: { "@id": `${BASE}/#organization` },
      mainEntity: {
        "@type": "Organization",
        "@id": `${BASE}/#organization`,
        name: "GoVietStay",
        url: BASE,
        foundingDate: "2024",
        founder: { "@id": `${BASE}/#founder` },
        email: email?.url.replace("mailto:", ""),
        telephone: "+84937762607",
        sameAs: socials.filter((e) => e.sameAs).map((e) => e.url).concat(tg ? [tg.url] : []),
      },
      primaryImageOfPage: `${BASE}/social/group-sea-view.webp`,
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${BASE}/#founder`,
      name: "David Tran",
      alternateName: "Trần Trọng Thắng",
      jobTitle: "Founder",
      image: `${BASE}/social/founder.webp`,
      worksFor: { "@id": `${BASE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      inLanguage: locale,
      mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  const btn = "inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-6 text-base font-semibold transition";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

export default function ConnectPage({ locale }: { locale: ConnectLocale }) {
  const c = CONNECT_COPY[locale];
  const tw = locale === "zh-TW";
  const pageUrl = `${BASE}${CONNECT_PATH[locale]}`;

  const wa = entry("whatsapp");
  const tg = entry("telegram-contact");
  const bot = entry("telegram-bot");
  const line = entry("line-contact");
  const email = entry("email");

  type Card = { e: RegistryEntry; title: string; handle: string; text: string; human: boolean };
  const cards: Card[] = [];
  const push = (e: RegistryEntry | undefined, title: string, handle: string, text: string, human = true) => {
    if (e) cards.push({ e, title, handle, text, human });
  };
  if (tw) push(line, "LINE", "GoVietStay 越安心", c.contact.line);
  push(wa, "WhatsApp", "+84 93 776 26 07", c.contact.whatsapp);
  push(tg, "Telegram", "@GoVietStay", c.contact.telegram);
  if (!tw) push(line, "LINE", "GoVietStay 越安心", c.contact.line);
  push(email, "Email", email ? email.url.replace("mailto:", "") : "", c.contact.email);
  push(bot, "Telegram Bot", "@govietstay_travel_bot", c.contact.bot, false);

  const heroPrimary = tw ? line : wa;
  const heroSecondary = tw ? wa : tg;

  const socialIds = ["youtube", "tiktok-founder", "instagram", "threads", "x-founder", "facebook-govietstay-tw", "facebook-hotram", "facebook-community", "ok", "dzen", "pikabu", "line-community-tw"];
  const socialLabel: Record<string, string> = {
    youtube: "@govietstay",
    "tiktok-founder": "@trongthang.tran2607",
    instagram: "@govietstay",
    threads: "@govietstay",
    "x-founder": "@Thangtran267",
    pikabu: "@GoVietStay",
    "facebook-govietstay-tw": "GoVietStay 越安心",
    "facebook-hotram": "Ho Tram Travel",
    "facebook-community": "Vietnam Travel Community | GoVietStay",
    dzen: "GoVietStay",
    ok: "GoVietStay",
    "line-community-tw": c.follow.community,
  };
  const socialName: Record<string, string> = {
    youtube: "YouTube",
    "tiktok-founder": "TikTok · David Tran",
    instagram: "Instagram",
    threads: "Threads",
    "x-founder": "X · David Tran",
    pikabu: locale === "ru" ? "Пикабу" : "Pikabu",
    "facebook-govietstay-tw": "Facebook",
    "facebook-hotram": "Facebook",
    "facebook-community": "Facebook Group",
    dzen: locale === "ru" ? "Дзен" : "Dzen",
    ok: locale === "ru" ? "Одноклассники" : "Odnoklassniki",
    "line-community-tw": "LINE",
  };
  const socials = socialIds.map((id) => entry(id)).filter((e): e is RegistryEntry => !!e);
  if (tw) socials.sort((a, b) => (a.markets?.includes("TW") ? -1 : 0) - (b.markets?.includes("TW") ? -1 : 0));

  const ecoUrl: Record<EcoId, string | undefined> = {
    "private-tours": LOCAL_HOME[locale] ? `${BASE}${LOCAL_HOME[locale]}` : entry("private-tours")?.url,
    "travel-kit": entry("travel-kit")?.url,
    "free-esim": entry("free-esim")?.url,
    visa: entry("visa")?.url,
    "local-food": entry("local-food")?.url,
    "local-experiences": locale === "ru"
      ? `${BASE}/ru/local-experiences/da-nang-night-bites-city-lights`
      : entry("local-experiences")?.url,
    cruise: tw ? `${BASE}/tw/cruise-port-shore-excursions` : entry("cruise")?.url,
    stories: entry("stories")?.url,
  };
  const sites = (["hotram", "muine", "saigon", "phumy", "longthanh"] as const)
    .map((k) => ({ k, e: entry(`site-${k}`) }))
    .filter((s): s is { k: typeof s.k; e: RegistryEntry } => !!s.e);

  const pl = POLICY_LOCALE[locale];
  const policies = [
    { label: c.verify.policies.booking, href: policyPath("booking-policy", pl) },
    { label: c.verify.policies.payment, href: policyPath("payment-policy", pl) },
    { label: c.verify.policies.cancellation, href: policyPath("cancellation-policy", pl) },
    { label: c.verify.policies.privacy, href: policyPath("privacy-policy", pl) },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["AboutPage", "ContactPage"],
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: c.metaTitle,
      description: c.metaDescription,
      inLanguage: locale,
      isPartOf: { "@id": `${BASE}/#website` },
      about: { "@id": `${BASE}/#organization` },
      mainEntity: {
        "@type": "Organization",
        "@id": `${BASE}/#organization`,
        name: "GoVietStay",
        url: BASE,
        foundingDate: "2024",
        founder: { "@id": `${BASE}/#founder` },
        email: email?.url.replace("mailto:", ""),
        telephone: "+84937762607",
        sameAs: socials.filter((e) => e.sameAs).map((e) => e.url).concat(tg ? [tg.url] : []),
      },
      primaryImageOfPage: `${BASE}/social/group-sea-view.webp`,
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${BASE}/#founder`,
      name: "David Tran",
      alternateName: "Trần Trọng Thắng",
      jobTitle: "Founder",
      image: `${BASE}/social/founder.webp`,
      worksFor: { "@id": `${BASE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      inLanguage: locale,
      mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  const btn = "inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-6 text-base font-semibold transition";

  return (
    <main lang={locale} className="gvs-connect min-h-screen bg-[#f7f3ea] text-[#06251b]">
      <style>{`.gvs-connect .gvs-display{font-family:${tw ? "\"Noto Serif TC\",\"PMingLiU\",serif" : "Georgia,\"Times New Roman\",serif"};letter-spacing:-0.01em}`}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
        {c.skip}
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#d9c7a0]/60 bg-[#f7f3ea]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
          <Link href={LOCAL_HOME[locale] ?? "/"} className="flex items-center gap-3">
            <img src="/ar-assets/logo.webp" alt="GoVietStay" width={40} height={40} className="h-10 w-10 rounded-full bg-white object-contain p-1 shadow-sm" />
            <span className="leading-tight">
              <b className="block text-base">{c.brand}</b>
              <small className="block text-[9px] font-semibold tracking-[2.5px] text-[#06251b]/55">TRUSTED LOCAL SUPPORT</small>
            </span>
          </Link>
          <nav aria-label="Sections" className="hidden items-center gap-6 text-sm font-medium text-[#06251b]/75 lg:flex">
            <a href="#contact" className="hover:text-[#06251b]">{c.nav.contact}</a>
            <a href="#travellers" className="hover:text-[#06251b]">{c.nav.travellers}</a>
            <a href="#founder" className="hover:text-[#06251b]">{c.nav.founder}</a>
            <a href="#verify" className="hover:text-[#06251b]">{c.nav.verify}</a>
            <a href="#ecosystem" className="hover:text-[#06251b]">{c.nav.more}</a>
          </nav>
        </div>
        <nav aria-label="Language" className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-3 text-sm md:px-8">
          {CONNECT_LOCALES.map((l) => (
            <Link
              key={l}
              href={CONNECT_PATH[l]}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "page" : undefined}
              className={`whitespace-nowrap rounded-full border px-3 py-1 ${l === locale ? "border-[#06251b] bg-[#06251b] text-white" : "border-[#06251b]/15 bg-white text-[#06251b]/80 hover:border-[#06251b]/40"}`}
            >
              {CONNECT_LANG_NAME[l]}
            </Link>
          ))}
        </nav>
      </header>

      <div id="main" className="bg-[radial-gradient(1200px_600px_at_85%_-10%,#efdfbd_0%,rgba(247,243,234,0)_60%)]">
        {/* 1. Hero */}
        <section aria-labelledby="hero-title" className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:pt-16">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[3px] text-[#a87c3f]"><span aria-hidden="true" className="h-px w-8 bg-[#a87c3f]" />{c.hero.eyebrow}</p>
            <h1 id="hero-title" className="gvs-display mt-4 text-4xl font-semibold leading-[1.08] md:text-[64px]">{c.hero.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#06251b]/75">{c.hero.lead}</p>
            <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
              {heroPrimary && (
                <a href={heroPrimary.url} {...ext} data-track={heroPrimary.trackingKey} className={`${btn} border border-[#d9c7a0] bg-white text-[#06251b] shadow-[0_8px_24px_-12px_rgba(6,37,27,0.25)] hover:border-[#a87c3f]`}>
                  <BrandIcon icon={heroPrimary.icon} size={24} />
                  {tw ? "LINE" : "WhatsApp"}
                </a>
              )}
              {heroSecondary && (
                <a href={heroSecondary.url} {...ext} data-track={heroSecondary.trackingKey} className={`${btn} border border-[#d9c7a0] bg-white text-[#06251b] shadow-[0_8px_24px_-12px_rgba(6,37,27,0.25)] hover:border-[#a87c3f]`}>
                  <BrandIcon icon={heroSecondary.icon} size={24} />
                  {tw ? "WhatsApp" : "Telegram"}
                </a>
              )}
            </div>
            <div className="mt-5"><CompactBadge locale={locale} /></div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              <a href="#verify" className="text-[#0b6b4f] underline-offset-4 hover:underline">{c.hero.verify} →</a>
              <a href="#founder" className="text-[#0b6b4f] underline-offset-4 hover:underline">{c.hero.story} →</a>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[28px] shadow-xl ring-1 ring-black/5">
              <Image
                src="/social/group-sea-view.webp"
                alt={c.hero.photoAlt}
                width={1050}
                height={1400}
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
                className="aspect-[4/5] h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-white/95 p-4 shadow-lg ring-1 ring-black/5 md:-left-8 md:right-auto md:max-w-[260px]">
              <div className="flex items-center gap-3">
                <Image src="/social/founder.webp" alt={c.founder.photoAlt} width={520} height={960} className="h-12 w-12 rounded-full object-cover object-top" sizes="48px" />
                <div className="text-sm leading-tight">
                  <b className="block">David Tran</b>
                  <span className="text-[#06251b]/65">{c.founder.role}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Stats */}
        <section aria-label="GoVietStay in numbers" className="border-y border-[#d9c7a0]/70 bg-[#fffdf8]">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-4 py-8 md:grid-cols-4 md:px-8">
            {c.stats.map((s) => (
              <div key={s.label} className="text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="gvs-display text-3xl font-semibold text-[#06251b] md:text-[40px]">{s.value}</dd>
                <dd className="mt-1 text-sm text-[#06251b]/65">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. Contact */}
        <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 md:px-8 md:py-20">
          <SectionHead id="contact-title" eyebrow={c.contact.eyebrow} title={c.contact.title} lead={c.contact.lead} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(({ e, title, handle, text, human }) => (
              <li key={e.id}>
                <a href={e.url} {...(e.url.startsWith("mailto:") ? {} : ext)} data-track={e.trackingKey} className="group flex h-full flex-col rounded-2xl border border-[#e6dcc6] bg-white p-5 shadow-[0_10px_30px_-18px_rgba(6,37,27,0.35)] transition hover:-translate-y-0.5 hover:border-[#c9ad78]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7f3ea] ring-1 ring-[#e6dcc6]">
                      <BrandIcon icon={e.icon} />
                    </span>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${human ? "bg-[#e6f4ee] text-[#0b6b4f]" : "bg-[#fff1e3] text-[#c4621f]"}`}>
                      {human ? c.contact.humanBadge : c.contact.botBadge}
                    </span>
                  </div>
                  <b className="mt-4 text-lg">{title}</b>
                  <span className="text-sm font-medium text-[#06251b]/60">{handle}</span>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#06251b]/75">{text}</p>
                  <span className="mt-4 text-sm font-semibold text-[#0b6b4f]">{c.contact.open} ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <TrustWall locale={locale} />

        {/* 4. Happy travellers */}
        <section id="travellers" aria-labelledby="travellers-title" className="scroll-mt-28 border-y border-[#d9c7a0]/60 bg-gradient-to-b from-[#efe5cf] via-[#f4ecdb] to-[#f7f3ea] py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <SectionHead id="travellers-title" eyebrow={c.travellers.eyebrow} title={c.travellers.title} lead={c.travellers.lead} />
            <div className="mt-10 columns-2 gap-3 md:columns-3 md:gap-4">
              {PHOTOS.map((p) => (
                <figure key={p.id} className="mb-3 break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-[0_12px_30px_-18px_rgba(6,37,27,0.4)] ring-1 ring-[#e6dcc6] md:mb-4">
                  <Image
                    src={`/social/${p.id}.webp`}
                    alt={c.travellers.captions[p.id]}
                    width={p.w}
                    height={p.h}
                    loading="lazy"
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="px-3 py-2.5 text-xs font-medium text-[#06251b]/75 md:text-sm">{c.travellers.captions[p.id]}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#06251b]/55">{c.travellers.note}</p>
          </div>
        </section>

        {/* 5. Founder */}
        <section id="founder" aria-labelledby="founder-title" className="mx-auto grid max-w-6xl scroll-mt-28 items-center gap-10 px-4 py-16 md:grid-cols-[320px_1fr] md:px-8 md:py-20">
          <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[28px] shadow-lg ring-1 ring-black/5">
            <Image src="/social/founder.webp" alt={c.founder.photoAlt} width={520} height={960} sizes="320px" className="aspect-[4/5] h-auto w-full object-cover object-top" />
          </div>
          <div>
            <SectionHead id="founder-title" eyebrow={c.founder.eyebrow} title={c.founder.title} />
            <p className="mt-2 text-sm font-semibold text-[#06251b]/60">{c.founder.role}</p>
            {c.founder.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-lg leading-relaxed text-[#06251b]/80">{p}</p>
            ))}
            <p className="mt-6 text-xs font-bold uppercase tracking-[2px] text-[#06251b]/55">{c.founder.employersLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {EMPLOYERS.map((n) => (
                <li key={n} className="rounded-full border border-[#d9c7a0] bg-[#fffdf8] px-4 py-1.5 text-sm font-medium">{n}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Social */}
        <section aria-labelledby="follow-title" className="border-t border-[#d9c7a0]/60 bg-[#fffdf8] py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <SectionHead id="follow-title" eyebrow={c.follow.eyebrow} title={c.follow.title} lead={c.follow.lead} />
            <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {socials.map((e) => (
                <li key={e.id}>
                  <a href={e.url} {...ext} data-track={e.trackingKey} className="flex items-center gap-4 rounded-2xl border border-[#e6dcc6] bg-[#f7f3ea] p-4 transition hover:border-[#c9ad78]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                      <BrandIcon icon={e.icon} size={24} />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <b className="block">{socialName[e.id] ?? e.name}</b>
                      <span className="block break-words text-sm text-[#06251b]/60">{socialLabel[e.id] ?? e.name}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Verify */}
        <section id="verify" aria-labelledby="verify-title" className="scroll-mt-28 bg-[radial-gradient(ellipse_at_top,#0f3d30_0%,#06251b_60%)] py-16 text-white md:py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#f0b35a]">{c.verify.eyebrow}</p>
            <h2 id="verify-title" className="gvs-display mt-3 text-3xl font-semibold leading-tight md:text-4xl">{c.verify.title}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/75">{c.verify.lead}</p>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {c.verify.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0b35a] font-bold text-[#06251b]">{i + 1}</span>
                  <b className="mt-4 block text-lg">{s.title}</b>
                  <p className="mt-2 leading-relaxed text-white/75">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 text-[#06251b]">
                <b className="text-lg">{c.verify.officialTitle}</b>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#06251b]/10 pb-2"><dt className="text-[#06251b]/60">{c.verify.website}</dt><dd className="font-semibold">govietstay.com</dd></div>
                  <div className="flex justify-between gap-4 border-b border-[#06251b]/10 pb-2"><dt className="text-[#06251b]/60">{c.verify.payExample}</dt><dd className="font-semibold">govietstay.com/pay/…</dd></div>
                  {cards.map(({ e, title, handle }) => (
                    <div key={e.id} className="flex justify-between gap-4 border-b border-[#06251b]/10 pb-2 last:border-0"><dt className="text-[#06251b]/60">{title}</dt><dd className="text-right font-semibold">{handle}</dd></div>
                  ))}
                </dl>
                {c.verify.fullList && (
                  <p className="mt-4 text-sm leading-relaxed text-[#06251b]/80">
                    {c.verify.fullList}{" "}
                    <a href="/social#check" hrefLang="en" className="font-semibold text-[#0b6b4f] underline underline-offset-4">govietstay.com/social →</a>
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-4">
                <p className="rounded-2xl border-l-4 border-[#f0b35a] bg-white/[0.08] p-5 leading-relaxed">{c.verify.warning}</p>
                <div className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                  <b>{c.verify.policiesTitle}</b>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {policies.map((p) => (
                      <li key={p.href}><Link href={p.href} className="text-[#f0b35a] underline-offset-4 hover:underline">{p.label} →</Link></li>
                    ))}
                  </ul>
                  {c.verify.policiesNote && <p className="mt-3 text-xs text-white/55">{c.verify.policiesNote}</p>}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Ecosystem */}
        <section id="ecosystem" aria-labelledby="eco-title" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 md:px-8 md:py-20">
          <SectionHead id="eco-title" eyebrow={c.ecosystem.eyebrow} title={c.ecosystem.title} lead={c.ecosystem.lead} />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ECO_ORDER.filter((id) => ecoUrl[id]).map((id) => (
              <li key={id}>
                <a href={ecoUrl[id]} className="flex h-full flex-col rounded-2xl border border-[#e6dcc6] bg-white p-5 transition hover:border-[#c9ad78] hover:shadow-[0_10px_30px_-18px_rgba(6,37,27,0.35)]">
                  <b>{c.ecosystem.items[id].name}</b>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-[#06251b]/70">{c.ecosystem.items[id].text}</p>
                  <span className="mt-3 text-sm font-semibold text-[#0b6b4f]">→</span>
                </a>
              </li>
            ))}
          </ul>
          {sites.length > 0 && (
            <>
              <h3 className="mt-10 text-sm font-bold uppercase tracking-[2px] text-[#06251b]/55">{c.ecosystem.websitesTitle}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {sites.map(({ k, e }) => (
                  <li key={k}>
                    <a href={e.url} {...ext} className="inline-flex rounded-full border border-[#d9c7a0] bg-white px-4 py-2 text-sm font-medium hover:border-[#a87c3f]">
                      {c.ecosystem.websites[k]} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        {/* 9. Save contact */}
        <section aria-labelledby="save-title" className="border-y border-[#d9c7a0]/60 bg-gradient-to-r from-[#efe5cf] to-[#f6eedd] py-14">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 md:flex-row md:justify-between md:px-8">
            <div className="max-w-xl">
              <h2 id="save-title" className="gvs-display text-2xl font-semibold md:text-3xl">{c.save.title}</h2>
              <p className="mt-3 leading-relaxed text-[#06251b]/75">{c.save.lead}</p>
              <a href="/govietstay.vcf" download className={`${btn} mt-6 bg-[#06251b] text-white hover:bg-[#0b3a2c]`}>{c.save.vcard}</a>
            </div>
            <figure className="rounded-2xl bg-white p-4 text-center shadow-[0_12px_30px_-18px_rgba(6,37,27,0.4)] ring-1 ring-[#e6dcc6]">
              <QRCodeSVG value={pageUrl} size={148} level="M" title={c.save.qrAlt} />
              <figcaption className="mt-2 text-xs text-[#06251b]/60">{c.save.scan}</figcaption>
            </figure>
          </div>
        </section>

        {/* 10. FAQ */}
        <section aria-labelledby="faq-title" className="mx-auto max-w-3xl px-4 py-16 md:py-20">
          <h2 id="faq-title" className="gvs-display text-3xl font-semibold">{c.faq.title}</h2>
          <div className="mt-8 divide-y divide-[#e6dcc6] rounded-2xl border border-[#e6dcc6] bg-white">
            {c.faq.items.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span aria-hidden="true" className="text-xl text-[#0b6b4f] transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 leading-relaxed text-[#06251b]/75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 11. Final CTA */}
        <section aria-labelledby="final-title" className="px-4 pb-20">
          <div className="mx-auto max-w-4xl rounded-[28px] bg-[radial-gradient(ellipse_at_top,#0f3d30_0%,#06251b_70%)] px-6 py-12 text-center text-white ring-1 ring-[#a87c3f]/50 md:px-12">
            <h2 id="final-title" className="gvs-display text-3xl font-semibold md:text-4xl">{c.final.title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-lg text-white/85">{c.final.text}</p>
            <div className="mx-auto mt-8 grid max-w-md gap-3 sm:grid-cols-2">
              {[heroPrimary, heroSecondary].filter((e): e is RegistryEntry => !!e).map((e) => (
                <a key={e.id} href={e.url} {...ext} data-track={e.trackingKey} className={`${btn} bg-white text-[#06251b] hover:bg-[#f7f3ea]`}>
                  <BrandIcon icon={e.icon} size={22} />
                  {e.icon === "line" ? "LINE" : e.icon === "whatsapp" ? "WhatsApp" : "Telegram"}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
