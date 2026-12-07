import {createClient} from "@supabase/supabase-js";
import {BUCKET,secret,hash,checkOrigin,readSmallBody,apiError,supplierServer} from "../../../../lib/supplierRegistrationServer";
export const runtime="nodejs";
export async function POST(request:Request){
 try{
  checkOrigin(request);const service=supplierServer();
  const bearer=request.headers.get("authorization")||"";
  if(!bearer.startsWith("Bearer "))return Response.json({error:"Forbidden"},{status:403});
  const scoped=createClient(process.env.SUPPLIER_SUPABASE_URL!,(process.env.SUPPLIER_SUPABASE_PUBLIC_KEY||process.env.SUPPLIER_SUPABASE_SERVICE_KEY)!,{global:{headers:{Authorization:bearer}},auth:{persistSession:false,autoRefreshToken:false}});
  const {data:admin,error}=await scoped.rpc("is_govietstay_admin");
  if(error||!admin)return Response.json({error:"Forbidden"},{status:403});
  const body=JSON.parse((await readSmallBody(request,2048)).toString());
  if(!/^[0-9a-f-]{36}$/i.test(body.id))throw new Error("Invalid profile");
  if(body.action==="file"){
   const {data:row,error}=await scoped.from("suppliers").select("registration_profile,proposed_profile").eq("id",body.id).single();
   if(error)throw new Error("Không tìm thấy hồ sơ.");
   const path=(row.proposed_profile||row.registration_profile)?.file_path;
   if(!path||!/^[a-f0-9]{64}\.pdf$/.test(path))throw new Error("Hồ sơ chưa có file bảng giá.");
   const {data,error:err}=await service.storage.from(BUCKET).createSignedUrl(path,60,{download:"bang-gia-doi-tac.pdf"});
   if(err)throw new Error("Không tải được file.");
   return Response.json({url:data.signedUrl},{headers:{"Cache-Control":"no-store"}});
  }
  if(!["link","revoke"].includes(body.action))throw new Error("Invalid action");
  const token=body.action==="link"?secret():null;
  const result=await scoped.rpc("admin_supplier_link",{p_id:body.id,p_hash:token?hash(token):null});
  if(result.error)throw new Error("Không cập nhật được link.");
  return Response.json({ok:true,url:token?new URL("/cooperate/update",request.headers.get("origin")!).href+"#"+token:null},{headers:{"Cache-Control":"no-store"}});
 }catch(e){return apiError(e);}
}
