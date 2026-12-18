import type { Metadata } from "next";
import {notFound} from "next/navigation";
import BosOwnerHome from "../../../components/admin-v5/bos/BosOwnerHome";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {title: "GVS-BOS 2027 | GoVietStay Admin", robots: {index: false, follow: false},referrer:"no-referrer"};
export default function BosPage() {
  if (process.env.VERCEL_ENV !== "production") notFound();
  return <BosOwnerHome />;
}
