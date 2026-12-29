import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BNorthTour } from "../../../../components/b/pages/BNorth/BNorthPages";
import { NORTH_BY_SLUG, NORTH_HUB, NORTH_TOURS } from "../../../../lib/northTours";

export const dynamicParams = false;
export function generateStaticParams() {
  return NORTH_TOURS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = NORTH_BY_SLUG[slug];
  if (!t) return {};
  const url = `https://www.govietstay.com${NORTH_HUB.path}/${t.slug}`;
  const image = t.photo.own ? "https://www.govietstay.com/b/img/guests/ha-long-bay-viewpoint-guest.webp" : `https://www.govietstay.com${t.photo.src}-1200w.webp`;
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: { canonical: url },
    openGraph: { title: t.title, description: t.description, url, siteName: "GoVietStay", type: "website", images: [{ url: image, alt: t.photo.alt, ...(t.photo.own ? { width: 800, height: 600 } : { width: 1200, height: 900 }) }] },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = NORTH_BY_SLUG[slug];
  if (!t) notFound();
  return <BNorthTour t={t} />;
}
