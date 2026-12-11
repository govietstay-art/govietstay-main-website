import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("privacy-policy", "ko");

export default function Page() {
  return <PolicyPage slug="privacy-policy" locale="ko" />;
}
