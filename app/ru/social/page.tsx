import ConnectPage, { connectMetadata } from "../../../components/social/ConnectPage";

export const metadata = connectMetadata("ru");

export default function Page() {
  return <ConnectPage locale="ru" />;
}
