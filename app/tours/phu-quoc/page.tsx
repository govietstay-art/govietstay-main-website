import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import BPhuQuocTours from "../../../components/b/pages/BPhuQuocTours/BPhuQuocTours";
import BPqBook from "../../../components/b/BPqBook";
import BPqDetails from "../../../components/b/BPqDetails";
import "../../../components/b/BTourDialog.css";
import "../../../components/b/BExtras.css";

const canonical = "https://www.govietstay.com/tours/phu-quoc";
const russian = "https://www.govietstay.com/ru/tours/phu-quoc";

export const metadata: Metadata = {
  title: "Phu Quoc Tours — Prices, Booking & Secure Deposit",
  description:
    "Join-in and private Phu Quoc tours with published prices, a GoVietStay booking form, local support and bank transfer instructions and an automatic 30% deposit estimate.",
  alternates: {
    canonical,
    languages: hreflangFor(canonical, { en: canonical, ru: russian, "x-default": canonical }),
  },
  openGraph: {
    title: "Phu Quoc Tours | GoVietStay",
    description:
      "Choose a Phu Quoc tour, send one booking request and view a 30% deposit estimate and bank transfer details.",
    url: canonical,
    images: [
      {
        url: "/og/tour-phuquoc-johns-trip3-may-rut-trong.jpg",
        alt: "Phu Quoc tours",
      },
    ],
  },
};

export default function Page() {
  // Design B. The Russian page keeps PhuQuocJohnsCatalog.
  return <BPhuQuocTours slots={{ book: <BPqBook />, details: <BPqDetails /> }} />;
}
