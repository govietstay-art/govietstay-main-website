"use client";
// GVS-LANGUAGE-MATRIX-V3
// GVS_MARKETING_FUNNEL_V7
// GVS_MARKETING_LINK_GENERATOR_V8

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./admin-v5.css";
import MarketingTools from "./MarketingTools";
import ReviewRequestTools from "./ReviewRequestTools";
import PartnerTools from "./PartnerTools";
import PiPartnerTools from "./PiPartnerTools";
import MerchantNetworkTools from "./MerchantNetworkTools";
import FinancePL from "./FinancePL";
import OperationsCenter from "./OperationsCenter";
import PaymentCenter from "./PaymentCenter";
import OperatorPayables from "./OperatorPayables";
import YandexSeoPanel from "./YandexSeoPanel";
// GVS_YANDEX_INTELLIGENCE_V1
import StaffSalesTeam from "./StaffSalesTeam";
import PhuQuocSalesHub from "./PhuQuocSalesHub";
import SupplierDirectory from "./SupplierDirectory";
import PublicInquiryPanel from "./PublicInquiryPanel";
import ConversionEventsCard from "./ConversionEventsCard";
import FoodDemandCard from "./FoodDemandCard";

const SUPABASE_URL = "https://vscffgnxaexestnayvae.supabase.co";
const SUPABASE_KEY = "sb_publishable_BI1rIhiGB5cEUyJbnKGI5w_kCMI--oV";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

type Staff = { id:string; display_name:string; role:string; active:boolean; auth_user_id:string|null };
type Tour = { id:string; name:string; destination:string|null; adult_price_vnd:number|null; active:boolean };
type Partner = { id:string; name:string; ref_code:string; active:boolean };
type Contact = { id:string; full_name:string|null; whatsapp:string|null; country:string|null; preferred_language:string|null };
type Lead = { id:string; contact_id:string|null; interested_tour_id:string|null; partner_id:string|null; status:string; source:string|null; message:string|null; created_at:string; utm_source?:string|null; utm_campaign?:string|null };
/** Booking started from a lead or a website inquiry: inherits source, UTM (via lead_id) and customer details. */
export type BookingPrefill = { lead_id?:string|null; inquiry_id?:string|null; notes?:string; label?:string; full_name?:string; whatsapp?:string; tour_date?:string|null; adults?:number; children?:number; hotel?:string|null; source?:string|null; preferred_language?:string|null; partner_id?:string|null };
type AdsLabItem = { id:number; section:string; item_key:string; title:string; status:string; notes:string|null; sort_order:number; updated_at:string };

type Booking = {
  id:string;
  booking_code:string|null;
  contact_id:string|null;
  tour_id:string|null;
  partner_id:string|null;
  status:string;
  payment_status:string;
  tour_date:string|null;
  adults:number;
  children:number;
  pax:number;
  gross_revenue_vnd:number;
  net_revenue_vnd:number;
  booking_mode:string|null;
  custom_tour_name:string|null;
  guide_language:string|null;
  hotel:string|null;
  pickup_time:string|null;
  start_time:string|null;
  end_time:string|null;
  operator_supplier_id:string|null;
  notes:string|null;
  internal_itinerary_vi:string|null;
  source:string|null;
  created_at:string;
};

type BookingPayment = {
  id:string;
  booking_id:string;
  amount_vnd:number;
  amount_original:number|null;
  currency:string;
  payment_type:string;
  method:string;
  external_reference:string|null;
  status:string;
  paid_at:string|null;
  created_at:string;
  notes:string|null;
};

type DepositEntry = {
  amount_vnd:number;
  amount_original:number;
  currency:string;
  status:"pending"|"received";
  method:string;
  external_reference:string|null;
  paid_at:string|null;
  notes:string|null;
};

const DEPOSIT_METHODS = [
  ["bank_transfer","Chuyển khoản ngân hàng"], ["vietqr","VietQR"],
  ["paypal","PayPal"], ["revolut","Revolut"], ["cash","Tiền mặt"],
  ["card","Thẻ"], ["other","Khác"]
] as const;
const DEPOSIT_CURRENCIES = ["VND","USD","EUR","TWD","CNY","RUB","KRW","MYR","THB"] as const;

function parseDepositEntry(vals:Record<string,unknown>,maxAvailableVnd:number):DepositEntry|null {
  const rawAmount=String(vals.deposit_amount||"").trim();
  if(!rawAmount)return null;
  const original=Number(rawAmount);
  if(!Number.isFinite(original)||original<0)throw new Error("Số tiền cọc không hợp lệ.");
  if(original===0)return null;
  const currency=String(vals.deposit_currency||"VND");
  if(!DEPOSIT_CURRENCIES.some(c=>c===currency))throw new Error("Loại tiền đặt cọc không hợp lệ.");
  const rate=currency==="VND"?1:Number(vals.deposit_exchange_rate);
  if(!Number.isFinite(rate)||rate<=0)throw new Error("Vui lòng nhập tỷ giá quy đổi sang VND của khoản cọc.");
  if(currency==="VND"&&!Number.isInteger(original))throw new Error("Tiền cọc VND phải là số nguyên.");
  const amountVnd=Math.round(original*rate);
  if(!Number.isSafeInteger(amountVnd)||amountVnd<=0)throw new Error("Giá trị cọc quy đổi không hợp lệ.");
  if(amountVnd>maxAvailableVnd)throw new Error("Số cọc lớn hơn số tiền còn phải thu của Booking.");
  const status=vals.deposit_status==="pending"?"pending":"received";
  if(status==="received"&&vals.deposit_verified!=="yes")throw new Error("Hãy xác nhận tiền đã thực sự vào tài khoản trước khi ghi nhận đã thu.");
  const method=String(vals.deposit_method||"other");
  if(!DEPOSIT_METHODS.some(([key])=>key===method))throw new Error("Phương thức nhận cọc không hợp lệ.");
  const date=String(vals.deposit_date||"").trim();
  if(date&&!/^\d{4}-\d{2}-\d{2}$/.test(date))throw new Error("Ngày nhận cọc không hợp lệ.");
  const userNote=String(vals.deposit_notes||"").trim();
  return {
    amount_vnd:amountVnd,amount_original:original,currency,status,method,
    external_reference:String(vals.deposit_reference||"").trim()||null,
    paid_at:status==="received"?(date?new Date(date+"T12:00:00+07:00").toISOString():new Date().toISOString()):null,
    notes:[currency!=="VND"?`Tỷ giá: 1 ${currency} = ${rate} VND`:"",userNote].filter(Boolean).join(" · ")||null
  };
}

async function saveDepositPayment(bookingId:string,entry:DepositEntry,staffId:string|null) {
  // Guard against re-entering a payment already confirmed via gateway or manually.
  // The database trigger enforces the same rule atomically, including concurrent submits.
  if(entry.status==="received"){
    const {data:matches,error:matchError}=await supabase.from("payments")
      .select("id,method,provider,external_reference,payment_link_id,amount_vnd")
      .eq("booking_id",bookingId).eq("status","received")
      .neq("payment_type","refund").eq("amount_vnd",entry.amount_vnd).limit(20);
    if(matchError)throw matchError;
    const noVerifiedReference=!String(entry.external_reference||"").trim();
    if(noVerifiedReference&&matches?.length)
      throw new Error("Khoản "+money(entry.amount_vnd)+" đã xuất hiện trong Payments. Không nhập lại tiền cọc! Nếu đây là khoản THỰC NHẬN mới, cần có mã giao dịch/chứng từ riêng để đối soát.");
    if(entry.method==="paypal"&&noVerifiedReference)
      throw new Error("Tiền PayPal qua link tự ghi nhận khi thanh toán thành công. Không nhập tay nếu không có mã giao dịch PayPal riêng.");
  }
  if(entry.external_reference){
    const {data:duplicate,error:lookupError}=await supabase.from("payments")
      .select("id").eq("booking_id",bookingId).eq("external_reference",entry.external_reference)
      .neq("status","failed").limit(1);
    if(lookupError)throw lookupError;
    if(duplicate?.length)throw new Error("Mã giao dịch này đã được ghi nhận trong Booking. Kiểm tra lịch sử thanh toán để tránh tính trùng tiền cọc.");
  }
  const {error}=await supabase.from("payments").insert({
    booking_id:bookingId,payment_type:"deposit",amount_vnd:entry.amount_vnd,
    amount_original:entry.amount_original,currency:entry.currency,
    method:entry.method,external_reference:entry.external_reference,status:entry.status,
    paid_at:entry.paid_at,notes:entry.notes,provider:"manual_admin_booking",
    verified_at:entry.status==="received"?new Date().toISOString():null,
    verified_by_staff_id:entry.status==="received"?staffId:null
  });
  if(error){
    if(error.code==="23505"||String(error.message||"").includes("GVS_DUPLICATE_GUARD"))
      throw new Error("Giao dịch đã có hoặc nghi bị ghi trùng. Hãy mở lịch sử Payments, không nhập lại số tiền này.");
    throw error;
  }
}

function recordedPaymentTotal(payments:BookingPayment[]) {
  return Math.max(0,payments.reduce((sum,p)=>
    sum+(p.status==="received"?(p.payment_type==="refund"?-1:1)*Number(p.amount_vnd||0):0),0));
}

function money(v:any) { return new Intl.NumberFormat("vi-VN").format(Number(v || 0)) + " ₫"; }
function d(v:string|null) { return v ? new Date(v).toLocaleString("vi-VN") : "—"; }
function code() { return "GVS-" + new Date().toISOString().slice(2,10).replace(/-/g,"") + "-" + Math.random().toString(36).slice(2,7).toUpperCase(); }
function bookingTourName(booking:Booking,tourMap:Record<string,Tour>) {
  const customName=String(booking.custom_tour_name||"").trim();
  if(booking.booking_mode==="custom"||customName) return customName||"Custom Tour";
  return tourMap[booking.tour_id||""]?.name||"—";
}

const GVS_BOOKING_LANGUAGES = [
  ["", "—"],
  ["en", "English"],
  ["ru", "Russian"],
  ["ko", "Korean"],
  ["it", "Italian"],
  ["zh", "Chinese / 中文"],
  ["tr", "Turkish"],
  ["he", "Hebrew"],
  ["ar", "Arabic / العربية"],
  ["vi", "Vietnamese"],
] as const;

