"use client";
import {useState} from "react";
import roots from "../../scripts/intelligence/prompt-roots.v1.json";
import locales from "../../scripts/intelligence/prompt-locales.v1.json";
import {buildRegistry} from "../../scripts/intelligence/registry-core.mjs";
import {summarizePilot} from "../../scripts/intelligence/dashboard-model.mjs";
import {summarizeAeo} from "../../scripts/intelligence/aeo.mjs";

const registry=buildRegistry(roots,locales);
const destinations:Record<string,string>={"long-thanh":"Long Thành","phu-quoc":"Phú Quốc"};
const languages:Record<string,string>={en:"English",vi:"Tiếng Việt",ru:"Русский",it:"Italiano","zh-Hant":"繁體中文","zh-Hans":"简体中文"};
const pct=(n:number|null)=>n===null?"—":(n*100).toFixed(1)+"%";
type Pilot=ReturnType<typeof summarizePilot>;
type Aeo=ReturnType<typeof summarizeAeo>;
type SearchOverview={clicks?:unknown;impressions?:unknown;ctr?:unknown;avg_position?:unknown;pages?:unknown;queries?:unknown};
type SearchSync={status?:string;completed_at?:string;start_date?:string;end_date?:string;rows_upserted?:number};
const metric=(v:unknown)=>v===null||v===undefined||v===""||!Number.isFinite(Number(v))?"—":Number(v).toLocaleString("vi-VN",{maximumFractionDigits:2});
export default function IntelligencePanel({seoOverview,seoLastSync,days,onSync,syncing}:{seoOverview:SearchOverview|null;seoLastSync:SearchSync|null;days:number;onSync:()=>void;syncing:boolean}){
 const [pilot,setPilot]=useState<Pilot|null>(null);
 const [aeo,setAeo]=useState<Aeo>(()=>summarizeAeo(registry,[]));
 const [destination,setDestination]=useState("long-thanh");
 const [language,setLanguage]=useState("en");
 const [error,setError]=useState("");
 const group=aeo.groups.find(g=>g.destination===destination&&g.language===language);
 const current=pilot?.cohort.destination===destination&&pilot?.cohort.language===language?pilot:null;
 async function importFile(file:File|undefined,kind:"ai"|"aeo"){
   if(!file)return;
   setError("");
   try{
     if(file.size>2_000_000)throw new Error("Tệp vượt quá 2 MB.");
     const data=JSON.parse(await file.text());
     if(kind==="ai"){const next=summarizePilot(registry,data);setPilot(next);setDestination(next.cohort.destination);setLanguage(next.cohort.language);}
     else {if(data.version!=="1.0")throw new Error("Sai phiên bản AEO.");setAeo(summarizeAeo(registry,data.reviews));}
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
 </section>;
}
