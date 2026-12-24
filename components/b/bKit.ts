import type { ComponentType } from "react";
import BKitIndex from "./pages/BKitIndex/BKitIndex";
import BKitArrival from "./pages/BKitArrival/BKitArrival";
import BKitDaNang from "./pages/BKitDaNang/BKitDaNang";
import BKitEsim from "./pages/BKitEsim/BKitEsim";
import BKitExplore from "./pages/BKitExplore/BKitExplore";
import BKitHoiAn from "./pages/BKitHoiAn/BKitHoiAn";
import BKitHue from "./pages/BKitHue/BKitHue";
import BKitMoney from "./pages/BKitMoney/BKitMoney";
import BKitPhrases from "./pages/BKitPhrases/BKitPhrases";
import BKitPhuQuoc from "./pages/BKitPhuQuoc/BKitPhuQuoc";
import BKitSafety from "./pages/BKitSafety/BKitSafety";
import BKitTools from "./pages/BKitTools/BKitTools";
import BKitWeather from "./pages/BKitWeather/BKitWeather";

// English Travel Kit pages in design B; "" is the hub at /en/travel-kit.
export const B_KIT: Record<string, ComponentType> = {
  "": BKitIndex,
  "arrival": BKitArrival,
  "da-nang": BKitDaNang,
  "esim": BKitEsim,
  "explore": BKitExplore,
  "hoi-an": BKitHoiAn,
  "hue": BKitHue,
  "money": BKitMoney,
  "phrases": BKitPhrases,
  "phu-quoc": BKitPhuQuoc,
  "safety": BKitSafety,
  "tools": BKitTools,
  "weather": BKitWeather,
};
