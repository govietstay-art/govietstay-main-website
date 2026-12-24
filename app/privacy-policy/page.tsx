import BPrivacyPolicy from "../../components/b/pages/BPrivacyPolicy/BPrivacyPolicy";
import { PolicyPageSchemas, policyMetadata } from "../../components/policy/PolicyPage";

export const metadata = policyMetadata("privacy-policy");

export default function Page() {
  return <><PolicyPageSchemas slug="privacy-policy" /><BPrivacyPolicy /></>; // design B, same metadata and structured data
}
