"use client";
import {useState} from "react";
import IndexRegistryPanel from "./IndexRegistryPanel";
import type {SupabaseClient} from "@supabase/supabase-js";
import roots from "../../scripts/intelligence/prompt-roots.v1.json";
import locales from "../../scripts/intelligence/prompt-locales.v1.json";
import {buildRegistry} from "../../scripts/intelligence/registry-core.mjs";
import {summarizePilot} from "../../scripts/intelligence/dashboard-model.mjs";
import {summarizeAeo} from "../../scripts/intelligence/aeo.mjs";
import {encryptArchive,decryptArchive} from "../../scripts/intelligence/archive.mjs";

const registry=buildRegistry(roots,locales);
const destinations:Record<string,string>={"long-thanh":"Long Thành","phu-quoc":"Phú Quốc"};
const languages:Record<string,string>={en:"English",vi:"Tiếng Việt",ru:"Русский",it:"Italiano","zh-Hant":"繁體中文","zh-Hans":"简体中文"};
const pct=(n:number|null)=>n===null?"—":(n*100).toFixed(1)+"%";
type Pilot=ReturnType<typeof summarizePilot>;
type Aeo=ReturnType<typeof summarizeAeo>;
type SearchOverview={clicks?:unknown;impressions?:unknown;ctr?:unknown;avg_position?:unknown;pages?:unknown;queries?:unknown};
type SearchSync={status?:string;completed_at?:string;start_date?:string;end_date?:string;rows_upserted?:number};
const metric=(v:unknown)=>v===null||v===undefined||v===""||!Number.isFinite(Number(v))?"—":Number(v).toLocaleString("vi-VN",{maximumFractionDigits:2});
export default function IntelligencePanel({seoOverview,seoLastSync,days,onSync,syncing,supabase}:{seoOverview:SearchOverview|null;seoLastSync:SearchSync|null;days:number;onSync:()=>void;syncing:boolean;supabase:SupabaseClient}){
 const [pilot,setPilot]=useState<Pilot|null>(null);
 const [aeo,setAeo]=useState<Aeo>(()=>summarizeAeo(registry,[]));
 const [destination,setDestination]=useState("long-thanh");
 const [language,setLanguage]=useState("en");
 const [error,setError]=useState("");
 const [backup,setBackup]=useState<{ai:unknown;aeo:unknown}>({ai:null,aeo:null});
 const [passphrase,setPassphrase]=useState("");
 const [busy,setBusy]=useState(false);
 const [notice,setNotice]=useState("");
 function checkedAi(data:any){
   const report=summarizePilot(registry,data);
   const keys=["provider","model","market","language","destination","surface","searchMode","samplingProtocol","runId","replicates"];
   const options=Object.fromEntries(keys.filter(k=>data.options[k]!==undefined).map(k=>[k,data.options[k]]));
   return {report,file:{version:"1.0",options,submissions:data.submissions}};
 }
 function checkedAeo(data:any){
   if(data?.version!=="1.0")throw new Error("Sai phiên bản AEO.");
   const report=summarizeAeo(registry,data.reviews);
   const keys=["promptId","promptVersion","language","status","reviewer","reviewedAt","pageUrl","reason"];
   const reviews=data.reviews.map((r:any)=>Object.fromEntries(keys.filter(k=>r[k]!==undefined).map(k=>[k,r[k]])));
   return {report,file:{version:"1.0",reviews}};
 }
 // Enabled only after the online schema and RLS are independently verified.
 const onlineEnabled=process.env.NEXT_PUBLIC_GVS_INTELLIGENCE_ONLINE_ARCHIVE==="true";
 function applyRestored(data:any){
     if(data?.version!=="1.0"||(!data.ai&&!data.aeo))throw new Error("Tệp sao lưu không hợp lệ.");
     const ai=data.ai?checkedAi(data.ai):null;
     const ae=data.aeo?checkedAeo(data.aeo):null;
     setPilot(ai?.report??null);setAeo(ae?.report??summarizeAeo(registry,[]));setBackup({ai:ai?.file??null,aeo:ae?.file??null});
     if(ai){setDestination(ai.report.cohort.destination);setLanguage(ai.report.cohort.language);}
 }
 async function saveOnline(){
   setError("");setNotice("");setBusy(true);
   try{
     if(!onlineEnabled||(!backup.ai&&!backup.aeo))throw new Error("Chưa sẵn sàng lưu trực tuyến.");
     const envelope=await encryptArchive({version:"1.0",...backup},passphrase);
     const {data,error}=await supabase.from("intelligence_encrypted_snapshots").insert({envelope}).select("id,created_at").single();
     if(error||!data?.id)throw new Error("Không xác nhận được bản lưu trực tuyến. Kiểm tra cấu hình và quyền Owner.");
     setNotice("Đã xác nhận bản lưu trực tuyến: "+new Date(data.created_at).toLocaleString("vi-VN"));
   }catch(e){setError(e instanceof Error?e.message:"Không lưu được dữ liệu.");}
   finally{setBusy(false);setPassphrase("");}
 }
 async function restoreOnline(){
   setError("");setNotice("");setBusy(true);
   try{
     if(!onlineEnabled)throw new Error("Lưu trực tuyến chưa được kích hoạt.");
     const {data,error}=await supabase.from("intelligence_encrypted_snapshots").select("id,created_at,envelope").order("created_at",{ascending:false}).order("id",{ascending:false}).limit(1).maybeSingle();
     if(error||!data?.envelope)throw new Error("Chưa có bản lưu trực tuyến khả dụng.");
     applyRestored(await decryptArchive(data.envelope,passphrase));
     setNotice("Đã khôi phục bản lưu mới nhất và xác thực dữ liệu.");
   }catch(e){setError(e instanceof Error?e.message:"Không khôi phục được dữ liệu.");}
   finally{setBusy(false);setPassphrase("");}
 }
 async function saveArchive(){
   setError("");setNotice("");setBusy(true);
   try{
     if(!backup.ai&&!backup.aeo)throw new Error("Chưa có dữ liệu để sao lưu.");
     const encrypted=await encryptArchive({version:"1.0",...backup},passphrase);
     const url=URL.createObjectURL(new Blob([JSON.stringify(encrypted)],{type:"application/json"}));
     const a=document.createElement("a");a.href=url;a.download="govietstay-intelligence-encrypted.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
     setNotice("Đã tạo tệp sao lưu mã hóa. Giữ mật khẩu ở nơi an toàn; không thể khôi phục nếu quên.");
   }catch(e){setError(e instanceof Error?e.message:"Không tạo được bản sao lưu.");}
   finally{setBusy(false);setPassphrase("");}
 }
 async function restoreArchive(file:File|undefined){
   if(!file)return;setError("");setNotice("");setBusy(true);
   try{
     if(file.size>4_001_000)throw new Error("Tệp sao lưu quá lớn.");
     const data=await decryptArchive(JSON.parse(await file.text()),passphrase);
     applyRestored(data);
     setNotice("Đã mở bản sao lưu và xác thực lại dữ liệu.");
   }catch(e){setError(e instanceof Error?e.message:"Không mở được bản sao lưu.");}
   finally{setBusy(false);setPassphrase("");}
 }
 const group=aeo.groups.find(g=>g.destination===destination&&g.language===language);
 const current=pilot?.cohort.destination===destination&&pilot?.cohort.language===language?pilot:null;
 async function importFile(file:File|undefined,kind:"ai"|"aeo"){
   if(!file)return;
   setError("");
   try{
     if(file.size>2_000_000)throw new Error("Tệp vượt quá 2 MB.");
     const data=JSON.parse(await file.text());
     if(kind==="ai"){const next=checkedAi(data);setPilot(next.report);setDestination(next.report.cohort.destination);setLanguage(next.report.cohort.language);setBackup(old=>({...old,ai:next.file}));}
     else {const next=checkedAeo(data);setAeo(next.report);setBackup(old=>({...old,aeo:next.file}));}
   }catch(e){setError(e instanceof Error?e.message:"Tệp không hợp lệ.");}
 }
 return <section aria-label="GoVietStay Intelligence" className="gva-card">
   <div className="gva-section-head"><div><h2>GoVietStay Intelligence · V1</h2><p className="gva-mini">Pilot nội bộ · Nhập dữ liệu đã rà soát thủ công. Kết nối dữ liệu SEO hiện có; AI và AEO nhập thủ công.</p></div></div>
   <div className="gva-booking-hint">100 câu hỏi gốc · {registry.length} phiên bản · 6 ngôn ngữ. Không sử dụng dữ liệu giả. Tệp chỉ tồn tại trong phiên mở màn hình, không ghi vào booking hoặc thanh toán.</div>
   <div className="gva-card">
     <div className="gva-section-head"><div><h3>SEO · Google Search Console</h3><p className="gva-mini">Toàn website · sc-domain:govietstay.com · Web Search · {days} ngày theo bộ lọc Admin, không theo thị trường bên dưới.</p></div><button type="button" className="gva-btn" disabled={syncing} onClick={onSync}>{syncing?"Đang đồng bộ…":"Cập nhật Google"}</button></div>
     {seoLastSync?.status==="success"&&seoLastSync.completed_at?<p>Đồng bộ gần nhất: {new Date(seoLastSync.completed_at).toLocaleString("vi-VN",{timeZone:"Asia/Ho_Chi_Minh"})} · {seoLastSync.start_date} → {seoLastSync.end_date} · {metric(seoLastSync.rows_upserted)} dòng.</p>:<p>Chưa xác nhận lần đồng bộ thành công gần nhất. Trạng thái: {seoLastSync?.status??"Chưa có dữ liệu"}.</p>}
     {seoLastSync?.completed_at&&Date.now()-Date.parse(seoLastSync.completed_at)>7*86400000&&<p role="status" className="gva-msg err">Dữ liệu đồng bộ đã quá 7 ngày; cần cập nhật trước khi đánh giá hiện tại.</p>}
     <div className="gva-grid2"><p>Clicks: <b>{seoLastSync?.status==="success"?metric(seoOverview?.clicks):"—"}</b></p><p>Impressions: <b>{seoLastSync?.status==="success"?metric(seoOverview?.impressions):"—"}</b></p><p>CTR: <b>{seoLastSync?.status==="success"?metric(seoOverview?.ctr):"—"}%</b></p><p>Vị trí trung bình: <b>{seoLastSync?.status==="success"?metric(seoOverview?.avg_position):"—"}</b></p></div>
     <p className="gva-mini">Số liệu từ RPC SEO hiện có, có thể không bao phủ toàn bộ Google Search. Không phải chỉ số AI. Khoảng thống kê có thể nằm ngoài dữ liệu đã đồng bộ.</p>
   </div>
   <div className="gva-grid2"><label>Thị trường<select className="gva-select" value={destination} onChange={e=>setDestination(e.target.value)}>{Object.entries(destinations).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label><label>Ngôn ngữ<select className="gva-select" value={language} onChange={e=>setLanguage(e.target.value)}>{Object.entries(languages).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label></div>
   <div className="gva-grid2"><label>Nhập kết quả AI (JSON)<input className="gva-input" type="file" accept=".json,application/json" onChange={e=>{void importFile(e.target.files?.[0],"ai");e.target.value="";}}/></label><label>Nhập kiểm tra AEO (JSON)<input className="gva-input" type="file" accept=".json,application/json" onChange={e=>{void importFile(e.target.files?.[0],"aeo");e.target.value="";}}/></label></div>
   <div className="gva-card"><h3>Sao lưu dữ liệu AI / AEO mã hóa</h3><p className="gva-mini">Tệp riêng AES-256-GCM; bản lưu trực tuyến chỉ gửi dữ liệu đã mã hóa. Dùng mật khẩu dài ít nhất 16 ký tự, lưu riêng với tệp. Không nhập thông tin cá nhân khách hàng. Không thay thế database staging.</p><label>Mật khẩu sao lưu<input className="gva-input" type="password" autoComplete="off" value={passphrase} onChange={e=>setPassphrase(e.target.value)} disabled={busy}/></label><div className="gva-grid2"><button type="button" className="gva-btn" disabled={busy||passphrase.length<16||(!backup.ai&&!backup.aeo)} onClick={()=>void saveArchive()}>Tạo bản sao lưu mã hóa</button><label>Mở bản sao lưu (JSON)<input className="gva-input" disabled={busy||passphrase.length<16} type="file" accept=".json,application/json" onChange={e=>{void restoreArchive(e.target.files?.[0]);e.target.value="";}}/></label></div>{onlineEnabled?<div className="gva-grid2"><button type="button" className="gva-btn" disabled={busy||passphrase.length<16||(!backup.ai&&!backup.aeo)} onClick={()=>void saveOnline()}>Lưu bản mã hóa trực tuyến</button><button type="button" className="gva-btn" disabled={busy||passphrase.length<16} onClick={()=>void restoreOnline()}>Mở bản lưu trực tuyến mới nhất</button></div>:<p className="gva-mini">Lưu trữ trực tuyến chưa kích hoạt: chờ nghiệm thu schema và quyền truy cập.</p>}{notice&&<p role="status">{notice}</p>}</div>
   {error&&<p role="alert" className="gva-msg err">{error}</p>}
   <div className="gva-grid2" style={{marginTop:16}}>
     <div className="gva-card"><h3>GEO / AIO · AI Visibility</h3><h2>{current?.metrics.score??"—"}</h2><p className="gva-mini">Điểm mẫu / 100, không phải thị phần AI.</p>
       {current?<><p>{current.metrics.reviewed}/{current.planned} câu đã duyệt · {current.failed} lỗi · {current.unexecuted} chưa chạy</p><p>Độ phủ mẫu: {pct(current.metrics.coverage)}</p><p>{current.cohort.provider} · {current.cohort.model} · {current.cohort.market} · {current.cohort.surface} · {current.cohort.searchMode}</p><p>Giao thức: {current.cohort.samplingProtocol} · {current.latest??"Chưa có thời điểm"}</p>{current.translationPending&&<p>Bản dịch chưa được thẩm định; chỉ dùng nội bộ.</p>}
       <div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Tiêu chí</th><th>Tỷ lệ</th><th>Số mẫu</th></tr></thead><tbody>{Object.entries(current.metrics.metrics).map(([k,m])=><tr key={k}><td>{k}</td><td>{pct(m.rate)}</td><td>{m.yes}/{m.eligible}</td></tr>)}</tbody></table></div></>:<p>Chưa có kết quả AI đã nhập cho bộ lọc này.</p>}
     </div>
     <div className="gva-card"><h3>AEO · Độ phủ câu trả lời</h3><h2>{pct(group?.verifiedCoverage??null)}</h2><p className="gva-mini">Tỷ lệ câu hỏi được website trả lời đầy đủ; chỉ công bố khi rà soát toàn bộ nhóm.</p>{group&&<><p>{group.reviewed}/{group.total} câu đã rà soát</p><p>Đầy đủ: {group.covered} · Một phần: {group.partial} · Thiếu: {group.missing} · Chưa rà soát: {group.unreviewed}</p></>}<p>Không phải tỷ lệ xuất hiện trong câu trả lời của AI.</p></div>
   </div>
   <div className="gva-grid2">
     <div className="gva-card"><h3>Nguồn AI trích dẫn</h3>{current?.citations.length?current.citations.slice(0,20).map(r=><p key={r.name} style={{overflowWrap:"anywhere"}}>{r.name} · {r.count}</p>):<p>Chưa có bằng chứng.</p>}</div>
     <div className="gva-card"><h3>Đối thủ được đề xuất</h3>{current?.competitors.length?current.competitors.slice(0,20).map(r=><p key={r.name}>{r.name} · {r.count}</p>):<p>Chưa có bằng chứng.</p>}</div>
   </div>
   <div className="gva-card"><h3>AEO · Cơ hội cải thiện nội dung</h3><div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Câu hỏi</th><th>Trạng thái</th><th>Trang & ghi chú</th></tr></thead><tbody>{registry.filter((r)=>r.destination===destination&&r.language===language).map(p=>{const review=aeo.reviews.find(r=>r.promptId===p.promptId&&r.language===p.language);return <tr key={p.promptId}><td>{p.text}</td><td>{review?({covered:"Đầy đủ",partial:"Một phần",missing:"Thiếu"} as Record<string,string>)[review.status]:"Chưa rà soát"}</td><td style={{overflowWrap:"anywhere"}}>{review?.pageUrl??"—"} {review?.reason??""}</td></tr>})}</tbody></table></div></div>
   <div className="gva-card"><h3>Nguồn dữ liệu chưa kết nối</h3><p>Local SEO · GA4 · API AI · WhatsApp · Booking/P&L: chưa có dữ liệu đồng bộ trong module này.</p></div>
   <IndexRegistryPanel/>
 </section>;
}
