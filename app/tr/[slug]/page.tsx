import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import { topicPreviewImageUrl } from "../../../lib/seo/previewImage";
import { notFound } from "next/navigation";
import {
  turkeySeoPages,
  getTurkeyPage,
  getTurkeyRelated,
} from "../../../lib/turkeySeoPages";
import TurkeyPage from "../_seo/TurkeyPage";

export function generateStaticParams() {
  return turkeySeoPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getTurkeyPage(slug);
  if (!page) return {};
  const canonical = `https://www.govietstay.com/tr/${page.slug}`;

  return {
    title: { absolute: page.title },
    description: page.desc,
    alternates: {
      canonical,
      languages: hreflangFor(canonical, { "tr-TR": canonical }),
    },
    robots: {
      index: process.env.VERCEL_ENV !== "preview",
      follow: process.env.VERCEL_ENV !== "preview",
    },
    openGraph: {
      type: "article",
      url: canonical,
      title: page.title,
      description: page.desc,
      locale: "tr_TR",
      siteName: "GoVietStay",
      images: [
        {
          url: topicPreviewImageUrl(page.slug, page.title),
          alt: "GoVietStay Vietnam travel",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.desc,
      images: [topicPreviewImageUrl(page.slug, page.title)],
    },
    other: { "content-language": "tr-TR", "applicable-device": "pc,mobile" },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getTurkeyPage(slug);
  if (!page) notFound();

  return <TurkeyPage page={page} related={getTurkeyRelated(page)} />;
}
