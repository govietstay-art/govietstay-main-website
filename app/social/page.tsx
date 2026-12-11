import ConnectPage, { connectMetadata } from "../../components/social/ConnectPage";

export const metadata = connectMetadata("en");

export default function Page() {
  return <ConnectPage locale="en" />;
}
