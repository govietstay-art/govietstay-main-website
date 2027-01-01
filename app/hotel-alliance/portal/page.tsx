import type { Metadata } from "next";
import PortalClient from "./PortalClient";

// Stay Alliance 2027 P0 preview: synthetic data in the browser only.
export const metadata: Metadata = {
  title: "Cổng đối tác Stay Alliance (bản thử) | GoVietStay",
  description: "Bản thử nội bộ, dữ liệu giả.",
  robots: { index: false, follow: false, nocache: true },
};

export default function Page() {
  return <PortalClient />;
}
