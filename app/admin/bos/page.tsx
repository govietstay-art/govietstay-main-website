import type { Metadata } from "next";
import {notFound} from "next/navigation";
import BosOwnerHome from "../../../components/admin-v5/bos/BosOwnerHome";
import BosStagingHome from "../../../components/admin-v5/bos/BosStagingHome";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {title: "Sales RU · GVS-BOS | GoVietStay Admin", robots: {index: false, follow: false},referrer:"no-referrer"};
export default function BosPage() {
  // Production: real Admin session + production engine. Vercel Preview: staging data only. Anything else: hidden.
  if (process.env.VERCEL_ENV === "production") return <BosOwnerHome />;
  if (process.env.VERCEL_ENV === "preview" || process.env.GVS_BOS_STAGING_LOCAL === "1") return <BosStagingHome />;
  notFound();
}
