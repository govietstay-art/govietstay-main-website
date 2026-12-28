import "../../../components/b/BShared.css";
import MealPlanner from "./MealPlanner";
import type { IndiaSeoGuide } from "../../../lib/indiaSeoGuides";
import styles from "./IndiaSeoGuidePage.module.css";

const nextSteps: Record<string, [string, string, string, string]> = {
  "vietnam-trip-from-india": [
    "day-hoian",
    "Covered bridge in Hoi An",
    "areas",
    "Choose your base",
  ],
  "danang-tour-from-india": [
    "pc-5",
    "Imperial City in Hue",
    "central",
    "Compare day trips from Da Nang",
  ],
  "danang-itinerary-4-days": [
    "hero",
    "Hoi An at dusk",
    "cars",
    "Plan a day with a driver",
  ],
  "vietnam-visa-for-indians": [
    "s-airport",
    "Travellers at the airport",
    "services",
    "Plan local services after visa approval",
  ],
  "danang-indian-food": [
    "s-food",
    "Travellers sharing a meal in Vietnam",
    "guides",
    "Check meal requests before booking",
  ],
  "danang-honeymoon": [
    "hero",
    "Lanterns along the river in Hoi An",
    "central",
    "Find an evening in Hoi An",
  ],
  "ba-na-hills-golden-bridge": [
    "pc-2",
    "Visitors on the Golden Bridge",
    "tickets",
    "Check gate tickets separately",
  ],
  "hoi-an-basket-boat": [
    "pc-4",
    "Guests in a basket boat",
    "central",
    "Compare basket boat timings",
  ],
  "cham-island-tour": [
    "x-cham",
    "Rocky shoreline at Cham Island",
    "central",
    "Check the speedboat itinerary",
  ],
  "danang-airport-transfer": [
    "s-airport",
    "Group meeting at the airport",
    "cars",
    "Compare vehicle sizes",
  ],
};
export default function IndiaSeoGuidePage({
  guide,
  related,
}: {
  guide: IndiaSeoGuide;
  related: IndiaSeoGuide[];
}) {
  const [image, alt, section, label] = nextSteps[guide.slug];
  const WA =
    "https://wa.me/84937762607?text=" +
    encodeURIComponent(
      `Hello from /in/${guide.slug}. I am travelling from India. Dates … Adults … Children and ages … Hotel … Meal or mobility needs … Please confirm availability and quote the full group cost.`,
    );
  const canonical = `https://www.govietstay.com/in/${guide.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    datePublished: "2026-08-26",
    dateModified: guide.updated,
    inLanguage: "en-IN",
    mainEntityOfPage: canonical,
    author: {
      "@type": "Organization",
      name: "GoVietStay",
      url: "https://www.govietstay.com/in",
    },
    publisher: {
      "@type": "Organization",
      name: "GoVietStay",
      logo: {
        "@type": "ImageObject",
        url: "https://www.govietstay.com/logo.png",
      },
    },
    about: guide.keywords,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "GoVietStay",
        item: "https://www.govietstay.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "India Travel Hub",
        item: "https://www.govietstay.com/in",
      },
      { "@type": "ListItem", position: 3, name: guide.h1, item: canonical },
    ],
  };

  const faqs =
    guide.slug === "vietnam-visa-for-indians"
      ? [
          {
            q: "Does the Phu Quoc visa exemption cover a visit to mainland Vietnam on an Indian passport?",
            a: "No. An island-only exemption does not cover a stay in Ho Chi Minh City, Da Nang or Hanoi. If you plan to visit the mainland, check which visa or separate exemption you need before travelling. For a connecting flight, ask your airline whether you must clear immigration or collect and recheck bags. Confirm your full route and entry point with Vietnam Immigration using the official links on this page.",
          },
          ...guide.faqs,
        ]
      : guide.faqs;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className={`gvsb ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="w top">
        <a href="/in" className="brand">
          <img
            src="/b/img/logo.webp"
            alt=""
            width="44"
            height="44"
            fetchPriority="low"
          />
          <span>
            GoVietStay<small>India travel hub</small>
          </span>
        </a>
        <nav aria-label="Main">
          <a href="/in">India Home</a>
          <a href="/in/danang-tour-from-india">Da Nang</a>
          <a href="/in#tours">Tours</a>
          <a href="/in/danang-indian-food">Food</a>
          <a href="/in/vietnam-visa-for-indians">Visa guide</a>
        </nav>
        <div className="rt">
          <a
            className="hdr-wa"
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </header>
      <nav className="crumbs wrap" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">›</span>
        <a href="/in">India Travel Hub</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{guide.h1.split(":")[0]}</span>
      </nav>
      <main>
        <div className="wrap">
          <header className="pagehead" style={{ paddingInline: 0 }}>
            <p className="eyebrow">{guide.eyebrow}</p>
            <h1>{guide.h1}</h1>
            <p className="answer">{guide.summary}</p>
            <div className={styles.chips}>
              {guide.quick.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <p className="caption" style={{ marginTop: "var(--s4)" }}>
              Updated {guide.updated} · GoVietStay local team, Da Nang
            </p>
            <div className={styles.actions}>
              {guide.slug === "danang-indian-food" && (
                <a className="go" href="#restaurants">
                  Find restaurants by destination →
                </a>
              )}
              <a
                className="go"
                href={
                  guide.slug === "danang-indian-food"
                    ? "#meal-request"
                    : "/in#" + section
                }
              >
                {label} →
              </a>
            </div>
          </header>
        </div>
        <div className={`wrap ${styles.photo}`}>
          <img
            src={"/b/img/" + image + ".webp"}
            alt={alt}
            fetchPriority="high"
          />
        </div>
        <div className={`wrap withaside ${styles.layout}`}>
          <article>
            <p className={styles.intro}>{guide.description}</p>
            {guide.slug !== "danang-indian-food" && (
              <div className={styles.editorNote}>
                <b>Local planning note:</b> prices, operating times,
                weather-sensitive tours and visa conditions can change. Confirm
                the current condition before making a non-refundable booking.
              </div>
            )}

            {guide.slug === "danang-indian-food" && <MealPlanner />}
            {guide.sections.map((section, i) => (
              <section key={section.title} className={styles.part}>
                <h2 className="title">
                  <span className={styles.number}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {section.title.replace(/^\d+\.\s*/, "")}
                </h2>
                {section.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}

            {guide.officialLinks && guide.officialLinks.length > 0 && (
              <section className={styles.official}>
                <p className="eyebrow">OFFICIAL LINKS</p>
                <h2 className="title">
                  Use primary sources for changing rules.
                </h2>
                <div>
                  {guide.officialLinks.map((link) => (
                    <a
                      href={link.href}
                      key={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </section>
            )}

            <section className={`${styles.section} ${styles.check}`}>
              <p className="eyebrow">SAVE THIS CHECKLIST</p>
              <h2 className="title">Before you confirm the trip</h2>
              <div>
                {guide.checklist.map((item) => (
                  <span key={item}>✓ {item}</span>
                ))}
              </div>
            </section>

            <section className={styles.section}>
              <p className="eyebrow">FAQ</p>
              <h2 className="title">Questions Indian travellers ask</h2>
              <div className={styles.faqs}>
                {faqs.map((faq) => (
                  <details key={faq.q}>
                    <summary>
                      {faq.q}
                      <span>＋</span>
                    </summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          <aside className={`aside ${styles.sticky}`}>
            <p className="eyebrow">LOCAL DA NANG SUPPORT</p>
            {guide.slug === "danang-indian-food" ? (
              <>
                <h3>Plan a meal</h3>
                <a className={styles.action} href="#restaurants">
                  Restaurants & maps
                </a>
                <a className={styles.action} href="#phrases">
                  Vietnamese phrases
                </a>
                <a className={styles.whatsapp} href="#meal-request">
                  Build a meal request
                </a>
              </>
            ) : (
              <>
                <h3>Send four details.</h3>
                <ul>
                  <li>Travel dates</li>
                  <li>Adults + children</li>
                  <li>Hotel</li>
                  <li>Food needs if important</li>
                </ul>
                <a
                  className={styles.whatsapp}
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask on WhatsApp
                </a>
              </>
            )}
            <a className={styles.internal} href={guide.primaryHref}>
              {guide.primaryLabel} →
            </a>
            <p className={styles.small}>
              Guide language and exact inclusions are confirmed by product
              before booking.
            </p>
          </aside>
        </div>

        <section className={styles.related}>
          <div className={styles.relatedHead}>
            <p className="eyebrow">NEXT DECISION</p>
            <h2 className="title">
              Continue planning your India → Da Nang trip
            </h2>
          </div>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <a key={item.slug} href={`/in/${item.slug}`}>
                <small>INDIA TRAVEL GUIDE</small>
                <strong>{item.h1}</strong>
                <span>Read next →</span>
              </a>
            ))}
            <a className={styles.featured} href="/in">
              <small>GOVIETSTAY INDIA HUB</small>
              <strong>See all 10 India travel guides</strong>
              <span>Open hub →</span>
            </a>
          </div>
        </section>

        <section className={styles.final}>
          <p>GOVIETSTAY · DA NANG LOCAL TEAM</p>
          <h2 className="title">What would work for your group?</h2>
          <a href={WA} target="_blank" rel="noopener noreferrer">
            WhatsApp GoVietStay
          </a>
        </section>
      </main>
      <footer className={styles.footer}>
        <a href="/in">India Travel Hub</a>
        <a href="/">GoVietStay Main</a>
        <span>Da Nang · Hoi An · Hue · Phu Quoc</span>
        <span>Updated {guide.updated}</span>
      </footer>
    </div>
  );
}
