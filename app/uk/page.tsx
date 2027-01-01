import GuidePage, { meta } from "./GuidePage";
import { guides } from "./guides";
export const metadata = meta(guides[0]);
export default function Page() {
  return <GuidePage g={guides[0]} />;
}
