import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import MnLanding from "./_shared/MnLanding";
import { mnPageBySlug, mnUrl } from "./content";

const page = mnPageBySlug[""];
const url = `https://www.govietstay.com${mnUrl("")}`;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: url, languages: hreflangFor(url, { mn: url }) },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  openGraph: {
    title: page.title,
    description: page.description,
    url,
    locale: "mn_MN",
    siteName: "GoVietStay",
    type: "website",
    images: [
      {
        url: "https://www.govietstay.com/og/hoi-an-lanterns.jpg",
        alt: "Вьетнам, Хой Ан — GoVietStay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: page.title,
    description: page.description,
    images: ["https://www.govietstay.com/og/hoi-an-lanterns.jpg"],
  },
};

export default function MongoliaHome() {
  return <MnLanding page={page} />;
}