export default function AdminV5({bosEnabled = false}: {bosEnabled?: boolean} = {}) {
  const [loading,setLoading]=useState(true);
  const [session,setSession]=useState<any>(null);
  const [staff,setStaff]=useState<Staff|null>(null);
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [authMode,setAuthMode]=useState<"login"|"signup">("login");
  const [bootstrap,setBootstrap]=useState("");
  const [msg,setMsg]=useState("");
  const [err,setErr]=useState("");
  const [tab,setTab]=useState<"dashboard"|"operations"|"payment_center"|"customers"|"supplier_directory"|"analytics"|"marketing"|"partners"|"pi_partners"|"merchant_network"|"seo"|"leads"|"bookings"|"reviews"|"finance"|"team"|"operator_payables"|"yandex"|"phuquoc"|"web_inquiries">("dashboard");
  useEffect(()=>{
    const view=new URLSearchParams(window.location.search).get("view");
    if(view==="web_inquiries"||view==="supplier_directory") setTab(view);
  },[]);
  const [supplierRefreshKey,setSupplierRefreshKey]=useState(0);
  const [days,setDays]=useState(7);
  const [bookingDays,setBookingDays]=useState(7);
  const [metrics,setMetrics]=useState<any>(null);
  const [breakdown,setBreakdown]=useState<any[]>([]);

  const [marketing,setMarketing]=useState<any[]>([]);
  const [adsLabItems,setAdsLabItems]=useState<AdsLabItem[]>([]);
  const [savingAdsLabId,setSavingAdsLabId]=useState<number|null>(null);
  const [analytics,setAnalytics]=useState<Record<string,any[]>>({
    country:[], city:[], source:[], device:[], browser:[], os:[], locale:[], landing:[]
  });
  const [tours,setTours]=useState<Tour[]>([]);
  const [partners,setPartners]=useState<Partner[]>([]);
  const [contacts,setContacts]=useState<Contact[]>([]);
  const [leads,setLeads]=useState<Lead[]>([]);
  const [bookings,setBookings]=useState<Booking[]>([]);
  const [financials,setFinancials]=useState<any[]>([]);
  const [bookingPayments,setBookingPayments]=useState<BookingPayment[]>([]);
  const [assignedGuides,setAssignedGuides]=useState<any[]>([]);
  const [guideDirectory,setGuideDirectory]=useState<any[]>([]);
  const [supplierDirectory,setSupplierDirectory]=useState<any[]>([]);
  const [customerSearch,setCustomerSearch]=useState("");
  const [selectedContact,setSelectedContact]=useState<string|null>(null);
  const [bookingView,setBookingView]=useState<"active"|"upcoming"|"pending"|"confirmed"|"completed"|"cancelled"|"getyourguide"|"all">("active");
  const [bookingSearch,setBookingSearch]=useState("");
  const [opsFilter,setOpsFilter]=useState<"all"|"today"|"week"|"pending"|"attention"|"overdue">("all");
  const [opsSearch,setOpsSearch]=useState("");
  const [opsExpandedId,setOpsExpandedId]=useState<string|null>(null);
  const [seoOverview,setSeoOverview]=useState<any>(null);
  const [seoPages,setSeoPages]=useState<any[]>([]);
  const [seoQueries,setSeoQueries]=useState<any[]>([]);
  const [seoCountries,setSeoCountries]=useState<any[]>([]);
  const [seoOpportunities,setSeoOpportunities]=useState<any[]>([]);
  const [seoLastSync,setSeoLastSync]=useState<any>(null);
  const [syncingSeo,setSyncingSeo]=useState(false);
  const [modal,setModal]=useState<null|"lead"|"booking">(null);
  const [bookingPrefill,setBookingPrefill]=useState<BookingPrefill|null>(null);
  const [inquiryRefresh,setInquiryRefresh]=useState(0);
  const openBooking=(prefill:BookingPrefill|null=null)=>{setBookingPrefill(prefill);setModal("booking");};
  // BOS Sales queue hands a confirmed customer over as /admin?book_lead=<lead id>: open the existing booking form prefilled
  // from that lead's website inquiry. The form's own lead_id guard still blocks a second booking for the same lead.
  useEffect(()=>{
    if(!staff||!tours.length)return;
    const params=new URLSearchParams(window.location.search);
    const leadId=params.get("book_lead");
    if(!leadId||!/^[0-9a-f-]{36}$/i.test(leadId))return;
    params.delete("book_lead");
    window.history.replaceState(null,"",window.location.pathname+(params.toString()?"?"+params.toString():""));
    (async()=>{
      const {data:x}=await supabase.from("gvs_public_inquiries").select("id,inquiry_code,lead_id,full_name,whatsapp,tour_date,adults,children,hotel,ref_code,utm_source,language").eq("lead_id",leadId).order("created_at",{ascending:false}).limit(1).maybeSingle();
      if(x)openBooking({inquiry_id:x.id,lead_id:leadId,label:x.inquiry_code,full_name:x.full_name,whatsapp:x.whatsapp,tour_date:x.tour_date,adults:x.adults,children:x.children,hotel:x.hotel,source:x.ref_code?"partner_qr":x.utm_source||"website",preferred_language:x.language});
      else openBooking({lead_id:leadId,label:"Lead từ BOS Sales"});
    })();
  },[staff,tours.length]);
  const [editingBooking,setEditingBooking]=useState<Booking|null>(null);
  const [saving,setSaving]=useState(false);

  const contactMap=useMemo(()=>Object.fromEntries(contacts.map(x=>[x.id,x])),[contacts]);
  const tourMap=useMemo(()=>Object.fromEntries(tours.map(x=>[x.id,x])),[tours]);
  const partnerMap=useMemo(()=>Object.fromEntries(partners.map(x=>[x.id,x])),[partners]);
  const financeMap=useMemo(()=>Object.fromEntries(financials.map(f=>[f.booking_id,f])),[financials]);
  const guideMap=useMemo(()=>Object.fromEntries(guideDirectory.map(g=>[g.id,g])),[guideDirectory]);
  const supplierMap=useMemo(()=>Object.fromEntries(supplierDirectory.map(v=>[v.id,v])),[supplierDirectory]);
  const guidesByBooking=useMemo(()=>{
    const result:Record<string,any[]>={};
    for(const a of assignedGuides){(result[a.booking_id] ||= []).push(a);}
    return result;
  },[assignedGuides]);
  const customerRows=useMemo(()=>{
    const visible=new Map<string,Contact>();
    for(const c of contacts){
      const phone=String(c.whatsapp||"").trim();
      const name=String(c.full_name||"").trim().toLowerCase().replace(/\s+/g," ");
      const key=phone&&name?"phone:"+phone+"|name:"+name:"id:"+c.id;
      if(!visible.has(key))visible.set(key,c);
    }
    return [...visible.values()].filter(c=>
      !customerSearch.trim()||[c.full_name,c.whatsapp,c.country].some(x=>String(x||"").toLowerCase().includes(customerSearch.trim().toLowerCase())));
  },[contacts,customerSearch]);
  const focusedCustomer=selectedContact?contactMap[selectedContact]:null;
  const focusedBookings=useMemo(()=>{
    const phone=String(focusedCustomer?.whatsapp||"").trim();
    const name=String(focusedCustomer?.full_name||"").trim().toLowerCase().replace(/\s+/g," ");
    return bookings.filter(b=>{
      const contact=contactMap[b.contact_id||""];
      return b.contact_id===selectedContact||
        (phone&&name&&String(contact?.whatsapp||"").trim()===phone&&String(contact?.full_name||"").trim().toLowerCase().replace(/\s+/g," ")===name);
    }).sort((a,b)=>String(b.tour_date||"").localeCompare(String(a.tour_date||"")));
  },[bookings,selectedContact,focusedCustomer,contactMap]);
  const bookingGroups=useMemo(()=>{
    const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
    const finished=(b:Booking)=>["completed","closed"].includes(b.status);
    const active=(b:Booking)=>{
      if(finished(b)||["cancelled","refunded"].includes(b.status))return false;
      if(!b.tour_date)return true;
      const age=Date.parse(today+"T00:00:00Z")-Date.parse(b.tour_date+"T00:00:00Z");
      return !Number.isFinite(age)||age<=3*86400000;
    };
    const upcoming=(b:Booking)=>active(b)&&!!b.tour_date&&b.tour_date>=today;
    const todayMs=Date.parse(today+"T00:00:00Z");
    const scoped=tab!=="bookings"||bookingDays===0?bookings:bookings.filter(b=>{
      if(!b.tour_date)return false;
      const distance=Math.abs(Date.parse(b.tour_date+"T00:00:00Z")-todayMs)/86400000;
      return Number.isFinite(distance)&&distance<bookingDays;
    });
    const counts={active:scoped.filter(active).length,upcoming:scoped.filter(upcoming).length,pending:scoped.filter(b=>b.status==="pending").length,confirmed:scoped.filter(b=>b.status==="confirmed").length,completed:scoped.filter(finished).length,cancelled:scoped.filter(b=>["cancelled","refunded"].includes(b.status)).length,getyourguide:scoped.filter(b=>b.source==="getyourguide").length,all:scoped.length};
    const q=bookingSearch.trim().toLocaleLowerCase();
    const rows=scoped.filter(b=>{
      const match=bookingView==="all"||bookingView==="active"&&active(b)||bookingView==="upcoming"&&upcoming(b)||bookingView==="pending"&&b.status==="pending"||bookingView==="confirmed"&&b.status==="confirmed"||bookingView==="completed"&&finished(b)||bookingView==="cancelled"&&["cancelled","refunded"].includes(b.status)||bookingView==="getyourguide"&&b.source==="getyourguide";
      return match&&(!q||[b.booking_code,contactMap[b.contact_id||""]?.full_name,bookingTourName(b,tourMap),b.hotel,b.tour_date].some(v=>String(v||"").toLocaleLowerCase().includes(q)));
    }).sort((a,b)=>{
      const aDate=a.tour_date||"9999-12-31",bDate=b.tour_date||"9999-12-31";
      return bookingView==="completed"||bookingView==="cancelled"?bDate.localeCompare(aDate):aDate.localeCompare(bDate);
    });
    return {today,counts,rows};
  },[bookings,bookingView,bookingSearch,contactMap,tourMap,tab,bookingDays]);

  // All operations filters are read-only projections of existing booking records.
  const operationRows=useMemo(()=>{
    const today=bookingGroups.today;
    return bookings.filter(b=>!["completed","closed","cancelled","refunded"].includes(b.status)).map(b=>{
      const daysToTour=b.tour_date?Math.round((Date.parse(b.tour_date+"T00:00:00+07:00")-Date.parse(today+"T00:00:00+07:00"))/86400000):null;
      const assigned=(guidesByBooking[b.id]||[]).filter(a=>!["cancelled","rejected"].includes(a.status));
      const guideNames=assigned.map(a=>guideMap[a.guide_id]?.full_name||"Đã phân công");
      const supplier=b.operator_supplier_id?supplierMap[b.operator_supplier_id]:null;
      const balance=Math.max(0,Number(b.net_revenue_vnd||0)-Number(financeMap[b.id]?.amount_received_vnd||0));
      const near=daysToTour!==null&&daysToTour>=0&&daysToTour<=7, issues:string[]=[];
      if(b.status==="pending")issues.push("Chờ xác nhận");
      if(daysToTour!==null&&daysToTour<0)issues.push("Quá ngày tour");
      if(!b.tour_date)issues.push("Chưa có ngày tour");
      if(near&&b.status==="confirmed"){
        if(!b.pickup_time&&!b.start_time)issues.push("Thiếu giờ đón");
        if(!b.hotel)issues.push("Thiếu khách sạn / điểm đón");
        if(b.guide_language&&!assigned.length&&!b.operator_supplier_id)issues.push("Chưa ghi nhận HDV");
      }
      return {booking:b,daysToTour,guideNames,supplier,balance,issues};
    }).sort((a,b)=>String(a.booking.tour_date||"9999-12-31").localeCompare(String(b.booking.tour_date||"9999-12-31"))||
      Number(a.booking.status!=="pending")-Number(b.booking.status!=="pending"));
  },[bookings,bookingGroups.today,guidesByBooking,guideMap,supplierMap,financeMap]);
  const operationsSummary=useMemo(()=>({
    all:operationRows.length,
    today:operationRows.filter(r=>r.daysToTour===0).length,
    week:operationRows.filter(r=>r.daysToTour!==null&&r.daysToTour>=0&&r.daysToTour<=7).length,
    pending:operationRows.filter(r=>r.booking.status==="pending").length,
    attention:operationRows.filter(r=>r.issues.length>0).length,
    overdue:operationRows.filter(r=>r.daysToTour!==null&&r.daysToTour<0).length
  }),[operationRows]);
  const visibleOperations=useMemo(()=>{
    const q=opsSearch.trim().toLocaleLowerCase();
    return operationRows.filter(r=>{
      const matches=opsFilter==="all"||
        opsFilter==="today"&&r.daysToTour===0||
        opsFilter==="week"&&r.daysToTour!==null&&r.daysToTour>=0&&r.daysToTour<=7||
        opsFilter==="pending"&&r.booking.status==="pending"||
        opsFilter==="attention"&&r.issues.length>0||
        opsFilter==="overdue"&&r.daysToTour!==null&&r.daysToTour<0;
      if(!matches)return false;
      const b=r.booking,c=contactMap[b.contact_id||""];
      return !q||[b.booking_code,bookingTourName(b,tourMap),c?.full_name,c?.whatsapp,b.hotel,r.supplier?.name,b.tour_date]
        .some(v=>String(v||"").toLocaleLowerCase().includes(q));
    });
  },[operationRows,opsFilter,opsSearch,contactMap,tourMap]);

  async function confirmOperationBooking(booking:Booking){
    if(booking.status!=="pending")return;
    if(!window.confirm("Xác nhận tour "+(booking.booking_code||"")+"?\\n\\nChỉ đổi trạng thái tour, không ghi nhận thanh toán và không gửi tin nhắn cho khách."))return;
    setSaving(true);setErr("");setMsg("");
    try{
      const {data,error}=await supabase.from("bookings").update({status:"confirmed"})
        .eq("id",booking.id).eq("status","pending").select("id");
      if(error)throw error;
      if(!data?.length)throw new Error("Booking có thể đã được người khác cập nhật. Hãy làm mới và kiểm tra lại.");
      setMsg("Đã xác nhận tour "+(booking.booking_code||"")+". Trạng thái thanh toán giữ nguyên.");
      await loadAll();
    }catch(e:any){setErr(e?.message||"Không xác nhận được tour.");}
    finally{setSaving(false);}
  }

  async function resolveStaff(userId:string) {
    const {data,error}=await supabase.from("staff_profiles").select("id,display_name,role,active,auth_user_id").eq("auth_user_id",userId).eq("active",true).maybeSingle();
    if(error) throw error;
    setStaff(data as any || null);
    return data as any || null;
  }

  useEffect(()=>{
    let alive=true;
    supabase.auth.getSession().then(async ({data})=>{
      if(!alive)return;
      setSession(data.session);
      if(data.session?.user?.id) {
        try { await resolveStaff(data.session.user.id); } catch(e:any) { setErr(e.message); }
      }
      setLoading(false);
    });
    const {data:sub}=supabase.auth.onAuthStateChange(async (_event,s)=>{
      setSession(s); setErr(""); setMsg("");
      if(s?.user?.id) { try{await resolveStaff(s.user.id)}catch(e:any){setErr(e.message)} }
      else setStaff(null);
    });
    return()=>{alive=false;sub.subscription.unsubscribe();};
  },[]);

  useEffect(()=>{ if(staff && (staff.role==="owner"||staff.role==="admin")) { loadAll(); loadAdsLab(); } },[staff,days]);

  async function loadAdsLab() {
    const {data,error}=await supabase
      .from("google_ads_lab_items")
      .select("id,section,item_key,title,status,notes,sort_order,updated_at")
      .order("sort_order",{ascending:true});
    if(error) return setErr(error.message);
    setAdsLabItems((data||[]) as AdsLabItem[]);
  }

  function patchAdsLab(id:number,patch:Partial<AdsLabItem>) {
    setAdsLabItems(prev=>prev.map(x=>x.id===id?{...x,...patch}:x));
  }

  async function saveAdsLab(item:AdsLabItem) {
    setSavingAdsLabId(item.id); setErr(""); setMsg("");
    const {error}=await supabase.from("google_ads_lab_items").update({
      status:item.status,
      notes:item.notes||null,
      updated_at:new Date().toISOString()
    }).eq("id",item.id);
    if(error) setErr(error.message);
    else setMsg("Đã lưu Google Ads Lab.");
    setSavingAdsLabId(null);
  }

  async function loadAllRows(table:string,fields:string,orderBy:string){
    const pageSize=1000, rows:any[]=[];
    for(let offset=0;offset<50000;offset+=pageSize){
      const {data,error}=await supabase.from(table).select(fields)
        .order(orderBy,{ascending:false}).range(offset,offset+pageSize-1);
      if(error)throw error;
      rows.push(...(data||[]));
      if((data||[]).length<pageSize)return rows;
    }
    throw new Error("Dữ liệu vượt 50.000 dòng. Cần phân trang máy chủ.");
  }

  async function loadAll() {
    setErr("");
    try {
      const dims = ["country","city","source","device","browser","os","locale","landing"];
      const dimPromises = dims.map(dimension =>
        supabase.rpc("admin_analytics_dimension",{p_days:days,p_dimension:dimension})
      );
      const seoPromises = [
        supabase.rpc("admin_seo_overview",{p_days:days}),
        supabase.rpc("admin_seo_pages",{p_days:days,p_limit:50}),
        supabase.rpc("admin_seo_queries",{p_days:days,p_limit:100}),
        supabase.rpc("admin_seo_countries",{p_days:days,p_limit:50}),
        supabase.rpc("admin_seo_opportunities",{p_days:days,p_limit:50}),
        supabase.from("search_console_sync_runs").select("id,started_at,completed_at,start_date,end_date,rows_received,rows_upserted,status,error_message").order("started_at",{ascending:false}).limit(1).maybeSingle()
      ];

      const results:any[] = await Promise.all([
        supabase.rpc("admin_dashboard_metrics",{p_days:days}),
        supabase.rpc("admin_tracking_breakdown",{p_days:days}),

        supabase.rpc("admin_marketing_funnel",{p_days:days}),
        supabase.from("tours").select("id,name,destination,adult_price_vnd,active").eq("active",true).order("name"),
        supabase.from("partners").select("id,name,ref_code,active").eq("active",true).order("name"),
        loadAllRows("contacts","id,full_name,whatsapp,country,preferred_language","created_at"),
        supabase.from("leads").select("id,contact_id,interested_tour_id,partner_id,status,source,message,created_at,utm_source,utm_campaign").order("created_at",{ascending:false}).limit(100),
        loadAllRows("bookings","id,booking_code,contact_id,tour_id,partner_id,status,payment_status,tour_date,adults,children,pax,gross_revenue_vnd,net_revenue_vnd,booking_mode,custom_tour_name,guide_language,hotel,pickup_time,start_time,end_time,operator_supplier_id,notes,internal_itinerary_vi,source,created_at","created_at"),
        loadAllRows("booking_financials","booking_id,amount_received_vnd,total_direct_cost_vnd,finance_finalized","created_at"),
        loadAllRows("payments","id,booking_id,amount_vnd,amount_original,currency,payment_type,method,external_reference,status,paid_at,created_at,notes","created_at"),
        loadAllRows("booking_guides","booking_id,guide_id,status","created_at"),
        supabase.from("guides").select("id,full_name,languages,active").limit(1000),
        supabase.from("suppliers").select("id,name,supplier_type,service_area,contact_name,phone,whatsapp,payment_terms_days,notes,active").order("name").limit(1000),
        ...dimPromises,
        ...seoPromises
      ]);

      for(const r of results) if(r.error) throw r.error;
      const [m,b,mk,t,p,c,l,bo,fin,payments,ag,g,sup,...rest] = results;
      setMetrics(m.data);
      setBreakdown((b.data||[]) as any);

      setMarketing((mk.data||[]) as any);
      setTours((t.data||[]) as any);
      setPartners((p.data||[]) as any);
      setContacts((c||[]) as any);
      setLeads((l.data||[]) as any);
      setBookings((bo||[]) as any);
      setFinancials((fin||[]) as any);
      setBookingPayments((payments||[]) as BookingPayment[]);
      setAssignedGuides((ag||[]) as any);
      setGuideDirectory((g.data||[]) as any);
      setSupplierDirectory((sup.data||[]) as any);

      const dimResults = rest.slice(0,dims.length);
      const seoResults = rest.slice(dims.length);
      const nextAnalytics:Record<string,any[]> = {};
      dims.forEach((dimension,i)=> nextAnalytics[dimension] = (dimResults[i].data||[]) as any[]);
      setAnalytics(nextAnalytics);

      setSeoOverview(seoResults[0].data||null);
      setSeoPages((seoResults[1].data||[]) as any[]);
      setSeoQueries((seoResults[2].data||[]) as any[]);
      setSeoCountries((seoResults[3].data||[]) as any[]);
      setSeoOpportunities((seoResults[4].data||[]) as any[]);
      setSeoLastSync(seoResults[5].data||null);
    } catch(e:any) { setErr(e.message||"Không tải được dữ liệu"); }
  }

  async function syncSearchConsole() {
    setSyncingSeo(true); setErr(""); setMsg("");
    try {
      const {data:{session:currentSession}} = await supabase.auth.getSession();
      if(!currentSession?.access_token) throw new Error("Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.");
      const initialDays = seoLastSync?.status==="success" ? 14 : 90;
      const response = await fetch("/api/admin/search-console/sync",{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          Authorization:"Bearer "+currentSession.access_token
        },
        body:JSON.stringify({days:initialDays})
      });
      const data = await response.json().catch(()=>({}));
      if(!response.ok) throw new Error(data?.error||"Không đồng bộ được Search Console.");
      setMsg(`Search Console đã đồng bộ ${data.rows_upserted||0} dòng (${data.start_date} → ${data.end_date}).`);
      await loadAll();
    } catch(e:any) {
      setErr(e.message||"Không đồng bộ được Search Console");
    } finally {
      setSyncingSeo(false);
    }
  }

  async function authSubmit(e:any) {
    e.preventDefault(); setErr("");setMsg("");
    if(authMode==="signup") {
      const {data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+"/admin"}});
      if(error) return setErr(error.message);
      if(data.session) setMsg("Tài khoản đã tạo. Bây giờ nhập mã OWNER để kích hoạt.");
      else setMsg("Đã tạo tài khoản. Hãy kiểm tra email xác nhận, rồi quay lại đăng nhập.");
    } else {
      const {error}=await supabase.auth.signInWithPassword({email,password});
      if(error) setErr(error.message);
    }
  }

  async function claimOwner() {
    setErr("");setMsg("");
    const {data,error}=await supabase.rpc("claim_govietstay_owner",{p_code:bootstrap.trim()});
    if(error) return setErr(error.message);
    setMsg("Đã kích hoạt quyền Owner.");
    if(session?.user?.id) await resolveStaff(session.user.id);
  }

  async function logout() { await supabase.auth.signOut(); }

  async function createContact(values:any) {
    const whatsapp=String(values.whatsapp||"").trim();
    if(whatsapp){
      const {data:existing,error:lookupError}=await supabase.from("contacts")
        .select("id,full_name").eq("whatsapp",whatsapp).order("created_at",{ascending:true}).limit(100);
      if(lookupError)throw lookupError;
      const name=String(values.full_name||"").trim().toLowerCase().replace(/\s+/g," ");
      const match=existing?.find((c:any)=>name&&String(c.full_name||"").trim().toLowerCase().replace(/\s+/g," ")===name);
      if(match)return match.id as string;
    }
    const {data,error}=await supabase.from("contacts").insert({
      full_name:values.full_name.trim(), whatsapp:whatsapp||null, country:values.country.trim()||null,
      preferred_language:values.preferred_language||null, first_source:values.source||null,
      first_partner_ref:values.ref_code||null
    }).select("id").single();
    if(error) throw error;
    return data.id as string;
  }

  async function addLead(e:any) {
    e.preventDefault(); setSaving(true);setErr("");
    const f=new FormData(e.currentTarget);
    try {
      const vals=Object.fromEntries(f.entries()) as any;
      const partner=partners.find(x=>x.id===vals.partner_id);
      const contactId=await createContact({...vals,ref_code:partner?.ref_code||""});
      const {error}=await supabase.from("leads").insert({
        contact_id:contactId, assigned_staff_id:staff?.id, partner_id:vals.partner_id||null,
        interested_tour_id:vals.tour_id||null, status:"new", source:vals.source||"manual",
        source_detail:"admin_v5", ref_code:partner?.ref_code||null, message:vals.message||null
      });
      if(error) throw error;
      setModal(null); await loadAll();
    } catch(e:any){setErr(e.message)} finally{setSaving(false)}
  }

  async function addBooking(e:any) {
    e.preventDefault();setSaving(true);setErr("");
    const f=new FormData(e.currentTarget);
    try {
      const vals=Object.fromEntries(f.entries()) as any;
      const partner=partners.find(x=>x.id===vals.partner_id);
      const adults=Math.max(0,Math.trunc(Number(vals.adults||0))), children=Math.max(0,Math.trunc(Number(vals.children||0)));
      if(adults+children<1) throw new Error("PAX phải có ít nhất 1 khách.");
      const revenue=Math.max(0,Number(String(vals.revenue||"0").replace(/[^0-9]/g,"")));
      const depositEntry=parseDepositEntry(vals,revenue);
      const isCustom=vals.tour_id==="__custom__";
      const customTourName=String(vals.custom_tour_name||"").trim();
      if(isCustom&&!customTourName) throw new Error("Vui lòng nhập tên Custom Tour.");
      if(!isCustom&&!vals.tour_id) throw new Error("Vui lòng chọn tour hoặc chọn Custom Tour.");
      // Duplicate guard: a retry or double submit from the same lead must not create a second booking.
      // One guest can send several website requests (other tour, date or group). They share a lead, so
      // for a request the guard looks for a booking made from that same request code.
      const inquiryCode=vals.inquiry_id?String(vals.inquiry_code||""):"";
      if(vals.lead_id){
        const {data:sameLead,error:dupError}=await supabase.from("bookings").select("booking_code,notes").eq("lead_id",vals.lead_id).neq("status","cancelled").limit(50);
        if(dupError) throw dupError;
        const existing=(sameLead||[]).filter((x:any)=>!inquiryCode||String(x.notes||"").includes(inquiryCode));
        if(existing.length) throw new Error(`Lead này đã có Booking ${existing[0].booking_code||""}. Hãy mở Booking đó để sửa, không tạo Booking mới.`);
      }
      const contactId=await createContact({...vals,ref_code:partner?.ref_code||""});
      const {data:createdBooking,error}=await supabase.from("bookings").insert({
        booking_code:code(), contact_id:contactId, tour_id:isCustom?null:vals.tour_id||null, partner_id:vals.partner_id||null,
        staff_id:staff?.id, tour_date:vals.tour_date||null, adults, children, gross_revenue_vnd:revenue, guide_language:vals.guide_language||null,
        booking_mode:isCustom?"custom":"catalog", custom_tour_name:isCustom?customTourName:null,
        discount_vnd:0, deposit_required_vnd:0, status:"confirmed", payment_status:"unpaid",
        hotel:vals.hotel||null, notes:[inquiryCode&&!String(vals.notes||"").includes(inquiryCode)?`Website request ${inquiryCode}`:"",vals.notes].filter(Boolean).join("\n")||null, internal_itinerary_vi:String(vals.internal_itinerary_vi||"").trim()||null, source:vals.source||"manual", ref_code:partner?.ref_code||null,
        lead_id:vals.lead_id||null
      }).select("id,booking_code").single();
      if(error) throw error;
      // Booking from a lead / website inquiry: close the loop without blocking the booking.
      if(vals.lead_id){
        const {error:leadError}=await supabase.from("leads").update({status:"won"}).eq("id",vals.lead_id);
        if(leadError) console.warn("Lead status update skipped",leadError.message);
        // Website-inquiry leads are created without a contact; attach the one just saved.
        if(contactId) await supabase.from("leads").update({contact_id:contactId}).eq("id",vals.lead_id).is("contact_id",null);
      }
      if(vals.inquiry_id){
        const {error:inqError}=await supabase.from("gvs_public_inquiries").update({status:"converted",updated_at:new Date().toISOString()}).eq("id",vals.inquiry_id).in("status",["pending","contacted"]);
        if(inqError) console.warn("Inquiry status update skipped",inqError.message);
        setInquiryRefresh(x=>x+1);
      }
      if(depositEntry){
        try { await saveDepositPayment(createdBooking.id,depositEntry,staff?.id||null); }
        catch(paymentError){
          setModal(null);
          await loadAll();
          setErr(`Booking ${createdBooking.booking_code||""} đã tạo nhưng CHƯA ghi được cọc: ${paymentError instanceof Error?paymentError.message:"Lỗi lưu giao dịch"}. Hãy sửa Booking này để nhập lại cọc; không tạo Booking mới.`);
          return;
        }
      }
      setModal(null); await loadAll();
      setMsg(depositEntry?`Đã tạo Booking và ${depositEntry.status==="received"?"ghi nhận tiền cọc đã thu":"lưu cọc chờ đối soát"}.`:"Đã tạo Booking.");
    }catch(e:any){setErr(e.message)}finally{setSaving(false)}
  }

  async function updateBooking(e:any,booking:Booking) {
    e.preventDefault();setSaving(true);setErr("");setMsg("");
    const f=new FormData(e.currentTarget);
    try {
      const vals=Object.fromEntries(f.entries()) as any;
      const adults=Math.max(0,Math.trunc(Number(vals.adults||0))), children=Math.max(0,Math.trunc(Number(vals.children||0)));
      if(adults+children<1) throw new Error("PAX phải có ít nhất 1 khách.");
      const revenue=Math.max(0,Number(String(vals.revenue||"0").replace(/[^0-9]/g,"")));
      const previousReceived=Number(financeMap[booking.id]?.amount_received_vnd||0);
      const historicalPayments=bookingPayments.filter(p=>p.booking_id===booking.id);
      const depositEntry=parseDepositEntry(vals,Math.max(0,revenue-previousReceived));
      if(depositEntry&&recordedPaymentTotal(historicalPayments)!==previousReceived)
        throw new Error("Booking có số đã thu nhập từ Finance cũ nhưng chưa có giao dịch Payments tương ứng. Vui lòng đối soát trước khi nhập thêm cọc để tránh ghi đè tiền đã thu.");
      const isCustom=vals.tour_id==="__custom__";
      const customTourName=String(vals.custom_tour_name||"").trim();
      if(isCustom&&!customTourName) throw new Error("Vui lòng nhập tên Custom Tour.");
      if(!isCustom&&!vals.tour_id) throw new Error("Vui lòng chọn tour hoặc chọn Custom Tour.");
      if(vals.status==="refunded"&&booking.status!=="refunded")
        throw new Error("Hoàn tiền phải thực hiện tại mục Tài chính để đối chiếu tiền khách đã nhận.");
      if(vals.status==="cancelled") {
        const reason=String(vals.cancellation_reason||"").trim();
        const supplierFee=Number(String(vals.supplier_fee_vnd||"0").replace(/[^0-9]/g,""));
        const customerDue=Number(String(vals.customer_fee_due_vnd||"0").replace(/[^0-9]/g,""));
        const feePaid=Number(String(vals.fee_paid_vnd||"0").replace(/[^0-9]/g,""));
        if(!reason) throw new Error("Anh cần nhập lý do hủy.");
        if(feePaid>supplierFee) throw new Error("Tiền đã trả nhà cung cấp không được lớn hơn phí phạt.");
        const {error:cancelError}=await supabase.rpc("admin_save_cancellation_details",{
          p_booking_id:booking.id,p_reason:reason,p_supplier_fee_vnd:supplierFee,
          p_customer_fee_due_vnd:customerDue,p_fee_paid_vnd:feePaid
        });
        if(cancelError) throw cancelError;
        setEditingBooking(null);
        setMsg(`Đã hủy ${booking.booking_code||"booking"}; ghi nhận phí hủy khách phải trả ${money(customerDue)} (chưa mặc định là đã thu).`);
        await loadAll();
        return;
      }
      const partner=partners.find(x=>x.id===vals.partner_id);
      const {error}=await supabase.from("bookings").update({
        tour_id:isCustom?null:vals.tour_id||null,
        booking_mode:isCustom?"custom":"catalog",
        custom_tour_name:isCustom?customTourName:null,
        partner_id:vals.partner_id||null,
        ref_code:partner?.ref_code||null,
        tour_date:vals.tour_date||null,
        adults,
        children,
        gross_revenue_vnd:revenue,
        guide_language:vals.guide_language||null,
        hotel:vals.hotel||null,
        notes:vals.notes||null,
        internal_itinerary_vi:String(vals.internal_itinerary_vi||"").trim()||null,
        status:vals.status
      }).eq("id",booking.id);
      if(error) throw error;
      if(depositEntry){
        try { await saveDepositPayment(booking.id,depositEntry,staff?.id||null); }
        catch(paymentError){
          setEditingBooking(null);
          await loadAll();
          setErr(`Đã cập nhật thông tin Booking ${booking.booking_code||""}, nhưng CHƯA ghi được cọc: ${paymentError instanceof Error?paymentError.message:"Lỗi lưu giao dịch"}. Hãy mở lại Booking để kiểm tra trước khi nhập lại.`);
          return;
        }
      }
      setEditingBooking(null);
      setMsg(`Đã cập nhật booking ${booking.booking_code||""}.${depositEntry?depositEntry.status==="received"?" Tiền cọc đã thu được trừ tự động khỏi số còn phải thu.":" Khoản cọc chờ đối soát chưa trừ công nợ.":""} PAX thay đổi không tự đổi Revenue.`);
      await loadAll();
    }catch(e:any){setErr(e.message)}finally{setSaving(false)}
  }

  async function confirmPendingDeposit(booking:Booking,payment:BookingPayment) {
    if(payment.status!=="pending"||payment.payment_type!=="deposit")return;
    const related=bookingPayments.filter(p=>p.booking_id===booking.id);
    const received=Number(financeMap[booking.id]?.amount_received_vnd||0);
    if(received!==recordedPaymentTotal(related)){
      setErr("Booking này có dữ liệu thu tiền cũ chưa khớp lịch sử Payments. Hãy đối soát trước khi xác nhận cọc.");
      return;
    }
    const balance=Math.max(0,Number(booking.net_revenue_vnd||0)-received);
    if(Number(payment.amount_vnd)>balance){
      setErr("Cọc chờ xác nhận lớn hơn số còn phải thu. Hãy kiểm tra lại giá tour và giao dịch.");
      return;
    }
    if(!window.confirm(`Anh xác nhận ĐÃ KIỂM TRA tiền cọc ${money(payment.amount_vnd)} thực sự vào tài khoản? Sau khi xác nhận, số còn phải thu sẽ tự giảm.`))return;
    setSaving(true);setErr("");setMsg("");
    try {
      const now=new Date().toISOString();
      const {data,error}=await supabase.from("payments")
        .update({status:"received",paid_at:now,verified_at:now,verified_by_staff_id:staff?.id||null})
        .eq("id",payment.id).eq("booking_id",booking.id).eq("status","pending")
        .select("id");
      if(error)throw error;
      if(!data?.length)throw new Error("Giao dịch có thể đã được cập nhật bởi người khác. Hãy tải lại trước khi tiếp tục.");
      await loadAll();
      setEditingBooking(null);
      setMsg(`Đã xác nhận cọc ${money(payment.amount_vnd)} của ${booking.booking_code||"Booking"}. Công nợ đã tự cập nhật.`);
    }catch(e){setErr(e instanceof Error?e.message:"Không xác nhận được giao dịch.");}
    finally{setSaving(false);}
  }

  async function changeLeadStatus(id:string,status:string) {
    const {error}=await supabase.from("leads").update({status}).eq("id",id);
    if(error)setErr(error.message); else loadAll();
  }

  if(loading) return <div className="gva-login"><div className="gva-login-card">Đang mở GoVietStay Admin…</div></div>;

  if(!session) return <div className="gva-login"><form className="gva-login-card" onSubmit={authSubmit}>
    <div className="gva-brand">GoVietStay | Đăng nhập</div>
    <div className="gva-sub">Đăng nhập hệ thống quản lý và điều hành.</div>
    {err&&<div className="gva-msg err">{err}</div>}{msg&&<div className="gva-msg">{msg}</div>}
    <div className="gva-field"><label>Email</label><input className="gva-input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
    <div className="gva-field"><label>Mật khẩu</label><input className="gva-input" type="password" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} required /></div>
    <button className="gva-btn" style={{width:"100%",marginTop:8}}>{authMode==="login"?"Đăng nhập":"Tạo tài khoản Owner"}</button>
    <button type="button" className="gva-btn secondary" style={{width:"100%",marginTop:8}} onClick={()=>setAuthMode(authMode==="login"?"signup":"login")}>
      {authMode==="login"?"Lần đầu? Tạo tài khoản Owner":"Đã có tài khoản? Đăng nhập"}
    </button>
  </form></div>;

  if(!staff) return <div className="gva-login"><div className="gva-login-card">
    <div className="gva-brand">Kích hoạt Owner</div>
    <div className="gva-sub">Tài khoản đã đăng nhập nhưng chưa được cấp quyền GoVietStay. Nhập mã Owner một lần duy nhất từ file cài đặt V5.</div>
    {err&&<div className="gva-msg err">{err}</div>}{msg&&<div className="gva-msg">{msg}</div>}
    <div className="gva-field"><label>Owner bootstrap code</label><input className="gva-input" value={bootstrap} onChange={e=>setBootstrap(e.target.value)} /></div>
    <button className="gva-btn" onClick={claimOwner}>Kích hoạt quyền Owner</button>
    <button className="gva-btn secondary" style={{marginLeft:8}} onClick={logout}>Đăng xuất</button>
  </div></div>;

  if(!(staff.role==="owner"||staff.role==="admin")) return <div className="gva-login"><div className="gva-login-card">
    <div className="gva-brand">Chưa có quyền Admin</div><div className="gva-sub">Tài khoản này có role {staff.role}. V7 hiện chỉ mở cho Owner/Admin.</div>
    <button className="gva-btn" onClick={logout}>Đăng xuất</button>
  </div></div>;

  return <div className="gva-shell"><div className="gva-layout">
    <aside className="gva-side">
      <div className="logo">GoVietStay</div><div className="small">Quản lý & Điều hành</div>
      <div className="gva-nav">
        <button className={tab==="dashboard"?"active":""} onClick={()=>setTab("dashboard")}>Tổng quan</button>
        {bosEnabled&&staff.role==="owner"&&<button type="button" onClick={()=>window.location.assign("/admin/bos")}>GVS-BOS 2027 · Tăng trưởng</button>}
        <button className={tab==="operations"?"active":""} onClick={()=>setTab("operations")}>Điều phối tour</button>
        <button className={tab==="payment_center"?"active":""} onClick={()=>setTab("payment_center")}>Payment Center · Thu tiền</button>
        <button className={tab==="bookings"?"active":""} onClick={()=>setTab("bookings")}>Bookings</button>
        <button className={tab==="customers"?"active":""} onClick={()=>setTab("customers")}>Khách hàng</button>
        <button className={tab==="supplier_directory"?"active":""} onClick={()=>setTab("supplier_directory")}>Nhà cung cấp</button>
        <button className={tab=="finance"?"active":""} onClick={()=>setTab("finance")}>P&L / Finance</button>
        <button className={tab==="leads"?"active":""} onClick={()=>setTab("leads")}>Leads</button>
        <button className={tab==="web_inquiries"?"active":""} onClick={()=>setTab("web_inquiries")}>Yêu cầu từ website</button>
        <button className={tab=="operator_payables"?"active":""} onClick={()=>setTab("operator_payables")}>Công nợ Tour Ghép</button>
        <button className={tab==="reviews"?"active":""} onClick={()=>setTab("reviews")}>Reviews</button>
        <button className={tab=="team"?"active":""} onClick={()=>setTab("team")}>Sales Team / Payroll</button>
        <button className={tab==="phuquoc"?"active":""} onClick={()=>setTab("phuquoc")}>Phú Quốc Sales</button>
        <button className={tab==="marketing"?"active":""} onClick={()=>setTab("marketing")}>Marketing</button>
        <button className={tab==="analytics"?"active":""} onClick={()=>setTab("analytics")}>Analytics</button>
        <button data-section="legacy-seo" className={tab==="seo"?"active":""} onClick={()=>setTab("seo")}>Phân tích tìm kiếm</button>
        <button data-section="legacy-seo" className={tab==="yandex"?"active":""} onClick={()=>setTab("yandex")}>Yandex Search</button>
        <button className={tab==="partners"?"active":""} onClick={()=>setTab("partners")}>Partners thường / QR</button>
        <button className={tab==="pi_partners"?"active":""} onClick={()=>setTab("pi_partners")}>Pi Community</button>
        <button className={tab==="merchant_network"?"active":""} onClick={()=>setTab("merchant_network")}>Merchant Network</button>
      </div>
    </aside>
    <main className="gva-main">
      <div className="gva-top">
        <div className="gva-title"><h1>{adminPageTitle(tab)}</h1><p>{staff.display_name} · {staff.role}</p></div>
        <div className="gva-top-actions">
          <select className="gva-select" aria-label={tab==="bookings"?"Khoảng ngày tour":"Khoảng thống kê"} value={tab==="bookings"?bookingDays:days} onChange={e=>tab==="bookings"?setBookingDays(Number(e.target.value)):setDays(Number(e.target.value))}><option value={1}>Hôm nay</option><option value={7}>7 ngày</option><option value={28}>28 ngày</option><option value={30}>30 ngày</option><option value={90}>90 ngày</option>{tab==="bookings"&&<option value={0}>Mọi ngày</option>}</select>
          <button className="gva-btn secondary" onClick={()=>tab==="supplier_directory"?setSupplierRefreshKey(key=>key+1):void loadAll()}>Làm mới</button><button className="gva-btn secondary" onClick={logout}>Đăng xuất</button>
        </div>
      </div>
      {err&&<div className="gva-msg err">{err}</div>}
      {msg&&<div className="gva-msg">{msg}</div>}

      <div className="gva-daily-workflow" role="navigation" aria-label="Công việc hàng ngày">
        <span>Thao tác nhanh</span>
        {([["bookings","1. Bookings"],["operations","2. Điều phối"],["payment_center","3. Thu tiền"],["finance","4. P&L / Kết sổ"]] as const).map(([key,label])=>
          <button key={key} type="button" className={tab===key?"active":""} onClick={()=>setTab(key)}>{label}</button>
        )}
      </div>
      {tab==="operations"&&<OperationsCenter embedded />}
      {tab==="payment_center"&&<PaymentCenter embedded />}
      {tab==="dashboard"&&(()=>{
        const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
        const weekEnd=new Date(today+"T00:00:00+07:00");weekEnd.setDate(weekEnd.getDate()+7);
        const until=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).format(weekEnd);
        const open=bookings.filter(b=>!["completed","closed","cancelled","refunded"].includes(b.status));
        const todayTours=open.filter(b=>b.tour_date===today);
        const upcoming=open.filter(b=>b.tour_date&&b.tour_date>=today&&b.tour_date<until).sort((a,b)=>(a.tour_date||"").localeCompare(b.tour_date||""));
        const overdue=open.filter(b=>b.tour_date&&b.tour_date<today);
        const pending=open.filter(b=>b.status==="pending");
        const savedItineraries=upcoming.filter(b=>Boolean(b.internal_itinerary_vi?.trim()));
        const moneyMap=Object.fromEntries(financials.map(f=>[f.booking_id,f]));
        const unpaidDone=bookings.filter(b=>["completed","closed"].includes(b.status)&&Number(moneyMap[b.id]?.amount_received_vnd||0)<Number(b.net_revenue_vnd||0));
        const unpaidBalance=unpaidDone.reduce((n,b)=>n+Math.max(0,Number(b.net_revenue_vnd||0)-Number(moneyMap[b.id]?.amount_received_vnd||0)),0);
        return <>
          <div className="gva-section-head"><div><h2>Điều hành hôm nay</h2><div className="gva-mini">Ưu tiên công việc và lịch khởi hành · {today}</div></div><button className="gva-btn secondary" onClick={()=>{setBookingView("active");setTab("bookings")}}>Mở Bookings</button></div>
          <div className="gva-kpis">
            <KPI label="Tour hôm nay" value={todayTours.length} hint="Chưa hoàn thành" tone="today"/>
            <KPI label="Tour 7 ngày tới" value={upcoming.length} hint="Lịch cần điều phối" tone="upcoming"/>
            <KPI label="Chờ xác nhận" value={pending.length} hint="Cần phản hồi khách" tone="pending"/>
            <KPI label="Tour quá hạn" value={overdue.length} hint="Chưa cập nhật trạng thái" tone="overdue"/>
            <KPI label="Có lịch trình Việt" value={savedItineraries.length} hint="Ghi chú tùy chọn · 7 ngày tới" tone="upcoming"/>
          </div>
          <div className="gva-status-board" aria-label="Trạng thái tour">
            <div className="gva-status-board-head"><div><b>Trạng thái đặt tour</b><span>Màu trạng thái tour riêng với tình trạng thanh toán</span></div><button type="button" className="gva-btn secondary" onClick={()=>{setBookingView("all");setTab("bookings")}}>Tất cả booking</button></div>
            <div className="gva-status-overview">
              {([["pending","Chờ xác nhận"],["confirmed","Đã xác nhận"],["completed","Hoàn thành"],["cancelled","Đã hủy / hoàn tiền"]] as const).map(([key,label])=><button key={key} type="button" className={"gva-status-tile gva-status-tile-"+key} onClick={()=>{setBookingView(key);setTab("bookings")}}>
                <span className="gva-status-tile-label"><span className="gva-status-dot" aria-hidden="true"/>{label}</span><strong>{bookingGroups.counts[key]}</strong><small>Chạm để xem tour</small>
              </button>)}
            </div>
          </div>
          <div className="gva-grid2">
            <div className="gva-card"><h3>Việc cần xử lý</h3>
              <div className="gva-booking-hint">Các cảnh báo được tính từ booking hiện có. Phân công xe và hướng dẫn viên cần kiểm tra ở Điều hành.</div>
              <div className="gva-booking-hint">{overdue.length} tour đã qua ngày chưa chốt · {pending.length} booking đang chờ xác nhận</div>
              <div className="gva-booking-hint">{savedItineraries.length} tour sắp tới có lịch trình tiếng Việt (tùy chọn) · {unpaidDone.length} tour hoàn thành còn số dư theo dữ liệu tài chính</div>
              <div className="gva-booking-hint">Tổng số dư cần kiểm tra: <b>{money(unpaidBalance)}</b>. Số liệu dựa trên khoản đã thu được ghi nhận, cần đối chiếu Finance.</div>
              <button className="gva-btn secondary" onClick={()=>setTab("operations")}>Mở điều hành</button>
              <button className="gva-btn secondary" style={{marginLeft:8}} onClick={()=>setTab("finance")}>Mở tài chính</button>
            </div>
            <div className="gva-card"><h3>Lịch khởi hành 7 ngày tới</h3><div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Ngày</th><th>Khách</th><th>Tour</th><th>Pax</th><th>Trạng thái</th></tr></thead><tbody>
              {upcoming.slice(0,12).map(b=><tr className={bookingRowClass(b.status)} key={b.id}><td>{b.tour_date}</td><td>{contactMap[b.contact_id||""]?.full_name||"—"}</td><td>{bookingTourName(b,tourMap)}</td><td>{b.pax}</td><td><span className={bookingStatusClass(b.status)}>{bookingStatusLabel(b.status)}</span></td></tr>)}
              {!upcoming.length&&<tr><td colSpan={5}><div className="gva-empty">Chưa có tour sắp tới trong dữ liệu đang tải.</div></td></tr>}
            </tbody></table></div></div>
          </div>
          <div className="gva-section-head" style={{marginTop:20}}><div><h2>Tình hình kinh doanh</h2><div className="gva-mini">Số liệu tổng hợp theo khoảng thời gian được chọn</div></div></div>
          <div className="gva-kpis">
            <KPI label="Booking" value={metrics?.bookings||0} hint="Trong kỳ"/>
            <KPI label="Số khách" value={metrics?.pax||0} hint="Trong kỳ"/>
            <KPI label="Doanh thu" value={money(metrics?.revenue_vnd)} hint="Theo chỉ số hệ thống"/>
            <KPI label="Yêu cầu mới" value={leads.filter(l=>l.status==="new").length} hint="Chưa xử lý"/>
            <KPI label="Khách chờ phản hồi" value={leads.filter(l=>["contacted","quoted","follow_up"].includes(l.status)).length} hint="Theo CRM"/>
          </div>
        </>;
      })()}
      
      {tab==="analytics"&&<>
        <div className="gva-analytics-note">
          Dữ liệu quốc gia/thành phố bắt đầu thu từ thời điểm V6 được deploy. Dữ liệu cũ vẫn giữ source/device/landing nếu có, nhưng không thể suy ngược quốc gia vì hệ thống không lưu IP.
        </div>
        <div className="gva-card" style={{marginBottom:15}}><h3>Trang tạo lượt truy cập</h3><div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Trang</th><th>Lượt xem</th><th>WhatsApp</th><th>Đối tác</th></tr></thead><tbody>{breakdown.map((r:any)=><tr key={r.path}><td>{r.path}</td><td>{r.page_views}</td><td>{r.whatsapp_clicks}</td><td>{r.partner_visits}</td></tr>)}{!breakdown.length&&<tr><td colSpan={4}>Chưa có dữ liệu trong kỳ</td></tr>}</tbody></table></div></div>
        <ConversionEventsCard supabase={supabase} days={days}/>
        <FoodDemandCard supabase={supabase} days={days}/>
        <div className="gva-analytics-grid">
          <AnalyticsCard title="Quốc gia" rows={analytics.country} labelTitle="Country" />
          <AnalyticsCard title="Nguồn traffic" rows={analytics.source} labelTitle="Source" />
          <AnalyticsCard title="Thiết bị" rows={analytics.device} labelTitle="Device" />
          <AnalyticsCard title="Thành phố" rows={analytics.city} labelTitle="City" />
          <AnalyticsCard title="Landing pages" rows={analytics.landing} labelTitle="Landing" />
          <AnalyticsCard title="Browser" rows={analytics.browser} labelTitle="Browser" />
          <AnalyticsCard title="Hệ điều hành" rows={analytics.os} labelTitle="OS" />
          <AnalyticsCard title="Ngôn ngữ" rows={analytics.locale} labelTitle="Locale" />
        </div>
      </>}


      {tab==="marketing"&&<>



        <div className="gva-analytics-note">



          Theo dõi hiệu quả từng nguồn: Threads, Instagram, X, Facebook, Google Maps, TikTok, Telegram, Zalo, Google, ChatGPT, Partner, Referral và Direct.



        </div>



        <div className="gva-card" style={{marginBottom:15}}>
          <div className="gva-section-head">
            <div>
              <h2>Google Ads Lab · Checklist lịch sử</h2>
              <div className="gva-mini">Checklist nghiên cứu cũ, không điều khiển chiến dịch Google Ads đang hoạt động.</div>
            </div>
            <button className="gva-btn secondary" onClick={loadAdsLab}>Làm mới Ads Lab</button>
          </div>
          <div className="gva-analytics-note" style={{marginTop:0}}>
            Account <b>322-701-5278</b> · baseline cũ: <b>2.722 impressions</b> · <b>216 clicks</b> · Avg CPC <b>3.143 ₫</b> · Spend <b>678.832 ₫</b>.
            WhatsApp conversion hiện là <b>Secondary / chỉ quan sát</b>. Trạng thái checklist không phải trạng thái chạy quảng cáo. Xem kết quả Travel Kit theo UTM tại mục bên dưới.
          </div>
          <div className="gva-table-wrap">
            <table className="gva-table">
              <thead><tr><th>Nhóm</th><th>Hạng mục</th><th>Trạng thái</th><th>Ghi chú / quyết định</th><th></th></tr></thead>
              <tbody>
                {adsLabItems.map(item=><tr key={item.id}>
                  <td><span className="gva-pill">{item.section}</span></td>
                  <td><b>{item.title}</b><div className="gva-mini">{item.item_key}</div></td>
                  <td>
                    <select className="gva-select" value={item.status} onChange={e=>patchAdsLab(item.id,{status:e.target.value})}>
                      <option value="todo">Chưa làm</option>
                      <option value="doing">Đang làm</option>
                      <option value="waiting">Đang chờ</option>
                      <option value="blocked">Bị chặn</option>
                      <option value="done">Đã xong</option>
                    </select>
                  </td>
                  <td><textarea className="gva-input" rows={2} value={item.notes||""} onChange={e=>patchAdsLab(item.id,{notes:e.target.value})}/></td>
                  <td><button className="gva-btn secondary" onClick={()=>saveAdsLab(item)} disabled={savingAdsLabId===item.id}>{savingAdsLabId===item.id?"Đang lưu…":"Lưu"}</button></td>
                </tr>)}
                {!adsLabItems.length&&<tr><td colSpan={5}><div className="gva-empty">Đang chờ dữ liệu Google Ads Lab.</div></td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="gva-card">



          <div className="gva-section-head">



            <div>



              <h2>Marketing Funnel</h2>



              <div className="gva-mini">Visitors → Views → WhatsApp → Leads → Bookings → Pax → Revenue</div>



            </div>



          </div>



          <div className="gva-table-wrap">



            <table className="gva-table">



              <thead>



                <tr><th>Channel</th><th>Visitors</th><th>Views</th><th>WA</th><th>Leads</th><th>Booking</th><th>Pax</th><th>Revenue</th></tr>



              </thead>



              <tbody>



                {marketing.map((r:any)=><tr key={r.channel}>



                  <td><b>{r.display_name}</b></td>



                  <td>{r.visitors||0}</td>



                  <td>{r.views||0}</td>



                  <td><b>{r.whatsapp_clicks||0}</b></td>



                  <td>{r.leads||0}</td>



                  <td>{r.bookings||0}</td>



                  <td>{r.pax||0}</td>



                  <td>{money(r.revenue_vnd||0)}</td>



                </tr>)}



                {!marketing.length&&<tr><td colSpan={8}><div className="gva-empty">Chưa có dữ liệu marketing trong kỳ.</div></td></tr>}



              </tbody>



            </table>



          </div>



        </div>



              <MarketingTools supabase={supabase} days={days}/>
      </>}




      {tab==="partners"&&<PartnerTools supabase={supabase} days={days}/>}
      {tab==="pi_partners"&&<PiPartnerTools supabase={supabase} days={days}/>}
      {tab==="merchant_network"&&<MerchantNetworkTools supabase={supabase} days={days}/>} 

      {tab==="seo"&&<>
        <div className="gva-section-head">
          <div>
            <h2>Google Search Console → Landing Page → WhatsApp</h2>
            <div className="gva-mini">
              {seoLastSync?.completed_at
                ? <>Lần đồng bộ gần nhất: <b>{d(seoLastSync.completed_at)}</b> · {seoLastSync.rows_upserted||0} dòng</>
                : <>Chưa đồng bộ Search Console lần đầu.</>}
            </div>
          </div>
          <button className="gva-btn" onClick={syncSearchConsole} disabled={syncingSeo}>
            {syncingSeo?"Đang lấy dữ liệu Google…":seoLastSync?"Cập nhật Search Console":"Đồng bộ Search Console lần đầu"}
          </button>
        </div>

        <div className="gva-analytics-note">
          Search Console thường chậm khoảng 2–3 ngày. V7 ghép dữ liệu Google Search với tracking website để ưu tiên đúng landing page đang có cơ hội SEO.
        </div>

        <div className="gva-kpis">
          <KPI label="Google Clicks" value={seoOverview?.clicks||0} hint="Search Console"/>
          <KPI label="Impressions" value={seoOverview?.impressions||0} hint="Google Search"/>
          <KPI label="CTR" value={(seoOverview?.ctr||0)+"%"} hint="Clicks / Impressions"/>
          <KPI label="Avg Position" value={Number(seoOverview?.avg_position||0).toFixed(1)} hint="Vị trí trung bình"/>
          <KPI label="Queries" value={seoOverview?.queries||0} hint="Từ khóa Google"/>
          <KPI label="SEO Pages" value={seoOverview?.pages||0} hint="Landing pages có dữ liệu"/>
        </div>

        <div className="gva-card gva-seo-opportunity">
          <div className="gva-section-head"><h2>Cơ hội SEO ưu tiên</h2><div className="gva-mini">Impression cao + vị trí 4–20 + CTR còn thấp</div></div>
          <div className="gva-table-wrap"><table className="gva-table">
            <thead><tr><th>Query</th><th>Landing page</th><th>Imp.</th><th>Clicks</th><th>CTR</th><th>Pos.</th><th>Score</th></tr></thead>
            <tbody>
              {seoOpportunities.slice(0,20).map((r:any,i:number)=><tr key={r.query+"|"+r.page+"|"+i}>
                <td><b>{r.query}</b></td>
                <td title={r.page}>{shortPage(r.page)}</td>
                <td>{r.impressions}</td><td>{r.clicks}</td><td>{Number(r.ctr||0).toFixed(1)}%</td>
                <td><span className="gva-pill">{Number(r.position||0).toFixed(1)}</span></td>
                <td><b>{Number(r.opportunity_score||0).toFixed(0)}</b></td>
              </tr>)}
              {!seoOpportunities.length&&<tr><td colSpan={7}><div className="gva-empty">Chưa có dữ liệu. Bấm “Đồng bộ Search Console”.</div></td></tr>}
            </tbody>
          </table></div>
        </div>

        <div className="gva-grid2 gva-seo-grid">
          <div className="gva-card"><h3>Landing pages trên Google</h3><div className="gva-table-wrap"><table className="gva-table">
            <thead><tr><th>Page</th><th>Clicks</th><th>Imp.</th><th>CTR</th><th>Pos.</th><th>Visitors</th><th>WA</th></tr></thead>
            <tbody>
              {seoPages.slice(0,25).map((r:any,i:number)=><tr key={r.page+"|"+i}>
                <td title={r.page}><b>{shortPage(r.page)}</b></td><td>{r.clicks}</td><td>{r.impressions}</td>
                <td>{Number(r.ctr||0).toFixed(1)}%</td><td>{Number(r.position||0).toFixed(1)}</td>
                <td>{r.visitors||0}</td><td><b>{r.whatsapp_clicks||0}</b></td>
              </tr>)}
              {!seoPages.length&&<tr><td colSpan={7}><div className="gva-empty">Chưa có dữ liệu Search Console.</div></td></tr>}
            </tbody>
          </table></div></div>

          <div className="gva-card"><h3>Top Google Queries</h3><div className="gva-table-wrap"><table className="gva-table">
            <thead><tr><th>Query</th><th>Clicks</th><th>Imp.</th><th>CTR</th><th>Pos.</th></tr></thead>
            <tbody>
              {seoQueries.slice(0,30).map((r:any,i:number)=><tr key={r.query+"|"+i}>
                <td><b>{r.query}</b></td><td>{r.clicks}</td><td>{r.impressions}</td>
                <td>{Number(r.ctr||0).toFixed(1)}%</td><td>{Number(r.position||0).toFixed(1)}</td>
              </tr>)}
              {!seoQueries.length&&<tr><td colSpan={5}><div className="gva-empty">Chưa có query từ Google.</div></td></tr>}
            </tbody>
          </table></div></div>
        </div>

        <div className="gva-card" style={{marginTop:15}}><h3>Google Search theo quốc gia</h3><div className="gva-table-wrap"><table className="gva-table">
          <thead><tr><th>Country</th><th>Clicks</th><th>Impressions</th><th>CTR</th><th>Position</th></tr></thead>
          <tbody>
            {seoCountries.slice(0,30).map((r:any,i:number)=><tr key={r.country+"|"+i}>
              <td><b>{countryLabel(r.country)}</b></td><td>{r.clicks}</td><td>{r.impressions}</td>
              <td>{Number(r.ctr||0).toFixed(1)}%</td><td>{Number(r.position||0).toFixed(1)}</td>
            </tr>)}
            {!seoCountries.length&&<tr><td colSpan={5}><div className="gva-empty">Chưa có dữ liệu quốc gia từ Search Console.</div></td></tr>}
          </tbody>
        </table></div></div>
      </>}

      {tab==="yandex"&&<YandexSeoPanel supabase={supabase} days={days}/>}

      {tab==="web_inquiries"&&<><StaffSalesTeam supabase={supabase} adminStaff={staff} mode="website"/><PublicInquiryPanel supabase={supabase} onCreateBooking={openBooking} refreshKey={inquiryRefresh}/></>}

      {tab==="leads"&&<>
        <div className="gva-section-head"><h2>Leads</h2><button className="gva-btn" onClick={()=>setModal("lead")}>+ Tạo Lead</button></div>
        <div className="gva-card"><div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Ngày</th><th>Khách</th><th>WhatsApp</th><th>Nguồn</th><th>Tour</th><th>Partner</th><th>Status</th></tr></thead><tbody>
          {leads.map(l=><tr key={l.id}><td>{d(l.created_at)}</td><td><b>{contactMap[l.contact_id||""]?.full_name||"—"}</b><div className="gva-mini">{contactMap[l.contact_id||""]?.country||(!l.contact_id&&l.message)||""}</div></td><td>{contactMap[l.contact_id||""]?.whatsapp||"—"}</td><td>{l.utm_source||l.source||"—"}{l.utm_campaign&&<div className="gva-mini">{l.utm_campaign}</div>}<div><button type="button" className="gva-btn secondary" style={{padding:"4px 8px",marginTop:4}} onClick={()=>{const c=contactMap[l.contact_id||""];openBooking({lead_id:l.id,label:"Lead "+d(l.created_at),full_name:c?.full_name||"",whatsapp:c?.whatsapp||"",source:l.utm_source||l.source,partner_id:l.partner_id,preferred_language:c?.preferred_language||null});}}>Tạo Booking</button></div></td><td>{tourMap[l.interested_tour_id||""]?.name||"—"}</td><td>{partnerMap[l.partner_id||""]?.ref_code||"—"}</td><td><select className="gva-select" value={l.status} onChange={e=>changeLeadStatus(l.id,e.target.value)}><option>new</option><option>contacted</option><option>quoted</option><option>follow_up</option><option>won</option><option>lost</option><option>spam</option></select></td></tr>)}
          {!leads.length&&<tr><td colSpan={7}><div className="gva-empty">Chưa có Lead thật. Bấm “Tạo Lead”.</div></td></tr>}
        </tbody></table></div></div>
      </>}

      {false && tab==="operations"&&<>
        <div className="gva-section-head gva-ops-heading">
          <div><h2>Trung tâm điều hành tour</h2><div className="gva-mini">Lịch khởi hành, xác nhận booking và checklist chuẩn bị · Giờ Việt Nam</div></div>
          <button className="gva-btn secondary" onClick={loadAll}>Làm mới</button>
        </div>
        <div className="gva-ops-summary">
          {([["today","Hôm nay"],["week","7 ngày tới"],["pending","Chờ xác nhận"],["attention","Cần kiểm tra"]] as const).map(([key,label])=><button type="button" key={key}
            className={"gva-ops-summary-item gva-ops-summary-"+key+(opsFilter===key?" selected":"")}
            onClick={()=>setOpsFilter(key)} aria-pressed={opsFilter===key}>
            <span>{label}</span><strong>{operationsSummary[key]}</strong><small>Chạm để xem</small>
          </button>)}
        </div>
        <div className="gva-ops-toolbar">
          <div className="gva-ops-tabs" aria-label="Bộ lọc điều hành">
            {([["all","Tất cả"],["today","Hôm nay"],["week","7 ngày"],["pending","Chờ xác nhận"],["attention","Cần kiểm tra"],["overdue","Quá ngày"]] as const).map(([key,label])=>
              <button type="button" key={key} aria-pressed={opsFilter===key} className={opsFilter===key?"active":""} onClick={()=>setOpsFilter(key)}>{label}<span>{operationsSummary[key]}</span></button>)}
          </div>
          <input className="gva-input gva-ops-search" value={opsSearch} onChange={e=>setOpsSearch(e.target.value)}
            placeholder="Tìm mã, khách, tour, khách sạn..." aria-label="Tìm tour điều hành"/>
        </div>
        <div className="gva-ops-help"><span className="gva-status gva-status-pending">Chờ xác nhận</span><span className="gva-status gva-status-confirmed">Đã xác nhận</span>
          <small>Checklist chỉ dựa trên dữ liệu đã nhập, không xác nhận nhân sự đã được liên hệ.</small>
        </div>
        <div className="gva-ops-result-count">Đang hiển thị <b>{visibleOperations.length}</b> / {operationsSummary.all} tour chưa hoàn thành</div>
        <div className="gva-ops-list">
          {visibleOperations.map(({booking:b,daysToTour,guideNames,supplier,balance,issues})=>{
            const contact=contactMap[b.contact_id||""],open=opsExpandedId===b.id;
            const dateLabel=b.tour_date?b.tour_date.slice(8,10)+"/"+b.tour_date.slice(5,7)+"/"+b.tour_date.slice(0,4):"Chưa có ngày";
            const relativeLabel=daysToTour===0?"Hôm nay":daysToTour===1?"Ngày mai":daysToTour!==null&&daysToTour<0?"Quá "+Math.abs(daysToTour)+" ngày":daysToTour!==null?"Còn "+daysToTour+" ngày":"Chưa xếp lịch";
            return <div key={b.id} className={"gva-card gva-ops-tour gva-ops-tour-"+b.status+(daysToTour!==null&&daysToTour<0?" is-overdue":"")}>
              <div className="gva-ops-tour-head">
                <div className="gva-ops-date"><strong>{dateLabel}</strong><span>{relativeLabel}</span></div>
                <div className="gva-ops-tour-title"><div className="gva-ops-code">{b.booking_code||"Chưa có mã booking"}</div><strong>{bookingTourName(b,tourMap)}</strong></div>
                <span className={bookingStatusClass(b.status)}>{bookingStatusLabel(b.status)}</span>
              </div>
              <div className="gva-ops-primary">
                <div><span>Khách</span><b>{contact?.full_name||"Chưa có tên"} · {b.pax||0} khách</b></div>
                <div><span>Giờ đón</span><b>{b.pickup_time||b.start_time||"Chưa cập nhật"}</b></div>
                <div><span>Khách sạn / điểm đón</span><b>{b.hotel||"Chưa cập nhật"}</b></div>
              </div>
              {issues.length>0&&<div className="gva-ops-issues">{issues.map((issue,i)=><span key={i} className={"gva-ops-issue"+(issue==="Quá ngày tour"?" urgent":"")}>{issue}</span>)}</div>}
              <div className="gva-ops-tour-actions">
                {b.status==="pending"&&<button type="button" className="gva-btn gva-ops-confirm" disabled={saving} onClick={()=>void confirmOperationBooking(b)}>✓ Xác nhận tour</button>}
                <button type="button" className="gva-btn secondary" onClick={()=>setEditingBooking(b)}>Sửa booking</button>
                <button type="button" className="gva-btn secondary gva-ops-expand" aria-expanded={open} onClick={()=>setOpsExpandedId(open?null:b.id)}>{open?"Thu gọn ▲":"Chi tiết ▼"}</button>
              </div>
              {open&&<div className="gva-ops-detail">
                <div><span>Hướng dẫn viên</span><b>{guideNames.length?guideNames.join(", "):"Chưa ghi nhận phân công"}</b></div>
                <div><span>Ngôn ngữ HDV</span><b>{GVS_BOOKING_LANGUAGES.find(([code])=>code===b.guide_language)?.[1]||"Chưa cập nhật"}</b></div>
                <div><span>Nhà tổ chức</span><b>{supplier?.name||"Chưa ghi nhận"}</b></div>
                <div><span>WhatsApp khách</span><b>{contact?.whatsapp||"Chưa có"}</b></div>
                {b.internal_itinerary_vi?.trim()&&<div><span>Lịch trình tiếng Việt</span><b>Đã lưu · tùy chọn</b></div>}
                <div><span>Số dư cần đối chiếu</span><b>{money(balance)}</b></div>
                {[1,3,7].includes(Number(daysToTour))&&<p className="gva-ops-reminder">Mốc kiểm tra nhắc tour trước {daysToTour} ngày, chưa xác nhận đã gửi.</p>}
                <div className="gva-ops-detail-actions">
                  <button type="button" className="gva-btn secondary" onClick={()=>setTab("finance")}>Tài chính</button>
                  <button type="button" className="gva-btn secondary" onClick={()=>setTab("operator_payables")}>Công nợ tour ghép</button>
                </div>
              </div>}
            </div>;
          })}
          {!visibleOperations.length&&<div className="gva-card gva-ops-empty">Không có tour phù hợp bộ lọc. <button type="button" className="gva-btn secondary" onClick={()=>{setOpsFilter("all");setOpsSearch("")}}>Xem tất cả</button></div>}
        </div>
      </>}
      {tab==="customers"&&<>
        <div className="gva-section-head"><div><h2>Hồ sơ khách hàng</h2><div className="gva-mini">Xem chung lịch sử khi cả tên và WhatsApp khớp nhau. Cùng số liên hệ nhưng khác tên vẫn tách riêng; hồ sơ gốc không bị gộp hoặc xóa.</div></div><input className="gva-input gva-booking-search" placeholder="Tìm khách hoặc WhatsApp..." value={customerSearch} onChange={e=>setCustomerSearch(e.target.value)}/></div>
        <div className="gva-customer-layout">
          <div className="gva-card"><h3>Danh sách khách ({customerRows.length})</h3><div className="gva-customer-list">{customerRows.map(c=><button type="button" className={selectedContact===c.id?"selected":""} key={c.id} onClick={()=>setSelectedContact(c.id)}><b>{c.full_name||"Khách chưa đặt tên"}</b><span>{c.whatsapp||"Chưa có WhatsApp"} · {c.country||"—"}</span></button>)}</div></div>
          <div className="gva-card">{focusedCustomer?<><h3>{focusedCustomer.full_name||"Hồ sơ khách"}</h3><div className="gva-mini">WhatsApp: {focusedCustomer.whatsapp||"Chưa có"} · Quốc gia: {focusedCustomer.country||"—"} · Ngôn ngữ: {focusedCustomer.preferred_language||"—"}</div>
            <div className="gva-kpis gva-customer-kpis"><KPI label="Số tour" value={focusedBookings.length} hint="Booking liên kết"/><KPI label="Tổng bán" value={money(focusedBookings.filter(b=>!["cancelled","refunded"].includes(b.status)).reduce((sum,b)=>sum+Number(b.net_revenue_vnd||0),0))} hint="Không tính tour hủy"/></div>
            <div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Ngày</th><th>Booking</th><th>Tour</th><th>Trạng thái</th><th></th></tr></thead><tbody>{focusedBookings.map(b=><tr key={b.id}><td>{b.tour_date||"—"}</td><td>{b.booking_code||"—"}</td><td>{bookingTourName(b,tourMap)}</td><td><span className={bookingStatusClass(b.status)}>{bookingStatusLabel(b.status)}</span></td><td><button className="gva-btn secondary" onClick={()=>setEditingBooking(b)}>Mở</button></td></tr>)}{!focusedBookings.length&&<tr><td colSpan={5}>Khách chưa có booking liên kết.</td></tr>}</tbody></table></div>
          </>:<div className="gva-empty">Chọn một khách để xem lịch sử booking.</div>}</div>
        </div>
      </>}
      {tab==="supplier_directory"&&<SupplierDirectory supabase={supabase} refreshKey={supplierRefreshKey}/>}
      {tab==="bookings"&&<>
        <div className="gva-section-head"><div><h2>Bookings · Điều hành</h2><div className="gva-mini">Tour chưa hoàn thành được ưu tiên. Dữ liệu hoàn thành/hủy vẫn lưu để tra cứu, Finance và Reviews.</div></div><button className="gva-btn" onClick={()=>setModal("booking")}>+ Tạo Booking</button></div>
        <div className="gva-analytics-note" style={{marginBottom:12}}>
          🇻🇳 <b>Lịch trình nội bộ:</b> Lưu bằng tiếng Việt trong từng booking. Phần này không được chèn vào tin nhắn xác nhận của khách. Bấm <b>Sửa</b> để bổ sung hoặc điều chỉnh.
        </div>
        <div className="gva-status-legend" aria-label="Quy ước màu trạng thái">
          <span className="gva-status gva-status-pending">Vàng · Chờ xác nhận</span>
          <span className="gva-status gva-status-confirmed">Xanh dương · Đã xác nhận</span>
          <span className="gva-status gva-status-completed">Xanh lá · Hoàn thành</span>
          <span className="gva-status gva-status-cancelled">Xám · Đã hủy</span>
        </div>
        <div className="gva-booking-toolbar">
          <div className="gva-mini" style={{width:"100%"}}>{bookingDays===0?"Mọi ngày tour (bao gồm chưa xếp lịch).":bookingDays===1?"Chỉ tour hôm nay.":`Ngày tour: từ ${bookingDays-1} ngày trước đến ${bookingDays-1} ngày tới, gồm hôm nay.`} Số lượng trên từng tab theo khoảng ngày đã chọn.</div>
          <div className="gva-booking-filters" aria-label="Lọc booking theo trạng thái">
            {([ ["active","Cần xử lý"],["pending","Chờ xác nhận"],["confirmed","Đã xác nhận"],["upcoming","Sắp tới"],["completed","Hoàn thành"],["cancelled","Đã hủy"],["getyourguide","GetYourGuide"],["all","Tất cả"] ] as const).map(([key,label])=><button type="button" key={key} className={"gva-filter-"+key+(bookingView===key?" active":"")} onClick={()=>setBookingView(key)} aria-pressed={bookingView===key}>{label}<span>{bookingGroups.counts[key]}</span></button>)}
          </div>
          <input className="gva-input gva-booking-search" value={bookingSearch} onChange={e=>setBookingSearch(e.target.value)} placeholder="Tìm mã, khách, tour, khách sạn..." aria-label="Tìm booking" />
        </div>
        {bookingView==="getyourguide"&&<div className="gva-booking-hint">Booking được ghi nhận từ email GetYourGuide; cần kiểm tra giờ đón, khách sạn, xác nhận dịch vụ và đối soát tiền trên Supplier Portal. Không thu tiền mặt theo trạng thái “Chưa thu” nội bộ.</div>}
        {bookingView==="active"&&<div className="gva-booking-hint">Ưu tiên theo ngày tour gần nhất · Tour quá ngày tối đa 3 ngày chưa chốt vẫn hiển thị trong khoảng lọc. <b>Hoàn thành tour không đồng nghĩa đã thu đủ tiền.</b></div>}
        <div className="gva-card"><div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Code</th><th>Ngày tour</th><th>Khách</th><th>Tour</th><th>Pax</th><th>Revenue</th><th>Đã thu / Còn lại</th><th>Payment</th><th>Status</th><th></th></tr></thead><tbody>
          {bookingGroups.rows.map(b=>{
            const received=Number(financeMap[b.id]?.amount_received_vnd||0);
            const balance=Math.max(0,Number(b.net_revenue_vnd||0)-received);
            return <tr className={bookingRowClass(b.status)} key={b.id}><td><b>{b.booking_code||"—"}</b>{b.source==="getyourguide"&&<div className="gva-mini" style={{fontWeight:800,color:"#b45309"}}>GetYourGuide · Booking từ email</div>}</td><td>{b.tour_date||"—"}{b.tour_date&&b.tour_date<bookingGroups.today&&!['completed','closed','cancelled','refunded'].includes(b.status)&&<div className="gva-booking-overdue">⚠ Quá ngày, chưa chốt</div>}</td><td>{contactMap[b.contact_id||""]?.full_name||"—"}</td><td>{bookingTourName(b,tourMap)}{(b.booking_mode==="custom"||b.custom_tour_name)&&<div className="gva-mini">Custom Tour</div>}{b.internal_itinerary_vi?.trim()&&<div className="gva-mini">🇻🇳 Có lịch trình vận hành</div>}</td><td>{b.pax}</td><td>{b.source==="getyourguide"?<span className="gva-mini" title="Giá bán trên GetYourGuide không đồng nghĩa tiền đã thanh toán cho GoVietStay. Đối soát riêng trên Supplier Portal.">Đối soát GYG</span>:money(b.net_revenue_vnd)}</td><td><div className="gva-mini">Đã thu: <b>{money(received)}</b></div><div className="gva-mini">Còn: <b>{money(balance)}</b></div></td><td>{b.source==="getyourguide"?<span className="gva-payment gva-payment-neutral">GYG thanh toán đối tác</span>:<span className={bookingPaymentClass(b.payment_status)}>{bookingPaymentLabel(b.payment_status)}</span>}{['completed','closed'].includes(b.status)&&b.payment_status!=='paid'&&<div className="gva-booking-overdue">⚠ Kiểm tra công nợ</div>}</td><td><span className={bookingStatusClass(b.status)}>{bookingStatusLabel(b.status)}</span></td><td><button type="button" className="gva-btn secondary" style={{padding:"7px 10px"}} onClick={()=>setEditingBooking(b)}>Sửa</button></td></tr>;
          })}
          {!bookingGroups.rows.length&&<tr><td colSpan={10}><div className="gva-empty">Không có booking phù hợp. Chọn “Mọi ngày” ở bộ lọc ngày và “Tất cả” ở bộ lọc trạng thái để tra cứu toàn bộ.</div></td></tr>}
        </tbody></table></div></div>
      </>}


            {tab==="phuquoc"&&<PhuQuocSalesHub supabase={supabase} adminStaff={staff}/>}

            {tab==="team"&&<StaffSalesTeam supabase={supabase} adminStaff={staff}/>}
            {tab=="operator_payables"&&<OperatorPayables supabase={supabase}/>}
            {tab==="finance"&&<FinancePL supabase={supabase}/>} 

      {/* GVS_REVIEW_WHATSAPP_V1 */}
      {tab==="reviews"&&<>
        <ReviewRequestTools bookings={bookings} contactMap={contactMap} tourMap={tourMap}/>
      </>}
    </main>
    {modal==="lead"&&<LeadModal tours={tours} partners={partners} onClose={()=>setModal(null)} onSubmit={addLead} saving={saving}/>}
    {modal==="booking"&&<BookingModal tours={tours} partners={partners} prefill={bookingPrefill} onClose={()=>{setModal(null);setBookingPrefill(null);}} onSubmit={addBooking} saving={saving}/>}
    {editingBooking&&<EditBookingModal booking={editingBooking} contact={contactMap[editingBooking.contact_id||""]} tours={tours} partners={partners} financial={financeMap[editingBooking.id]} payments={bookingPayments.filter(p=>p.booking_id===editingBooking.id)} onConfirmPending={(payment:BookingPayment)=>void confirmPendingDeposit(editingBooking,payment)} onClose={()=>setEditingBooking(null)} onSubmit={(e:any)=>updateBooking(e,editingBooking)} saving={saving}/>}
  </div></div>
}



