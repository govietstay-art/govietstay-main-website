import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FrenchGuidePage from "../_seo/FrenchGuidePage";
import {
  frenchSeoGuides,
  getFrenchSeoGuide,
  getRelatedFrenchSeoGuides,
} from "../../../lib/frenchSeoGuides";

export function generateStaticParams() {
  return frenchSeoGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getFrenchSeoGuide(slug);
  if (!guide) return {};

  const canonical = `https://www.govietstay.com/fr/${guide.slug}`;
  const pageTitle = guide.title.replace(/\s*\|\s*GoVietStay\s*$/, "");
  const image = `https://www.govietstay.com${guide.image}`;

  return {
    title: pageTitle,
    description: guide.description,
    keywords: guide.keywords,
    alternates: {
      canonical,
      languages: hreflangFor(canonical, {
        "fr-FR": canonical,
      }),
    },
    openGraph: {
      type: "article",
      locale: "fr_FR",
      url: canonical,
      siteName: "GoVietStay",
      title: guide.title,
      description: guide.description,
      images: [
        {
          url: lightPreviewImage(image),
          width: 1200,
          height: 630,
          alt: guide.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images: [lightPreviewImage(image)],
    },
    robots: {
      index: process.env.VERCEL_ENV !== "preview",
      follow: process.env.VERCEL_ENV !== "preview",
      googleBot: {
        index: process.env.VERCEL_ENV !== "preview",
        follow: process.env.VERCEL_ENV !== "preview",
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getFrenchSeoGuide(slug);
  if (!guide) notFound();

  return (
    <FrenchGuidePage
      guide={guide}
      related={getRelatedFrenchSeoGuides(guide)}
    />
  );
}
