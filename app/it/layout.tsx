import RootDocument, { rootMetadata } from "../../components/RootDocument";
import type {Metadata} from "next";
export const metadata:Metadata={
  ...rootMetadata,other:{"content-language":"it-IT","applicable-device":"pc,mobile"}};
function ItalyLayout({children}:{children:React.ReactNode}){return <div lang="it-IT">{children}</div>}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="it"><ItalyLayout>{children}</ItalyLayout></RootDocument>;
}
