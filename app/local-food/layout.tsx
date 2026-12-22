import RootDocument, { rootMetadata } from "../../components/RootDocument";
import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  ...rootMetadata,
  title: "Da Nang & Hoi An Food Guide: What & Where to Eat | GoVietStay",
  description:
    "What to eat in Da Nang and Hoi An: Mi Quang, Cao Lau, Banh Xeo, chicken rice and seafood, with local restaurant addresses and map directions.",
  robots: {
    index: true,
    follow: true,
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

const places = [
  ["Mỳ Quảng Sứa Hồng Vân", "59 Lê Hồng Phong, Hải Châu", "Da Nang"],
  ["Bún Chả Cá 109", "109 Nguyễn Chí Thanh, Hải Châu", "Da Nang"],
  ["Bánh Xèo Bà Dưỡng", "K280/23 Hoàng Diệu, Hải Châu", "Da Nang"],
  ["Năm Đảnh Seafood", "K139/H59/38 Trần Quang Khải, Sơn Trà", "Da Nang"],
  ["Cao Lầu Thanh", "26 Thái Phiên", "Hoi An"],
  ["Cơm Gà Bà Buội", "22 Phan Châu Trinh", "Hoi An"],
  ["White Rose Restaurant", "533 Hai Bà Trưng", "Hoi An"],
  ["Bánh Mì Phượng", "2B Phan Châu Trinh", "Hoi An"],
];

const placesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Local food in Da Nang and Hoi An",
  itemListElement: places.map(([name, streetAddress, addressLocality], index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Restaurant",
      name,
      address: { "@type": "PostalAddress", streetAddress, addressLocality, addressCountry: "VN" },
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
