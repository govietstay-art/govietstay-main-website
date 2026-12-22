import type { Metadata } from "next";
import WeeklyGroupDealsLanding from "../../../components/WeeklyGroupDealsLanding";
import { RuBar, RuFooter, RuHeader, ruStyles } from "../../../components/ru/RuShell";

export const metadata: Metadata = {
  title: "Групповые экскурсии в Дананге на русском — GoVietStay",
  description: "Групповые экскурсии: Бана Хиллс, Хойан и остров Чам. Отдельные группы с русскоязычным и англоязычным гидом, до 10 гостей.",
  openGraph:{type:"website",locale:"ru_RU",images:[{url:"/og/hoi-an.jpg",width:1200,height:630,alt:"Групповые туры GoVietStay"}]},
  twitter:{card:"summary_large_image",images:["/og/hoi-an.jpg"]},
  alternates: { canonical: "https://www.govietstay.com/ru/group-deals", languages: { ru:"https://www.govietstay.com/ru/group-deals", en:"https://www.govietstay.com/group-deals" } },
};
export default function Page() {
  return (
    <>
      <div className={ruStyles.page} lang="ru" style={{ minHeight: 0, paddingBottom: 0 }}><RuHeader source="group_deals" /></div>
      <WeeklyGroupDealsLanding locale="ru" hideHeader />
      <div className={ruStyles.page} lang="ru" style={{ minHeight: 0 }}><RuFooter /><RuBar source="group_deals" /></div>
    </>
  );
}

// This page shows dates counted from today, so the cached copy is refreshed every hour.
export const revalidate = 3600;