function bookingStatusLabel(s:string){return ({pending:"Chờ xác nhận",confirmed:"Đã xác nhận",completed:"Hoàn thành",closed:"Đã chốt",cancelled:"Đã hủy",refunded:"Đã hoàn tiền"} as Record<string,string>)[s]||s;}
function bookingStatusClass(s:string){return "gva-status gva-status-"+(["pending","confirmed","completed","closed","cancelled","refunded"].includes(s)?s:"other");}
function bookingRowClass(s:string){return "gva-booking-row "+(["pending","confirmed","completed","closed","cancelled","refunded"].includes(s)?s:"other");}
function bookingPaymentLabel(s:string){return ({paid:"Đã thu đủ",unpaid:"Chưa thu",partial:"Đã thu một phần",partially_paid:"Đã thu một phần",deposit:"Đã đặt cọc",refunded:"Đã hoàn tiền"} as Record<string,string>)[s]||s||"Chưa cập nhật";}
function bookingPaymentClass(s:string){const color=s==="paid"?"paid":s==="unpaid"?"unpaid":s==="partial"||s==="partially_paid"||s==="deposit"?"partial":"neutral";return "gva-payment gva-payment-"+color;}
function adminPageTitle(tab:any){
  return tab==="operations"?"Điều phối tour":tab==="payment_center"?"Payment Center · Thu tiền":tab==="customers"?"Khách hàng":tab==="supplier_directory"?"Nhà cung cấp":tab==="web_inquiries"?"Yêu cầu đặt vé / tour từ website":tab=="operator_payables"?"Công nợ nhà tổ chức tour ghép":tab==="team"?"Sales Team / Payroll":tab==="finance"?"Monthly P&L":tab==="dashboard"?"Tổng quan":tab==="analytics"?"Analytics khách truy cập":tab==="marketing"?"Marketing Funnel":tab==="partners"?"Partners thường / QR":tab==="pi_partners"?"Pi Community Partners":tab==="merchant_network"?"Merchant Network Lab":tab==="seo"?"SEO Intelligence":tab==="yandex"?"Yandex Search":tab==="leads"?"Quản lý Leads":tab==="reviews"?"Review WhatsApp":"Quản lý Bookings";
}

