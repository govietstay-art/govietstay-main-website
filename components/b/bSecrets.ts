import type { ComponentType } from "react";
import BSecretBaiRang from "./pages/BSecretBaiRang/BSecretBaiRang";
import BSecretBanCo from "./pages/BSecretBanCo/BSecretBanCo";
import BSecretCayDaNganNam from "./pages/BSecretCayDaNganNam/BSecretCayDaNganNam";
import BSecretGhenhBang from "./pages/BSecretGhenhBang/BSecretGhenhBang";
import BSecretHaiVanQuan from "./pages/BSecretHaiVanQuan/BSecretHaiVanQuan";
import BSecretHoaBac from "./pages/BSecretHoaBac/BSecretHoaBac";
import BSecretMuiNghe from "./pages/BSecretMuiNghe/BSecretMuiNghe";
import BSecretNamO from "./pages/BSecretNamO/BSecretNamO";
import BSecretNuiChua from "./pages/BSecretNuiChua/BSecretNuiChua";
import BSecretSanVooc from "./pages/BSecretSanVooc/BSecretSanVooc";

// Hidden Gems (/secret/[slug]) in design B, by slug.
export const B_SECRETS: Record<string, ComponentType> = {
  "bai-rang": BSecretBaiRang,
  "ban-co": BSecretBanCo,
  "cay-da-ngan-nam": BSecretCayDaNganNam,
  "ghenh-bang": BSecretGhenhBang,
  "hai-van-quan": BSecretHaiVanQuan,
  "hoa-bac": BSecretHoaBac,
  "mui-nghe": BSecretMuiNghe,
  "nam-o": BSecretNamO,
  "nui-chua": BSecretNuiChua,
  "san-vooc": BSecretSanVooc,
};
