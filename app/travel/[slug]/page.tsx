import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EnglishSeoGuidePage, { EnglishSeoGuidePageSchemas } from "../_seo/EnglishSeoGuidePage";
import { B_GUIDES } from "../../../components/b/bGuides";
import {englishGuideImage} from "../../../lib/seo/guideImages";
import { getGermanForEnglish } from "../../../lib/seo/germanPairs";
import {
  getEnglishSeoGuide,
  englishSeoGuides,
  getRelatedEnglishSeoGuides,
} from "../../../lib/englishSeoGuides";

export function generateStaticParams() {
  return englishSeoGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getEnglishSeoGuide(slug);
  if (!guide) return {};

  const canonical = `https://www.govietstay.com/travel/${guide.slug}`;
  const image = guide.slug === "ho-tram-travel-guide"
    ? "https://images.pexels.com/photos/31768434/pexels-photo-31768434.jpeg?cs=srgb"
    : `https://www.govietstay.com${englishGuideImage(guide.slug, guide.title)}`;
  const german = getGermanForEnglish(`/travel/${guide.slug}`);

  return {
    title: { absolute: guide.title },
    description: guide.description,
    keywords: guide.keywords,
    alternates: {
      canonical,
      languages: hreflangFor(canonical, { en: canonical, ...(german ? { "de-DE": `https://www.govietstay.com${german}` } : {}) }),
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      url: canonical,
      title: guide.title,
      description: guide.description,
      siteName: "GoVietStay",
      images: [{ url: lightPreviewImage(image), alt: guide.h1 }],
    },
    twitter: { card: "summary_large_image", images: [lightPreviewImage(image)] },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getEnglishSeoGuide(slug);
  if (!guide) notFound();

  const B = B_GUIDES[guide.slug];
  // Design B where a B page exists; same metadata (above) and the same structured data.
  if (B) return <><EnglishSeoGuidePageSchemas guide={guide} related={getRelatedEnglishSeoGuides(guide)} /><B /></>;
  return (
    <EnglishSeoGuidePage
      guide={guide}
      related={getRelatedEnglishSeoGuides(guide)}
    />
  );
}
