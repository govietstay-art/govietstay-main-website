import type { Metadata } from "next";
import {
  CHANNELS,
  SOCIAL_COPY,
  SOCIAL_PATHS,
  SOCIAL_PROFILE_URLS,
  type ChannelId,
  type SocialLocale,
} from "../../lib/socialHub";
import { SOCIAL_ICON_PATHS } from "../../lib/socialHubIcons";
import styles from "./SocialHub.module.css";

const BASE_URL = "https://www.govietstay.com";
const LOCALES = Object.keys(SOCIAL_PATHS) as SocialLocale[];

export function socialHubMetadata(locale: SocialLocale): Metadata {
  const copy = SOCIAL_COPY[locale];
  const url = `${BASE_URL}${SOCIAL_PATHS[locale]}`;
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[SOCIAL_COPY[l].htmlLang] = `${BASE_URL}${SOCIAL_PATHS[l]}`;
  languages["x-default"] = `${BASE_URL}${SOCIAL_PATHS.en}`;
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      siteName: "GoVietStay",
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [{ url: `${BASE_URL}/og/hoi-an-lanterns.jpg`, width: 1200, height: 630, alt: "GoVietStay" }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [`${BASE_URL}/og/hoi-an-lanterns.jpg`],
    },
    robots: { index: true, follow: true },
  };
}

function Icon({ name, size = 26 }: { name: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path d={SOCIAL_ICON_PATHS[name]} fill="currentColor" />
    </svg>
  );
}

function channelHref(id: ChannelId, locale: SocialLocale) {
  if (id === "whatsapp") {
    return `${CHANNELS.whatsapp.href}?text=${encodeURIComponent(SOCIAL_COPY[locale].whatsappText)}`;
  }
  return CHANNELS[id].href;
}

function BigTile({ id, locale }: { id: ChannelId; locale: SocialLocale }) {
  const ch = CHANNELS[id];
  const label = SOCIAL_COPY[locale].labels[id];
  return (
    <a
      className={styles.bigTile}
      href={channelHref(id, locale)}
      target="_blank"
      rel="noopener noreferrer"
      style={{ ["--brand" as string]: ch.color }}
      data-social-channel={id}
    >
      <span className={styles.bigIcon}>
        <Icon name={ch.icon} size={30} />
      </span>
      <span className={styles.tileText}>
        <strong>{label.name}</strong>
        <span className={styles.handle}>{ch.handle}</span>
        <span className={styles.desc}>{label.desc}</span>
      </span>
      <span className={styles.arrow} aria-hidden="true">↗</span>
    </a>
  );
}

export default function SocialHubPage({ locale }: { locale: SocialLocale }) {
  const copy = SOCIAL_COPY[locale];
  const lineFirst = copy.chatOrder[0] === "lineContact";
  const url = `${BASE_URL}${SOCIAL_PATHS[locale]}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#page`,
    url,
    name: copy.metaTitle,
    inLanguage: copy.htmlLang,
    isPartOf: { "@id": `${BASE_URL}/#website` },
    mainEntity: {
      "@type": ["Organization", "TravelAgency"],
      "@id": `${BASE_URL}/#organization`,
      name: "GoVietStay",
      url: BASE_URL,
      sameAs: SOCIAL_PROFILE_URLS,
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer service", telephone: "+84937762607", url: CHANNELS.whatsapp.href },
        { "@type": "ContactPoint", contactType: "customer service", url: CHANNELS.telegramBot.href },
        { "@type": "ContactPoint", contactType: "customer service", url: CHANNELS.lineContact.href },
      ],
    },
  };

  const chatPair = (
    <section className={styles.section} aria-labelledby="chat-title">
      <h2 id="chat-title" className={styles.h2}>{copy.chatTitle}</h2>
      <p className={styles.sectionLead}>{copy.chatLead}</p>
      <div className={styles.pair}>
        <BigTile id="whatsapp" locale={locale} />
        <BigTile id="telegramBot" locale={locale} />
      </div>
    </section>
  );

  const linePanel = (
    <section className={styles.linePanel} aria-labelledby="line-title">
      <div className={styles.lineHead}>
        <span className={styles.lineBadge}><Icon name="line" size={34} /></span>
        <div>
          <h2 id="line-title" className={styles.h2}>{copy.lineTitle}</h2>
          <p className={styles.sectionLead}>{copy.lineLead}</p>
        </div>
      </div>
      <div className={styles.pair}>
        <BigTile id="lineContact" locale={locale} />
        <BigTile id="lineCommunity" locale={locale} />
      </div>
    </section>
  );

  return (
    <main className={styles.page} lang={copy.htmlLang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className={styles.hero}>
        <nav className={styles.topbar} aria-label="Language">
          <a href={copy.homeHref} className={styles.brand}>
            <img src="/ar-assets/logo.webp" alt="GoVietStay" width={44} height={44} />
            <span>
              <b>GoVietStay</b>
              <small>TRUSTED LOCAL SUPPORT</small>
            </span>
          </a>
          <div className={styles.langs}>
            {LOCALES.map((l) => (
              <a
                key={l}
                href={SOCIAL_PATHS[l]}
                hrefLang={SOCIAL_COPY[l].htmlLang}
                aria-current={l === locale ? "page" : undefined}
                className={l === locale ? styles.langActive : undefined}
              >
                {SOCIAL_COPY[l].langLabel}
              </a>
            ))}
          </div>
        </nav>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1 className={styles.h1}>{copy.title}</h1>
          <p className={styles.lead}>{copy.lead}</p>
          <p className={styles.destinations}>{copy.destinations}</p>
        </div>
      </header>

      <div className={styles.container}>
        {lineFirst ? linePanel : chatPair}
        {lineFirst ? chatPair : linePanel}

        <section className={styles.section} aria-labelledby="follow-title">
          <h2 id="follow-title" className={styles.h2}>{copy.followTitle}</h2>
          <p className={styles.sectionLead}>{copy.followLead}</p>
          <ul className={styles.grid}>
            {copy.followOrder.map((id) => {
              const ch = CHANNELS[id];
              const label = copy.labels[id];
              return (
                <li key={id}>
                  <a
                    className={styles.card}
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ["--brand" as string]: ch.color }}
                    data-social-channel={id}
                  >
                    <span className={styles.cardIcon}><Icon name={ch.icon} /></span>
                    <span className={styles.tileText}>
                      <strong>{label.name}</strong>
                      <span className={styles.handle}>{ch.handle}</span>
                      <span className={styles.desc}>{label.desc}</span>
                    </span>
                    <span className={styles.open}>{copy.open} ↗</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={styles.trust} aria-labelledby="trust-title">
          <h2 id="trust-title" className={styles.h2}>{copy.trustTitle}</h2>
          <ul>
            {copy.trustItems.map((t) => (
              <li key={t}><span aria-hidden="true">✓</span> {t}</li>
            ))}
          </ul>
        </section>

        <p className={styles.back}>
          <a href={copy.homeHref}>← {copy.backHome}</a>
        </p>
      </div>
    </main>
  );
}
