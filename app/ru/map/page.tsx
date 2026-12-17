import type { Metadata } from "next";
import JsonLd from "../../../components/JsonLd";
import DiscoveryExplorer from "../../../components/discovery/DiscoveryExplorer";
import { adapterDestinations, adapterHrefs, adapterPoints } from "../../../lib/discovery/adapter-189";
import Link from "next/link";
import { pick } from "../../../lib/discovery/l10n";
import { isIndexable } from "../../../lib/discovery/pages";
import { RU_CONTACT } from "../../../lib/russia/channels";
import { RuBar, RuFooter, RuHeader, ruStyles, ruTg, ruExt } from "../../../components/ru/RuShell";
import { MAP_PENDING } from "../../../lib/russia/map-points";
import s from "../../../components/ru/travelmap.module.css";

const URL = "https://www.govietstay.com/ru/map";
const TITLE = "Карта путешественника по Вьетнаму: аэропорты, пляжи, места — GoVietStay";
const DESC = "Аэропорты, пляжи и места Дананга, Хойана, Хюэ и Фукуока с фильтрами и ссылками на Яндекс Карты, Google Maps и OpenStreetMap. У каждого пункта указан источник и дата проверки.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL, languages: { ru: URL } },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "ru_RU", url: URL, siteName: "GoVietStay", title: TITLE, description: DESC, images: [{ url: "https://www.govietstay.com/og/hoi-an.jpg", alt: "GoVietStay" }] },
};

export default function Page() {
  const dests = adapterDestinations();
  const pts = adapterPoints();
  const pages = dests.filter((d) => isIndexable(d, pts, "ru"));
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoVietStay на русском", item: "https://www.govietstay.com/ru" },
        { "@type": "ListItem", position: 2, name: "Карта путешественника", item: URL },
      ] },
      { "@type": "CollectionPage", "@id": `${URL}#page`, url: URL, name: TITLE, description: DESC, inLanguage: "ru", dateModified: "2026-12-12", publisher: { "@id": "https://www.govietstay.com/#organization" } },
    ],
  };
  return (
    <div className={ruStyles.page} lang="ru">
      <JsonLd data={graph} />
      <RuHeader source="map" />
      <section className={ruStyles.section}>
        <div className={ruStyles.wrap}>
          <div className={ruStyles.head}>
            <p className={ruStyles.eyebrow}>Умная карта</p>
            <h1 className={s.h1}>Карта путешественника по Вьетнаму</h1>
            <p className={ruStyles.lead}>Выберите город и что нужно: прилёт, места, пляжи или помощь. Каждое место открывается в Яндекс Картах, Google Maps или OpenStreetMap. Мы не показываем то, что ещё не проверили.</p>
          </div>
          <DiscoveryExplorer locale="ru" destinations={dests} points={pts} hrefs={adapterHrefs()} tgSource="map" wa={RU_CONTACT.whatsapp} mapEnabled={process.env.NEXT_PUBLIC_DISCOVERY_MAP === "on"} />
          {pages.length > 0 && (
            <nav className={s.pending} aria-label="Карты по направлениям">
              Карта по направлениям:{" "}
              {pages.map((d, i) => (<span key={d.id as string}>{i > 0 ? ", " : ""}<Link href={`/ru/map/${d.id}`}><b>{pick(d.name, "ru")}</b></Link></span>))}
            </nav>
          )}
          <p className={s.pending}>В проверке, пока не показываем: {MAP_PENDING.join(", ")}. Ни одного адреса, телефона или графика мы не выдумываем.</p>
          <p className={ruStyles.small}>Нужен маршрут или трансфер? <a href={ruTg("map", "cta")} {...ruExt} style={{ fontWeight: 700 }}>Напишите в Telegram</a>: уточним детали и подтвердим цену до оплаты.</p>
        </div>
      </section>
      <RuFooter />
      <RuBar source="map" />
    </div>
  );
}
