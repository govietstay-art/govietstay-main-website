import { hreflangFor } from "../../../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JapaneseDetailPage from "../../_shared/JapaneseDetailPage";
import { JAPAN_TOUR_PAGES } from "../../_shared/japan2027Products";

export function generateStaticParams() {
  return Object.keys(JAPAN_TOUR_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = JAPAN_TOUR_PAGES[slug];
  if (!page) return {};
  const url = `https://www.govietstay.com${page.canonicalPath}`;
  return {
    title: { absolute: page.seoTitle },
    description: page.seoDescription,
    alternates: { canonical: url, languages: hreflangFor(url) },
    robots: { index: process.env.VERCEL_ENV !== "preview", follow: process.env.VERCEL_ENV !== "preview" },
    openGraph: {
      type: "article",
      locale: "ja_JP",
      url,
      title: page.seoTitle,
      description: page.seoDescription,
      siteName: "GoVietStay",
      images: [{ url: `https://www.govietstay.com${page.heroImage}`, alt: page.heroAlt }],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = JAPAN_TOUR_PAGES[slug];
  if (!page) notFound();
  return <JapaneseDetailPage page={page} />;
}
