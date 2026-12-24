import BCancellationPolicy from "../../components/b/pages/BCancellationPolicy/BCancellationPolicy";
import { PolicyPageSchemas, policyMetadata } from "../../components/policy/PolicyPage";

export const metadata = policyMetadata("cancellation-policy");

export default function Page() {
  return <><PolicyPageSchemas slug="cancellation-policy" /><BCancellationPolicy /></>; // design B, same metadata and structured data
}
