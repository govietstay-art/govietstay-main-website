export const CHALLENGE_MIN_AGE_MS=2000;
export const SERVICES = {transport:"Xe vận chuyển",guide:"Hướng dẫn viên",jeep:"Jeep",cruise:"Tàu / du thuyền",tour:"Tour",hotel:"Lưu trú",other:"Dịch vụ khác"} as const;
export type Service = keyof typeof SERVICES;
export const STATUSES:Record<string,string> = {pending:"Chờ duyệt",approved:"Đã duyệt",researched:"Nguồn công khai — chưa liên hệ",rejected:"Từ chối",merged:"Đã gộp"};
export type SupplierProfile = {
 name:string;contact_name:string;phone:string;channel:string;handle:string;services:Service[];service_area:string;
 email:string;website:string;price_link:string;terms:string;intro:string;languages:string;capacity:string;license:string;
 file_path?:string;file_name?:string;
};
export const EMPTY_PROFILE:SupplierProfile={name:"",contact_name:"",phone:"",channel:"Zalo",handle:"",services:[],service_area:"",email:"",website:"",price_link:"",terms:"",intro:"",languages:"",capacity:"",license:""};
export function normalizePhone(value:string){
 let s=value.replace(/[\s().-]/g,"").replace(/^00/,"+");
 if(/^0\d{8,10}$/.test(s)) s="+84"+s.slice(1);
 if(/^84\d{8,10}$/.test(s)) s="+"+s;
 return s;
}
export function safeUrl(value:string){
 if(!value)return "";
 try{const u=new URL(value);return u.protocol==="https:"&&!u.username&&!u.password?u.href:"";}catch{return "";}
}
export function validateProfile(raw:unknown):SupplierProfile{
 if(!raw||typeof raw!=="object"||Array.isArray(raw))throw new Error("Dữ liệu không hợp lệ.");
 const r=raw as Record<string,unknown>;
 const p={...EMPTY_PROFILE};
 for(const k of Object.keys(EMPTY_PROFILE).filter(k=>k!=="services")){
  const limit=["intro","terms"].includes(k)?3000:500;
  if(r[k]!==undefined&&typeof r[k]!=="string")throw new Error("Dữ liệu không hợp lệ.");
  const v=String(r[k]||"").trim();
  if(v.length>limit||/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(v))throw new Error("Thông tin quá dài hoặc chứa ký tự không hợp lệ.");
  (p as unknown as Record<string,unknown>)[k]=v;
 }
 if(!Array.isArray(r.services)||!r.services.length||r.services.length>7||r.services.some(s=>typeof s!=="string"||!Object.hasOwn(SERVICES,s)))throw new Error("Chọn ít nhất một nhóm dịch vụ.");
 p.services=[...new Set(r.services)] as Service[];
 p.phone=normalizePhone(p.phone);p.email=p.email.toLowerCase();
 if(!/^\+?\d{9,15}$/.test(p.phone))throw new Error("Vui lòng kiểm tra số điện thoại và mã quốc gia.");
 if(!p.name||!p.contact_name||!p.service_area)throw new Error("Vui lòng điền các thông tin bắt buộc.");
 if(!["Zalo","WhatsApp","Telegram"].includes(p.channel))throw new Error("Chọn kênh liên hệ.");
 if(p.channel==="Telegram"&&!/^@?[A-Za-z][A-Za-z0-9_]{4,31}$/.test(p.handle))throw new Error("Nhập username Telegram hợp lệ.");
 if(p.channel!=="Telegram"){
  p.handle=normalizePhone(p.handle||p.phone);
  if(!/^\+?\d{9,15}$/.test(p.handle))throw new Error("Kiểm tra số liên hệ Zalo / WhatsApp.");
 }
 if(p.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email))throw new Error("Email không hợp lệ.");
 for(const key of ["website","price_link"] as const){if(p[key]&&!safeUrl(p[key]))throw new Error("Link cần bắt đầu bằng https://.");}
 return p;
}
export function contactUrl(p:Pick<SupplierProfile,"channel"|"handle"|"phone">){
 if(!["Telegram","WhatsApp","Zalo"].includes(p.channel))return "";
 const h=p.handle||p.phone;
 if(p.channel==="Telegram")return /^@?[A-Za-z][A-Za-z0-9_]{4,31}$/.test(h)?"https://t.me/"+h.replace(/^@/,""):"";
 const phone=normalizePhone(h);if(!/^\+?\d{9,15}$/.test(phone))return "";
 return p.channel==="WhatsApp"?"https://wa.me/"+phone.replace(/\D/g,""):"https://zalo.me/"+phone.replace(/\D/g,"");
}
