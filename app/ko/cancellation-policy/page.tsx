import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("cancellation-policy", "ko");

export default function Page() {
  return <PolicyPage slug="cancellation-policy" locale="ko" />;
}
