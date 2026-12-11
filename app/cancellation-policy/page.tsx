import PolicyPage, { policyMetadata } from "../../components/policy/PolicyPage";

export const metadata = policyMetadata("cancellation-policy");

export default function Page() {
  return <PolicyPage slug="cancellation-policy" />;
}