function shortPage(value:any){
  try{
    const u=new URL(String(value||""));
    return (u.pathname||"/")+(u.search||"");
  }catch{
    return String(value||"—").replace(/^https?:\/\/[^/]+/,"")||"/";
  }
}
function countryLabel(value:any){
  const c=String(value||"").toLowerCase();
  const names:Record<string,string>={
    kor:"South Korea (KR)",rus:"Russia (RU)",kaz:"Kazakhstan (KZ)",vnm:"Vietnam (VN)",
    mng:"Mongolia (MN)",uzb:"Uzbekistan (UZ)",usa:"United States (US)",gbr:"United Kingdom (GB)",
    aus:"Australia (AU)",can:"Canada (CA)",ind:"India (IN)",jpn:"Japan (JP)",chn:"China (CN)"
  };
  return names[c]||String(value||"Unknown").toUpperCase();
}

function AnalyticsCard({title,rows,labelTitle}:any){
  return <div className="gva-card">
    <h3>{title}</h3>
    <div className="gva-table-wrap">
      <table className="gva-table">
        <thead><tr><th>{labelTitle}</th><th>Visitors</th><th>Views</th><th>WA</th></tr></thead>
        <tbody>
          {(rows||[]).slice(0,12).map((r:any)=><tr key={String(r.label)}>
            <td><b>{r.label||"Unknown"}</b></td>
            <td>{r.visitors||0}</td>
            <td>{r.page_views||0}</td>
            <td>{r.whatsapp_clicks||0}</td>
          </tr>)}
          {!(rows||[]).length&&<tr><td colSpan={4}><div className="gva-empty">Chưa có dữ liệu trong kỳ.</div></td></tr>}
        </tbody>
      </table>
    </div>
  </div>
}

