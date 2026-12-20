import Image from "next/image";
import Link from "next/link";
import ExperienceFinder from "../../../components/market-hub/ExperienceFinder";
import { FounderBlock, HelpTopics, PhotoStrip, SupportTimeline } from "../../../components/market-hub/HubBlocks";
import s from "../../../components/market-hub/MarketHub.module.css";
import { buildWhatsappInquiryUrl } from "../../../lib/seo/whatsappInquiry";
import {
  formatEurHint,
  formatVnd,
  germanDepositRule,
  germanFx,
  germanGuideRule,
  germanPriceDisclaimer,
  germanPriceIntro,
} from "../../../lib/germanMarketConfig";
import { germanGalleryAlt, germanGalleryPool, germanHubVisuals, getGermanVisual } from "../../../lib/germanVisuals";
import {
  germanChildPaths,
  germanCompare,
  germanDestinations,
  germanDirectory,
  germanFinderCopy,
  germanFinderFormats,
  germanFinderItems,
  germanFormats,
  germanFounder,
  germanGoogleMaps,
  germanHubWhatsapp,
  germanOfficialSources,
  germanQuickAnswers,
  germanRegions,
  germanSocialUrl,
  germanSourcesNote,
  germanSupport,
  getGermanExtras,
  getGermanPrices,
} from "../../../lib/markets/germany/hub";
import GermanBooking from "./GermanBooking";
import GermanSupport from "./GermanSupport";
import g from "./GermanHub.module.css";

export type GermanFact = { label: string; value: string };
export type GermanSection = {
  kicker?: string;
  title: string;
  body?: string;
  bullets?: string[];
  note?: string;
};
export type GermanFaq = { q: string; a: string };
export type GermanRelated = { href: string; title: string; text: string };

export type GermanLandingConfig = {
  canonicalPath: string;
  eyebrow: string;
  title: string;
  lead: string;
  chips: string[];
  facts: GermanFact[];
  sections: GermanSection[];
  faqs: GermanFaq[];
  related: GermanRelated[];
  updated?: string;
  ctaKicker?: string;
  ctaTitle?: string;
  ctaText?: string;
  whatsappText?: string;
};

const SITE = "https://www.govietstay.com";
const OFFICIAL_LOGO = "/brand/govietstay-official-logo.jpg";
const DEFAULT_WHATSAPP_TEXT =
  "Hallo GoVietStay! Ich plane eine Reise nach Vietnam. Reisedaten: ____. Hotel: ____. Gäste: ____. Bitte helfen Sie mir bei einer privaten Reiseroute.";

/** Registry path of a page ("" is the /de hub). */
const toPath = (canonicalPath: string) => canonicalPath.replace(/^\/de\/?/, "");

const deDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });

/**
 * One renderer for all 13 indexed German URLs, built on the shared Market Hub 2027
 * design system (components/market-hub/*).
 *
 * SEO FREEZE: every indexed string arrives through `config` and is rendered unchanged —
 * H1, H2, section text, bullets, FAQ question and answer, related links, CTA, the prefilled
 * WhatsApp link and all three JSON-LD blocks. Everything else on the page is an addition
 * that comes from lib/markets/germany/hub.ts.
 */
