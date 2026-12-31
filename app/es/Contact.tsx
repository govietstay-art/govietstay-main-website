import { publicEntries } from "../../lib/ecosystemRegistry";
import m from "./Market.module.css";
export default function Contact({ wa }: { wa: string }) {
  const tg = publicEntries("contact").find((x) => x.id === "telegram-bot")?.url;
  return (
    <nav className={m.bar} aria-label="Contacto rápido">
      <a href={wa}>WhatsApp</a>
      {tg && <a href={tg}>Telegram</a>}
    </nav>
  );
}
