import { headers } from "next/headers";
import RootDocument, { rootMetadata, type RootSurface } from "../../components/RootDocument";

export const metadata = rootMetadata;

// Admin is private and never cached, so it can keep reading the surface set by proxy.ts.
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const value = (await headers()).get("x-govietstay-surface");
  const surface: RootSurface = value === "travel-kit" || value === "supplier-registration" ? value : "site";
  return <RootDocument surface={surface}>{children}</RootDocument>;
}
