import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("payment-policy", "zh-TW");

export default function Page() {
  return <PolicyPage slug="payment-policy" locale="zh-TW" />;
}
