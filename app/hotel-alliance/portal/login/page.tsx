import type { Metadata } from "next";
import { Suspense } from "react";
import LoginClient from "./LoginClient";

export const metadata: Metadata = {
  title: "Đăng nhập cổng đối tác (bản thử) | GoVietStay",
  description: "Bản thử nội bộ, dữ liệu giả.",
  robots: { index: false, follow: false, nocache: true },
};

export default function Page() {
  return <Suspense fallback={null}><LoginClient /></Suspense>;
}
