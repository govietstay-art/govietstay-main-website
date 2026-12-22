import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import PartnerChamHub from "../../../../components/PartnerChamHub";

export const metadata: Metadata = {
  title: "Cham Island Partner Workspace | GoVietStay",
  description: "Внутреннее рабочее место партнёра GoVietStay: ссылка, скрипты консультации, FAQ, Media Kit и Booking Form.",
  robots: { index: false, follow: false },
};

// PartnerChamHub reads ?partner details with useSearchParams, so this page renders per visit:
// a cached copy would ship an empty page until JavaScript runs.
export default async function PartnerChamIslandPage() {
  await connection();
  return <Suspense fallback={null}><PartnerChamHub /></Suspense>;
}
