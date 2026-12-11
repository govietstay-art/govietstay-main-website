import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("booking-policy", "it");

export default function Page() {
  return <PolicyPage slug="booking-policy" locale="it" />;
}
