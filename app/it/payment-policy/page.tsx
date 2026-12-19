import ItalySupportFrame from "../_seo/ItalySupportFrame";
import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("payment-policy", "it");

export default function Page() {
  return <ItalySupportFrame topic="pagamento"><PolicyPage slug="payment-policy" locale="it" /></ItalySupportFrame>;
}
