import BPhuQuocAirportTransferPrivateCar from "../../../components/b/pages/BPhuQuocAirportTransferPrivateCar/BPhuQuocAirportTransferPrivateCar";
import PublicInquiryForm from "../../../components/PublicInquiryForm";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import PhuQuocGuidePage, { PhuQuocGuidePageSchemas } from "../../../components/phu-quoc-guide/PhuQuocGuidePage";
import { guidePages } from "../../../components/phu-quoc-guide/data";

const data = guidePages["phu-quoc-airport-transfer-private-car"];
const seoTitle = "Phu Quoc Airport Transfer & Private Car to Hotels | GoVietStay";
const seoDescription =
  "Need a Phu Quoc airport pickup? Compare hotel areas, private-car routes and what to send before arrival for Duong Dong, Sunset Town and the north.";
const seoData = { ...data, metaTitle: seoTitle, metaDescription: seoDescription };

export const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription,
  alternates: { canonical: `https://www.govietstay.com/travel/${data.slug}`, languages: hreflangFor(`https://www.govietstay.com/travel/${data.slug}`) },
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
  return <><PhuQuocGuidePageSchemas data={seoData} /><BPhuQuocAirportTransferPrivateCar slots={{ book: <PublicInquiryForm productCode={seoData.slug} productName={seoData.title} sourcePage={"/travel/"+seoData.slug} locale="en" /> }} /></>; // design B, same metadata and structured data
}