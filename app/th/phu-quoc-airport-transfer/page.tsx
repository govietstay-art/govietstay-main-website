import ThaiGuidePage, { buildThaiGuideMetadata } from "../_components/ThaiGuidePage";
import { getThaiGuideWithRelated } from "../_data/thaiGuides";

const { guide, related } = getThaiGuideWithRelated("phu-quoc-airport-transfer");

export const metadata = buildThaiGuideMetadata(guide);

export default function Page() {
  return <ThaiGuidePage guide={guide} related={related} />;
}
