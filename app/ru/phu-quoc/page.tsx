import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import { ruShare } from "@/lib/seo/ruShare";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import JsonLd from "../../../components/JsonLd";
import RussianPhuQuocGuidePage from "../../../components/RussianPhuQuocGuidePage";
import { russianPhuQuocIndex } from "../../../lib/russian-phu-quoc-cluster";
import { phuQuocHubFAQs } from "../../../lib/seo/phuQuocRuHub";

const BASE_URL = "https://www.govietstay.com";
const page = russianPhuQuocIndex;
const canonical = `${BASE_URL}${page.path}`;

export const metadata: Metadata = ruShare("/ru/phu-quoc", {
  title: page.metaTitle,
  description: page.description,
  keywords: page.keywords,
  alternates: { canonical, languages: hreflangFor(canonical, { ru: canonical }) },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    locale: "ru_RU",
    url: canonical,
    siteName: "GoVietStay",
    title: page.metaTitle,
    description: page.description,
    images: [{ url: lightPreviewImage(`${BASE_URL}${page.image}`), alt: page.shortTitle }],
  },
  twitter: { card: "summary_large_image", title: page.metaTitle, description: page.description, images: [lightPreviewImage(`${BASE_URL}${page.image}`)] },
});

export default function Page() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GoVietStay на русском", item: `${BASE_URL}/ru` },
          { "@type": "ListItem", position: 2, name: page.shortTitle, item: canonical },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#page`,
        url: canonical,
        name: page.title,
        description: page.description,
        inLanguage: "ru",
        dateModified: "2026-09-28",
        image: `${BASE_URL}${page.image}`,
        about: { "@type": "Place", name: "Phu Quoc, Vietnam" },
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: [...page.faq, ...phuQuocHubFAQs].map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <RussianPhuQuocGuidePage page={page} />
    </>
  );
}
