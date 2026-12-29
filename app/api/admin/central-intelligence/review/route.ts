import {createClient} from "@supabase/supabase-js";
import {handleReview,reviewUnavailable} from "../../../../../lib/central-intelligence/review";
export const dynamic="force-dynamic";
export const runtime="nodejs";
// No production access. Provider activation requires separately approved staging read contract.
// Only explicitly labelled synthetic staging records; no fallback, service-role keys or writes.
export async function GET(request:Request){
 const url=process.env.GVS_CI_STAGING_URL,key=process.env.GVS_CI_STAGING_PUBLISHABLE_KEY;
 if(process.env.VERCEL_ENV!=="preview"||process.env.GVS_CI_ADMIN_PREVIEW!=="1"||
    process.env.GVS_CI_STAGING_REVIEW_READ!=="1"||url!=="https://chzwudzcocljcadlayus.supabase.co"||
    !key||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))return reviewUnavailable();
 const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},
  global:{headers:{Authorization:request.headers.get("authorization")||""}}});
 let userId:string|undefined;
 return handleReview(request,{
  expectedSource:"staging-fixture",
  authenticate:async token=>{const {data,error}=await db.auth.getUser(token);userId=!error?data.user?.id:undefined;return !!userId;},
  isOwner:async()=>{if(!userId)return false;const {data,error}=await db.from("staff_profiles").select("role,active").eq("auth_user_id",userId).maybeSingle();return !error&&data?.role==="owner"&&data.active===true;},
  readQueue:async()=>{const {data,error}=await db.rpc("gvs_ci_review_candidates");return error?null:data;}
 });
}