function KPI({label,value,hint,tone}:any){return <div className={"gva-card gva-kpi"+(tone?" gva-kpi-"+tone:"")}><div className="label">{label}</div><div className="value">{value}</div><div className="hint">{hint}</div></div>}

function LeadModal({tours,partners,onClose,onSubmit,saving}:any){return <div className="gva-modal-bg"><form className="gva-modal" onSubmit={onSubmit}><div className="gva-modal-head"><h3>Tạo Lead thật</h3><button type="button" className="gva-close" onClick={onClose}>✕</button></div><div className="gva-form-grid">
  <F label="Tên khách"><input name="full_name" className="gva-input" required /></F><F label="WhatsApp / Phone"><input name="whatsapp" className="gva-input" /></F>
  <F label="Quốc gia"><input name="country" className="gva-input" /></F><F label="Ngôn ngữ"><select name="preferred_language" className="gva-select">
    {GVS_BOOKING_LANGUAGES.map(([value,label])=><option key={value||"none"} value={value}>{label}</option>)}
  </select></F>
  <F label="Nguồn"><select name="source" className="gva-select"><option>whatsapp</option><option>website</option><option>google_maps</option><option>google</option><option>naver</option><option>tiktok</option><option>facebook</option><option>partner_qr</option><option>desk</option><option>direct</option></select></F>
  <F label="Tour"><select name="tour_id" className="gva-select"><option value="">Chưa xác định</option>{tours.map((x:any)=><option value={x.id} key={x.id}>{x.name}</option>)}</select></F>
  <F label="Partner"><select name="partner_id" className="gva-select"><option value="">Không có</option>{partners.map((x:any)=><option value={x.id} key={x.id}>{x.name} · {x.ref_code}</option>)}</select></F>
  <F label="Ghi chú" wide><textarea name="message" className="gva-input" rows={3} /></F>
</div><div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}><button type="button" className="gva-btn secondary" onClick={onClose}>Hủy</button><button className="gva-btn" disabled={saving}>{saving?"Đang lưu…":"Lưu Lead"}</button></div></form></div>}

