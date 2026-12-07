import {validateProfile} from "../../../../lib/supplierRegistration";
import {BUCKET,secret,hash,challenge,checkChallenge,checkOrigin,rateLimit,readSmallBody,validatedPdf,apiError,supplierServer} from "../../../../lib/supplierRegistrationServer";
export const runtime="nodejs";
const headers={"Cache-Control":"no-store","Referrer-Policy":"no-referrer"};
export async function GET(){try{supplierServer();return Response.json({challenge:challenge()},{headers});}catch(e){return apiError(e);}}
export async function POST(request:Request){
 let uploaded:string|undefined;
 let db:ReturnType<typeof supplierServer>|undefined;
 try{
  checkOrigin(request);
  db=await rateLimit(request,"supplier-write");
  const bytes=await readSmallBody(request);
  const form=await new Request(request.url,{method:"POST",headers:{"Content-Type":request.headers.get("content-type")||""},body:bytes}).formData();
  if(!checkChallenge(String(form.get("challenge")||""))){
   return Response.json(
    {ok:false,code:"CHALLENGE_INVALID",error:"Chưa xác thực được lượt gửi. Vui lòng nhấn Gửi lại."},
    {status:409,headers},
   );
  }
  if(form.get("consent")!=="true")throw new Error("Vui lòng đồng ý xử lý thông tin đăng ký.");
  const profile=validateProfile(JSON.parse(String(form.get("profile")||"null")));
  const existing=String(form.get("edit_token")||"");
  if(existing&&!/^[a-f0-9]{64}$/.test(existing))throw new Error("Invalid or expired link");
  // Validate the edit secret before allowing a file upload.
  if(existing){const {error}=await db.rpc("supplier_registration_read",{p_hash:hash(existing)});if(error)throw new Error("Invalid or expired link");}
  const file=form.get("file");
  if(file instanceof File&&file.size){
   const pdf=await validatedPdf(file);uploaded=secret()+".pdf";
   const {error}=await db.storage.from(BUCKET).upload(uploaded,pdf,{contentType:"application/pdf",upsert:false});
   if(error)throw new Error("Không lưu được file bảng giá. Vui lòng thử lại.");
   profile.file_path=uploaded;profile.file_name=file.name.replace(/[^\p{L}\p{N}._ -]/gu,"").slice(0,120);
  }
  const token=existing||secret();
  const {error}=await db.rpc("supplier_registration_submit",{p_profile:profile,p_hash:hash(token),p_existing_hash:existing?hash(existing):null});
  if(error)throw new Error(existing?"Invalid or expired link":"Không lưu được hồ sơ. Vui lòng thử lại.");
  return Response.json({ok:true,edit_token:token},{headers});
 }catch(e){if(uploaded&&db)await db.storage.from(BUCKET).remove([uploaded]);return apiError(e);}
}
