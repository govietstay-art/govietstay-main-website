import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Da Nang & Hoi An Local Food Guide",
  description:
    "A practical local food guide for Da Nang and Hoi An with dishes, restaurants and map directions.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.govietstay.com/local-food",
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

export default function LocalFoodLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