const BOOKING_SOURCES=["whatsapp","website","google_maps","partner_qr","desk","direct"];
function BookingModal({tours,partners,onClose,onSubmit,saving,prefill}:any){
  const [tourChoice,setTourChoice]=useState("");
  const [revenue,setRevenue]=useState(0);
  const p=(prefill||{}) as BookingPrefill;
  const prefillSource=String(p.source||"").trim().toLowerCase();
  const sources=prefillSource&&!BOOKING_SOURCES.includes(prefillSource)?[prefillSource,...BOOKING_SOURCES]:BOOKING_SOURCES;
  return <div className="gva-modal-bg"><form className="gva-modal" onSubmit={onSubmit}><div className="gva-modal-head"><h3>Tạo Booking thật</h3><button type="button" className="gva-close" onClick={onClose}>✕</button></div>
  {prefill&&<div className="gva-msg ok" style={{marginBottom:12}}>Tạo từ {p.label||"Lead"}{prefillSource?` · Nguồn: ${prefillSource}`:""}. Booking sẽ gắn lead_id để giữ UTM/nguồn trên Marketing Dashboard.</div>}
  {p.lead_id&&<input type="hidden" name="lead_id" value={p.lead_id}/>}
  {p.inquiry_id&&<input type="hidden" name="inquiry_id" value={p.inquiry_id}/>}
  {p.inquiry_id&&<input type="hidden" name="inquiry_code" value={p.label||""}/>}
  <div className="gva-form-grid">
  <F label="Tên khách"><input name="full_name" className="gva-input" required defaultValue={p.full_name||""} /></F><F label="WhatsApp"><input name="whatsapp" className="gva-input" defaultValue={p.whatsapp||""} /></F>
  <F label="Quốc gia"><input name="country" className="gva-input" /></F><F label="Ngôn ngữ"><select name="preferred_language" className="gva-select" defaultValue={GVS_BOOKING_LANGUAGES.some(([v])=>v===p.preferred_language)?p.preferred_language||"":""}>
    {GVS_BOOKING_LANGUAGES.map(([value,label])=><option key={value||"none"} value={value}>{label}</option>)}
  </select></F>
  <F label="Tour"><select name="tour_id" className="gva-select" required value={tourChoice} onChange={e=>setTourChoice(e.target.value)}><option value="">Chọn tour</option><option value="__custom__">+ Tour khác / Custom Tour</option>{tours.map((x:any)=><option value={x.id} key={x.id}>{x.name}</option>)}</select></F><F label="Ngày đi"><input name="tour_date" type="date" className="gva-input" required defaultValue={p.tour_date||""} /></F>
  {tourChoice==="__custom__"&&<F label="Tên Custom Tour" wide><input name="custom_tour_name" className="gva-input" placeholder="VD: Private City Tour + Dinner" required /></F>}
  <F label="Adults"><input name="adults" type="number" min="0" step="1" defaultValue={String(p.adults??1)} className="gva-input" /></F><F label="Children"><input name="children" type="number" min="0" step="1" defaultValue={String(p.children??0)} className="gva-input" /></F>
  <F label="Revenue VND"><input name="revenue" inputMode="numeric" className="gva-input" placeholder="1900000" onChange={e=>setRevenue(Number(e.target.value.replace(/[^0-9]/g,""))||0)} required /></F><F label="Guide language"><select name="guide_language" className="gva-select" required>
    <option value="">Chọn guide</option>
    {GVS_BOOKING_LANGUAGES.filter(([value])=>value).map(([value,label])=><option key={value} value={value}>{label} Guide</option>)}
  </select></F><F label="Nguồn"><select name="source" className="gva-select" defaultValue={prefillSource||"whatsapp"}>{sources.map(x=><option key={x}>{x}</option>)}</select></F>
  <F label="Partner"><select name="partner_id" className="gva-select" defaultValue={p.partner_id||""}><option value="">Không có</option>{partners.map((x:any)=><option value={x.id} key={x.id}>{x.name} · {x.ref_code}</option>)}</select></F><F label="Khách sạn"><input name="hotel" className="gva-input" defaultValue={p.hotel||""} /></F>
  <DepositFields bookingTotalVnd={revenue} alreadyReceivedVnd={0}/>
  <F label="Ghi chú" wide><textarea name="notes" className="gva-input" rows={3} defaultValue={p.notes||""} /></F>
  <OptionalItineraryField />
</div><div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}><button type="button" className="gva-btn secondary" onClick={onClose}>Hủy</button><button className="gva-btn" disabled={saving}>{saving?"Đang lưu…":"Lưu Booking"}</button></div></form></div>}

