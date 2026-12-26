import {attemptDone,attemptIdFor,sendTimeout} from "./bookingRequestId";
import {bookingModeFor,type BookingWriteMode} from "./liveHosts";
// Public key is intentionally public. Privileged booking and inquiry writes
// happen only in the verified, rate-limited Supabase Edge gateway.
const ENDPOINT="https://vscffgnxaexestnayvae.supabase.co/functions/v1/gvs-public-inquiry";
const PUBLIC_ANON_JWT="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZzY2ZmZ254YWV4ZXN0bmF5dmFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3MTM1MDcsImV4cCI6MjEwMzI4OTUwN30.FhrxtpFiodP-zxmANjNVh5Ujt_DXvNZNHJdHpZ0LxFk";
export type PublicInquiryPayload={
 product_code:string;product_name:string;source_page:string;
 full_name:string;whatsapp:string;email?:string;tour_date?:string;
 adults:number;children:number;hotel?:string;details?:string;
 language?:string;website?:string;
};
/** Marketing attribution read from the existing first-party tracker storage. No PII. */
export type InquiryAttribution={
 utm_source?:string;utm_medium?:string;utm_campaign?:string;utm_content?:string;utm_term?:string;
 landing_path?:string;ref_code?:string;visitor_id?:string;session_id?:string;
};
const clip=(v:unknown,n=200)=>String(v??"").trim().slice(0,n);
/**
 * Same priority as public/govietstay-partner-tracking.js: URL UTMs, then the session UTMs the
 * tracker stored, then the 7-day gvs_marketing_attribution_v1 cookie set by /go/* routes.
 * Never throws; returns {} when storage is unavailable.
 */
export function readInquiryAttribution():InquiryAttribution{
 const out:InquiryAttribution={};
 if(typeof window==="undefined")return out;
 const keys=["utm_source","utm_medium","utm_campaign","utm_content","utm_term"] as const;
 try{
  const q=new URLSearchParams(window.location.search);
  let utm:Record<string,string>={};
  if(keys.some(k=>q.get(k)))keys.forEach(k=>{utm[k]=clip(q.get(k))});
  if(!utm.utm_source){try{utm=JSON.parse(sessionStorage.getItem("gvs_utm_session_v1")||"{}")||{}}catch{utm={}}}
  if(!utm.utm_source){
   const c=document.cookie.split("; ").find(x=>x.startsWith("gvs_marketing_attribution_v1="));
   if(c){const v=decodeURIComponent(c.slice(29)).split("|");utm={utm_source:v[0],utm_medium:v[1],utm_campaign:v[2],utm_content:v[3]}}
  }
  keys.forEach(k=>{const v=clip(utm[k]);if(v)out[k]=v});
 }catch{}
 try{const v=clip(sessionStorage.getItem("gvs_session_landing_v1"),500);if(v)out.landing_path=v}catch{}
 try{const a=JSON.parse(localStorage.getItem("gvs_partner_attribution_v2")||"null");
  const r=clip(a&&a.expiresAt>Date.now()?a.lastRef:"",80).toUpperCase();if(/^[A-Z0-9_-]{2,80}$/.test(r))out.ref_code=r}catch{}
 try{const v=clip(localStorage.getItem("gvs_visitor_id_v1"),120);if(v)out.visitor_id=v}catch{}
 try{const v=clip(sessionStorage.getItem("gvs_session_id_v1"),120);if(v)out.session_id=v}catch{}
 return out;
}
/**
 * Only the live sites save requests (lib/liveHosts.ts). The two values are fixed at build time in
 * next.config.ts, so the browser and the booking routes follow the same rule.
 */
export function inquiryWriteMode():BookingWriteMode{
 if(typeof window==="undefined")return "refused";
 return bookingModeFor(window.location.hostname,process.env.NEXT_PUBLIC_GVS_BUILD_ENV||undefined,process.env.NEXT_PUBLIC_GVS_BUILD_BRANCH||undefined);
}
export async function sendPublicInquiry(payload:PublicInquiryPayload):
 Promise<{inquiry_code:string;status:"pending";test?:true}>{
 const mode=inquiryWriteMode();
 if(mode==="refused")throw new Error("Request not saved. Please contact GoVietStay on WhatsApp.");
 if(mode==="test"){
  // Every form shows this code as is, so it must read as a test everywhere.
  return {inquiry_code:"TEST-NOT-SAVED-"+Math.random().toString(36).slice(2,7).toUpperCase(),status:"pending",test:true};
 }
 const r=await fetch(ENDPOINT,{method:"POST",
  headers:{apikey:PUBLIC_ANON_JWT,Authorization:"Bearer "+PUBLIC_ANON_JWT,"Content-Type":"application/json"},
  // `attribution` is ignored by the database until migration 20261211120000 is applied,
  // so existing forms keep working unchanged before and after.
  // `request_id` is likewise ignored until migration 20261224100000 is applied.
  body:JSON.stringify({...payload,request_id:attemptIdFor(payload),attribution:readInquiryAttribution()}),cache:"no-store",signal:sendTimeout()});
 const j=await r.json().catch(()=>null);
 if(!r.ok||!j?.inquiry_code)throw new Error("Request not saved. Please contact GoVietStay on WhatsApp.");
 attemptDone(payload);
 return {inquiry_code:j.inquiry_code,status:"pending"};
}
