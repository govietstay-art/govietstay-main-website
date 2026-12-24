import type { ComponentType } from "react";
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

// English Ho Tram pages in design B, by slug ("" is the hub).
export const B_HOTRAM: Record<string, ComponentType> = {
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
