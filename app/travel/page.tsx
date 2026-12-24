import BTravelHub from "../../components/b/pages/BTravelHub/BTravelHub";
import type { Metadata } from "next";
import { englishSeoGuides } from "../../lib/englishSeoGuides";
import styles from "./EnglishTravelHub.module.css";

const WA = "https://wa.me/84937762607?text=" + encodeURIComponent(
  "Hello GoVietStay. I am planning a Vietnam trip. My dates / guests / hotel are:"
);

export const metadata: Metadata = {
  title: { absolute: "Vietnam Travel Guides 2026–2027 | Da Nang, Hoi An, Hue & Phu Quoc" },
  description:
    "Practical Vietnam travel guides for Da Nang, Hoi An, Hue, Phu Quoc and Ho Tram: itineraries, beaches, transport, weather and local planning.",
  alternates: {
    canonical: "https://www.govietstay.com/travel",
    languages: { en: "https://www.govietstay.com/travel" },
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.govietstay.com/travel",
    title: "Vietnam Travel Guides | GoVietStay",
    description: "Local-first English travel planning for Da Nang, Hoi An, Hue and Phu Quoc.",
    siteName: "GoVietStay",
    images: [{ url: "/og/hoi-an-lanterns.jpg", alt: "GoVietStay local Vietnam travel guides" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/hoi-an-lanterns.jpg"] },
};

export default function EnglishTravelHub() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "GoVietStay Vietnam Travel Guides",
    url: "https://www.govietstay.com/travel",
    inLanguage: "en",
  };

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: englishSeoGuides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.h1,
      url: `https://www.govietstay.com/travel/${guide.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      {/* Design B; metadata and structured data unchanged. */}
      <BTravelHub />
    </>
  );
}
