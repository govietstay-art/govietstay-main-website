import RootDocument, { rootMetadata } from "../../components/RootDocument";
import type { Metadata } from "next";

export const metadata: Metadata = {
  ...rootMetadata,
  other: { "content-language": "tr-TR", "applicable-device": "pc,mobile" },
};

function TurkeyLayout({ children }: { children: React.ReactNode }) {
  return <div lang="tr-TR">{children}</div>;
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="tr-TR"><TurkeyLayout>{children}</TurkeyLayout></RootDocument>;
}
