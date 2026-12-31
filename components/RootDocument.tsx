import type { Metadata } from "next";
import Script from "next/script";
import HtmlLanguageSync from "./HtmlLanguageSync";
import {isRtlLocale} from "../lib/seo/locales";
import YandexMetrika from "./YandexMetrika";
import { analyticsInBuild } from "../lib/analyticsGate";
import MapsWelcomeEntry from "./marketing/MapsWelcomeEntry";
import "../app/globals.css";

/**
 * The shared <html> shell. There is deliberately no app/layout.tsx: each top-level
 * folder in app/ has its own root layout that passes its language in here. The shell
 * must never read headers() or cookies(); doing so makes every page render on each
 * visit instead of being served from the CDN cache.
 */

const gtmBootstrap = String.raw`(function(w,d){
 w.dataLayer=w.dataLayer||[];
 if(w.__gvsLoadGtm)return;
 w.__gvsLoadGtm=function(){
  if(w.__gvsGtmStarted)return;
  // Preview copies must not report into the live GA4/Ads property.
  if(w.location&&!/(^|\.)govietstay\.com$/.test(w.location.hostname))return;
  w.__gvsGtmStarted=true;
  w.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
  var tag=d.createElement('script');tag.async=true;
  tag.src='https://www.googletagmanager.com/gtm.js?id=GTM-WRPCZ9X3';
  d.head.appendChild(tag);
 };
 // Intent signals immediately start analytics for fast booking interactions.
 // Attribution/GA4 events are queued in dataLayer until GTM is ready.
 function onLead(e){
  var a=e.target&&e.target.closest&&e.target.closest('a[href*="wa.me"],a[href*="api.whatsapp.com"],a[href*="whatsapp.com/send"]');
  if(a)w.__gvsLoadGtm();
 }
 d.addEventListener('pointerdown',onLead,true);
 d.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')onLead(e)},true);
})(window,document);`;


export const rootMetadata: Metadata = {
  metadataBase: new URL("https://www.govietstay.com"),

  title: "Private Tours in Da Nang, Hoi An, Hue & Phu Quoc | GoVietStay",

  description:
    "GoVietStay provides private tours, airport transfers, attraction tickets and trusted local travel support in Da Nang, Hoi An, Hue & Phu Quoc. WhatsApp 24/7.",

  applicationName: "GoVietStay",

  keywords: [
    "GoVietStay",
    "Da Nang Tours",
    "Da Nang Travel Guide",
    "Things to Do in Da Nang",
    "Hoi An Tours",
    "Hue Tours",
    "Phu Quoc Tours",
    "Vietnam Travel",
    "Airport Transfer",
    "Private Tours",
    "Local Travel Support",
  ],

  // Site-wide preview defaults only. Title and description are deliberately
  // left out so every page's own title/description is used when its link is
  // shared (WhatsApp, Telegram, Facebook, X). Twitter is left out so Next.js
  // fills it from each page's Open Graph data.
  openGraph: {
    siteName: "GoVietStay",
    type: "website",
    images:[{url:"/og/hoi-an-lanterns.jpg",alt:"GoVietStay Vietnam travel"}],
  },
};

const serviceAreas = [
  { "@type": "City", name: "Da Nang" },
  { "@type": "City", name: "Hoi An" },
  { "@type": "City", name: "Hue" },
  { "@type": "Place", name: "Phu Quoc" },
];

// Travelpayouts Drive verification is opt-in and homepage-only. It must never
// be enabled site-wide: Drive can rewrite affiliate links and open offers.
// Set GVS_TRAVELPAYOUTS_VERIFY_HOME=1 only for a supervised verification window.
const travelpayoutsVerificationEnabled = process.env.GVS_TRAVELPAYOUTS_VERIFY_HOME === "1";
const travelpayoutsVerificationBootstrap = String.raw`(function () {
  if (Date.now() >= Date.parse("2026-10-26T08:14:00Z")) return;
  if (location.pathname !== "/" || (location.hostname !== "www.govietstay.com" && location.hostname !== "govietstay.com")) return;
  if (window.__gvsTravelpayoutsVerificationLoaded) return;
  window.__gvsTravelpayoutsVerificationLoaded = true;
  var script = document.createElement("script");
  script.async = 1;
  script.setAttribute("data-cmp-ab", "2");
  script.src = "https://tpembars.com/NTkxMjk2.js?t=591296";
  document.head.appendChild(script);
})();`;

export type RootSurface = "site" | "travel-kit" | "supplier-registration";

