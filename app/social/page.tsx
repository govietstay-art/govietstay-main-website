import BSocial from "../../components/b/pages/BSocial/BSocial";
import { ConnectPageSchemas, connectMetadata } from "../../components/social/ConnectPage";

export const metadata = connectMetadata("en");

export default function Page() {
  return (
    <>
      <ConnectPageSchemas locale="en" />
      {/* Design B; metadata and structured data unchanged. */}
      <BSocial />
    </>
  );
}
