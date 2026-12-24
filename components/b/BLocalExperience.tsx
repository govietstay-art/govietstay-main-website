import type { ComponentType, ReactNode } from "react";
import PublicInquiryForm from "../PublicInquiryForm";
import BLeAfterDark from "./pages/BLeAfterDark/BLeAfterDark";
import BLeCityPulse from "./pages/BLeCityPulse/BLeCityPulse";
import BLeCityStories from "./pages/BLeCityStories/BLeCityStories";
import BLeInADay from "./pages/BLeInADay/BLeInADay";
import BLeLocalFlavors from "./pages/BLeLocalFlavors/BLeLocalFlavors";
import BLeLocalRider from "./pages/BLeLocalRider/BLeLocalRider";
import BLeTasteTrails from "./pages/BLeTasteTrails/BLeTasteTrails";

type BPage = ComponentType<{ slots?: Record<string, ReactNode> }>;
// English local-experience pages in design B, by slug. Night Bites has its own route folder.
export const B_LOCAL_EXPERIENCES: Record<string, BPage> = {
  "da-nang-after-dark-night-tour": BLeAfterDark,
  "da-nang-city-pulse-discovery": BLeCityPulse,
  "da-nang-city-stories-private-tour": BLeCityStories,
  "da-nang-in-a-day-private-tour": BLeInADay,
  "da-nang-local-flavors-explorer": BLeLocalFlavors,
  "da-nang-local-rider-motorbike-tour": BLeLocalRider,
  "da-nang-taste-trails-food-tour": BLeTasteTrails,
};

// Renders the B page with the page's own structured data and the same inquiry form as the previous English page.
export default function BLocalExperience({ slug, jsonLd, productName, sourcePage }: { slug: string; jsonLd: string; productName: string; sourcePage: string }) {
  const Page = B_LOCAL_EXPERIENCES[slug];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Page
        slots={{
          book: (
            <section className="part" id="inquiry">
              <h2 className="title">Send an inquiry</h2>
              <PublicInquiryForm productCode={slug} productName={productName} sourcePage={sourcePage} locale="en" />
            </section>
          ),
        }}
      />
    </>
  );
}
