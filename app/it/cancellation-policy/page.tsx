import ItalySupportFrame from "../_seo/ItalySupportFrame";
import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("cancellation-policy", "it");

export default function Page() {
  return <ItalySupportFrame topic="cancellazione e rimborsi"><PolicyPage slug="cancellation-policy" locale="it" /></ItalySupportFrame>;
}
