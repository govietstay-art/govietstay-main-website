import { ruShare } from "@/lib/seo/ruShare";
import ConnectPage, { connectMetadata } from "../../../components/social/ConnectPage";

export const metadata = ruShare("/ru/social", connectMetadata("ru"));

export default function Page() {
  return <ConnectPage locale="ru" />;
}
