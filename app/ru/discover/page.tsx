import { ruShare } from "@/lib/seo/ruShare";
import type { Metadata } from "next";
import JsonLd from "../../../components/JsonLd";
import RuTourDiscovery from "../../../components/ru/RuTourDiscovery";
import { RuBar, RuFooter, RuHeader, ruStyles } from "../../../components/ru/RuShell";
import s from "../../../components/ru/discovery.module.css";

const URL = "https://www.govietstay.com/ru/discover";
const TITLE = "Подбор экскурсии во Вьетнаме: Дананг, Хойан, Фукуок — GoVietStay";
const DESC = "Выберите город, интерес, время и формат, и увидите подходящие экскурсии GoVietStay с продолжительностью и условиями. Цены и наличие мест подтверждаем до оплаты.";

export const metadata: Metadata = ruShare("/ru/discover", {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL, languages: { ru: URL } },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "ru_RU", url: URL, siteName: "GoVietStay", title: TITLE, description: DESC, images: [{ url: "https://www.govietstay.com/og/hoi-an.jpg", alt: "GoVietStay" }] },
});

export default async function Page({ searchParams }: { searchParams: Promise<{region?:string|string[]}> }) {
  const {region}=await searchParams;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoVietStay на русском", item: "https://www.govietstay.com/ru" },
        { "@type": "ListItem", position: 2, name: "Подбор экскурсии", item: URL },
      ] },
      { "@type": "CollectionPage", "@id": `${URL}#page`, url: URL, name: TITLE, description: DESC, inLanguage: "ru", dateModified: "2026-12-12", publisher: { "@id": "https://www.govietstay.com/#organization" } },
    ],
  };
  return (
    <div className={ruStyles.page} lang="ru">
      <JsonLd data={graph} />
      <RuHeader source="discover" />
      <section className={ruStyles.section}>
        <div className={ruStyles.wrap}>
          <div className={ruStyles.head}>
            <p className={ruStyles.eyebrow}>Умный подбор</p>
            <h1 className={s.h1}>Подберите экскурсию под вашу поездку</h1>
            <p className={ruStyles.lead}>Отметьте, что важно. Мы показываем только то, что указано в программах на сайте. Цены не придумываем: сумма и наличие мест подтверждаются до оплаты.</p>
          </div>
          <RuTourDiscovery key={String(region==="danang"||region==="phuquoc"?region:"all")} initialRegion={region==="danang"||region==="phuquoc"?region:undefined} plannerEnabled={process.env.VERCEL_ENV==="preview"||process.env.NODE_ENV==="development"} />
        </div>
      </section>
      <RuFooter />
      <RuBar source="discover" />
    </div>
  );
}
