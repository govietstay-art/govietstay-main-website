import { publicEntries } from "../../lib/ecosystemRegistry";
import { SOCIAL_ICON_PATHS } from "../../lib/socialHubIcons";
import styles from "./ContactBar.module.css";

function ContactBar() {
  const contacts = publicEntries("contact");
  return (
    <nav className={styles.bar} aria-label="Contact GoVietStay">
      {["telegram-bot", "whatsapp"].map((id) => {
        const channel = contacts.find((entry) => entry.id === id);
        if (!channel?.url || !channel.icon) return null;
        return (
          <a
            key={id}
            className={styles[channel.icon]}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="currentColor"
            >
              <path d={SOCIAL_ICON_PATHS[channel.icon]} />
            </svg>
            {id === "telegram-bot" ? "Telegram bot" : "WhatsApp"}
          </a>
        );
      })}
    </nav>
  );
}

import RootDocument, { rootMetadata } from "../../components/RootDocument";
import type { ReactNode } from "react";

const travelAgencySchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": "https://www.govietstay.com/#travel-agency",
  name: "GoVietStay",
  url: "https://www.govietstay.com/in",
  logo: "https://www.govietstay.com/logo.png",
  telephone: "+84 937 762 607",
  areaServed: ["Da Nang", "Hoi An", "Hue", "Phu Quoc"],
  availableLanguage: ["en-IN", "en", "ko", "ru", "vi"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.govietstay.com/#india-website",
  url: "https://www.govietstay.com/in",
  name: "GoVietStay India Travel Hub",
  inLanguage: "en-IN",
  publisher: { "@id": "https://www.govietstay.com/#travel-agency" },
};

function IndiaLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(travelAgencySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      {children}
    </>
  );
}

export const metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <RootDocument locale="en-IN">
      <IndiaLayout>{children}</IndiaLayout>
      <ContactBar />
    </RootDocument>
  );
}
