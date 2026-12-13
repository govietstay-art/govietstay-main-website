import Image from "next/image";
import Link from "next/link";
import { SOCIAL_ICON_PATHS } from "../../lib/socialHubIcons";
import { RU_CONTACT, ruTelegram } from "../../lib/russia/channels";
import s from "./ru2027.module.css";

// Shared header, footer and contact bar for redesigned /ru sub-pages
// (same 2027 family as the /ru home). `source` tags Telegram leads, e.g. "danang".

export const ruStyles = s;
export const ruExt = { target: "_blank", rel: "noopener noreferrer" } as const;

export function RuIco({ name, size = 20, color }: { name: "telegram" | "whatsapp"; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill={color ?? "currentColor"}>
      <path d={SOCIAL_ICON_PATHS[name]} />
    </svg>
  );
}

export function ruTg(source: string, place: string) {
  return ruTelegram(`ru_${source.replace(/-/g, "_")}_${place}`);
}

export function RuHeader({ source }: { source: string }) {
  return (
    <header className={s.header}>
      <div className={s.headerInner}>
        <Link href="/ru" className={s.brand}>
          <Image src="/taiwan/logo-96.webp" alt="" width={38} height={38} />
          <span><b>GoVietStay</b><small>TRUSTED LOCAL SUPPORT</small></span>
        </Link>
        <nav className={s.nav} aria-label="Основные разделы">
          <Link href="/ru/phu-quoc">Фукуок</Link>
          <Link href="/ru/danang">Дананг</Link>
          <Link href="/ru/visa-vietnam">Виза</Link>
          <Link href="/ru#catalog">Экскурсии и цены</Link>
          <Link href="/ru#about">О нас</Link>
          <Link href="/ru/favorites">Избранное</Link>
        </nav>
        <a className={`${s.btnTg} ${s.headerTg}`} href={ruTg(source, "header")} {...ruExt}><RuIco name="telegram" size={16} />Telegram</a>
        <a className={s.headerTgIcon} href={ruTg(source, "header")} aria-label="Написать в Telegram" {...ruExt}><RuIco name="telegram" size={20} /></a>
      </div>
    </header>
  );
}

export function RuFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.wrap}>
        <p className={s.footerBrand}>GoVietStay · Trusted Local Support в Дананге, с 2024 года</p>
        <p className={s.footerLinks}>
          <Link href="/ru">Главная</Link>
          <Link href="/ru/phu-quoc">Фукуок</Link>
          <Link href="/ru/danang">Дананг</Link>
          <Link href="/ru/hoi-an">Хойан</Link>
          <Link href="/ru/hue">Хюэ</Link>
          <Link href="/ru/transfer-danang">Трансфер</Link>
          <Link href="/ru/visa-vietnam">Виза</Link>
          <Link href="/ru/vietnam-bez-zabot">Вьетнам без забот</Link>
          <Link href="/ru/aktualno">Актуально</Link>
          <Link href="/ru/map">Карта</Link>
          <Link href="/ru/social">GoVietStay Connect</Link>
        </p>
        <p className={s.footerLinks}>
          <Link href="/ru/booking-policy">Бронирование</Link>
          <Link href="/ru/payment-policy">Оплата</Link>
          <Link href="/ru/cancellation-policy">Отмена</Link>
          <Link href="/ru/privacy-policy">Конфиденциальность</Link>
        </p>
      </div>
    </footer>
  );
}

export function RuBar({ source, whatsapp = RU_CONTACT.whatsapp }: { source: string; whatsapp?: string }) {
  return (
    <div className={s.bar} aria-label="Связаться с GoVietStay">
      <Link className={s.barTours} href="/ru#catalog">Экскурсии</Link>
      <a className={s.barTg} href={ruTg(source, "bar")} {...ruExt}><RuIco name="telegram" size={18} />Telegram</a>
      <a className={s.barWa} href={whatsapp} {...ruExt} aria-label="WhatsApp"><RuIco name="whatsapp" size={18} color="#178049" /><span>WhatsApp</span></a>
    </div>
  );
}
