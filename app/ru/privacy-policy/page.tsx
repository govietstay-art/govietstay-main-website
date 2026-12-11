import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("privacy-policy", "ru");

export default function Page() {
  return <PolicyPage slug="privacy-policy" locale="ru" />;
}
