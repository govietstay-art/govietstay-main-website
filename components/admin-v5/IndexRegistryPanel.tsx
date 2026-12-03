"use client";
import {useState} from "react";
type Row={url:string;sources:string[];sitemaps:string[];published:boolean;googleIndex:string;googleSubmitted:string;issues:string[]};
type Report={origin:string;environment:string;auditedAt:string;coverage:{discovered:number;attempted:number;budgetReached:boolean};pages:Row[]};
export default function IndexRegistryPanel(){
 const [report,setReport]=useState<Report|null>(null);
 const [filter,setFilter]=useState("all");
 const [err,setErr]=useState("");
 async function load(file:File|undefined){
  if(!file)return;setErr("");
  try{
   if(file.size>25_000_000)throw Error("Tệp vượt quá 25 MB.");
   const data=JSON.parse(await file.text());
   if(data.version!=="1.0"||data.origin!=="https://www.govietstay.com"||data.environment!=="local-build"||!Number.isFinite(Date.parse(data.auditedAt))||!data.coverage||!Array.isArray(data.pages)||data.pages.length>50000)throw Error("Không đúng báo cáo kiểm kê V1.");
   const ids=new Set<string>();
   for(const r of data.pages){
    const u=new URL(r.url);
    if(u.origin!==data.origin||ids.has(r.url)||!Array.isArray(r.issues)||!r.issues.every((x:unknown)=>typeof x==="string")||!Array.isArray(r.sitemaps)||!Array.isArray(r.sources)||typeof r.published!=="boolean"||!["unknown","indexed","not-indexed"].includes(r.googleIndex)||!["unknown","confirmed-sitemap"].includes(r.googleSubmitted))throw Error("Dòng URL không hợp lệ.");
    ids.add(r.url);
   }
   setReport(data);
  }catch(e){setErr(e instanceof Error?e.message:"Không đọc được báo cáo.");}
 }
 const pages=report?.pages??[];
 const rows=pages.filter(r=>filter==="all"||(filter==="missing"?r.issues.includes("missing-sitemap"):filter==="unknown"?r.googleIndex==="unknown":r.issues.length>0));
 function exportQueue(){
  const content=rows.map(r=>r.url).join("\n");
  const u=URL.createObjectURL(new Blob([content],{type:"text/plain"}));const a=document.createElement("a");a.href=u;a.download="govietstay-url-review.txt";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);
 }
 return <section className="gva-card"><h3>Index Intelligence · Master URL Registry</h3><p>Nhập index-registry.json từ CI. Báo cáo local build không chứng minh production đang hoạt động hoặc Google đã index.</p><label>Báo cáo kiểm kê<input type="file" accept=".json,application/json" onChange={e=>{void load(e.target.files?.[0]);e.target.value="";}}/></label>{err&&<p role="alert">{err}</p>}
 {report?<><p>Kiểm kê: {report.auditedAt} · {report.coverage.attempted}/{report.coverage.discovered} URL được thử · {report.coverage.budgetReached?"Chưa đủ phạm vi":"Không chạm giới hạn crawl"}</p><div className="gva-grid2"><p>URL phát hiện: <b>{pages.length}</b></p><p>Có trong sitemap: <b>{pages.filter(r=>r.sitemaps.length).length}</b></p><p>HTTP 200 local: <b>{pages.filter(r=>r.published).length}</b></p><p>Ứng viên thiếu sitemap: <b>{pages.filter(r=>r.issues.includes("missing-sitemap")).length}</b></p><p>Google index: <b>Chưa xác minh</b></p><p>Google đã nhận sitemap: <b>Chưa xác minh</b></p></div><label>Lọc<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">Tất cả</option><option value="missing">Ứng viên thiếu sitemap</option><option value="issues">Cần rà soát</option><option value="unknown">Chưa xác minh index</option></select></label><button type="button" className="gva-btn" disabled={!rows.length} onClick={exportQueue}>Xuất danh sách URL ({rows.length})</button><div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>URL</th><th>Sitemap</th><th>Vấn đề</th></tr></thead><tbody>{rows.slice(0,100).map(r=><tr key={r.url}><td style={{overflowWrap:"anywhere"}}>{r.url}</td><td>{r.sitemaps.length}</td><td>{r.issues.join(", ")||"—"}</td></tr>)}</tbody></table></div><p>Hiển thị tối đa 100 dòng; tệp xuất chứa toàn bộ bộ lọc. Không gửi index tự động.</p></>:<p>Chưa nhập báo cáo. Không hiển thị số liệu giả.</p>}</section>;
}
