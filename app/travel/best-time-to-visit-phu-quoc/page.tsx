import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import PhuQuocGuidePage from "../../../components/phu-quoc-guide/PhuQuocGuidePage";
import { guidePages } from "../../../components/phu-quoc-guide/data";

const data = guidePages["best-time-to-visit-phu-quoc"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  alternates: { canonical: `https://www.govietstay.com/travel/${data.slug}`, languages: hreflangFor(`https://www.govietstay.com/travel/${data.slug}`, { en: `https://www.govietstay.com/travel/${data.slug}`, "de-DE": "https://www.govietstay.com/de/phu-quoc/beste-reisezeit" }) },
  openGraph: {
    title: data.metaTitle,
    description: data.metaDescription,
    url: `https://www.govietstay.com/travel/${data.slug}`,
    siteName: "GoVietStay",
    type: "article",
    images: [{ url: lightPreviewImage(data.heroImage), alt: data.heroImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: data.metaTitle,
    description: data.metaDescription,
    images: [lightPreviewImage(data.heroImage)],
  },
};

export default function Page() {
  return <PhuQuocGuidePage data={data} />;
}
