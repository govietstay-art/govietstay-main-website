import {createHmac,randomBytes,timingSafeEqual,createHash} from "node:crypto";
import {createClient} from "@supabase/supabase-js";
import {CHALLENGE_MIN_AGE_MS} from "./supplierRegistration";
export const BUCKET="supplier-rate-cards";
export function supplierServer(){
 if(process.env.SUPPLIER_REGISTRATION_ENABLED!=="true")throw new Error("Registration unavailable");
 const url=process.env.SUPPLIER_SUPABASE_URL;
 const gateway=process.env.SUPPLIER_GATEWAY_URL,gatewayKey=process.env.SUPPLIER_GATEWAY_SECRET;
 const key=process.env.SUPPLIER_SUPABASE_SERVICE_KEY||(gateway?"scoped-supplier-gateway":undefined);
 if(!url||!key||!process.env.SUPPLIER_REGISTRATION_SECRET||(gateway&&!gatewayKey))throw new Error("Registration unavailable");
 const scopedFetch:typeof fetch=async(input,init)=>{
  const destination=new URL(typeof input==="string"?input:input instanceof URL?input.href:input.url);
  if(destination.origin!==new URL(url).origin)throw new Error("Registration unavailable");
  const headers=new Headers(init?.headers);headers.delete("authorization");headers.delete("apikey");headers.set("x-supplier-gateway-key",gatewayKey!);
  return fetch(gateway+"?path="+encodeURIComponent(destination.pathname+destination.search),{...init,headers});
 };
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},...(gateway?{global:{fetch:scopedFetch}}:{})});
}
export function secret(){return randomBytes(32).toString("hex");}
export function hash(value:string){return createHash("sha256").update(value).digest("hex");}
function sign(value:string){return createHmac("sha256",process.env.SUPPLIER_REGISTRATION_SECRET||"").update(value).digest("hex");}
export function challenge(){const value=`${Date.now()}.${secret()}`;return value+"."+sign(value);}
export function checkChallenge(value:string){
 const parts=value.split(".");if(parts.length!==3)return false;
 const expected=sign(parts.slice(0,2).join("."));
 const age=Date.now()-Number(parts[0]);
 return /^[a-f0-9]{64}$/.test(parts[2])&&timingSafeEqual(Buffer.from(expected),Buffer.from(parts[2]))&&age>=CHALLENGE_MIN_AGE_MS&&age<3600000;
}
export function checkOrigin(request:Request){
 const origin=request.headers.get("origin");
 const expected=process.env.SUPPLIER_PUBLIC_ORIGIN||(process.env.VERCEL_URL?"https://"+process.env.VERCEL_URL:new URL(request.url).origin);
 // Next dev can resolve request.url to the bind address (0.0.0.0).
 const local=process.env.NODE_ENV==="development"&&origin&&/^http:\/\/localhost:\d+$/.test(origin)&&new URL(origin).host===request.headers.get("host");
 if(!origin||(origin!==expected&&!local))throw new Error("Invalid origin");
}
export async function rateLimit(request:Request,scope:string){
 const db=supplierServer();
 // Vercel replaces x-vercel-forwarded-for. Do not trust user-controlled first forwarded values.
 const ip=request.headers.get("x-vercel-forwarded-for")||request.headers.get("x-real-ip")||"unknown";
 const {data,error}=await db.rpc("supplier_registration_rate",{p_key:sign(scope+":"+ip)});
 if(error)throw new Error("Registration unavailable");
 if(!data)throw new Error("Too many requests");
 return db;
}
export async function readSmallBody(request:Request,max=6*1024*1024){
 if(Number(request.headers.get("content-length")||0)>max)throw new Error("Body too large");
 const reader=request.body?.getReader();if(!reader)throw new Error("Invalid body");
 const chunks:Uint8Array[]=[];let size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>max){await reader.cancel();throw new Error("Body too large");}chunks.push(value);}
 return Buffer.concat(chunks);
}
export async function validatedPdf(file:File){
 if(file.size<10||file.size>3145728||file.type!=="application/pdf"||!file.name.toLowerCase().endsWith(".pdf"))throw new Error("Chỉ nhận PDF tối đa 3 MB; có thể dán link bảng giá thay thế.");
 const bytes=Buffer.from(await file.arrayBuffer()),text=bytes.toString("latin1");
 // Restrict uploads; keep private and force downloads. Reject encrypted/active PDFs.
 if(!text.startsWith("%PDF-")||!text.trimEnd().endsWith("%%EOF")||/\/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|Encrypt)\b|#[0-9a-f]{2}/i.test(text))throw new Error("PDF không hợp lệ hoặc có nội dung chủ động. Vui lòng dùng PDF tĩnh.");
 return bytes;
}
export function apiError(e:unknown){
 const msg=e instanceof Error?e.message:"";
 const unavailable=msg==="Registration unavailable";
 const status=unavailable?503:msg==="Too many requests"?429:msg==="Invalid or expired link"?404:400;
 const error=unavailable?"Form chưa sẵn sàng. Vui lòng thử lại sau.":msg==="Too many requests"?"Bạn thao tác quá nhiều lần. Vui lòng thử lại sau.":msg==="Invalid or expired link"?"Link không còn hiệu lực. Vui lòng liên hệ GoVietStay.":msg||"Không xử lý được yêu cầu.";
 return Response.json({ok:false,error},{status,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}});
}
