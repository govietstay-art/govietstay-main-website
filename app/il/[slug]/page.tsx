import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import { lightPreviewImage } from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { israelSeoPages, getIsraelPage } from "../../../lib/israelSeoPages";
import IsraelPage from "../_seo/IsraelPage";
import { getIsraelVisual } from "../../../lib/israelVisuals";

export function generateStaticParams() {
  return israelSeoPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getIsraelPage(slug);
  if (!p) return {};
  const u = `https://www.govietstay.com/il/${p.slug}`;
  const image = `https://www.govietstay.com${getIsraelVisual(p.slug, p.destination).hero}`;
  return {
    title: { absolute: p.title },
    description: p.desc,
    alternates: { canonical: u, languages: hreflangFor(u, { "he-IL": u }) },
    robots: {
      index: process.env.VERCEL_ENV !== "preview",
      follow: process.env.VERCEL_ENV !== "preview",
    },
    openGraph: {
      type: "article",
      url: u,
      title: p.title,
      description: p.desc,
      locale: "he_IL",
      siteName: "GoVietStay",
      images: [{ url: lightPreviewImage(image), alt: "GoVietStay Vietnam travel" }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.desc,
      images: [lightPreviewImage(image)],
    },
    other: { "content-language": "he-IL" },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getIsraelPage(slug);
  if (!p) notFound();
  return (
    <IsraelPage p={p} preview={process.env.VERCEL_ENV === "preview"} />
  );
}
