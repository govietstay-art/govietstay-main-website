import Script from "next/script";
import { editorial, guides, russianTours } from "../../../lib/hotram/guides";
import Budget from "./Budget";
import { B_HOTRAM, B_HOTRAM_SLOTS } from "../../../components/b/bHotram";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "./HoTram.module.css";
import {
  HOTRAM_BASE,
  LAST_REVIEWED,
  MAIN_SITE,
  compareTable,
  countrysideExperiences,
  faqs,
  futureStay,
  hubVisuals,
  hubWhy,
  moreFaqs,
  places,
  travelTimes,
  localeConfig,
  publicUrl,
  tours,
  type HotramLocale,
  ui,
  whatsappUrl,
} from "../../../lib/hotram/site";

type PageProps = {
  params: Promise<{ segments?: string[] }>;
};

function resolveRoute(raw: string[] | undefined) {
  const segments = raw ?? [];
  let locale: HotramLocale = "en";
  let rest = segments;

  if (segments[0] === "ru" || segments[0] === "it") {
    locale = segments[0];
    rest = segments.slice(1);
  }

  if (rest.length > 1) return null;
  const slug = rest[0];
  const tour = slug ? tours.find((item) => item.slug === slug) : undefined;
  if (slug && !tour && (locale==="it" || !guides.some(g=>g.slug===slug))) return null;

  return { locale, slug, tour };
}

function internalHref(locale: HotramLocale, slug?: string) {
  const prefix = localeConfig[locale].path;
  return `${prefix}${slug ? `/${slug}` : ""}` || "/";
}


// Share images (og:image / twitter:image): GoVietStay's own Ho Tram photos only (Thang 25/12 18:20, item 3).
// Replaces Pexels, vietnamtourism.vn and angsana.com images; title, description, canonical and URLs are unchanged.
const OWN_SHARE = {
  beach: { url: "/b/sat/hotram/og/ht-beach-1200x630.jpg", alt: "Ho Tram beach and coastline, Vietnam (photo: GoVietStay)" },
  forest: { url: "/b/sat/hotram/og/ht-forest-1200x630.jpg", alt: "Coastal forest near Ho Tram, Vietnam (photo: GoVietStay)" },
  fields: { url: "/b/sat/hotram/og/ht-ricefields-1200x630.jpg", alt: "Countryside near Ho Tram, Vietnam (photo: GoVietStay)" },
} as const;
const SHARE_BY_SLUG: Record<string, keyof typeof OWN_SHARE> = {
  "forest-ocean-hot-spring": "forest", "hidden-ho-tram-expedition": "forest",
  "a-day-as-a-local": "fields", "local-life": "fields", "cost-of-living": "fields", "where-to-live": "fields",
};
const shareImage = (slug?: string) => OWN_SHARE[(slug && SHARE_BY_SLUG[slug]) || "beach"];


// Structured-data images (JSON-LD "image"): our own hosted photos only, matching each page (Thang 25/12 "ok",
// EN pages; replaces Pexels, angsana.com, vnecdn.net, minera.vn and vietnamtourism.vn URLs). Other fields unchanged.
const SD = (f: string) => `https://hotram.govietstay.com/b/${f}`;
const SD_IMAGES: Record<string, string[]> = {
  "a-day-as-a-local": ["sat/hotram/ho-tram-fishing-boats.webp", "sat/hotram/ho-tram-boats-on-beach.webp", "sat/hotram/ht-ricefields.webp"],
  "forest-ocean-hot-spring": ["sat/hotram/ht-forest.webp", "sat/hotram/ho-coc-lagoon-sandbar-2024.webp", "hotram-new/binh-chau-forest-trail.webp"],
  "hidden-ho-tram-expedition": ["sat/hotram/ho-coc-beach-rocks-2013.webp", "hotram-new/binh-chau-forest-trail.webp", "sat/hotram/ht-forest.webp"],
  "ho-tram-resort-discovery": ["sat/hotram/ht-beach.webp", "sat/hotram/ho-tram-boats-on-beach.webp", "sat/hotram/ho-tram-hamptons-pier-close.webp"],
  "omakase-ho-tram": ["sat/hotram/ho-tram-fishing-boats.webp", "sat/hotram/ho-tram-boats-on-beach.webp"],
  "sunrise-to-sunset": ["sat/hotram/ht-beach.webp", "hotram-new/ho-tram-fishing-beach.webp", "sat/hotram/ho-tram-hamptons-pier-close.webp"],
  "cost-of-living": ["sat/hotram/ht-ricefields.webp"], "where-to-live": ["sat/hotram/ht-ricefields.webp"],
  "local-life": ["hotram-new/ho-tram-fishing-beach.webp"], "weather-and-sea": ["hotram-new/ho-tram-fishing-beach.webp"],
  "getting-here": ["sat/hotram/ht-beach.webp"], "long-stay": ["sat/hotram/ht-beach.webp"], "destination-comparison": ["sat/hotram/ht-beach.webp"],
  "golf-and-resort-planning": ["sat/hotram/ht-beach.webp"],
};
const sdImages = (slug?: string) => (SD_IMAGES[slug ?? ""] ?? ["sat/hotram/ht-beach.webp"]).map(SD);

