import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "Vietnam Gezi Rehberi ve Turlar 2026–2027 | Türk Gezginler | GoVietStay",
  },
  description:
    "Türk gezginler için Vietnam: e-vize, Da Nang, Hoi An, Hue, Phu Quoc, tur fiyatları, özel tur ve gerçek yerel WhatsApp desteği.",
  alternates: {
    canonical: "https://www.govietstay.com/tr",
    languages: hreflangFor("https://www.govietstay.com/tr", {
      "tr-TR": "https://www.govietstay.com/tr",
    }),
  },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  openGraph: {
    type: "website",
    url: "https://www.govietstay.com/tr",
    title: "GoVietStay Türkiye | Vietnam’da yerel destek",
    description:
      "Vize, rota, fiyat ve yerel destek: Vietnam seyahatinizi daha az yanlış seçimle planlayın.",
    locale: "tr_TR",
    siteName: "GoVietStay",
    images: [
      {
        url: "https://www.govietstay.com/og/hoi-an-lanterns.jpg",
        alt: "Hoi An, Vietnam | GoVietStay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://www.govietstay.com/og/hoi-an-lanterns.jpg"],
  },
};
import TurkeyPage from "./_seo/TurkeyPage";
export default function TurkeyHubPage() {
  return <TurkeyPage />;
}
