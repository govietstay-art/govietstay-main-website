import ConnectPage, { connectMetadata } from "../../../components/social/ConnectPage";

export const metadata = connectMetadata("de");

export default function Page() {
  return <ConnectPage locale="de" />;
}
