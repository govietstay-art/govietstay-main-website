import type { KoreanPhuQuocGuide } from "../../../../lib/koreanPhuQuocGuides";
import KoreanGuideArticle from "../../_components/KoreanGuideArticle";

export default function PhuQuocGuidePage({ guide, related }: { guide: KoreanPhuQuocGuide; related: KoreanPhuQuocGuide[] }) {
  return (
    <KoreanGuideArticle
      guide={guide}
      path={`phu-quoc/${guide.slug}`}
      cluster="phu-quoc"
      datePublished="2026-09-15"
      related={related.slice(0, 3).map((r) => ({ href: `/ko/phu-quoc/${r.slug}`, metaKey: `phu-quoc/${r.slug}`, eyebrow: r.eyebrow, h1: r.h1 }))}
    />
  );
}
