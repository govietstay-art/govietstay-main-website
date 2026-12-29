import type { Metadata } from "next";
import BNorthGuide, { guideImgUrl } from "../../../components/b/pages/BNorth/BNorthGuide";
import { NORTH_GUIDE_BY_SLUG } from "../../../lib/northGuides";

const g = NORTH_GUIDE_BY_SLUG["hanoi-to-ha-long-bay"];
const url = "https://www.govietstay.com/travel/hanoi-to-ha-long-bay";

export const metadata: Metadata = {
  title: { absolute: g.title },
  description: g.description,
  alternates: { canonical: url, languages: { en: url } },
  robots: { index: true, follow: true },
  openGraph: { type: "article", url, title: g.title, description: g.description, siteName: "GoVietStay", images: [{ url: "https://www.govietstay.com" + guideImgUrl(g.top.src), alt: g.top.alt }] },
  twitter: { card: "summary_large_image", title: g.title, description: g.description },
};

export default function Page() {
  return <BNorthGuide g={g} />;
}
