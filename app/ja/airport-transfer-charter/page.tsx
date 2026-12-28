import type { Metadata } from "next";
import JapaneseDetailPage from "../_shared/JapaneseDetailPage";
import { AIRPORT_TRANSFER_PAGE } from "../_shared/japan2027Products";

const url = `https://www.govietstay.com${AIRPORT_TRANSFER_PAGE.canonicalPath}`;

export const metadata: Metadata = {
  title: { absolute: AIRPORT_TRANSFER_PAGE.seoTitle },
  description: AIRPORT_TRANSFER_PAGE.seoDescription,
  alternates: { canonical: url },
  robots: { index: process.env.VERCEL_ENV !== "preview", follow: process.env.VERCEL_ENV !== "preview" },
  openGraph: {
    type: "article",
    locale: "ja_JP",
    url,
    title: AIRPORT_TRANSFER_PAGE.seoTitle,
    description: AIRPORT_TRANSFER_PAGE.seoDescription,
    siteName: "GoVietStay",
    images: [{ url: `https://www.govietstay.com${AIRPORT_TRANSFER_PAGE.heroImage}`, alt: AIRPORT_TRANSFER_PAGE.heroAlt }],
  },
};

export default function Page() {
  return <JapaneseDetailPage page={AIRPORT_TRANSFER_PAGE} />;
}
