import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Ba Na Hills Tour & Golden Bridge | GoVietStay" },
  description:
    "Ba Na Hills and Golden Bridge tour from Da Nang with clear inclusions, English-language support options and local GoVietStay booking assistance.",
  alternates: {
    canonical: "https://www.govietstay.com/tours/ba-na-hills",
    languages: { en: "https://www.govietstay.com/tours/ba-na-hills", ru: "https://www.govietstay.com/ru/tours/ba-na-hills", "x-default": "https://www.govietstay.com/tours/ba-na-hills" },
  },
  openGraph: {
    type: "website",
    siteName: "GoVietStay",
    url: "https://www.govietstay.com/tours/ba-na-hills",
    images: [{ url: "/og/ba-na-hills.jpg", width: 1200, height: 630, alt: "Ba Na Hills Golden Bridge" }],
  },
};

export default function BaNaLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
