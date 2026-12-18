import {createClient} from "@supabase/supabase-js";
import {handleSales} from "../../../../../lib/bos/adapters/salesRoute";
import {BOS_BRANCH} from "../../../../../lib/bos/preview";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
// Read-only. Enabled only on this branch's Preview AND when GVS_BOS_PROD_READ=1 (kill switch: remove the variable). Never exports a write method.
const URL_ = "https://vscffgnxaexestnayvae.supabase.co", KEY = "sb_publishable_BI1rIhiGB5cEUyJbnKGI5w_kCMI--oV";
export async function GET(request: Request) {
  const enabled = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_GIT_COMMIT_REF === BOS_BRANCH && process.env.GVS_BOS_PROD_READ === "1";
  const db = createClient(URL_, KEY, {auth: {persistSession: false, autoRefreshToken: false, detectSessionInUrl: false}, global: {headers: {Authorization: request.headers.get("authorization") || ""}}});
  let uid: string | undefined;
  return handleSales(request, {
    enabled,
    authenticate: async (t) => { const {data, error} = await db.auth.getUser(t); uid = !error ? data.user?.id : undefined; return !!uid; },
    isStaffAdmin: async () => { if (!uid) return false; const {data, error} = await db.from("staff_profiles").select("role,active").eq("auth_user_id", uid).maybeSingle(); return !error && data?.active === true && (data.role === "owner" || data.role === "admin"); },
    read: async (cols) => { const {data, error} = await db.from("gvs_public_inquiries").select(cols).order("created_at", {ascending: false}).limit(200); return error ? null : data; },
  });
}
