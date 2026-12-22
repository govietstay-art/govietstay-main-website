import RootDocument, { rootMetadata } from "../../components/RootDocument";

export const metadata = rootMetadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="id-ID">{children}</RootDocument>;
}
