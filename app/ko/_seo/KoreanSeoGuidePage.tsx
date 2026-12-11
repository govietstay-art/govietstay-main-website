import type { KoreanSeoGuide } from "../../../lib/koreanSeoGuides";
import KoreanGuideArticle from "../_components/KoreanGuideArticle";

export default function KoreanSeoGuidePage({ guide, related }: { guide: KoreanSeoGuide; related: KoreanSeoGuide[] }) {
  return (
    <KoreanGuideArticle
      guide={guide}
      path={guide.slug}
      cluster="danang"
      datePublished="2026-08-26"
      related={related.slice(0, 3).map((r) => ({ href: `/ko/${r.slug}`, metaKey: r.slug, eyebrow: r.eyebrow, h1: r.h1 }))}
    />
  );
}
