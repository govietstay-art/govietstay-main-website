import ItalySupportFrame from "../_seo/ItalySupportFrame";
import PolicyPage, { policyMetadata } from "../../../components/policy/PolicyPage";

export const metadata = policyMetadata("booking-policy", "it");

export default function Page() {
  return <ItalySupportFrame topic="condizioni di prenotazione"><PolicyPage slug="booking-policy" locale="it" /></ItalySupportFrame>;
}
