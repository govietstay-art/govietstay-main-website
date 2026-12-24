import BPhuQuoc3IslandsVs4Islands from "../../../components/b/pages/BPhuQuoc3IslandsVs4Islands/BPhuQuoc3IslandsVs4Islands";
import PublicInquiryForm from "../../../components/PublicInquiryForm";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import PhuQuocGuidePage, { PhuQuocGuidePageSchemas } from "../../../components/phu-quoc-guide/PhuQuocGuidePage";
import { guidePages } from "../../../components/phu-quoc-guide/data";

const data = guidePages["phu-quoc-3-islands-vs-4-islands"];
const seoTitle = "Phu Quoc 3 Islands vs 4 Islands: Prices, Hon Thom & Best Choice";
const seoDescription =
  "3 Islands or 4 Islands + Hon Thom? Compare price, snorkeling, cable car, Aquatopia, pace and who each Phu Quoc tour suits best before booking.";
const seoData = { ...data, metaTitle: seoTitle, metaDescription: seoDescription };

export const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription,
  alternates: { canonical: `https://www.govietstay.com/travel/${data.slug}`, languages: hreflangFor(`https://www.govietstay.com/travel/${data.slug}`, { en: `https://www.govietstay.com/travel/${data.slug}`, "de-DE": "https://www.govietstay.com/de/phu-quoc/3-oder-4-inseln" }) },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url: `https://www.govietstay.com/travel/${data.slug}`,
    siteName: "GoVietStay",
    type: "article",
    images: [{ url: lightPreviewImage(data.heroImage), alt: data.heroImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [lightPreviewImage(data.heroImage)],
  },
};

export default function Page() {
  return <><PhuQuocGuidePageSchemas data={seoData} /><BPhuQuoc3IslandsVs4Islands slots={{ book: <PublicInquiryForm productCode={seoData.slug} productName={seoData.title} sourcePage={"/travel/"+seoData.slug} locale="en" /> }} /></>; // design B, same metadata and structured data
}