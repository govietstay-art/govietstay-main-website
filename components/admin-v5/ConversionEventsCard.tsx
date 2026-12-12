"use client";
// Phase B: read-only view of the three conversion-intent events inside the existing Analytics tab.
// Events are stored in tracking_events as event_name="other" with metadata.event (no migration),
// so the existing RPCs do not count them; this card reads them with the admin's own session.
import {useEffect,useState} from "react";

const EVENTS=[
 {key:"product_view",label:"Xem trang sản phẩm (product_view)"},
 {key:"telegram_click",label:"Bấm Telegram chính thức (telegram_click)"},
 {key:"booking_start",label:"Bắt đầu điền form đặt tour (booking_start)"},
] as const;
type Row={path:string;metadata:Record<string,string>|null};
const LIMIT=1000;

function tally(rows:Row[],pick:(r:Row)=>string|undefined){
 const m:Record<string,number>={};
 for(const r of rows){const k=pick(r)||"(không có)";m[k]=(m[k]||0)+1}
 return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8);
}

export default function ConversionEventsCard({supabase,days}:{supabase:any;days:number}){
 const [rows,setRows]=useState<Row[]>([]);
 const [err,setErr]=useState("");
 const [loading,setLoading]=useState(true);
 useEffect(()=>{
  let live=true;
  (async()=>{
   setLoading(true);setErr("");
   const since=new Date(Date.now()-days*86400000).toISOString();
   const {data,error}=await supabase.from("tracking_events")
     .select("path,metadata")
     .eq("event_name","other").eq("is_bot",false)
     .in("metadata->>event",EVENTS.map(e=>e.key))
     .gte("occurred_at",since).order("occurred_at",{ascending:false}).limit(LIMIT);
   if(!live)return;
   if(error)setErr(error.message||"Không đọc được sự kiện");else setRows((data||[]) as Row[]);
   setLoading(false);
  })();
  return()=>{live=false};
 },[supabase,days]);

 return <div className="gva-card" style={{marginBottom:15}}>
  <h3>Sự kiện chuyển đổi (Phase B) · {days} ngày</h3>
  <div className="gva-analytics-note" style={{marginBottom:10}}>
   <b>booking_start</b> = khách đã bắt đầu điền form (chạm vào ô đầu tiên), <b>KHÔNG phải</b> booking đã được tạo hay xác nhận —
   booking thật xem ở tab Booking / Yêu cầu từ website. <b>product_view</b> chỉ đo 8 URL sản phẩm đã ánh xạ
   (/ru/tours/ba-na-hills, /tours/ba-na-hills, /ru/tours/cham-island, /ru/tours/hoi-an-coconut-forest, /tours/hoi-an-coconut-forest,
   /ru/tours/phu-quoc, /tours/phu-quoc, /ru/transfer-danang). Không đo khách tắt analytics / Do-Not-Track / GPC.
   Mã sản phẩm = tours.slug. Không lưu tên, số điện thoại hay nội dung khách nhập.
  </div>
  {loading&&<p>Đang tải…</p>}
  {err&&<p style={{color:"#b42318"}}>Lỗi đọc dữ liệu: {err}</p>}
  {!loading&&!err&&<>
   {rows.length>=LIMIT&&<p style={{color:"#92400e"}}>Chỉ hiển thị {LIMIT} sự kiện gần nhất; chọn khoảng ngày ngắn hơn để chính xác.</p>}
   <div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Sự kiện</th><th>Số lần</th><th>Top mã sản phẩm</th><th>Top nguồn Telegram (start_param) / form</th></tr></thead><tbody>
    {EVENTS.map(e=>{
     const r=rows.filter(x=>x.metadata?.event===e.key);
     const prod=tally(r,x=>x.metadata?.product).map(([k,v])=>`${k}: ${v}`).join(" · ")||"—";
     const extra=e.key==="telegram_click"?tally(r,x=>x.metadata?.start_param):e.key==="booking_start"?tally(r,x=>x.metadata?.form_code):[];
     return <tr key={e.key}><td>{e.label}</td><td><b>{r.length}</b></td><td>{prod}</td><td>{extra.map(([k,v])=>`${k}: ${v}`).join(" · ")||"—"}</td></tr>;
    })}
   </tbody></table></div>
  </>}
 </div>;
}