function EditBookingModal({booking,contact,tours,partners,financial,payments,onConfirmPending,onClose,onSubmit,saving}:any){
  const initialTourChoice=(booking.booking_mode==="custom"||booking.custom_tour_name)?"__custom__":booking.tour_id||"";
  const [tourChoice,setTourChoice]=useState(initialTourChoice);
  const [adults,setAdults]=useState(Math.max(0,Number(booking.adults||0)));
  const [children,setChildren]=useState(Math.max(0,Number(booking.children||0)));
  const [revenue,setRevenue]=useState(Math.max(0,Number(booking.gross_revenue_vnd||0)));
  const [status,setStatus]=useState(booking.status||"confirmed");
  const existingPayments=(payments||[]) as BookingPayment[];
  const alreadyReceived=Number(financial?.amount_received_vnd||0);
  const legacyMismatch=alreadyReceived!==recordedPaymentTotal(existingPayments);
  const [cancellation,setCancellation]=useState<any>(null);
  useEffect(()=>{
    let active=true;
    if(booking.status==="cancelled") supabase.from("booking_cancellations")
      .select("reason,supplier_fee_vnd,customer_fee_due_vnd,fee_paid_vnd")
      .eq("booking_id",booking.id).maybeSingle()
      .then(({data})=>{if(active)setCancellation(data||{});});
    return ()=>{active=false};
  },[booking.id,booking.status]);
  return <div className="gva-modal-bg"><form className="gva-modal" onSubmit={onSubmit}><div className="gva-modal-head"><div><h3>Sửa Booking</h3><div className="gva-mini">{booking.booking_code||"—"} · {contact?.full_name||"Khách"}</div></div><button type="button" className="gva-close" onClick={onClose}>✕</button></div><div className="gva-form-grid">
    <F label="Booking code"><input className="gva-input" value={booking.booking_code||""} readOnly /></F><F label="Khách"><input className="gva-input" value={contact?.full_name||""} readOnly /></F>
    <F label="Tour"><select name="tour_id" className="gva-select" required value={tourChoice} onChange={e=>setTourChoice(e.target.value)}><option value="">Chọn tour</option><option value="__custom__">+ Tour khác / Custom Tour</option>{tours.map((x:any)=><option value={x.id} key={x.id}>{x.name}</option>)}</select></F><F label="Ngày đi"><input name="tour_date" type="date" className="gva-input" defaultValue={booking.tour_date||""} required /></F>
    {tourChoice==="__custom__"&&<F label="Tên Custom Tour" wide><input name="custom_tour_name" className="gva-input" defaultValue={booking.custom_tour_name||""} placeholder="VD: Private City Tour + Dinner" required /></F>}
    <F label="Adults"><input name="adults" type="number" min="0" step="1" value={adults} onChange={e=>setAdults(Math.max(0,Number(e.target.value||0)))} className="gva-input" /></F><F label="Children"><input name="children" type="number" min="0" step="1" value={children} onChange={e=>setChildren(Math.max(0,Number(e.target.value||0)))} className="gva-input" /></F>
    <F label="Tổng PAX"><input className="gva-input" value={adults+children} readOnly /></F><F label="Revenue VND"><input name="revenue" inputMode="numeric" className="gva-input" value={revenue} onChange={e=>setRevenue(Number(e.target.value.replace(/[^0-9]/g,""))||0)} required /></F>
    <F label="Payment (tự tính)"><input className="gva-input" value={bookingPaymentLabel(booking.payment_status)} readOnly /></F><F label="Status"><select name="status" className="gva-select" value={status} onChange={e=>setStatus(e.target.value)}><option value="pending">pending</option><option value="confirmed">confirmed</option><option value="completed">completed</option><option value="cancelled">cancelled</option><option value="refunded">refunded</option></select></F>
    {status==="cancelled"&&<>
      <F label="Lý do hủy" wide><textarea key={cancellation?.reason||"new"} name="cancellation_reason" className="gva-input" rows={2} required defaultValue={cancellation?.reason||""} placeholder="Khách yêu cầu hủy tour…" /></F>
      <F label="Phí hủy phải thu khách (VND)"><input key={"due"+(cancellation?.customer_fee_due_vnd??"new")} name="customer_fee_due_vnd" type="number" min="0" step="1" className="gva-input" required defaultValue={cancellation?.customer_fee_due_vnd||0}/></F>
      <F label="Phí phạt nhà cung cấp (VND)"><input key={"supplier"+(cancellation?.supplier_fee_vnd??"new")} name="supplier_fee_vnd" type="number" min="0" step="1" className="gva-input" required defaultValue={cancellation?.supplier_fee_vnd||0}/></F>
      <F label="Đã trả nhà cung cấp (VND)"><input key={"paid"+(cancellation?.fee_paid_vnd??"new")} name="fee_paid_vnd" type="number" min="0" step="1" className="gva-input" required defaultValue={cancellation?.fee_paid_vnd||0}/></F>
      <F label="Công nợ phí hủy" wide><div className="gva-analytics-note">Số phải thu được nhập thủ công, không tự tính theo %. Chưa ghi nhận là tiền đã nhận. Khi hủy, các ô chỉnh sửa tour khác không được cập nhật; hãy lưu các thay đổi đó trước.</div></F>
    </>}
    <F label="Guide language"><select name="guide_language" className="gva-select" defaultValue={booking.guide_language||""}><option value="">—</option>{GVS_BOOKING_LANGUAGES.filter(([value])=>value).map(([value,label])=><option key={value} value={value}>{label} Guide</option>)}</select></F><F label="Partner"><select name="partner_id" className="gva-select" defaultValue={booking.partner_id||""}><option value="">Không có</option>{partners.map((x:any)=><option value={x.id} key={x.id}>{x.name} · {x.ref_code}</option>)}</select></F>
    <F label="Khách sạn"><input name="hotel" className="gva-input" defaultValue={booking.hotel||""} /></F><F label="Lưu ý Revenue"><div className="gva-analytics-note" style={{margin:0}}>Đổi PAX không tự tính lại doanh thu. Revenue chỉ thay đổi khi anh sửa ô Revenue.</div></F>
    {status!=="cancelled"&&<DepositFields bookingTotalVnd={revenue} alreadyReceivedVnd={alreadyReceived} existingPayments={existingPayments} disabled={legacyMismatch}/>}
    <F label="Lịch sử thanh toán / Đối soát" wide>
      <div className="gva-analytics-note" style={{margin:0}}>
        <div><b>Đã thu: {money(alreadyReceived)}</b> · Còn phải thu: <b>{money(Math.max(0,revenue-alreadyReceived))}</b></div>
        {legacyMismatch&&<p style={{color:"#a11d30",margin:"8px 0"}}>⚠ Số đã thu trong Finance chưa khớp lịch sử Payments (dữ liệu cũ). Không thêm cọc mới cho đến khi đối soát; thông tin tour vẫn sửa được.</p>}
        {existingPayments.length===0?<p style={{margin:"8px 0 0"}}>Chưa có giao dịch Payments. Khoản cọc trước đây chỉ ghi trong Ghi chú cần nhập lại sau khi kiểm tra chứng từ.</p>:
          existingPayments.map(p=><div key={p.id} style={{borderTop:"1px solid #cbd5e1",paddingTop:8,marginTop:8}}>
            <b>{money(p.amount_vnd)}</b> · {p.amount_original&&p.currency!=="VND"?`${p.amount_original} ${p.currency} · `:""}{DEPOSIT_METHODS.find(([key])=>key===p.method)?.[1]||p.method} · {p.status==="received"?"✓ Đã nhận":p.status==="pending"?"⏳ Chờ đối soát":p.status}
            <div className="gva-mini">{p.paid_at?new Date(p.paid_at).toLocaleDateString("vi-VN"):new Date(p.created_at).toLocaleDateString("vi-VN")} · Mã GD: {p.external_reference||"Chưa có"}</div>
            {p.notes&&<div className="gva-mini">Ghi chú chuyển tiền: {p.notes}</div>}
            {p.status==="pending"&&p.payment_type==="deposit"&&!legacyMismatch&&<button type="button" className="gva-btn secondary" style={{marginTop:5}} disabled={saving} onClick={()=>onConfirmPending(p)}>✓ Xác nhận đã nhận tiền</button>}
          </div>)}
      </div>
    </F>
    <F label="Ghi chú" wide><textarea name="notes" className="gva-input" rows={3} defaultValue={booking.notes||""} /></F>
    <OptionalItineraryField value={booking.internal_itinerary_vi||""}/>
  </div><div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}><button type="button" className="gva-btn secondary" onClick={onClose}>Hủy</button><button className="gva-btn" disabled={saving}>{saving?"Đang lưu…":"Lưu thay đổi"}</button></div></form></div>
}

