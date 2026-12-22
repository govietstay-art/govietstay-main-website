import RootDocument, { rootMetadata } from "../../components/RootDocument";
import type {ReactNode} from "react";
// Global Organization and WebSite entities are authored once in components/RootDocument.tsx.
function KoreanLayout({children}:{children:ReactNode}){return <>{children}</>;}

export const metadata = rootMetadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="ko-KR"><KoreanLayout>{children}</KoreanLayout></RootDocument>;
}
