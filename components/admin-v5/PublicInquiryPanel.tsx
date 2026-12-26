"use client";
import {useCallback,useEffect,useState} from "react";

type Inquiry={
 id:string;inquiry_code:string;created_at:string;source_page:string;product_name:string;
 full_name:string;whatsapp:string;email:string|null;tour_date:string|null;
 adults:number;children:number;language:string;hotel:string|null;details:string|null;status:string;
 // Present only after migration 20261211120000 (select("*") keeps the panel working before it).
 utm_source?:string|null;utm_campaign?:string|null;utm_content?:string|null;landing_path?:string|null;ref_code?:string|null;lead_id?:string|null;
};
const SOURCE_LABEL:Record<string,string>={google_maps:"Google Maps",google:"Google",threads:"Threads",instagram:"Instagram",facebook:"Facebook",telegram:"Telegram",x:"X",tiktok:"TikTok",zalo:"Zalo"};
type BookingStart={lead_id?:string|null;inquiry_id?:string|null;notes?:string;label?:string;full_name?:string;whatsapp?:string;tour_date?:string|null;adults?:number;children?:number;hotel?:string|null;source?:string|null;preferred_language?:string|null};
export default function PublicInquiryPanel({supabase,onCreateBooking,refreshKey=0}:{supabase:any;onCreateBooking?:(prefill:BookingStart)=>void;refreshKey?:number}){
 const [items,setItems]=useState<Inquiry[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [saving,setSaving]=useState("");
 const load=useCallback(async()=>{
  setLoading(true);setError("");
  const {data,error:err}=await supabase.from("gvs_public_inquiries")
    .select("*")
    .order("created_at",{ascending:false}).limit(100);
  if(err)setError(err.message||"Không tải được yêu cầu từ website");
  else setItems((data||[]) as Inquiry[]);
  setLoading(false);
 },[supabase]);
 useEffect(()=>{void load();},[load,refreshKey]);
 const pending=items.filter(x=>x.status==="pending");
 async function change(id:string,status:"contacted"|"rejected"){
  setSaving(id);setError("");
  const {error:err}=await supabase.from("gvs_public_inquiries")
   .update({status,updated_at:new Date().toISOString()}).eq("id",id).eq("status","pending");
  if(err)setError(err.message||"Không cập nhật được yêu cầu");
  else await load();
  setSaving("");
 }
 return <section className="gva-card gvs-team-section">
  <div className="gva-section-head"><div>
   <h2>Yêu cầu từ website · {pending.length} chờ xử lý</h2>
   <div className="gva-mini">Tour, Group Deals và các biểu mẫu online. Đây là yêu cầu kiểm tra chỗ, chưa phải booking được xác nhận.</div>
  </div><button type="button" className="gva-btn secondary" disabled={loading} onClick={()=>void load()}>Làm mới</button></div>
  {error&&<div className="gva-msg err" role="alert">{error}</div>}
  {loading?<p>Đang tải yêu cầu…</p>:pending.length===0?<div className="gva-empty">Không có yêu cầu website mới.</div>:(
   <div className="gvs-request-list">{pending.map(x=>{
    const phone=x.whatsapp.replace(/\D/g,"");
    const zaloPhone=phone.startsWith("0")?"84"+phone.slice(1):phone;
    const zalo="https://zalo.me/"+zaloPhone;
    const wa="https://wa.me/"+(phone.startsWith("0")?"84"+phone.slice(1):phone)+"?text="+encodeURIComponent("GoVietStay: "+x.inquiry_code);
    return <article key={x.id} className="gvs-request">
     <div><b>{x.inquiry_code}</b><span>{x.source_page}</span></div>
     <div><strong>{x.full_name}</strong>
       <small>{x.product_name} · {x.tour_date||"Chưa chọn ngày"} · {x.adults+x.children} khách</small>
       <small>{x.hotel||"Chưa có khách sạn"} · {x.language}</small>
       {(x.utm_source||x.ref_code)&&<small title={[x.utm_campaign,x.utm_content,x.landing_path].filter(Boolean).join(" · ")}>
         Nguồn: <b>{x.ref_code?"Partner "+x.ref_code:SOURCE_LABEL[String(x.utm_source).toLowerCase()]||x.utm_source}</b>
         {x.utm_campaign?" · "+x.utm_campaign:""} — khi tạo Booking hãy chọn nguồn này
       </small>}
       {x.details&&<p className="text-sm">{x.details}</p>}
     </div>
     <div><strong>{x.whatsapp}</strong><small>{x.email||""}</small></div>
     <div className="gvs-request-actions">
      {x.language==="vi"&&<a className="gva-btn" href={zalo} target="_blank" rel="noreferrer">Zalo</a>}
      <a className="gva-btn secondary" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
      {onCreateBooking&&<button type="button" className="gva-btn" onClick={()=>onCreateBooking({inquiry_id:x.id,notes:[`Website request ${x.inquiry_code}: ${x.product_name}`,...(x.details||"").split("\n").filter(l=>!l.startsWith("EN tour request ("))].join("\n"),lead_id:x.lead_id||null,label:x.inquiry_code,full_name:x.full_name,whatsapp:x.whatsapp,tour_date:x.tour_date,adults:x.adults,children:x.children,hotel:x.hotel,source:x.ref_code?"partner_qr":x.utm_source||"website",preferred_language:x.language})}>Tạo Booking</button>}
      <button type="button" className="gva-btn secondary" disabled={saving===x.id} onClick={()=>void change(x.id,"contacted")}>Đã liên hệ</button>
      <button type="button" className="gvs-danger" disabled={saving===x.id} onClick={()=>void change(x.id,"rejected")}>Bỏ qua</button>
     </div>
    </article>;
   })}</div>
  )}
 </section>;
}
