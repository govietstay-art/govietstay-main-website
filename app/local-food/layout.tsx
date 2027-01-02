import RootDocument, { rootMetadata } from "../../components/RootDocument";
import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import { FOOD_PLACES } from "../../lib/localFood/finder";
import { STRUCTURED_DATA_GEO_IDS } from "../../lib/localFood/structuredDataGeo";

export const metadata: Metadata = {
  ...rootMetadata,
  title: "Da Nang & Hoi An Food Guide: What & Where to Eat | GoVietStay",
  description:
    "What to eat in Da Nang and Hoi An: Mi Quang, Cao Lau, Banh Xeo, chicken rice and seafood, with local restaurant addresses and map directions.",
  robots: {
    // Draft copies on Vercel stay out of search; the live page is always indexed.
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  alternates: {
    canonical: "https://www.govietstay.com/local-food",
    languages: hreflangFor("/local-food"),
  },
  openGraph: {
    title: "Da Nang & Hoi An Local Food Guide | GoVietStay",
    description:
      "Local dishes, restaurant suggestions and map directions from the GoVietStay team.",
    url: "https://www.govietstay.com/local-food",
    images:[{url:"/og/local-food-my-quang.jpg",width:1200,height:630,alt:"Local food in Da Nang and Hoi An"}],
  },
  twitter:{card:"summary_large_image",images:["/og/local-food-my-quang.jpg"]},
};

const listed = FOOD_PLACES.filter((p) => !p.addressCheck);

const placesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Where to eat in Da Nang and Hoi An",
  numberOfItems: listed.length,
  itemListElement: listed.map((p, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": p.id === "dn-cho-con" ? "FoodEstablishment" : p.needs.includes("coffee") && p.needs.length === 1 ? "CafeOrCoffeeShop" : "Restaurant",
      name: p.name,
      servesCuisine: p.cuisine,
      address: {
        "@type": "PostalAddress",
        streetAddress: p.address,
        addressLocality: p.city === "hoi-an" ? "Hoi An" : "Da Nang",
        addressCountry: "VN",
      },
      ...(p.geo && STRUCTURED_DATA_GEO_IDS.has(p.id) ? { geo: { "@type": "GeoCoordinates", latitude: p.geo.lat, longitude: p.geo.lng } } : {}),
    },
  })),
};

function LocalFoodLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placesJsonLd) }}
      />
      {children}
    </>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en"><LocalFoodLayout>{children}</LocalFoodLayout></RootDocument>;
}
