import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import BCoconutForest from "../../../components/b/pages/BCoconutForest/BCoconutForest";
import PublicInquiryForm from "../../../components/PublicInquiryForm";

export const metadata: Metadata = {
  title: "Hoi An Coconut Forest & Lantern Night",
  description: "Basket boat, Hoi An local dinner, Hoai River lantern boat and night market with GoVietStay.",
  alternates: {
    canonical: "https://www.govietstay.com/tours/hoi-an-coconut-forest",
    languages: hreflangFor("https://www.govietstay.com/tours/hoi-an-coconut-forest", {
      en: "https://www.govietstay.com/tours/hoi-an-coconut-forest",
      ru: "https://www.govietstay.com/ru/tours/hoi-an-coconut-forest",
      "x-default": "https://www.govietstay.com/tours/hoi-an-coconut-forest",
    }),
  },
  openGraph: {
    type: "website",
    siteName: "GoVietStay",
    url: "https://www.govietstay.com/tours/hoi-an-coconut-forest",
    images: [{ url: "/og/coconut-forest.jpg", width: 1200, height: 630, alt: "Hoi An Coconut Forest basket boats" }],
  },
};

export default function Page() {
  // Design B. Same inquiry form and product code as the previous HoiAnLandingPage (EN).
  return <BCoconutForest slots={{ book: <PublicInquiryForm productCode="hoi-an-coconut-night" productName="Hoi An + Coconut Forest + Lantern Night" sourcePage="/tours/hoi-an-coconut-forest" locale="en" /> }} />;
}
