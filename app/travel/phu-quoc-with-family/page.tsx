import BPhuQuocWithFamily from "../../../components/b/pages/BPhuQuocWithFamily/BPhuQuocWithFamily";
import PublicInquiryForm from "../../../components/PublicInquiryForm";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import PhuQuocGuidePage, { PhuQuocGuidePageSchemas } from "../../../components/phu-quoc-guide/PhuQuocGuidePage";
import { guidePages } from "../../../components/phu-quoc-guide/data";

const data = guidePages["phu-quoc-with-family"];
const seoTitle = "Phu Quoc with Kids 2026–2027: Family Itinerary & Where to Stay";
const seoDescription =
  "Planning Phu Quoc with kids? Compare the best areas to stay, Safari, VinWonders, Hon Thom, island tours, height rules, transport and a calmer family plan.";
const seoData = { ...data, metaTitle: seoTitle, metaDescription: seoDescription };

export const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription,
  alternates: { canonical: `https://www.govietstay.com/travel/${data.slug}`, languages: hreflangFor(`https://www.govietstay.com/travel/${data.slug}`, { en: `https://www.govietstay.com/travel/${data.slug}`, "de-DE": "https://www.govietstay.com/de/phu-quoc/mit-kindern" }) },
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
  return <><PhuQuocGuidePageSchemas data={seoData} /><BPhuQuocWithFamily slots={{ book: <PublicInquiryForm productCode={seoData.slug} productName={seoData.title} sourcePage={"/travel/"+seoData.slug} locale="en" /> }} /></>; // design B, same metadata and structured data
}