function hreflang(slug?: string) {
  const languages: Record<string, string> = {
    "x-default": publicUrl("en", slug),
  };
  (Object.keys(localeConfig) as HotramLocale[])
    .filter((locale) => localeConfig[locale].indexable)
    .forEach((locale) => {
      languages[localeConfig[locale].html] = publicUrl(locale, slug);
    });
  return languages;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const route = resolveRoute((await params).segments);
  if (!route) return { robots: { index: false, follow: false } };

  const { locale, tour } = route;
  const canonical = publicUrl(locale, route.slug);
  const isIndexable = localeConfig[locale].indexable && (process.env.VERCEL_ENV!=="preview" || (await headers()).get("host") === "hotram.govietstay.com");
  const local = locale==="ru" || (route.slug && !tour) ? editorial(locale,route.slug) : undefined;

  const hubTitle: Record<HotramLocale, string> = {
    en: "Ho Tram Private Tours, Golf & Luxury Travel | GoVietStay",
    ru: "Хо Трам, Вьетнам — экскурсии и зимовка | GoVietStay",
    it: "Tour privati a Ho Tram da Long Thanh e Ho Chi Minh City | GoVietStay",
  };
  const hubDescription: Record<HotramLocale, string> = {
    en: "Six private Ho Tram tours, The Bluffs golf travel assistance, luxury resorts and private transfers from Ho Chi Minh City. Independent local concierge.",
    ru: "Экскурсии и зимовка в Хо Траме, Вьетнам.",
    it: "Sei esperienze private a Ho Tram con pickup dal resort, dall'aeroporto Long Thanh o da Ho Chi Minh City.",
  };

  const title = local ? local.title + (local.detail?" · Хо Трам":locale==="ru"&&!route.slug?" — экскурсии и зимовка":"") + " | GoVietStay" : tour
    ? (tour.seoTitle ?? `${tour.name} | Private Ho Tram Tour | GoVietStay`)
    : hubTitle[locale];
  const description = local?.intro ?? (tour ? (tour.seoDescription ?? tour.promise) : hubDescription[locale]);

  return {
    metadataBase: new URL(HOTRAM_BASE),
    title: { absolute: title },
    description,
    alternates: { canonical, languages: hreflang(route.slug) },
    robots: {
      index: isIndexable,
      follow: true,
      googleBot: { index: isIndexable, follow: true },
    },
    icons: {
      icon: [{ url: "/hotram-logo.webp", type: "image/webp" }],
      apple: [{ url: "/hotram-logo.webp", type: "image/webp" }],
    },
    openGraph: {
      type: local?.guide ? "article" : "website",
      locale: locale==="ru"?"ru_RU":locale==="it"?"it_IT":"en_US",
      url: canonical,
      siteName: "GoVietStay Ho Tram",
      title,
      description,
      images: [{ url: shareImage(route.slug).url, width: 1200, height: 630, alt: shareImage(route.slug).alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage(route.slug).url],
    },
  };
}

function LanguageLinks({ slug }: { slug?: string }) {
  const available = (Object.keys(localeConfig) as HotramLocale[])
    .filter((locale) => localeConfig[locale].indexable);
  if (available.length <= 1) return null;
  return (
    <nav className={styles.languages} aria-label="Languages">
      {available.map((locale) => (
        <a key={locale} href={internalHref(locale, slug)} hrefLang={localeConfig[locale].html}>
          {localeConfig[locale].label}
        </a>
      ))}
    </nav>
  );
}

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function Table({ data }: { data: { caption: string; head: string[]; rows: string[][] } }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption>{data.caption}</caption>
        <thead><tr>{data.head.map((cell, i) => <th scope="col" key={i}>{cell}</th>)}</tr></thead>
        <tbody>{data.rows.map((row) => (
          <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map((cell, i) => <td key={i}>{cell}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

const TELEGRAM_URL = "https://t.me/govietstay_travel_bot";

function ContactFloat({ message }: { message: string }) {
  return (
    <div className={styles.contactFloat} role="group" aria-label="WhatsApp / Telegram">
      <a className={styles.floatTg} href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on Telegram">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 3.5 2.6 10.8c-1.3.5-1.3 1.2-.2 1.5l4.9 1.5 1.9 5.8c.2.7.1 1 .8 1 .5 0 .8-.2 1.1-.5l2.4-2.3 5 3.7c.9.5 1.5.2 1.7-.9L23 4.9c.3-1.3-.5-1.8-1.5-1.4ZM9.1 13.4l9.6-6c.5-.3.9-.1.5.3l-8 7.3-.3 3.4-1.8-5Z"/></svg>
        <span>Telegram</span>
      </a>
      <a className={styles.floatWa} href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.65 15.02L2 22l5.1-1.33A10 10 0 1 0 12 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.33-.2-3.02.8.8-2.94-.22-.35A8.1 8.1 0 1 1 12 20.1Zm4.44-6.04c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49l.36-.42c.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.09 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

// Structured data of the Ho Tram hub, shared with the design B page.
function hubSchema(locale: HotramLocale) {
  const copy = ui[locale];
  const allFaqs = locale === "en" ? [...faqs, ...moreFaqs] : faqs;
  const canonical = publicUrl(locale);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${HOTRAM_BASE}/#website`,
        url: HOTRAM_BASE,
        name: "GoVietStay Ho Tram",
        inLanguage: localeConfig[locale].html,
        publisher: { "@id": `${MAIN_SITE}/#organization` },
      },
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#page`,
        url: canonical,
        name: "GoVietStay Ho Tram Private Experiences",
        description: copy.intro,
        inLanguage: localeConfig[locale].html,
        isPartOf: { "@id": `${HOTRAM_BASE}/#website` },
        about: {
          "@type": "TouristDestination",
          name: "Ho Tram",
          alternateName: "Hồ Tràm",
          description: "A coastal destination in Ho Chi Minh City, Vietnam; older travel references may list the area under former Ba Ria–Vung Tau administration.",
          containedInPlace: {
            "@type": "City",
            name: "Ho Chi Minh City",
            addressCountry: "VN",
          },
        },
        mainEntity: { "@id": `${canonical}#six-experiences` },
        dateModified: LAST_REVIEWED,
      },
      {
        "@type": "ItemList",
        "@id": `${canonical}#six-experiences`,
        name: "Six core private Ho Tram experiences",
        numberOfItems: tours.length,
        itemListElement: tours.map((tour, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: publicUrl(locale, tour.slug),
          name: tour.name,
        })),
      },
      ...(locale === "en" ? [{
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        url: canonical,
        inLanguage: "en",
        mainEntity: allFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }, {
        "@type": "TouristDestination",
        "@id": `${canonical}#destination`,
        name: "Ho Tram",
        alternateName: "Hồ Tràm",
        geo: { "@type": "GeoCoordinates", latitude: 10.4936, longitude: 107.4733 },
        includesAttraction: places.map((place) => ({ "@type": "TouristAttraction", name: place.name, description: place.detail })),
      }] : []),
    ],
  };  return schema;
}

function Hub({ locale }: { locale: HotramLocale }) {
  const copy = ui[locale];
  const allFaqs = locale === "en" ? [...faqs, ...moreFaqs] : faqs;
  const canonical = publicUrl(locale);
  const schema = hubSchema(locale);


  return (
    <main className={styles.page} lang={localeConfig[locale].html}>
      <JsonLd data={schema} />
      <header className={styles.header}>
        <a className={styles.brand} href={internalHref(locale)} aria-label="GoVietStay Ho Tram home">
          <Image
            src="/hotram-logo.webp"
            alt="GoVietStay Ho Tram – Trusted Local Support"
            width={720}
            height={720}
            className={styles.brandLogo}
            priority
          />
        </a>
        <LanguageLinks />
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1>{locale === "en" ? "Discover Ho Tram, at your own pace." : copy.h1}</h1>
          <p className={styles.lead}>{locale === "en" ? "Six signature private tours, The Bluffs golf travel, luxury resort stays and personal local support — all tailored to your trip." : copy.intro}</p>
          <div className={styles.heroActions}>
            <a
              className={styles.primary}
              href={whatsappUrl("Hello GoVietStay, I am planning a private Ho Tram trip.")}
              target="_blank"
              rel="noreferrer"
            >
              {copy.contact}
            </a>
            <a className={styles.secondary} href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
            <a className={styles.secondary} href="#six-experiences">
              {copy.toursTitle}
            </a>
            {locale === "en" && <a className={styles.secondary} href="#luxury-concierge">Golf & luxury travel</a>}
          </div>
        </div>
        <div className={styles.heroVisual}>
          <Image
            src={hubVisuals[0].src}
            alt={hubVisuals[0].alt}
            fill
            priority
            quality={78}
            sizes="(max-width: 860px) 92vw, 420px"
            className={styles.heroImage}
          />
          <div className={styles.heroBadge}>
            <b>Private Ho Tram</b>
            <span>Couples · families · small groups</span>
          </div>
        </div>
      </section>

      {locale==="en" && <Reading ru={false}/>}
      <section className={styles.three}>
        <article>
          <span>01</span>
          <h2>{copy.principleTitle}</h2>
          <p>{copy.principle}</p>
        </article>
        <article>
          <span>02</span>
          <h2>{copy.pickupTitle}</h2>
          <p>{copy.pickup}</p>
        </article>
        <article>
          <span>03</span>
          <h2>{copy.localTitle}</h2>
          <p>{copy.local}</p>
        </article>
      </section>


      <section className={styles.homeGallery} aria-label="Ho Tram travel inspiration">
        {hubVisuals.map((visual, index) => (
          <figure key={visual.src}>
            <div>
              <Image
                src={visual.src}
                alt={visual.alt}
                fill
                quality={72}
                sizes="(max-width: 860px) 92vw, 390px"
                className={styles.homeGalleryImage}
                unoptimized={index > 0}
              />
            </div>
            <figcaption>{visual.label}</figcaption>
          </figure>
        ))}
      </section>

      {locale === "en" && (
        <section className={styles.why} id="why-ho-tram" aria-labelledby="why-title">
          <p className={styles.kicker}>{hubWhy.kicker}</p>
          <h2 id="why-title">{hubWhy.title}</h2>
          {hubWhy.paragraphs.map((text) => <p key={text}>{text}</p>)}
        </section>
      )}

      {locale === "en" && (
        <section className={styles.tours} id="luxury-concierge" aria-labelledby="concierge-title">
          <div className={styles.sectionHead}>
            <p>GOVIETSTAY · LOCAL CONCIERGE</p>
            <h2 id="concierge-title">Golf, luxury stays and private travel in Ho Tram</h2>
            <p style={{letterSpacing:"normal",textTransform:"none",fontSize:16,fontWeight:400,marginTop:16}}>
              Our founder previously worked at The Bluffs Ho Tram. We bring firsthand local knowledge to your trip, independently of the golf course and resort operators.
            </p>
          </div>
          <div className={styles.grid}>
            {[
              { title:"The Bluffs Grand Ho Tram golf", detail:"Plan a coastal golf holiday, ask about tee-time availability, equipment rental, caddie and buggy arrangements, and private transport with room for golf bags. All fees and availability are confirmed before booking.", request:"Hello GoVietStay, I would like help planning golf at The Bluffs Ho Tram. My travel date, number of golfers and preferred tee time are:" },
              { title:"Luxury resorts and villas", detail:"Find a beachfront stay that suits your group, from couples to families and golf groups. Ask about room options, resort locations, dining and combining your stay with one of our six private local experiences.", request:"Hello GoVietStay, I would like help planning a Ho Tram resort stay. My dates, group size and budget are:" },
              { title:"Private and VIP transfers", detail:"Request a private vehicle between Ho Chi Minh City, Tan Son Nhat Airport and Ho Tram, or a local resort pickup. Tell us your luggage, golf bags and passenger count so we can confirm a suitable vehicle and quote.", request:"Hello GoVietStay, I need a private Ho Tram transfer. My pickup, destination, date, passengers and luggage are:" }
            ].map((service,index)=>(
              <article className={styles.card} key={service.title}>
                <div className={styles.cardTop}><span>{String(index+1).padStart(2,"0")}</span><small>On request</small></div>
                <h3>{service.title}</h3><p>{service.detail}</p>
                <a className={styles.primary} href={whatsappUrl(service.request)} target="_blank" rel="noreferrer" style={{marginTop:"auto"}}>Ask for a quote</a>
              </article>
            ))}
          </div>
          <div className={styles.sectionHead} style={{marginTop:32,marginBottom:0}}>
            <h3>The Grand Ho Tram: visitor information</h3>
            <div style={{lineHeight:1.7,maxWidth:900}}>The resort complex includes accommodation, dining, entertainment and a casino. Casino access is subject to applicable law and the operator’s current eligibility and identification requirements. Confirm those requirements directly with the operator before visiting. GoVietStay provides independent travel assistance, not gambling services or casino privileges.</div>
            <div style={{marginTop:16}}><a className={styles.secondary} href="#six-experiences">Explore our six private Ho Tram tours</a></div>
          </div>
        </section>
      )}

      <section className={styles.tours} id="six-experiences">
        <div className={styles.sectionHead}>
          <p>GO VIET STAY · HO TRAM</p>
          <h2>{copy.toursTitle}</h2>
        </div>
        <div className={styles.grid}>
          {tours.map((tour, index) => (
            <a className={styles.card} href={internalHref(locale, tour.slug)} key={tour.slug}>
              <div className={styles.cardTop}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <small>{tour.duration}</small>
              </div>
              <h3>{tour.name}</h3>
              <p>{tour.promise}</p>
              <div className={styles.tags}>
                {tour.bestFor.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
              </div>
              <b>{copy.view} →</b>
            </a>
          ))}
        </div>
      </section>

      {locale === "en" && (
        <>
          <section className={styles.tours} id="countryside" aria-labelledby="countryside-title">
            <div className={styles.sectionHead}>
              <p>COUNTRYSIDE · FISHING COAST</p>
              <h2 id="countryside-title">More of the real Ho Tram, on request</h2>
              <p className={styles.sectionLead}>Routes we plan from local knowledge and confirm with local hosts for your date and season before quoting.</p>
            </div>
            <div className={styles.grid}>
              {countrysideExperiences.map((item, index) => (
                <article className={styles.card} key={item.title}>
                  <div className={styles.cardTop}><span>{String(index + 1).padStart(2, "0")}</span><small>{item.duration}</small></div>
                  <h3>{item.title}</h3><p>{item.detail}</p>
                  <a className={styles.primary} href={whatsappUrl(item.request)} target="_blank" rel="noreferrer" style={{ marginTop: "auto" }}>Ask about this</a>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.placesSection} id="places" aria-labelledby="places-title">
            <div className={styles.sectionHead}>
              <p>WHERE TO GO</p>
              <h2 id="places-title">Top places around Ho Tram</h2>
            </div>
            <div className={styles.placesGrid}>
              {places.map((place) => (
                <article key={place.name}><h3>{place.name}</h3><p>{place.detail}</p></article>
              ))}
            </div>
          </section>

          <section className={styles.future} id="govietstay-ho-tram" aria-labelledby="future-title">
            <p className={styles.kicker}>{futureStay.kicker}</p>
            <h2 id="future-title">{futureStay.title}</h2>
            {futureStay.paragraphs.map((text) => <p key={text}>{text}</p>)}
            <a className={styles.secondary} href={whatsappUrl(futureStay.request)} target="_blank" rel="noreferrer">{futureStay.cta}</a>
          </section>
        </>
      )}

      <section className={styles.faq}>
        <div className={styles.sectionHead}>
          <p>PLAN YOUR TRIP</p>
          <h2>{copy.faqTitle}</h2>
        </div>
        <div className={styles.faqGrid}>
          {allFaqs.map((item) => (
            <article key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
        {locale === "en" && (
          <div className={styles.tables}>
            <Table data={travelTimes} />
            <Table data={compareTable} />
          </div>
        )}
      </section>

      <section className={styles.trust}>
        <div>
          <p>CURRENT LOCAL INFORMATION</p>
          <h2>Details checked for your travel date.</h2>
        </div>
        <p>{copy.sourceNote}</p>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <Image src="/hotram-logo.webp" alt="GoVietStay Ho Tram" width={720} height={720} className={styles.footerLogo} />
          <span>Trusted Local Support · Ho Tram</span>
        </div>
        <div>
          <a href={MAIN_SITE}>GoVietStay.com</a>
          <a href="https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic" target="_blank" rel="noreferrer">
            Google reviews
          </a>
          <a href={whatsappUrl("Hello GoVietStay, I would like help with Ho Tram.")} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </footer>
      <ContactFloat message="Hello GoVietStay, I would like help planning my trip to Ho Tram." />
    </main>
  );
}

// Structured data of a Ho Tram tour page, shared with the design B page.
function tourSchema(locale: HotramLocale, tour: (typeof tours)[number]) {
  const canonical = publicUrl(locale, tour.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        "@id": `${canonical}#trip`,
        name: tour.name,
        description: tour.promise,
        url: canonical,
        provider: { "@id": `${MAIN_SITE}/#organization` },
        touristType: tour.bestFor,
        image: locale === "en" ? sdImages(tour.slug) : tour.visuals?.map((item) => item.src),
        itinerary: {
          "@type": "ItemList",
          itemListElement: tour.itinerary.map((name, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "GoVietStay Ho Tram",
            item: publicUrl(locale),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: tour.name,
            item: canonical,
          },
        ],
      },
    ],
  };  return schema;
}

function TourPage({ locale, slug }: { locale: HotramLocale; slug: string }) {
  const tour = tours.find((item) => item.slug === slug);
  if (!tour) notFound();
  const copy = ui[locale];
  const canonical = publicUrl(locale, tour.slug);

  const schema = tourSchema(locale, tour);


  return (
    <main className={styles.page} lang={localeConfig[locale].html}>
      <JsonLd data={schema} />
      <header className={styles.header}>
        <a className={styles.brand} href={internalHref(locale)} aria-label="GoVietStay Ho Tram home">
          <Image
            src="/hotram-logo.webp"
            alt="GoVietStay Ho Tram – Trusted Local Support"
            width={720}
            height={720}
            className={styles.brandLogo}
            priority
          />
        </a>
        <LanguageLinks slug={tour.slug} />
      </header>

      <section className={styles.detailHero}>
        <div>
          <a className={styles.back} href={internalHref(locale)}>← {copy.back}</a>
          <p className={styles.eyebrow}>PRIVATE · HO TRAM</p>
          <h1>{tour.name}</h1>
          <p className={styles.lead}>{tour.promise}</p>
          <div className={styles.tags}>
            {tour.bestFor.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
        <aside className={styles.factBox}>
          <div><small>Duration</small><b>{tour.duration}</b></div>
          <div><small>Format</small><b>Private</b></div>
          <div><small>Pickup</small><b>{tour.pickup.join(" · ")}</b></div>
          <p>{copy.bookingNote}</p>
        </aside>
      </section>

      {tour.visuals?.length ? (
        <section className={styles.visualStory} aria-label={`${tour.name} visual story`}>
          {tour.visuals.map((visual, index) => (
            <figure className={styles.visualCard} key={visual.src}>
              <div className={styles.visualFrame}>
                <Image
                  src={visual.src}
                  alt={visual.alt}
                  fill
                  quality={index === 0 ? 78 : 72}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px"
                  className={styles.visualImage}
                />
                <span>{String(index + 1).padStart(2, "0")} · {visual.label}</span>
              </div>
              <figcaption>
                <b>{visual.label}</b>
                <a href={visual.sourceUrl} target="_blank" rel="noreferrer">{visual.credit}</a>
              </figcaption>
            </figure>
          ))}
        </section>
      ) : null}

      <section className={styles.detailGrid}>
        <article>
          <p className={styles.kicker}>WHY THIS EXPERIENCE</p>
          <h2>Designed around one clear reason to spend time in Ho Tram.</h2>
          <ul>
            {tour.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
        <article>
          <p className={styles.kicker}>HOW THE DAY FLOWS</p>
          <h2>A route, not a rigid bus timetable.</h2>
          <ol>
            {tour.itinerary.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </article>
      </section>

      {tour.pilotPricing?.length ? (
        <section className={styles.priceSection}>
          <div>
            <p className={styles.kicker}>PRIVATE PRICING</p>
            <h2>{tour.priceHeadline ?? "Private pilot rate for this experience."}</h2>
            <p className={styles.priceIntro}>
              Prices shown are for pickup from the Ho Tram resort area. Other starting points are quoted separately where available.
            </p>
          </div>
          <div className={styles.priceTable}>
            {tour.pilotPricing.map((row) => (
              <div key={row.guests}>
                <span>{row.guests}</span>
                <b>{new Intl.NumberFormat("en-US").format(row.perPersonVnd)} VND / person</b>
              </div>
            ))}
            <small>{tour.priceNote}</small>
          </div>
        </section>
      ) : null}

      {locale==="en" && <a className={styles.primary} style={{display:"table",margin:"24px auto"}} href="#guides">Ho Tram guides ↓</a>}
      <section className={styles.pickup}>
        <div>
          <p className={styles.kicker}>PICKUP</p>
          <h2>Pickup is tailored to your route and travel time.</h2>
        </div>
        <div className={styles.pickupList}>
          {tour.pickup.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className={styles.notes}>
        <div>
          <p className={styles.kicker}>GOOD TO KNOW</p>
          <h2>A few details before you go.</h2>
        </div>
        <ul>
          {tour.notes.map((item) => <li key={item}>{item}</li>)}
          <li>{copy.sourceNote}</li>
        </ul>
      </section>

      {tour.tourFaqs?.length ? (
        <section className={styles.faq}>
          <div className={styles.sectionHead}>
            <p>QUESTIONS & ANSWERS</p>
            <h2>Questions before you book</h2>
          </div>
          <div className={styles.faqGrid}>
            {tour.tourFaqs.map((item) => (
              <article key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className={styles.confirm}>
        <div>
          <p className={styles.kicker}>BOOKING DETAILS</p>
          <h2>Clear details before you book.</h2>
        </div>
        <div className={styles.confirmGrid}>
          {[
            "Exact pickup point and pickup time",
            "Private vehicle and planned route",
            "Guide language",
            "Included and excluded entrance or activity fees",
            "Meal, drinks and dietary requests",
            "Children ages, child seat or mobility needs",
            "Cancellation terms and weather plan",
          ].map((item) => <span key={item}>✓ {item}</span>)}
        </div>
      </section>

      {locale==="en" && <Reading ru={false}/>}
      <section className={styles.cta}>
        <div>
          <p>PRIVATE REQUEST</p>
          <h2>Send the date, number of guests, hotel or flight, and preferred language.</h2>
        </div>
        <a
          href={whatsappUrl(`Hello GoVietStay, I am interested in ${tour.name} in Ho Tram.`)}
          target="_blank"
          rel="noreferrer"
        >
          {copy.contact}
        </a>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <Image src="/hotram-logo.webp" alt="GoVietStay Ho Tram" width={720} height={720} className={styles.footerLogo} />
          <span>Trusted Local Support · Ho Tram</span>
        </div>
        <div>
          <a href={internalHref(locale)}>{copy.back}</a>
          <a href={MAIN_SITE}>GoVietStay.com</a>
        </div>
      </footer>
      <ContactFloat message={`Hello GoVietStay, I am interested in ${tour.name} in Ho Tram.`} />
    </main>
  );
}

// While the hero (with its own contact buttons) is on screen, the floating help pill waits.
const B_HERO_GUARD = '(function(){var h=document.querySelector(".HoTram_hero,.HoTram_detailHero");if(!h||!("IntersectionObserver" in window))return;var d=document.documentElement;new IntersectionObserver(function(e){d.classList.toggle("b-hero-in",e[0].isIntersecting)},{threshold:0.2}).observe(h)})();';

export default async function HoTramPage({ params }: PageProps) {
  const route = resolveRoute((await params).segments);
  if (!route) notFound();
  // Design B for the English pages that have one; metadata (above) and structured data unchanged.
  const B = route.locale === "en" ? B_HOTRAM[route.slug ?? ""] : undefined;
  if (B) {
    const data = !route.slug ? [hubSchema("en")] : route.tour ? [tourSchema("en", route.tour)] : localSchemas("en", route.slug);
    return <>{data.map((d, i) => <JsonLd key={i} data={d} />)}<B slots={B_HOTRAM_SLOTS[route.slug ?? ""]?.()} /><Script id="b-hero-guard" strategy="afterInteractive">{B_HERO_GUARD}</Script></>;
  }
  if(route.locale==="ru" || (route.slug && !route.tour)) return <LocalPage locale={route.locale} slug={route.slug}/>;
  return route.tour
    ? <TourPage locale={route.locale} slug={route.tour.slug} />
    : <Hub locale={route.locale} />;
}

function Reading({ru}:{ru:boolean}){
 return <section id="guides" className={styles.reading}>
 <h2>{ru?"Путеводитель по Хо Траму":"Plan your time in Ho Tram"}</h2>
 <div>{guides.map(g=><a key={g.slug} href={internalHref(ru?"ru":"en",g.slug)}>{g[ru?"ru":"en"].title}<span aria-hidden>→</span></a>)}</div>
 </section>
}

// Structured data of a Ho Tram guide or Russian tour page, shared with the design B page.
function localSchemas(locale:HotramLocale,slug?:string){
 const ru=locale==="ru";
 const {guide,tour,image,title,intro}=editorial(locale,slug);
 const url=publicUrl(locale,slug);
 const out:unknown[]=[{"@context":"https://schema.org","@type":guide?"Article":tour?"TouristTrip":"TouristDestination",name:title,url,description:intro,image:locale==="en"?sdImages(slug)[0]:image.src,
 ...(guide?{headline:title,inLanguage:locale,dateModified:LAST_REVIEWED,author:{"@type":"Organization",name:"GoVietStay",url:MAIN_SITE}}:{})}];
 if(slug)out.push({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:ru?"Хо Трам":"Ho Tram",item:publicUrl(locale)},{"@type":"ListItem",position:2,name:title,item:url}]});
 return out;
}

function LocalPage({locale,slug}:{locale:HotramLocale;slug?:string}){
 const ru=locale==="ru";
 const {guide,tour,copy,detail,image,title,intro}=editorial(locale,slug);
 const home=internalHref(locale);
 const url=publicUrl(locale,slug);
 const message=ru?"Здравствуйте! Хочу уточнить детали поездки. "+title:"Hello, I am planning a trip to Ho Tram. "+title;
 const related=guide && tours[guide.tour];
 const nextGuide:Record<string,string>={
  "long-stay":"where-to-live","where-to-live":"cost-of-living","cost-of-living":"getting-here",
  "getting-here":"where-to-live","weather-and-sea":"local-life","local-life":"weather-and-sea",
  "destination-comparison":"long-stay","golf-and-resort-planning":"getting-here"
 };
 const next=guides.find(g=>g.slug===nextGuide[slug??""]);
 const source=slug==="weather-and-sea" ? ["RNLI","https://rnli.org/water-safety/beach-safety/flags-and-signs"] : slug==="golf-and-resort-planning"?["The Bluffs","https://thebluffshotram.com/rates/"]:null;
 return <main className={styles.page} lang={locale}>
 {localSchemas(locale,slug).map((d,i)=><JsonLd key={i} data={d}/>)}
 <header className={styles.header}><a className={styles.brand} href={home}><Image width={100} height={100} src="/hotram-logo.webp" alt="GoVietStay" className={styles.brandLogo}/></a>
 <LanguageLinks slug={slug}/></header>
 <section className={styles.cover}>
 <div><a className={styles.eyebrow} href={home}>{ru?"Хо Трам":"Ho Tram"} · {detail?detail[1]:ru?"Вьетнам":"Vietnam"}</a>
 <h1>{title}</h1><p className={styles.lead}>{intro}</p>
 <a className={styles.primary} href={tour?"#prices":guide?"#read":"#trips"}>{tour?"Цены для вашей группы":guide?(ru?"Читать дальше":"Read the guide"):"Выбрать экскурсию"} ↓</a>
 </div><div className={styles.coast}><Image fill priority sizes="(max-width: 800px) 100vw, 46vw" src={image.src} alt={ru?(detail?.[0]??"Побережье Хо Трама"):image.alt} className={styles.heroImage}/></div>
 </section>
 {!slug && <><section className={styles.story}><h2>Где находится Хочам?</h2>
 <p>Хочам, Хо Трам и Hồ Tràm — названия одного места. На карте ищите Hồ Tràm. Из центра Хошимина на машине обычно закладывают два-три часа. Для первого знакомства удобно провести здесь две ночи. Одно утро посвятите порту, а второй день оставьте для леса и источников.</p>
 <p>Если вы выбираете место на всю зиму, начните с поездки к рынку и прогулки по жилым улицам. Основатель GoVietStay Дэвид Тран жил в этом районе и работал на гольф-поле The Bluffs. Мы поможем сверить ваши планы с расстояниями и сезоном.</p></section>
 <Reading ru/>
 <section id="trips" className={styles.reading}><h2>Индивидуальные экскурсии</h2><div>{tours.map(t=><a key={t.slug} href={internalHref(locale,t.slug)}><div>{russianTours[t.slug][0]}<small>{russianTours[t.slug][1]}</small></div> →</a>)}</div></section></>}
 {guide && copy && related && <article id="read" className={styles.story}>
 <small>GoVietStay · {ru?"21 декабря 2026":"21 December 2026"}</small>
 {copy.sections.map(([heading,body],i)=><section key={heading}><h2>{heading}</h2><p>{body}</p>
 {i===0 && slug==="cost-of-living" && <Budget ru={ru}/>}</section>)}
 {source && <p>{ru?"Подробнее":"Further information"} · <a href={source[1]}>{source[0]}</a></p>}
 <aside>{ru?"Дальше по теме":"Continue planning"}
 {next && <a href={internalHref(locale,next.slug)}>{next[ru?"ru":"en"].title} →</a>}
 {slug==="golf-and-resort-planning" || slug==="getting-here" ?
 <a href={whatsappUrl(message)}>{slug==="getting-here"?(ru?"Уточнить стоимость трансфера":"Request a transfer quote"):(ru?"Обсудить поездку на гольф":"Plan a golf trip")} →</a>
 : <a href={internalHref(locale,related.slug)}>{ru?russianTours[related.slug][0]:related.name} →</a>}</aside>
 </article>}
 {tour && detail && <article className={styles.story}>
 <h2>Как проходит поездка</h2><p>{detail[3]}</p><p>{detail[4]}</p>
 <h2 id="prices">Стоимость на человека</h2>
 <p>При выезде из отеля в районе Хо Трама. Суммы указаны во вьетнамских донгах.</p>
 {tour.pilotPricing?.map(row=><div className={styles.rate} key={row.guests}><span>{row.guests.split(" ")[0]} чел.</span><strong>{row.perPersonVnd.toLocaleString("ru-RU")} VND</strong></div>)}
 <p>{detail[5]}</p><p>В цену входит сопровождение на английском языке. Возможность проведения экскурсии на русском языке и возможную доплату уточним на вашу дату до оплаты. Время указано ориентировочно.</p>
 <aside>Укажите дату, отель, число гостей и желаемый язык экскурсии.
 <a href={whatsappUrl(message)}>Уточнить свободные даты в WhatsApp →</a>
 <a href={TELEGRAM_URL}>Написать в Telegram →</a></aside>
 <p><a href={home+"#trips"}>Все экскурсии →</a></p></article>}
 {slug && <Reading ru={ru}/>}
 <footer className={styles.footer}><div><a href={home}>{ru?"Хо Трам":"Ho Tram"}</a><a href={MAIN_SITE+"/social"}>GoVietStay</a></div><div><a href={TELEGRAM_URL}>Telegram</a><a href={whatsappUrl(message)}>WhatsApp</a></div></footer>
 <ContactFloat message={message}/></main>
}
