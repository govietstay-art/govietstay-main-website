import BPaymentPolicy from "../../components/b/pages/BPaymentPolicy/BPaymentPolicy";
import { PolicyPageSchemas, policyMetadata } from "../../components/policy/PolicyPage";

export const metadata = policyMetadata("payment-policy");

export default function Page() {
  return <><PolicyPageSchemas slug="payment-policy" /><BPaymentPolicy /></>; // design B, same metadata and structured data
}
