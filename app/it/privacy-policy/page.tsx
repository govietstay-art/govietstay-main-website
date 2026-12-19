import ItalySupportFrame from "../_seo/ItalySupportFrame";
import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("privacy-policy", "it");

export default function Page() {
  return <ItalySupportFrame topic="privacy"><PolicyPage slug="privacy-policy" locale="it" /></ItalySupportFrame>;
}
