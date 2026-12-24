import BBookingPolicy from "../../components/b/pages/BBookingPolicy/BBookingPolicy";
import { PolicyPageSchemas, policyMetadata } from "../../components/policy/PolicyPage";

export const metadata = policyMetadata("booking-policy");

export default function Page() {
  return <><PolicyPageSchemas slug="booking-policy" /><BBookingPolicy /></>; // design B, same metadata and structured data
}
