import { ruShare } from "@/lib/seo/ruShare";
import type { Metadata } from "next";
import JsonLd from "../../../components/JsonLd";
import RuTravelMap from "../../../components/ru/RuTravelMap";
import { RuBar, RuFooter, RuHeader, ruStyles, ruTg, ruExt } from "../../../components/ru/RuShell";
import { MAP_PENDING } from "../../../lib/russia/map-points";
import s from "../../../components/ru/travelmap.module.css";

const URL = "https://www.govietstay.com/ru/map";
const TITLE = "Карта путешественника по Вьетнаму: аэропорты, пляжи, места — GoVietStay";
const DESC = "Аэропорты, пляжи и места Дананга, Хойана, Хюэ и Фукуока с фильтрами и ссылками на Яндекс Карты, Google Maps и OpenStreetMap. У каждого пункта указан источник и дата проверки.";

export const metadata: Metadata = ruShare("/ru/map", {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL, languages: { ru: URL } },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "ru_RU", url: URL, siteName: "GoVietStay", title: TITLE, description: DESC, images: [{ url: "https://www.govietstay.com/og/hoi-an.jpg", alt: "GoVietStay" }] },
});

export default function Page() {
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
      <link rel="preload" as="image" href="/ru/hoi-an-atlas.avif" type="image/avif" media="(max-width: 700px)" fetchPriority="high" />
      <JsonLd data={graph} />
      <RuHeader source="map" />
      <section className={`${ruStyles.section} ${s.mapSection}`}>
        <div className={ruStyles.wrap}>
          <div className={ruStyles.head}>
            <p className={ruStyles.eyebrow}>Умная карта</p>
            <h1 className={s.h1}>Вьетнам на карте</h1>
            <p className={ruStyles.lead}>Найдите пляж, причал или место для прогулки. Сохраните нужное перед поездкой.</p>
          </div>
          <RuTravelMap />
          <p className={s.pending}>В проверке, пока не показываем: {MAP_PENDING.join(", ")}. Ни одного адреса, телефона или графика мы не выдумываем.</p>
          <p className={ruStyles.small}>Нужен маршрут или трансфер? <a href={ruTg("map", "cta")} {...ruExt} style={{ fontWeight: 700 }}>Напишите в Telegram</a>: уточним детали и подтвердим цену до оплаты.</p>
        </div>
      </section>
      <RuFooter />
      <RuBar source="map" />
    </div>
  );
}