export default function RootDocument({
  children,
  locale = "en",
  surface = "site",
}: Readonly<{
  children: React.ReactNode;
  locale?: string;
  surface?: RootSurface;
}>) {
  // Travel Kit opts out of site chrome and analytics. Every other route leaves this false.
  const supplierRegistration = surface === "supplier-registration";
  const travelKit = surface === "travel-kit" || supplierRegistration;
  // Russian labels for the shared language footer on /ru pages only; other locales unchanged.
  const ruChrome = String(locale).startsWith("ru");

  const analytics = analyticsInBuild(process.env.VERCEL_ENV, process.env.VERCEL_GIT_COMMIT_REF);
  return (
    <html
      lang={supplierRegistration ? "vi" : locale}
      dir={isRtlLocale(locale) ? "rtl" : "ltr"}
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        {travelpayoutsVerificationEnabled && !travelKit ? (
          <script
            id="gvs-travelpayouts-drive-verification"
            data-noptimize="1"
            data-cfasync="false"
            data-wpfc-render="false"
            data-no-defer="1"
            data-cmp-ab="2"
            dangerouslySetInnerHTML={{ __html: travelpayoutsVerificationBootstrap }}
          />
        ) : null}
        {/* 27/12 David: a page opened from a link starts at its top. Some in-app browsers (Google app with Translate) kept the previous page's scroll depth and opened guides at the footer. Only for a fresh navigation without #hash; Back/Forward and reload keep their position; stops as soon as the reader touches or scrolls. */}
        <script id="gvs-start-top" dangerouslySetInnerHTML={{ __html: '(function(){try{var n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];if(!n||n.type!=="navigate"||location.hash)return;var r=document.referrer;if(!r||r.indexOf(location.origin+"/")!==0)return;var m=0,f=function(){m=1};["touchstart","wheel","keydown","mousedown"].forEach(function(e){addEventListener(e,f,{once:true,passive:true})});var t=function(){if(!m&&(window.scrollY||0)>0)scrollTo(0,0)};addEventListener("DOMContentLoaded",t);addEventListener("load",t);addEventListener("pageshow",function(e){if(!e.persisted)setTimeout(t,0)})}catch(e){}})();' }} />
        {travelKit || !analytics ? null : <script dangerouslySetInnerHTML={{ __html: gtmBootstrap }} />}
      </head>
      <body className="min-h-full flex flex-col" data-surface={supplierRegistration ? "supplier-registration" : travelKit ? "travel-kit" : undefined}>
        {travelKit || !analytics ? null : <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WRPCZ9X3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>}
        {supplierRegistration ? null : <HtmlLanguageSync />}
        {travelKit || !analytics ? null : <YandexMetrika />}
        {travelKit ? null : <Script id="govietstay-gtm-lazy" strategy="lazyOnload">{`window.__gvsLoadGtm && window.__gvsLoadGtm();`}</Script>}
        {travelKit ? null : <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": ["Organization", "TravelAgency"],
                "@id": "https://www.govietstay.com/#organization",
                name: "GoVietStay",
                alternateName: "GoVietStay.com",
                url: "https://www.govietstay.com",
                logo: "https://www.govietstay.com/govietstay-logo.jpg",
                image: "https://www.govietstay.com/hero-hoian-new.png",
                telephone: "+84937762607",
                // Matches the Google Business Profile listing (name, address, phone, map pin).
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "01 Lê Thanh Nghị, Hòa Cường",
                  addressLocality: "Hải Châu, Đà Nẵng",
                  postalCode: "550000",
                  addressCountry: "VN",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 16.044521,
                  longitude: 108.2177811,
                },
                hasMap: "https://maps.app.goo.gl/znWBmL8zPKEJqnoW6",
                areaServed: serviceAreas,
                slogan: "Trusted Local Support",
                description:
                  "GoVietStay is a Vietnam travel company providing private tours, airport transfers, attraction tickets and trusted local travel support in Da Nang, Hoi An, Hue and Phu Quoc.",
                founder: { "@id": "https://www.govietstay.com/#founder" },
                knowsAbout: [
                  "Private tours in Vietnam",
                  "Airport transfers in Vietnam",
                  "Attraction tickets in Vietnam",
                  "Da Nang travel",
                  "Hoi An travel",
                  "Hue travel",
                  "Phu Quoc travel",
                  "Vietnam visa support",
                ],
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "GoVietStay Travel Services",
                  itemListElement: [
                    {
                      "@type": "OfferCatalog",
                      name: "Private Tours",
                      url: "https://www.govietstay.com/#experiences",
                    },
                    {
                      "@type": "OfferCatalog",
                      name: "Airport Transfers & Private Cars",
                      url: "https://www.govietstay.com/travel/da-nang-airport-transfer",
                    },
                    {
                      "@type": "OfferCatalog",
                      name: "Attraction Tickets",
                      url: "https://www.govietstay.com/#tickets",
                    },
                    {
                      "@type": "OfferCatalog",
                      name: "Vietnam Visa Support",
                      url: "https://www.govietstay.com/visa",
                    },
                    {
                      "@type": "OfferCatalog",
                      name: "Phu Quoc Tours",
                      url: "https://www.govietstay.com/tours/phu-quoc",
                    },
                    {
                      "@type": "OfferCatalog",
                      name: "Small Group Deals",
                      url: "https://www.govietstay.com/group-deals",
                    },
                  ],
                },
                sameAs: [
                  "https://t.me/GoVietStay",
                  "https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic",
                  "https://x.com/thangtran267",
                ],
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+84937762607",
                  contactType: "customer service",
                  availableLanguage: ["en", "ru"],
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": "https://www.govietstay.com/#founder",
                name: "David Tran",
                jobTitle: "Founder",
                worksFor: { "@id": "https://www.govietstay.com/#organization" },
                knowsAbout: [
                  "Vietnam tourism",
                  "Private tours",
                  "Local travel support",
                  "Da Nang",
                  "Hoi An",
                  "Hue",
                  "Phu Quoc",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": "https://www.govietstay.com/#website",
                name: "GoVietStay",
                alternateName: "GoVietStay.com",
                url: "https://www.govietstay.com",
                inLanguage: ["en", "ru", "it-IT", "vi", "ko-KR", "zh-CN", "zh-TW", "fr-FR", "de-DE", "ja-JP", "tr-TR", "ar", "he-IL", "en-PH", "en-IN", "mn", "ru-KZ", "cs-CZ"],
                publisher: { "@id": "https://www.govietstay.com/#organization" },
              },
            ]),
          }}
        />}
        {!travelKit && ["en", "ru", "zh-TW"].includes(locale) ? <MapsWelcomeEntry locale={locale} /> : null}
        {children}
        {travelKit ? null : <footer
          className="gvs-langfoot"
          aria-label={ruChrome ? "Путеводители GoVietStay на разных языках" : "GoVietStay language travel guides"}
          style={{
            borderTop: "1px solid #e7e1d5",
            background: "#faf8f3",
            padding: "18px 20px",
            marginTop: "24px",
          }}
        >
          <nav
            aria-label={ruChrome ? "Языковые версии" : "Language guides"}
            style={{
              maxWidth: "1180px",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              gap: "10px 16px",
              alignItems: "center",
              fontSize: "14px",
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: "#17352e", marginRight: "4px" }}>{ruChrome ? "Путеводители по Вьетнаму:" : "Vietnam travel guides:"}</strong>
            <a href="/community" style={{ color: "#17352e", fontWeight: 800 }}>{ruChrome ? "Истории GoVietStay" : "GoVietStay Stories"}</a>
            <a href="/cs/stredni-vietnam" hrefLang="cs-CZ" style={{ color: "#315c51" }}>Čeština</a>
            <a href="/ru" hrefLang="ru" style={{ color: "#315c51" }}>Русский</a>
            <a href="/it" hrefLang="it-IT" style={{ color: "#315c51" }}>Italiano</a>
            <a href="/id" hrefLang="id-ID" style={{ color: "#315c51" }}>Bahasa Indonesia</a>
            <a href="/my" hrefLang="ms-MY" style={{ color: "#315c51" }}>Bahasa Melayu</a>
            <a href="/de" hrefLang="de-DE" style={{ color: "#315c51" }}>Deutsch</a>
            <a href="/fr" hrefLang="fr-FR" style={{ color: "#315c51" }}>Français</a>
            <a href="/ja" hrefLang="ja-JP" style={{ color: "#315c51" }}>日本語</a>
            <a href="/ko" hrefLang="ko-KR" style={{ color: "#315c51" }}>한국어</a>
            <a href="/tw" hrefLang="zh-TW" style={{ color: "#315c51" }}>繁體中文（台灣）</a>
            <a href="/cn" hrefLang="zh-CN" style={{ color: "#315c51" }}>简体中文</a>
            <a href="/kz" hrefLang="ru-KZ" style={{ color: "#315c51" }}>Русский (Казахстан)</a>
            <a href="/vi" hrefLang="vi-VN" style={{ color: "#315c51" }}>Tiếng Việt</a>
            <a href="/il" hrefLang="he-IL" style={{ color: "#315c51" }}>עברית</a>
            <a href="/ar" hrefLang="ar" style={{ color: "#315c51" }}>العربية</a>
            <a href="/tr" hrefLang="tr-TR" style={{ color: "#315c51" }}>Türkçe</a>
            <a href="/es" hrefLang="es-ES" style={{ color: "#315c51" }}>Español</a>
            <a href="/th" hrefLang="th-TH" style={{ color: "#315c51" }}>ไทย</a>
            <a href="/mn" hrefLang="mn" style={{ color: "#315c51" }}>Монгол</a>
            <a href="/ph" hrefLang="en-PH" style={{ color: "#315c51" }}>English (Philippines)</a>
            <a href="/in" hrefLang="en-IN" style={{ color: "#315c51" }}>English (India)</a>
          </nav>
        </footer>}
        {travelKit || !analytics ? null : <script src="/govietstay-partner-tracking.js?v=20261227-form-attribution" defer></script>}
      </body>
    </html>
  );
}