function DepositFields({bookingTotalVnd,alreadyReceivedVnd,existingPayments=[],disabled=false}:{bookingTotalVnd:number;alreadyReceivedVnd:number;existingPayments?:BookingPayment[];disabled?:boolean}){
  const [amount,setAmount]=useState("");
  const [currency,setCurrency]=useState("VND");
  const [rate,setRate]=useState("");
  const [status,setStatus]=useState<"pending"|"received">("pending");
  const amountOriginal=Number(amount);
  const fx=currency==="VND"?1:Number(rate);
  const amountVnd=amountOriginal>0&&fx>0&&Number.isFinite(amountOriginal*fx)?Math.round(amountOriginal*fx):0;
  const remains=Math.max(0,bookingTotalVnd-alreadyReceivedVnd-(status==="received"?amountVnd:0));
  const matchingReceived=amountVnd>0&&existingPayments.some(p=>p.status==="received"&&p.payment_type!=="refund"&&Number(p.amount_vnd||0)===amountVnd);
  return <div className="gva-field wide" style={{border:"1px solid #bfdbfe",borderRadius:12,padding:14,background:"#f0f7ff"}}>
    <label style={{color:"#175cd3",fontWeight:800}}>💰 Deposit / Tiền cọc khách gửi</label>
    <p className="gva-mini" style={{margin:"4px 0 12px"}}>Tiền khách trả qua link PayPal/VietQR đã xác nhận sẽ tự xuất hiện trong lịch sử. Không nhập lại khi sửa Booking. Chỉ nhập tại đây khi có một lần thu tiền MỚI.</p>
    {matchingReceived&&<div role="alert" style={{padding:10,border:"1px solid #e6a23c",borderRadius:8,background:"#fff7df",color:"#92400e",fontWeight:700,marginBottom:10}}>
       Cảnh báo: đã có giao dịch {money(amountVnd)} được nhận. Không ghi lần thứ hai! Nếu thực sự thu thêm đúng số tiền này, phải có chứng từ và mã giao dịch riêng.
    </div>}
    <div className="gva-form-grid">
      <F label="Số tiền cọc"><input className="gva-input" name="deposit_amount" type="number" min="0" step={currency==="VND"?"1":"0.01"} value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0 nếu chưa có cọc" disabled={disabled}/></F>
      <F label="Loại tiền"><select className="gva-select" name="deposit_currency" value={currency} onChange={e=>setCurrency(e.target.value)} disabled={disabled}>{DEPOSIT_CURRENCIES.map(x=><option key={x} value={x}>{x}</option>)}</select></F>
      {currency!=="VND"&&<F label={`Tỷ giá 1 ${currency} = ? VND`}><input className="gva-input" name="deposit_exchange_rate" type="number" min="0.0001" step="any" value={rate} onChange={e=>setRate(e.target.value)} placeholder="Nhập tỷ giá thực nhận" required={!!Number(amount)} disabled={disabled}/></F>}
      <F label="Cách khách gửi tiền"><select className="gva-select" name="deposit_method" defaultValue="bank_transfer" disabled={disabled}>{DEPOSIT_METHODS.map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></F>
      <F label="Trạng thái đối soát"><select className="gva-select" name="deposit_status" value={status} onChange={e=>setStatus(e.target.value as "pending"|"received")} disabled={disabled}><option value="pending">Chưa xác minh / chờ tiền</option><option value="received">Đã kiểm tra, thực nhận</option></select></F>
      <F label="Mã giao dịch / Reference"><input className="gva-input" name="deposit_reference" placeholder="Mã PayPal/ngân hàng của giao dịch MỚI" disabled={disabled}/></F>
      {status==="received"&&<F label="Ngày tiền về"><input className="gva-input" name="deposit_date" type="date" disabled={disabled}/></F>}
      <F label="Ghi chú riêng khoản cọc" wide><textarea className="gva-input" name="deposit_notes" rows={2} placeholder="VD: Khách gửi USD qua PayPal, tên người chuyển, tài khoản nhận, chênh lệch phí..." disabled={disabled}/></F>
      {status==="received"&&Number(amount)>0&&<div className="gva-field wide"><label style={{fontWeight:600}}><input name="deposit_verified" type="checkbox" value="yes" required disabled={disabled} style={{marginRight:8}}/>Tôi đã kiểm tra tiền thực vào tài khoản GoVietStay</label></div>}
    </div>
    <div className="gva-analytics-note" style={{marginTop:10,marginBottom:0}}>
      {amountVnd>0?<>Cọc quy đổi: <b>{money(amountVnd)}</b> · </>:""}Đã thu trước đó: <b>{money(alreadyReceivedVnd)}</b> · Còn phải thu sau lần ghi nhận này: <b>{money(remains)}</b>
      {amountVnd>0&&status==="pending"&&<div className="gva-mini">Khoản cọc chờ đối soát được lưu vào lịch sử nhưng chưa tính là đã thu.</div>}
    </div>
  </div>;
}

function F({label,children,wide}:any){return <div className={"gva-field "+(wide?"wide":"")}><label>{label}</label>{children}</div>}

function OptionalItineraryField({value=""}:{value?:string}){
  return <div className="gva-field wide">
    <details open={Boolean(value.trim())} style={{border:"1px solid #cbd5e1",borderRadius:12,padding:"12px 14px",background:"#f8fafc"}}>
      <summary style={{cursor:"pointer",fontWeight:700,color:"#175cd3"}}>🇻🇳 {value.trim()?"Xem / sửa lịch trình tiếng Việt":"+ Thêm lịch trình tiếng Việt (nếu cần)"}</summary>
      <p className="gva-mini" style={{margin:"9px 0"}}>Tùy chọn cho tour riêng, lịch trình phức tạp hoặc đặt xa ngày. Tour ghép hằng ngày có thể bỏ qua.</p>
      <textarea name="internal_itinerary_vi" className="gva-input" rows={8} defaultValue={value} placeholder={"08:00 Đón khách\n09:00 Tham quan...\n12:00 Ăn trưa..."}/>
    </details>
  </div>;
}



