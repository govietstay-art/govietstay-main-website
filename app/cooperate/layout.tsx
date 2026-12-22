import RootDocument, { rootMetadata } from "../../components/RootDocument";

// Pages below /cooperate share the partner registration card, not the default tour photo.
export const metadata = { ...rootMetadata, openGraph: { ...rootMetadata.openGraph, images: [{ url: "/cooperate/opengraph-image", width: 1200, height: 630, alt: "Hợp tác cùng GoVietStay – Đăng ký đối tác du lịch" }] } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="vi" surface="supplier-registration">{children}</RootDocument>;
}
