import type { Metadata } from "next";
import CommunityBoard from "../../components/community/CommunityBoard";
import BCommunity from "../../components/b/pages/BCommunity/BCommunity";
import "../../components/b/BCommunityFix.css";
import { secretGems } from "../secret/data";

export const metadata: Metadata = {
  title: "GoVietStay Stories | Real People, Real Stories, Real Vietnam",
  description: "A friendly Vietnam travel community. Share a photo, write a travel story, ask local questions and meet people who love Vietnam.",
  alternates: { canonical: "https://www.govietstay.com/community" },
  openGraph: {
    title: "GoVietStay Stories | Vietnam Travel Community",
    description: "Real people, real stories, real Vietnam. Share, ask and connect.",
    url: "https://www.govietstay.com/community",
    type: "website",
    images: ["/og/hoi-an.jpg"],
  },
};

/* Hidden Vietnam rail: real GoVietStay editorial from /secret, trimmed on the
   server so the client bundle stays small. Never member content. */
const light: Record<string, string> = {
  "hoa-bac": "/community/hoabac.webp",
  "ghenh-bang": "/community/ghenhbang.webp",
  "bai-rang": "/community/bairang.webp",
  "mui-nghe": "/community/muinghe.webp",
  "ban-co": "/community/banco.webp",
  "hai-van-quan": "/community/haivanquan.webp",
  "nui-chua": "/community/nuichua.webp",
  "san-vooc": "/community/sanvooc.webp",
  "nam-o": "/community/namo.webp",
};
const hidden = secretGems.filter(g => light[g.slug] && !g.restricted).slice(0, 6).map(g => ({
  slug: g.slug, number: g.number, title: g.title, subtitle: g.subtitle, area: g.area, image: light[g.slug],
}));

export default function CommunityPage() {
  // Design B: the B header, footer and palette around the same live board. Reading, sign-in, posting and
  // moderation stay inside CommunityBoard, unchanged.
  return <BCommunity slots={{ board: <CommunityBoard
    hidden={hidden}
    welcomeFilm={{ src: "/media/community/welcome.mp4", poster: "/media/community/welcome-poster.webp" }}
  /> }} />;
}
