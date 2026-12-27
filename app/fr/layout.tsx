import RootDocument, { rootMetadata } from "../../components/RootDocument";
import { publicEntries } from "../../lib/ecosystemRegistry";
import { SOCIAL_ICON_PATHS } from "../../lib/socialHubIcons";
import styles from "./ContactBar.module.css";

export const metadata = rootMetadata;

function ContactBar() {
  const contacts = publicEntries("contact");
  return (
    <nav className={styles.bar} aria-label="Contacter GoVietStay">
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
            {id === "telegram-bot" ? "Telegram Bot" : "WhatsApp"}
          </a>
        );
      })}
    </nav>
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <RootDocument locale="fr-FR">
      {children}
      <ContactBar />
    </RootDocument>
  );
}
