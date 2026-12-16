import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IntelligencePreview from "../../../components/admin-v5/IntelligencePreview";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title:"Central Intelligence | Admin staging",robots:{index:false,follow:false},referrer:"no-referrer" };
export default function Page(){
  // No fallback to production, no production secrets, no implicit activation.
  const url=process.env.GVS_CI_STAGING_URL;
  const key=process.env.GVS_CI_STAGING_PUBLISHABLE_KEY;
  if(process.env.VERCEL_ENV!=="preview"||process.env.GVS_CI_ADMIN_PREVIEW!=="1"||
    url!=="https://chzwudzcocljcadlayus.supabase.co"||!key||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))notFound();
  return <IntelligencePreview url={url} publishableKey={key}/>;
}
