import type { ComponentType, ReactNode } from "react";
import HtMore from "./HtMore";
import HtConcierge from "./HtConcierge";
import HtGolf from "./HtGolf";
import BHtADayAsALocal from "./pages/BHtADayAsALocal/BHtADayAsALocal";
import BHtCostOfLiving from "./pages/BHtCostOfLiving/BHtCostOfLiving";
import BHtDestinationComparison from "./pages/BHtDestinationComparison/BHtDestinationComparison";
import BHtForestOceanHotSpring from "./pages/BHtForestOceanHotSpring/BHtForestOceanHotSpring";
import BHtGettingHere from "./pages/BHtGettingHere/BHtGettingHere";
import BHtGolfAndResortPlanning from "./pages/BHtGolfAndResortPlanning/BHtGolfAndResortPlanning";
import BHtHiddenHoTramExpedition from "./pages/BHtHiddenHoTramExpedition/BHtHiddenHoTramExpedition";
import BHtHoTramResortDiscovery from "./pages/BHtHoTramResortDiscovery/BHtHoTramResortDiscovery";
import BHtHome from "./pages/BHtHome/BHtHome";
import BHtLocalLife from "./pages/BHtLocalLife/BHtLocalLife";
import BHtLongStay from "./pages/BHtLongStay/BHtLongStay";
import BHtOmakaseHoTram from "./pages/BHtOmakaseHoTram/BHtOmakaseHoTram";
import BHtSunriseToSunset from "./pages/BHtSunriseToSunset/BHtSunriseToSunset";
import BHtWeatherAndSea from "./pages/BHtWeatherAndSea/BHtWeatherAndSea";
import BHtWhereToLive from "./pages/BHtWhereToLive/BHtWhereToLive";
// Frame rules last so they win over the page CSS above.
import "./HtFrame.css";

// English Ho Tram pages in design B, by slug ("" is the hub).
export type BSlots = { slots?: Record<string, ReactNode> };
export const B_HOTRAM: Record<string, ComponentType<BSlots>> = {
  "a-day-as-a-local": BHtADayAsALocal,
  "cost-of-living": BHtCostOfLiving,
  "destination-comparison": BHtDestinationComparison,
  "forest-ocean-hot-spring": BHtForestOceanHotSpring,
  "getting-here": BHtGettingHere,
  "golf-and-resort-planning": BHtGolfAndResortPlanning,
  "hidden-ho-tram-expedition": BHtHiddenHoTramExpedition,
  "ho-tram-resort-discovery": BHtHoTramResortDiscovery,
  "": BHtHome,
  "local-life": BHtLocalLife,
  "long-stay": BHtLongStay,
  "omakase-ho-tram": BHtOmakaseHoTram,
  "sunrise-to-sunset": BHtSunriseToSunset,
  "weather-and-sea": BHtWeatherAndSea,
  "where-to-live": BHtWhereToLive,
};

// New experiences placed into the existing pages (quote on request, no new URLs).
export const B_HOTRAM_SLOTS: Record<string, () => Record<string, ReactNode>> = {
  "": () => ({ more: <HtMore />, concierge: <HtConcierge /> }),
  "golf-and-resort-planning": () => ({ golf: <HtGolf /> }),
};
