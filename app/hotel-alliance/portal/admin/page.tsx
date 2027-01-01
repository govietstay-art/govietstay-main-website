import type { Metadata } from "next";
import AdminClient from "./AdminClient";

export const metadata: Metadata = {
  title: "Duyệt hồ sơ Stay Alliance (bản thử) | GoVietStay",
  description: "Bản thử nội bộ, dữ liệu giả.",
  robots: { index: false, follow: false, nocache: true },
};

export default function Page() {
  return <AdminClient />;
}
