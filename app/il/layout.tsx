import RootDocument, { rootMetadata } from "../../components/RootDocument";
import type { Metadata } from "next";
import "../../components/b/home/BHome.css";

export const metadata: Metadata = {
  ...rootMetadata,
  other: { "content-language": "he-IL" },
};

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="he-IL" dir="rtl">
      {children}
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <RootDocument locale="he-IL">
      <Layout>{children}</Layout>
    </RootDocument>
  );
}
