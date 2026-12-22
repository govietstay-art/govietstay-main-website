"use client";
// Local Food Finder demand: what guests look for on /local-food (need ids only, never typed text).
// Same storage as Phase B: tracking_events, event_name="other", metadata.event = food_*.
import {useEffect,useState} from "react";
import type {SupabaseClient} from "@supabase/supabase-js";
import {NEEDS,FOOD_PLACES} from "../../lib/localFood/finder";

type Row={metadata:Record<string,string>|null};
const LIMIT=2000;
const NEED_LABEL:Record<string,string>={...Object.fromEntries(NEEDS.map(n=>[n.id,n.label])),unmatched:"Không có trong danh sách (khách gõ món chưa có)",name:"Tìm theo tên quán",all:"Tất cả"};
const PLACE_LABEL:Record<string,string>=Object.fromEntries(FOOD_PLACES.map(p=>[p.id,p.name]));

function tally(rows:Row[],pick:(r:Row)=>string|undefined,label:Record<string,string>,top=12){
 const m:Record<string,number>={};
 for(const r of rows){const k=pick(r);if(!k)continue;m[k]=(m[k]||0)+1}
 return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,top).map(([k,v])=>[label[k]||k,v] as const);
}

export default function FoodDemandCard({supabase,days}:{supabase:SupabaseClient;days:number}){
 const [rows,setRows]=useState<Row[]>([]);
 const [err,setErr]=useState("");
 const [loading,setLoading]=useState(true);
 useEffect(()=>{
  let live=true;
  (async()=>{
   setLoading(true);setErr("");
   const since=new Date(Date.now()-days*86400000).toISOString();
   const {data,error}=await supabase.from("tracking_events")
     .select("metadata")
     .eq("event_name","other").eq("is_bot",false)
     .in("metadata->>event",["food_search","food_open","food_ask","food_partner","food_save","food_list","food_allergy"])
     .gte("occurred_at",since).order("occurred_at",{ascending:false}).limit(LIMIT);
   if(!live)return;
   if(error)setErr(error.message||"Không đọc được dữ liệu");else setRows((data||[]) as Row[]);
   setLoading(false);
  })();
  return()=>{live=false};
 },[supabase,days]);

 const ev=(k:string)=>rows.filter(r=>r.metadata?.event===k);
 const searches=ev("food_search"),opens=ev("food_open"),asks=ev("food_ask"),partners=ev("food_partner"),saves=ev("food_save"),lists=ev("food_list"),allergy=ev("food_allergy");
 const list=(items:readonly (readonly [string,number])[])=>items.length?items.map(([k,v])=>`${k}: ${v}`).join(" · "):"—";

 return <div className="gva-card" style={{marginBottom:15}}>
  <h3>Khách tìm món gì · Local Food · {days} ngày</h3>
  <div className="gva-analytics-note" style={{marginBottom:10}}>
   Chỉ lưu mã nhu cầu (halal, Nhật, Hàn…), thành phố và mã quán. Không lưu chữ khách gõ, vị trí hay thông tin cá nhân.
   “Không có trong danh sách” = khách tìm món mình chưa có quán: nên bổ sung hoặc tìm đối tác.
  </div>
  {loading&&<p>Đang tải…</p>}
  {err&&<p style={{color:"#b42318"}}>Lỗi đọc dữ liệu: {err}</p>}
  {!loading&&!err&&<div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Chỉ số</th><th>Số lần</th><th>Chi tiết</th></tr></thead><tbody>
   <tr><td>Lượt tìm</td><td><b>{searches.length}</b></td><td>{list(tally(searches,r=>r.metadata?.need,NEED_LABEL))}</td></tr>
   <tr><td>Bấm xem quán / chỉ đường</td><td><b>{opens.length}</b></td><td>{list(tally(opens,r=>r.metadata?.place,PLACE_LABEL))}</td></tr>
   <tr><td>Hỏi GoVietStay (WhatsApp / Telegram)</td><td><b>{asks.length}</b></td><td>{list(tally(asks,r=>r.metadata?.need,NEED_LABEL))}</td></tr>
   <tr><td>Khách lưu quán (tim)</td><td><b>{saves.length}</b></td><td>{list(tally(saves,r=>r.metadata?.place,PLACE_LABEL))}</td></tr>
   <tr><td>Khách gửi danh sách quán đã lưu</td><td><b>{lists.length}</b></td><td>{list(tally(lists,r=>r.metadata?.channel,{}))}</td></tr>
   <tr><td>Khách dùng thẻ dị ứng (không lưu loại dị ứng)</td><td><b>{allergy.length}</b></td><td>{list(tally(allergy,r=>r.metadata?.action,{fullscreen:"mở toàn màn hình",copy:"chép chữ tiếng Việt",ask:"nhờ hỏi quán"}))}</td></tr>
   <tr><td>Nhà hàng bấm đăng ký mạng lưới</td><td><b>{partners.length}</b></td><td>{list(tally(partners,r=>r.metadata?.channel,{}))}</td></tr>
  </tbody></table></div>}
 </div>;
}
