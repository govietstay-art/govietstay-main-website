import RootDocument, { rootMetadata } from "../../components/RootDocument";
import type {Metadata} from "next";
export const metadata:Metadata={
  ...rootMetadata,other:{"content-language":"en-PH","applicable-device":"pc,mobile"}};
function PhilippinesLayout({children}:{children:React.ReactNode}){return <div lang="en-PH">{children}</div>}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en-PH"><PhilippinesLayout>{children}</PhilippinesLayout></RootDocument>;
}
