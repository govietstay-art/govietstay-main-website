import RootDocument, { rootMetadata } from "../../components/RootDocument";
import type { Metadata } from "next";

// Payment links are shared privately (WhatsApp, Telegram, email). The preview
// must be neutral and identical for every link: never put the guest's name,
// amount, dates or tour into this metadata.
const PAY_TITLE = "Secure payment link | GoVietStay";
const PAY_DESCRIPTION = "Your private GoVietStay booking payment page. Please check the details with your GoVietStay contact before paying.";
const PAY_IMAGE = { url: "/og/govietstay-secure-payment.jpg", width: 1200, height: 630, alt: "GoVietStay" };

export const metadata: Metadata = {
  ...rootMetadata,
  title: { absolute: PAY_TITLE },
  description: PAY_DESCRIPTION,
  robots: { index: false, follow: false },
  referrer: "no-referrer",
  openGraph: { type: "website", siteName: "GoVietStay", title: PAY_TITLE, description: PAY_DESCRIPTION, images: [PAY_IMAGE] },
  twitter: { card: "summary_large_image", title: PAY_TITLE, description: PAY_DESCRIPTION, images: [PAY_IMAGE.url] },
};

function PayLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en"><PayLayout>{children}</PayLayout></RootDocument>;
}
