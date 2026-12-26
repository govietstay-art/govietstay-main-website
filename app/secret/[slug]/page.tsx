import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { secretGems } from "../data";
import SecretGemClient from "./SecretGemClient";
import RestrictedNotice from "../_restricted/RestrictedNotice";

export function generateStaticParams() {
  return secretGems.map((gem) => ({ slug: gem.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const gem = secretGems.find((item) => item.slug === slug);
  if (!gem) return {};

  const canonical = `https://www.govietstay.com/secret/${gem.slug}`;
  return {
    title: `${gem.title} — a secret place near Da Nang`,
    description: gem.short,
    alternates: { canonical },
    openGraph: {
      title: `${gem.title} | GoVietStay Secret Explorer`,
      description: gem.short,
      url: canonical,
      // Closed places must not be shared with the old guide card (it shows the route).
      images: [gem.restricted
        ? { url: "/og/son-tra-access-notice.jpg", alt: gem.restricted.cardImageAlt }
        : { url: lightPreviewImage(gem.image), alt: gem.title }],
    },
  };
}

export default async function SecretGemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const gem = secretGems.find(
    (item) => item.slug === slug
  );

  if (!gem) {
    notFound();
  }

  if (gem.restricted) return <RestrictedNotice gem={gem} />;

  return <SecretGemClient gem={gem} />;
}
