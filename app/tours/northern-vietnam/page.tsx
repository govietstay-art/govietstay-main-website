import type { Metadata } from "next";
import { BNorthHub } from "../../../components/b/pages/BNorth/BNorthPages";
import { NORTH_HUB } from "../../../lib/northTours";

const url = "https://www.govietstay.com" + NORTH_HUB.path;
export const metadata: Metadata = {
  title: { absolute: NORTH_HUB.title },
  description: NORTH_HUB.description,
  alternates: { canonical: url },
  openGraph: { title: NORTH_HUB.title, description: NORTH_HUB.description, url, siteName: "GoVietStay", type: "website", images: [{ url: "https://www.govietstay.com/b/img/guests/ha-long-bay-viewpoint-guest.webp", alt: "Ha Long Bay islands and boats seen from a viewpoint", width: 800, height: 600 }] },
  twitter: { card: "summary_large_image", title: NORTH_HUB.title, description: NORTH_HUB.description },
};

export default function Page() {
  return <BNorthHub />;
}
