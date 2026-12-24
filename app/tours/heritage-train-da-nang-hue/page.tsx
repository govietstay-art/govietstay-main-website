import { legacyMetadata, structuredData } from "./LegacyHeritageTrainPage";
import BHeritageTrain from "../../../components/b/pages/BHeritageTrain/BHeritageTrain";
import EnTourRequestForm from "../../../components/EnTourRequestForm";
import "../../../components/b/BTourDialog.css";

// Design B. Metadata and structured data are unchanged and live in ./LegacyHeritageTrainPage.tsx with the previous page.
export const metadata = legacyMetadata;

export default function HeritageTrainPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <BHeritageTrain slots={{ book: <EnTourRequestForm tourCode="HUE-TRAIN" sourcePage="/tours/heritage-train-da-nang-hue" /> }} />
  </>;
}
