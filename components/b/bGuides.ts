import type { ComponentType, ReactNode } from "react";
import BBaNaHillsGoldenBridgeGuide from "./pages/BBaNaHillsGoldenBridgeGuide/BBaNaHillsGoldenBridgeGuide";
import BBestTimeToVisitDaNang from "./pages/BBestTimeToVisitDaNang/BBestTimeToVisitDaNang";
import BCentralVietnamItinerary from "./pages/BCentralVietnamItinerary/BCentralVietnamItinerary";
import BChamIslandSnorkelingGuide from "./pages/BChamIslandSnorkelingGuide/BChamIslandSnorkelingGuide";
import BDaNangAirportTransfer from "./pages/BDaNangAirportTransfer/BDaNangAirportTransfer";
import BDaNangFamilyTravel from "./pages/BDaNangFamilyTravel/BDaNangFamilyTravel";
import BDaNangItinerary4Days from "./pages/BDaNangItinerary4Days/BDaNangItinerary4Days";
import BDaNangMassageGuide from "./pages/BDaNangMassageGuide/BDaNangMassageGuide";
import BDaNangPrivateCar from "./pages/BDaNangPrivateCar/BDaNangPrivateCar";
import BDaNangToHoiAn from "./pages/BDaNangToHoiAn/BDaNangToHoiAn";
import BDaNangTravelGuide from "./pages/BDaNangTravelGuide/BDaNangTravelGuide";
import BHoTramTravelGuide from "./pages/BHoTramTravelGuide/BHoTramTravelGuide";
import BHoiAnDayTripFromDaNang from "./pages/BHoiAnDayTripFromDaNang/BHoiAnDayTripFromDaNang";
import BHueDayTripFromDaNang from "./pages/BHueDayTripFromDaNang/BHueDayTripFromDaNang";
import BThingsToDoInDaNang from "./pages/BThingsToDoInDaNang/BThingsToDoInDaNang";
import BVietnamEvisaGuide from "./pages/BVietnamEvisaGuide/BVietnamEvisaGuide";
import BWhereToStayInDaNang from "./pages/BWhereToStayInDaNang/BWhereToStayInDaNang";

// English travel guides (/travel/[slug]) in design B, by slug.
export const B_GUIDES: Record<string, ComponentType<{ slots?: Record<string, ReactNode> }>> = {
  "ba-na-hills-golden-bridge-guide": BBaNaHillsGoldenBridgeGuide,
  "best-time-to-visit-da-nang": BBestTimeToVisitDaNang,
  "central-vietnam-itinerary": BCentralVietnamItinerary,
  "cham-island-snorkeling-guide": BChamIslandSnorkelingGuide,
  "da-nang-airport-transfer": BDaNangAirportTransfer,
  "da-nang-family-travel": BDaNangFamilyTravel,
  "da-nang-itinerary-4-days": BDaNangItinerary4Days,
  "da-nang-massage-guide": BDaNangMassageGuide,
  "da-nang-private-car": BDaNangPrivateCar,
  "da-nang-to-hoi-an": BDaNangToHoiAn,
  "da-nang-travel-guide": BDaNangTravelGuide,
  "ho-tram-travel-guide": BHoTramTravelGuide,
  "hoi-an-day-trip-from-da-nang": BHoiAnDayTripFromDaNang,
  "hue-day-trip-from-da-nang": BHueDayTripFromDaNang,
  "things-to-do-in-da-nang": BThingsToDoInDaNang,
  "vietnam-evisa-guide": BVietnamEvisaGuide,
  "where-to-stay-in-da-nang": BWhereToStayInDaNang,
};
