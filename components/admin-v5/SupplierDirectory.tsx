"use client";
import {useEffect,useState} from "react";
import type {SupabaseClient} from "@supabase/supabase-js";
import {EMPTY_PROFILE,SERVICES,STATUSES,SupplierProfile,Service,validateProfile,safeUrl,contactUrl} from "../../lib/supplierRegistration";
import ProfileFields from "../suppliers/ProfileFields";
import "../suppliers/suppliers.css";
type Row={id:string;name:string;contact_name:string|null;phone:string|null;whatsapp:string|null;service_area:string|null;supplier_type:string;active:boolean;payment_terms_days:number;notes:string|null;registration_status:string;registration_profile:SupplierProfile|null;proposed_profile:SupplierProfile|null;registration_source:string;registration_revision:number};
function current(r:Row):SupplierProfile{return r.proposed_profile||r.registration_profile||{...EMPTY_PROFILE,name:r.name,contact_name:r.contact_name||"",phone:r.phone||"",handle:r.whatsapp||r.phone||"",channel:r.whatsapp?"WhatsApp":"Zalo",service_area:r.service_area||"",services:[Object.hasOwn(SERVICES,r.supplier_type)?r.supplier_type as Service:r.supplier_type==="group_tour_operator"?"tour":"other"]};}
export default function SupplierDirectory({supabase,refreshKey=0}:{supabase:SupabaseClient;refreshKey?:number}){
 const [rows,setRows]=useState<Row[]>([]),[query,setQuery]=useState(""),[status,setStatus]=useState("approved"),[service,setService]=useState("all"),[area,setArea]=useState("");
 const [busy,setBusy]=useState(false),[error,setError]=useState(""),[message,setMessage]=useState(""),[page,setPage]=useState(0);
 const [selected,setSelected]=useState<Row|null>(null),[edit,setEdit]=useState<SupplierProfile|null>(null),[note,setNote]=useState("");
 const [newProfile,setNewProfile]=useState<SupplierProfile|null>(null),[paymentDays,setPaymentDays]=useState(0);
 const [duplicates,setDuplicates]=useState<Row[]>([]),[link,setLink]=useState("");
 async function load(){
  setError("");const all:Row[]=[];let offset=0;
  while(true){const {data,error}=await supabase.from("suppliers").select("id,name,contact_name,phone,whatsapp,service_area,supplier_type,active,payment_terms_days,notes,registration_status,registration_profile,proposed_profile,registration_source,registration_revision").order("created_at",{ascending:false}).order("id").range(offset,offset+499);
   if(error){setError("Không tải được danh bạ. Kiểm tra migration và quyền Admin.");return;}
   all.push(...data as Row[]);if(data.length<500)break;offset+=500;
  }setRows(all);
 }
 useEffect(()=>{const t=setTimeout(()=>{
  if(new URLSearchParams(window.location.search).get("status")==="pending")setStatus("pending");
 },0);return()=>clearTimeout(t);},[]);
 useEffect(()=>{const t=setTimeout(()=>void load(),0);return()=>clearTimeout(t);},[supabase,refreshKey]); // eslint-disable-line react-hooks/exhaustive-deps
 async function run(fn:()=>Promise<void>){setBusy(true);setError("");setMessage("");try{await fn();await load();}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 async function open(row:Row){setSelected(row);setPaymentDays(row.payment_terms_days||0);setNote(row.notes||"");setEdit(null);setLink("");setDuplicates([]);const {data,error}=await supabase.rpc("admin_supplier_duplicates",{p_id:row.id});if(error)setError(error.message);else setDuplicates(data||[]);}
 async function review(action:string){if(!selected)return;await run(async()=>{
  const {error}=await supabase.rpc("admin_supplier_review",{p_id:selected.id,p_action:action,p_revision:selected.registration_revision,p_note:note,p_payment_terms_days:paymentDays,p_profile:edit?validateProfile(edit):null});if(error)throw error;
  setSelected(null);setEdit(null);setMessage(action==="approve"?"Đã duyệt thành đối tác chính thức.":"Đã lưu thay đổi.");
 });}
 async function adminAction(action:string){if(!selected)return;await run(async()=>{
  const {data}=await supabase.auth.getSession();
  const res=await fetch("/api/suppliers/admin",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+data.session?.access_token},body:JSON.stringify({action,id:selected.id})});
  const d=await res.json();if(!res.ok)throw new Error(d.error);if(action==="file")window.open(d.url,"_blank","noopener,noreferrer");else {setLink(d.url||"");setMessage(action==="revoke"?"Đã thu hồi link cũ.":"Đã tạo link riêng mới; link cũ đã bị thu hồi.");}
 });}
 async function importResearch(file:File){await run(async()=>{
  const text=await file.text();if(text.length>250000)throw new Error("File quá lớn.");
  const input=JSON.parse(text);if(!Array.isArray(input)||input.length>100)throw new Error("Nhập tối đa 100 hồ sơ JSON.");
  // Validate all rows before any writes. Contact can be unknown for public research.
  const items=input.map((x:Record<string,unknown>)=>{
   if(!x.name||typeof x.name!=="string"||!x.source_url||!safeUrl(String(x.source_url)))throw new Error("Thiếu tên hoặc nguồn công khai hợp lệ.");
   const p={...EMPTY_PROFILE,...x,services:Array.isArray(x.services)?x.services:["other"]} as SupplierProfile;
   const clean:SupplierProfile={...EMPTY_PROFILE};for(const k of Object.keys(EMPTY_PROFILE))if(k!=="services")(clean as unknown as Record<string,unknown>)[k]=String((p as unknown as Record<string,unknown>)[k]||"").slice(0,3000);
   clean.services=p.services.filter(s=>Object.hasOwn(SERVICES,s));if(!clean.services.length)throw new Error("Nhóm dịch vụ không hợp lệ.");
   return {name:clean.name,contact_name:clean.contact_name||null,phone:clean.phone||null,service_area:clean.service_area,supplier_type:clean.services[0],active:false,registration_status:"researched",registration_source:"public_research:"+String(x.source_url),proposed_profile:clean,notes:"Nguồn công khai — chưa liên hệ\nNguồn: "+x.source_url+"\n"+String(x.notes||"")};
  });
  let count=0;for(const item of items){const {data,error}=await supabase.from("suppliers").select("id").eq("registration_source",item.registration_source).limit(1);if(error)throw error;if(data?.length)continue;const inserted=await supabase.from("suppliers").insert(item);if(inserted.error)throw new Error(`Đã nhập ${count} hồ sơ; lỗi: ${inserted.error.message}. Có thể nhập lại, các nguồn đã có sẽ được bỏ qua.`);count++;}
  setMessage(`Đã nhập ${count} hồ sơ nguồn công khai — chưa liên hệ. Chưa có đối tác nào được duyệt tự động.`);
 });}
 const filtered=rows.filter(r=>{
  const p=current(r);return (status==="all"?r.registration_status!=="merged":status==="updates"?!!r.proposed_profile:r.registration_status===status)
   &&(service==="all"||p.services.includes(service as Service))&&p.service_area.toLowerCase().includes(area.toLowerCase())
   &&[p.name,p.phone,p.email,p.contact_name,p.service_area,p.handle,r.name,r.phone,r.whatsapp,r.service_area].some(v=>(v||"").toLowerCase().includes(query.toLowerCase()));
 });
 const pendingCount=rows.filter(r=>r.registration_status==="pending").length;
 const pages=Math.max(1,Math.ceil(filtered.length/20)),displayPage=Math.min(page,pages-1);
 return <section className="supplier-admin">
  <div className="gva-section-head"><div><h2>Đối tác / Nhà cung cấp</h2><p>Danh bạ dùng chung với Điều hành và Công nợ. Hồ sơ chờ duyệt chưa được đưa vào điều phối.</p></div></div>
  <div className="gva-booking-toolbar"><input className="gva-input gva-booking-search" aria-label="Tìm đối tác" placeholder="Tìm tên, khu vực hoặc số điện thoại..." value={query} onChange={e=>{setQuery(e.target.value);setPage(0);}}/></div><div className="supplier-controls"><button className="secondary" aria-pressed={status==="approved"} onClick={()=>{setStatus("approved");setPage(0);void load();}}>Danh bạ nhà cung cấp ({rows.filter(r=>r.registration_status==="approved").length})</button><button className="secondary" aria-pressed={status==="pending"} onClick={()=>{setStatus("pending");setPage(0);void load();}}>Đăng ký chờ duyệt ({pendingCount})</button><button disabled={busy} onClick={()=>setNewProfile({...EMPTY_PROFILE})}>+ Thêm nhà cung cấp</button><a href="/cooperate" target="_blank" rel="noreferrer">Mở form đăng ký</a><button onClick={()=>run(async()=>{await navigator.clipboard.writeText(window.location.origin+"/cooperate");setMessage("Đã sao chép link đăng ký.");})}>Sao chép link đăng ký</button><button className="secondary" onClick={()=>void load()} disabled={busy}>Tải lại</button>
  <label>Nhập hồ sơ nghiên cứu (JSON)<input type="file" accept="application/json,.json" disabled={busy} onChange={e=>{const f=e.target.files?.[0];e.target.value="";if(f)void importResearch(f);}}/></label></div>
  <div className="supplier-controls">
   <select aria-label="Trạng thái" value={status} onChange={e=>{setStatus(e.target.value);setPage(0);}}><option value="all">Tất cả hồ sơ chưa gộp</option><option value="updates">Có thông tin chờ duyệt</option>{Object.entries(STATUSES).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
   <select aria-label="Dịch vụ" value={service} onChange={e=>{setService(e.target.value);setPage(0);}}><option value="all">Tất cả dịch vụ</option>{Object.entries(SERVICES).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
   <input aria-label="Địa bàn" placeholder="Địa bàn..." value={area} onChange={e=>{setArea(e.target.value);setPage(0);}}/>
  </div>
  {newProfile&&<form className="supplier-edit supplier-grid" onSubmit={e=>{e.preventDefault();void run(async()=>{const p=validateProfile(newProfile);const {error}=await supabase.from("suppliers").insert({name:p.name,contact_name:p.contact_name,phone:p.phone,service_area:p.service_area,supplier_type:p.services[0],active:false,registration_status:"pending",proposed_profile:p,registration_source:"manual_admin"});if(error)throw error;setNewProfile(null);setMessage("Đã thêm hồ sơ chờ duyệt.");});}}><ProfileFields value={newProfile} onChange={setNewProfile}/><button disabled={busy}>Lưu hồ sơ chờ duyệt</button><button type="button" className="secondary" onClick={()=>setNewProfile(null)}>Hủy</button></form>}
  {error&&<p role="alert" className="supplier-error">{error}</p>}{message&&<p role="status">{message}</p>}
  {link&&<div className="supplier-link"><b>Link cập nhật riêng · giữ bí mật · hiệu lực 90 ngày</b><p>{link}</p><button onClick={()=>navigator.clipboard.writeText(link).catch(()=>setError("Hãy chọn và sao chép link."))}>Sao chép link riêng</button></div>}
  <p>{filtered.length} hồ sơ phù hợp</p>
  <div className="gva-operations-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))",gap:12}}>{filtered.slice(displayPage*20,displayPage*20+20).map(r=>{const p=current(r);const url=contactUrl(p);return <article className="gva-card" key={r.id} style={selected?.id===r.id?{gridColumn:"1 / -1"}:undefined}>
   <div className="gva-operation-top"><div><b>{p.name}</b><div className="gva-mini">{r.supplier_type} · {p.service_area||"Chưa có khu vực"}</div></div><span className={r.active?"gva-status gva-status-completed":"gva-status gva-status-cancelled"}>{r.registration_status==="approved"?(r.active?"Đang hợp tác":"Ngưng"):STATUSES[r.registration_status]}{r.registration_status==="approved"&&r.proposed_profile?" · Có cập nhật chờ duyệt":""}</span></div>
   <div className="gva-mini" style={{marginTop:10}}>Liên hệ: {p.contact_name||"—"} · {p.phone||"Chưa có số"} {p.email?" · "+p.email:""}</div><div className="gva-mini">Điều khoản thanh toán: {r.payment_terms_days||0} ngày</div>
   <div className="supplier-controls"><button className="secondary" disabled={busy} onClick={()=>void open(r)}>Chỉnh sửa / Xem hồ sơ</button>{url&&<a href={url} target="_blank" rel="noreferrer">Mở {p.channel}</a>}{/^\+?\d{9,15}$/.test(p.phone)&&<a href={"tel:"+p.phone}>Gọi điện</a>}</div>
   {selected?.id===r.id&&<div className="supplier-review">
    <p>Nguồn: {r.registration_source}</p>
    {r.proposed_profile&&r.registration_profile&&<details><summary>Xem thông tin chính thức trước khi cập nhật</summary><pre>{JSON.stringify(r.registration_profile,null,2)}</pre></details>}
    {edit?<div className="supplier-grid supplier-edit"><ProfileFields value={edit} onChange={setEdit}/></div>:<>
     <p>{p.intro||"Chưa có giới thiệu"}</p><p>Ngôn ngữ: {p.languages||"Chưa cung cấp"} · Năng lực: {p.capacity||p.license||"Chưa cung cấp"}</p><p>Thanh toán / hủy đổi: {p.terms||"Cần xác nhận"}</p>
     {safeUrl(p.website)&&<p><a href={safeUrl(p.website)} target="_blank" rel="noreferrer">Website / trang chính thức</a></p>}{safeUrl(p.price_link)&&<p><a href={safeUrl(p.price_link)} target="_blank" rel="noreferrer">Bảng giá đối tác</a></p>}
     {p.file_path&&<button disabled={busy} onClick={()=>void adminAction("file")}>Tải PDF bảng giá</button>}
    </>}
    <label className="supplier-field">Hạn thanh toán nội bộ (ngày)<input type="number" min="0" max="365" value={paymentDays} onChange={e=>setPaymentDays(Math.max(0,Math.min(365,Math.trunc(Number(e.target.value)||0))))}/></label>
    <label className="supplier-field">Ghi chú nội bộ<textarea value={note} onChange={e=>setNote(e.target.value)} maxLength={5000}/></label>
    <div className="supplier-controls">
     <button disabled={busy} onClick={()=>void review(edit?"edit":"note")}>{edit?"Lưu chỉnh sửa để duyệt":"Lưu ghi chú"}</button>
     {!edit&&<button disabled={busy} className="secondary" onClick={()=>setEdit({...p})}>Bổ sung thông tin</button>}
     {(r.proposed_profile||r.registration_status!=="approved")&&<button disabled={busy||!!edit} onClick={()=>void review("approve")}>Duyệt hồ sơ</button>}
     {r.proposed_profile&&<button disabled={busy||!!edit} className="secondary" onClick={()=>void review("reject")}>Từ chối thông tin đang chờ</button>}
     {!["rejected","merged"].includes(r.registration_status)&&<><button disabled={busy} className="secondary" onClick={()=>void adminAction("link")}>Cấp lại link riêng</button><button disabled={busy} className="secondary" onClick={()=>void adminAction("revoke")}>Thu hồi link riêng</button></>}
     <button className="secondary" onClick={()=>{setSelected(null);setEdit(null);setLink("");}}>Đóng</button>
    </div>
    <h4>Hồ sơ có thể trùng liên hệ</h4>{!duplicates.length?<p>Chưa thấy trùng số điện thoại hoặc email.</p>:duplicates.map(d=><div key={d.id}><p>{d.name} · {d.phone} · {STATUSES[d.registration_status]}</p>{["pending","researched"].includes(r.registration_status)&&!r.active&&<button disabled={busy||!!d.proposed_profile} title={d.proposed_profile?"Cần duyệt thông tin đang chờ của hồ sơ đích trước":"Chuyển thông tin sang hồ sơ đích để duyệt"} onClick={()=>run(async()=>{const {error}=await supabase.rpc("admin_supplier_merge",{p_source:r.id,p_target:d.id,p_revision:r.registration_revision});if(error)throw error;setSelected(null);setMessage("Đã gộp thông tin vào hồ sơ đích để chờ duyệt. Giữ nguyên các liên kết tài chính.");})}>Gộp hồ sơ này vào {d.name}</button>}</div>)}
   </div>}
  </article>;})}{!filtered.length&&<p>Không có hồ sơ phù hợp.</p>}</div>
  <div className="supplier-pagination"><button disabled={displayPage===0} onClick={()=>setPage(displayPage-1)}>Trước</button><span>Trang {displayPage+1}/{pages}</span><button disabled={displayPage>=pages-1} onClick={()=>setPage(displayPage+1)}>Sau</button></div>
 </section>;
}
