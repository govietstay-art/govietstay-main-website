import {createClient} from "@supabase/supabase-js";
import {handleOverview,unavailable,ictDate} from "../../../../../lib/central-intelligence/overview";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
// Phase 1: isolated preview only. Never connect to production or use a service key.
export async function GET(request: Request) {
  const url=process.env.GVS_CI_STAGING_URL;
  const key=process.env.GVS_CI_STAGING_PUBLISHABLE_KEY;
  if(process.env.VERCEL_ENV!=="preview"||process.env.GVS_CI_ADMIN_PREVIEW!=="1"||
     url!=="https://chzwudzcocljcadlayus.supabase.co"||!key||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) return unavailable();
  const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},
    global:{headers:{Authorization:request.headers.get("authorization")||""}}});
  let userId: string | undefined;
  return handleOverview(request,{
    expectedSource:"staging-fixture",
    authenticate:async token=>{
      const {data,error}=await db.auth.getUser(token);
      userId=!error?data.user?.id:undefined;
      return !!userId;
    },
    isOwner:async ()=>{
      if(!userId)return false;
      const {data,error}=await db.from("staff_profiles").select("role,active").eq("auth_user_id",userId).maybeSingle();
      return !error&&data?.role==="owner"&&data.active===true;
    },
    readOverview:async ()=>{
      const asOf=new Date().toISOString();
      return {total:3,pending:2,approved:1,other:0,latestImport:asOf,
        asOf,source:"staging-fixture",
        dailyImports30d:[
          {date:ictDate(new Date(Date.parse(asOf)-86400000).toISOString()),imported:1,currentPending:0,currentApproved:1},
          {date:ictDate(asOf),imported:2,currentPending:2,currentApproved:0}
        ]};
    }
  });
}
