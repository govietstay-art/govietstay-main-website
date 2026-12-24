import type { Metadata } from "next";
import BGroupDeals from "../../components/b/pages/BGroupDeals/BGroupDeals";
import BInquiryBridge from "../../components/b/BInquiryBridge";

export const metadata: Metadata = {
  title: "Small Group Deals in Da Nang — GoVietStay",
  description: "Small-group departures for Ba Na Hills, Hoi An and Cham Island. Choose a separate Russian- or English-speaking guide group, up to ten guests per group.",
  openGraph:{type:"website",images:[{url:"/og/hoi-an.jpg",alt:"GoVietStay small-group tours"}]},
  twitter:{card:"summary_large_image",images:["/og/hoi-an.jpg"]},
  alternates: { canonical: "https://www.govietstay.com/group-deals", languages: { ru:"https://www.govietstay.com/ru/group-deals", en:"https://www.govietstay.com/group-deals" } },
};
// Design B; metadata unchanged. The request form saves through the same inquiry client (BInquiryBridge).
export default function Page() { return <><BGroupDeals /><BInquiryBridge /></>; }

// This page shows dates counted from today, so the cached copy is refreshed every hour.
export const revalidate = 3600;
