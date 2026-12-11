import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("payment-policy", "ru");

export default function Page() {
  return <PolicyPage slug="payment-policy" locale="ru" />;
}
