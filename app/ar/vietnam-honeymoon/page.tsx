import type { Metadata } from "next";
import ArabicStayLanding, {
  arabicStayMetadata,
} from "../../../components/seo/ArabicStayLanding";
import StayFrame from "../_components/StayFrame";
import { upgradedStayMetadata } from "../../../components/seo/StayPageUpgrade";
export const metadata: Metadata = upgradedStayMetadata(
  arabicStayMetadata("honeymoon"),
  "ar",
  "honeymoon",
);
export default function Page() {
  return (
    <StayFrame honeymoon>
      <ArabicStayLanding topic="honeymoon" />
    </StayFrame>
  );
}
