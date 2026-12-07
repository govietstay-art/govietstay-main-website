import {hash,checkOrigin,rateLimit,readSmallBody,apiError} from "../../../../lib/supplierRegistrationServer";
export const runtime="nodejs";
export async function POST(request:Request){
 try{
  checkOrigin(request);const db=await rateLimit(request,"supplier-read");
  const body=JSON.parse((await readSmallBody(request,1024)).toString());
  if(!/^[a-f0-9]{64}$/.test(body.token))throw new Error("Invalid or expired link");
  const {data,error}=await db.rpc("supplier_registration_read",{p_hash:hash(body.token)});
  if(error)throw new Error("Invalid or expired link");
  return Response.json({ok:true,profile:data},{headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}});
 }catch(e){return apiError(e);}
}
