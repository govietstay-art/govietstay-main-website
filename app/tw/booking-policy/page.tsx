import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("booking-policy", "zh-TW");

export default function Page() {
  return <PolicyPage slug="booking-policy" locale="zh-TW" />;
}