export default function GermanLanding({ config }: { config: GermanLandingConfig }) {
  const canonical = `${SITE}${config.canonicalPath}`;
  const whatsapp = buildWhatsappInquiryUrl(config.whatsappText || DEFAULT_WHATSAPP_TEXT);
  const path = toPath(config.canonicalPath);
  const isHub = path === "";
  const extras = getGermanExtras(path);
  const visual = getGermanVisual(path);
  const prices = getGermanPrices(path);
  const bookable = prices.filter((p) => p.bookingCode);

  /* ---- JSON-LD: unchanged from the indexed version ---- */
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: config.title,
    description: config.lead,
    mainEntityOfPage: canonical,
    inLanguage: "de-DE",
    author: { "@type": "Organization", name: "GoVietStay", url: SITE },
    publisher: {
      "@type": "Organization",
      name: "GoVietStay",
      url: SITE,
      logo: { "@type": "ImageObject", url: `${SITE}${OFFICIAL_LOGO}` },
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "GoVietStay", item: SITE },
      { "@type": "ListItem", position: 2, name: "Vietnam auf Deutsch", item: `${SITE}/de` },
      { "@type": "ListItem", position: 3, name: config.title, item: canonical },
    ],
  };

  /* ---- Gallery: never repeats a photo that is already on this page ---- */
  const relatedPaths = config.related.map((r) => toPath(r.href)).filter((p) => p === "" || germanChildPaths.includes(p));
  const used = new Set<string>([visual.hero, ...relatedPaths.map((p) => getGermanVisual(p).hero)]);
  const gallery = germanGalleryPool[visual.area].filter((src) => !used.has(src)).slice(0, 3);

  return (
    <main className={`${s.page} ${g.de}`} lang="de-DE">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <a className={s.skip} href="#reiseinfo">
        Direkt zu den Reiseinformationen
      </a>

      <div className={s.top}>
        <b>GOVIETSTAY · TRUSTED LOCAL SUPPORT · REISEINFORMATIONEN AUF DEUTSCH</b>
      </div>

      <header className={s.nav}>
        <div className={`${s.wrap} ${s.navInner}`}>
          {/* no aria-label: the visible brand text is the accessible name (axe label-content-name-mismatch) */}
          <Link className={s.brand} href="/de">
            <Image src={OFFICIAL_LOGO} alt="GoVietStay offizielles Logo" width={40} height={40} priority />
            <span>
              <b>GoVietStay</b>
              <small>Trusted Local Support</small>
            </span>
          </Link>
          <nav className={s.navLinks} aria-label="Deutsche Reiseguides">
            <Link href="/de/zentralvietnam-private-touren">Zentralvietnam</Link>
            <Link href="/de/phu-quoc">Phú Quốc</Link>
            <Link href="/de/zentralvietnam-reiseplan">Reiseplan</Link>
          </nav>
          <a className={s.navCta} href={whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </header>

      {/* ---- Hero ---- */}
      <section className={isHub ? s.hero : s.lpHero} aria-labelledby="de-title">
        <div className={`${s.wrap} ${s.heroGrid}`}>
          <div className={s.heroCopy}>
            {!isHub && (
              <nav className={s.crumbs} aria-label="Pfad">
                <Link href="/de">Vietnam auf Deutsch</Link>
                <span aria-hidden="true">›</span>
                <span>{extras.navTitle}</span>
              </nav>
            )}
            <p className={s.pill}>{config.eyebrow}</p>
            <h1 id="de-title" className={isHub ? s.h1 : s.h1Lp}>
              {config.title}
            </h1>
            <p className={s.heroLead}>{config.lead}</p>
            <ul className={s.assure}>
              {config.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
            <div className={s.heroActions}>
              <a className={s.btnWa} href={whatsapp} target="_blank" rel="noopener noreferrer">
                Frage auf Deutsch stellen
              </a>
              <a className={s.btnGhost} href="#reiseinfo">
                Reiseinfos lesen
              </a>
            </div>
            <p className={g.microcopy}>Erst informieren, dann entscheiden: Diese Seite erklärt die Reiseplanung ohne Buchungsdruck.</p>
            <p className={s.heroAside}>
              <Link href="/de">Alle deutschen Guides</Link>
            </p>
          </div>

          <div className={s.lpVisual}>
            <figure className={s.heroFigure}>
              <Image src={visual.hero} alt={visual.alt} width={1200} height={900} priority sizes="(max-width: 900px) 100vw, 600px" />
              <figcaption>{visual.caption}</figcaption>
            </figure>
            <aside className={s.point} aria-label="Schnellüberblick">
              <small>SCHNELLÜBERBLICK</small>
              <dl>
                {config.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* ---- Hub only: short answers + destination chooser ---- */}
      {isHub && (
        <>
          <HelpTopics
            id="kurzantworten"
            eyebrow="VOR DER BUCHUNG"
            title="Kurze Antworten auf die Fragen, die uns am häufigsten erreichen"
            intro="Das Wichtigste in zwei bis drei Sätzen. Jede Karte führt auf die Seite, die das Thema ausführlich behandelt."
            topics={germanQuickAnswers}
          />

          <section className={s.section} id="wohin" aria-labelledby="wohin-title">
            <div className={s.wrap}>
              <div className={g.sectionHead}>
                <p className={s.eyebrow}>WOHIN ZUERST</p>
                <h2 id="wohin-title" className={s.h2}>
                  Drei Reiseideen mit ganz unterschiedlichem Charakter
                </h2>
                <span>
                  Zentralvietnam und Phú Quốc haben eigene Jahreszeiten und ein eigenes Tempo. Entscheiden Sie zuerst, wie viele
                  Nächte Sie an welchem Ort verbringen möchten — danach ordnen sich Hotel, Ausflüge und Transferzeiten fast von selbst.
                </span>
              </div>
              <div className={g.destGrid}>
                {germanDestinations.map((d) => {
                  const img =
                    d.key === "zentral"
                      ? germanHubVisuals.destinations.zentral
                      : d.key === "hoianhue"
                        ? germanHubVisuals.destinations.hoianHue
                        : germanHubVisuals.destinations.phuquoc;
                  return (
                    <a className={g.dest} href={d.href} key={d.key}>
                      <Image src={img.src} alt={img.alt} width={640} height={480} loading="lazy" sizes="(max-width: 760px) 100vw, 380px" />
                      <div>
                        <small>{d.season}</small>
                        <h3>{d.title}</h3>
                        <p>{d.text}</p>
                        <b>{d.cta} →</b>
                      </div>
                    </a>
                  );
                })}
              </div>
              <CompareTable t={germanCompare} />
            </div>
          </section>
        </>
      )}

      {/* ---- Indexed content (frozen) plus the new, additive blocks ---- */}
      <section className={g.content} id="reiseinfo">
        <div className={`${s.wrap} ${s.lpLayout}`}>
          <article className={s.lpArticle}>
            <div className={g.updatedLine}>Aktualisiert: {config.updated || "September 2026"} · GoVietStay Vietnam</div>

            {!isHub && gallery.length > 0 && (
              <div className={s.lpGallery}>
                {gallery.map((src, i) => (
                  <figure key={src}>
                    <Image
                      src={src}
                      alt={germanGalleryAlt[src] ?? "Foto von GoVietStay aus Vietnam"}
                      width={600}
                      height={450}
                      loading="lazy"
                      sizes="(max-width: 900px) 78vw, 340px"
                    />
                    {i === 0 ? <figcaption>Fotos: GoVietStay</figcaption> : null}
                  </figure>
                ))}
              </div>
            )}

            {config.sections.map((section, i) => (
              <section className={s.story} key={`${section.title}-${i}`}>
                {section.kicker && <p className={s.eyebrow}>{section.kicker}</p>}
                <h2>{section.title}</h2>
                {section.body && <p>{section.body}</p>}
                {section.bullets && (
                  <ul className={s.ticks}>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.note && <div className={s.wiifm}>{section.note}</div>}
              </section>
            ))}

            {/* Addition: advice from the team on the ground, unique per URL */}
            <section className={g.tip} aria-labelledby="tipp-title">
              <p className={s.eyebrowLight}>RAT DES TEAMS VOR ORT</p>
              <h2 id="tipp-title">Was wir in der Praxis empfehlen</h2>
              <p>{extras.tip}</p>
              <h3>{extras.askTitle}</h3>
              <ul>
                {extras.prepare.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={g.updated}>
                Diese Seite betreut das GoVietStay-Team in Đà Nẵng. Zuletzt aktualisiert: {config.updated || "September 2026"}.
              </p>
            </section>

            {/* Addition: verified rates from the existing price sources */}
            {prices.length > 0 && (
              <section className={s.priceCard} id="preise" aria-labelledby="preise-title">
                <small>GEPRÜFTE TARIFE</small>
                <h2 id="preise-title" className={g.priceHeading}>
                  Was eine Standardtour kostet
                </h2>
                <p>{germanPriceIntro}</p>
                <div className={g.priceList}>
                  {prices.map((p) => (
                    <div className={g.priceRow} key={p.key}>
                      <b>{p.label}</b>
                      <div className={g.amounts}>
                        <strong>{formatVnd(p.adultVnd)}</strong>
                        <span>Erwachsene · {formatEurHint(p.adultVnd)}</span>
                        <strong>{formatVnd(p.childVnd)}</strong>
                        <span>Kinder · {formatEurHint(p.childVnd)}</span>
                      </div>
                      <em>{p.note}</em>
                    </div>
                  ))}
                </div>
                <p className={g.priceMeta}>{germanGuideRule}</p>
                <p className={g.priceMeta}>{germanPriceDisclaimer}</p>
                <p className={g.priceMeta}>
                  {germanFx.label} Der hinterlegte Kurs wurde zuletzt am {deDate(germanFx.checkedOn)} geprüft.
                </p>
                {bookable.length === 0 && (
                  <a className={s.btnWa} href={whatsapp} target="_blank" rel="noopener noreferrer">
                    Termin und Preis anfragen
                  </a>
                )}
              </section>
            )}

            {/* Addition: booking request through the existing Phú Quốc flow (no new backend) */}
            {extras.booking && bookable.length > 0 && (
              <>
                <GermanBooking tours={bookable} quoteUrl={whatsapp} />
                <p className={g.priceMeta}>{germanDepositRule}</p>
              </>
            )}

            {/* Addition: official sources instead of unverified figures */}
            {extras.sources && <Sources />}

            <section className={s.story}>
              <p className={s.eyebrow}>WEITER PLANEN</p>
              <h2>Passende Reiseguides</h2>
              <div className={`${s.relatedGrid} ${isHub ? g.relatedHub : ""}`}>
                {config.related.map((item) => {
                  const p = toPath(item.href);
                  // On the hub these same pages are already shown with their photo in the finder,
                  // so the cards stay text-only there: one photo is never shown twice on one page.
                  const v = !isHub && (p === "" || germanChildPaths.includes(p)) ? getGermanVisual(p) : null;
                  return (
                    <Link href={item.href} key={item.href}>
                      {v && <Image src={v.hero} alt={v.alt} width={600} height={400} loading="lazy" sizes="(max-width: 900px) 45vw, 260px" />}
                      <div>
                        <small>GUIDE</small>
                        <b>{item.title}</b>
                        <span>{item.text}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            <section className={`${s.faqBlock} ${g.faqMarker}`}>
              <p className={s.eyebrow}>FAQ</p>
              <h2>Häufige Fragen</h2>
              {config.faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </section>

            <section className={s.note}>
              <p className={s.eyebrow}>{config.ctaKicker || "Erst wenn der Plan passt"}</p>
              <h2>{config.ctaTitle || "Möchten Sie die Route privat und flexibel umsetzen?"}</h2>
              <p>
                {config.ctaText ||
                  "Senden Sie uns Reisedaten, Hotel und Gästezahl. GoVietStay hilft Ihnen zuerst bei der sinnvollen Planung und organisiert anschließend auf Wunsch eine private Route mit flexiblem Ablauf."}
              </p>
              <div className={g.badge}>PRIVATE REISE · FLEXIBLER ABLAUF · LOKALE UNTERSTÜTZUNG</div>
              <p>
                <a className={s.btnWa} href={whatsapp} target="_blank" rel="noopener noreferrer">
                  GoVietStay auf WhatsApp
                </a>
              </p>
            </section>
          </article>

          <aside className={s.lpAside}>
            <div className={s.stickyCard}>
              <small>LOKALE UNTERSTÜTZUNG</small>
              <h3>Flug und Hotel stehen schon?</h3>
              <p>Schicken Sie uns Datum, Hotel und wer mitkommt. Wir sagen Ihnen ehrlich, was an Ihrem Reisetag realistisch ist.</p>
              <a className={s.btnWa} href={whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp auf Deutsch
              </a>
              <dl className={g.essentials}>
                {extras.essentials.map((e) => (
                  <div key={e.label}>
                    <dt>{e.label}</dt>
                    <dd>{e.value}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/de">Alle deutschen Guides →</Link>
              <a href={germanSocialUrl}>Offizielle Kanäle prüfen →</a>
              <a href={germanGoogleMaps} target="_blank" rel="noopener noreferrer">
                Bewertungen bei Google Maps →
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* ---- Hub only: finder, formats, support, founder, photos, directory, CTA ---- */}
      {isHub && (
        <>
          <ExperienceFinder id="auswahl" items={germanFinderItems} regions={germanRegions} formats={germanFinderFormats} copy={germanFinderCopy} />

          <section className={s.sectionIvory} aria-label="Standardtour oder privates Programm">
            <div className={s.wrap}>
              <CompareTable t={germanFormats} />
              <p className={g.priceMeta}>{germanDepositRule}</p>
            </div>
          </section>

          <div className={g.supportScope}>
            <SupportTimeline
              id="hilfe"
              eyebrow="HILFE ZUERST, VERKAUF DANACH"
              title={germanSupport.title}
              moments={germanSupport.moments}
              image={germanHubVisuals.support}
            />
          </div>

          <FounderBlock id="ueber-uns" story={germanFounder} />

          <PhotoStrip
            id="fotos"
            eyebrow="ECHTE AUFNAHMEN"
            title="Keine Stockfotos, keine erfundenen Reisen"
            note="Alle Bilder auf diesen Seiten stammen aus dem eigenen Archiv von GoVietStay. Wir zeigen Orte und Abläufe statt gestellter Werbemotive — und keine Gästefotos ohne dokumentierte Zustimmung."
            photos={germanHubVisuals.strip}
            link={{ href: germanGoogleMaps, label: "Bewertungen bei Google Maps", external: true }}
          />

          <section className={s.section} aria-labelledby="alle-title">
            <div className={s.wrap}>
              <div className={g.sectionHead}>
                <p className={s.eyebrow}>ALLE DEUTSCHEN SEITEN</p>
                <h2 id="alle-title" className={s.h2}>
                  Die komplette deutsche Übersicht
                </h2>
              </div>
              <div className={g.directory}>
                {germanDirectory.map((group) => (
                  <div key={group.title}>
                    <h3>{group.title}</h3>
                    {group.paths.map((p) => (
                      <a href={`/de/${p}`} key={p}>
                        {getGermanExtras(p).navTitle}
                        <span>→</span>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
              <p className={s.inlineLinks}>
                <a href={germanSocialUrl}>Offizielle Kanäle, echte Gäste und Zahlungsprüfung →</a>
              </p>
            </div>
          </section>

          <section className={s.section} aria-label="Kontakt">
            <div className={s.wrap}>
              <div className={g.final}>
                <Image
                  src={germanHubVisuals.final.src}
                  alt={germanHubVisuals.final.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  sizes="(max-width: 760px) 100vw, 540px"
                />
                <div>
                  <p className={g.kicker}>SCHON GEBUCHT? DANN FANGEN WIR HIER AN.</p>
                  <h2>Schicken Sie uns Datum und Hotelnamen — den Rest klären wir gemeinsam.</h2>
                  <a className={s.btnWa} href={germanHubWhatsapp} target="_blank" rel="noopener noreferrer">
                    GoVietStay auf WhatsApp
                  </a>
                  <p className={g.after}>Schreiben Sie uns gern auf Deutsch. Wenn etwas nicht geht, sagen wir Ihnen das auch.</p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <footer className={s.sectionIvory} aria-label="Fußzeile">
        <div className={`${s.wrap} ${g.footer}`}>
          <Image src={OFFICIAL_LOGO} alt="GoVietStay" width={110} height={52} loading="lazy" />
          <div>
            <strong>GoVietStay · Trusted Local Support</strong>
            <span>Đà Nẵng · Hội An · Huế · Phú Quốc</span>
          </div>
          <p className={s.inlineLinks}>
            <Link href="/de">Deutsch</Link>
            <Link href="/travel">English</Link>
            <a href={SITE}>GoVietStay.com</a>
          </p>
        </div>
      </footer>

      <GermanSupport whatsappUrl={whatsapp} />
    </main>
  );
}

function CompareTable({
  t,
}: {
  t: { title: string; caption: string; head: readonly string[]; rows: readonly (readonly string[])[]; link: { href: string; label: string } };
}) {
  return (
    <div className={g.tableWrap}>
      <h3>{t.title}</h3>
      <div className={g.scroll}>
        <table className={g.table}>
          <caption>{t.caption}</caption>
          <thead>
            <tr>
              {t.head.map((h, i) => (
                <th key={i} scope="col">
                  {h || "Kriterium"}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r[0]}>
                <th scope="row">{r[0]}</th>
                {r.slice(1).map((cell, i) => (
                  <td key={i}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={g.tableLink}>
        <a href={t.link.href}>{t.link.label}</a>
      </p>
    </div>
  );
}

function Sources() {
  return (
    <section className={s.officialCard} id="quellen" aria-labelledby="quellen-title">
      <p className={s.eyebrow}>OFFIZIELLE QUELLEN</p>
      <h2 id="quellen-title">Einreise und Sicherheit: bitte direkt an der Quelle prüfen</h2>
      <p>{germanSourcesNote}</p>
      <ul className={g.sources}>
        {germanOfficialSources.map((src) => (
          <li key={src.href}>
            <small>{src.audience}</small>
            <a href={src.href} target="_blank" rel="noopener noreferrer">
              {src.label} ↗
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
