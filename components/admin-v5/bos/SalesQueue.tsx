"use client";
import {useCallback,useEffect,useMemo,useState} from "react";
import type {SupabaseClient} from "@supabase/supabase-js";
import {ACTION_VI,STATUS_VI,actionsFor,callEngine,vnd,type SalesAction,type SalesCase,type SalesEnv,type SalesState} from "../../../lib/bos/sales/engine";
import styles from "./bos.module.css";

// The one Owner screen: what needs the CEO, every case's status and stop reason, run history and the real funnel.
// All state lives in the engine (activity_log); nothing here is fixture data and nothing is sent from this page.
const NEED_VI: Record<string,string> = {islands:"Biển đảo / cáp treo",land:"Tour trên đảo",planning:"Lên lịch trình",transfer:"Đưa đón",tickets:"Vé công viên/show",stay:"Lưu trú",other:"Khác"};
const t = (iso:string|null) => iso ? new Date(iso).toLocaleString("vi-VN",{timeZone:"Asia/Ho_Chi_Minh",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}) : "—";
const FUNNEL: [string,string][] = [["discovered","Câu hỏi công khai đã quét"],["qualified","Cơ hội đạt"],["public_answers_published","Trả lời đã đăng"],["inbound_leads","Khách RU tự liên hệ"],["quotes_drafted","Báo giá đã soạn"],["messages_sent_by_owner","Tin CEO đã gửi"],["customer_replied","Khách trả lời"],["customer_confirmed","Khách chốt"],["bookings_linked","Booking thật"]];

export default function SalesQueue({client,env,logout}:{client:SupabaseClient;env:SalesEnv;logout:()=>void}){
 const [s,setS]=useState<SalesState|null>(null);
 const [err,setErr]=useState("");
 const [msg,setMsg]=useState("");
 const [busy,setBusy]=useState("");
 const [tab,setTab]=useState<"ceo"|"waiting"|"closed">("ceo");
 const token=useCallback(async()=>{const {data}=await client.auth.getSession();if(!data.session)throw new Error("Phiên đăng nhập đã hết, hãy đăng nhập lại.");return data.session.access_token;},[client]);
 const load=useCallback(async()=>{try{setErr("");setS(await callEngine<SalesState>(env,await token(),{op:"state"}));}catch(e){setErr(e instanceof Error?e.message:String(e));}},[env,token]);
 useEffect(()=>{const f=setTimeout(()=>void load(),0);const i=setInterval(()=>void load(),60000);return()=>{clearTimeout(f);clearInterval(i);};},[load]);
 async function runNow(){setBusy("run");setMsg("");try{const r=await callEngine<{run_id?:string;status?:string;skipped?:string}>(env,await token(),{op:"run"});setMsg(r.skipped?`Đang có lượt chạy khác (${r.skipped}).`:`Đã chạy ${r.run_id} — ${r.status==="ok"?"không lỗi":"có lỗi, xem lịch sử chạy"}.`);await load();}catch(e){setErr(e instanceof Error?e.message:String(e));}setBusy("");}
 async function act(c:SalesCase,action:SalesAction,extra:Record<string,unknown>={}){setBusy(c.id+action);setMsg("");try{const r=await callEngine<{status:string}>(env,await token(),{op:"act",case_id:c.id,action,...extra});setMsg(`${ACTION_VI[action]} → ${STATUS_VI[r.status]||r.status}`);await load();}catch(e){setErr(e instanceof Error?e.message:String(e));}setBusy("");}
 const groups=useMemo(()=>{const cs=s?.cases||[];const ceo=new Set(s?.needs_ceo||[]);return{ceo:cs.filter(c=>ceo.has(c.id)),waiting:cs.filter(c=>["awaiting_customer","customer_replied"].includes(c.status)),closed:cs.filter(c=>!ceo.has(c.id)&&!["awaiting_customer","customer_replied"].includes(c.status))};},[s]);
 const last=s?.runs[0];
 return <main className={styles.shell}>
  <header className={styles.top}>
   <div className={styles.brand}><span className={styles.mark}>G</span><div><strong>Sales RU · Phú Quốc</strong><small>{env==="staging"?"STAGING — dữ liệu thử, không phải khách thật":"Production"}</small></div></div>
   <div className={styles.headerActions}><a className={styles.headerLink} href="/admin">Về Admin →</a><button className={styles.btn} onClick={logout}>Đăng xuất</button></div>
  </header>
  <div className={styles.content}>
   <div className={styles.pageHead}>
    <div><h1>Hàng việc bán hàng</h1><p>Bộ máy chạy nền mỗi 2 giờ{last?` · lần gần nhất ${t(last.started_at)} (${last.trigger}, ${last.status})`:""}{last?.next_run_at?` · lần tới ${t(last.next_run_at)}`:""}</p></div>
    <button className={styles.primary} disabled={!!busy} onClick={()=>void runNow()}>{busy==="run"?"Đang chạy…":"Chạy ngay"}</button>
   </div>
   {err&&<p className={styles.status+" "+styles.bad} role="alert">{err}</p>}
   <p className={styles.status} role="status">{msg}</p>
   {!s&&!err&&<p role="status">Đang tải…</p>}
   {s&&<>
    <section className={styles.card}>
     <div className={styles.sectionHead}><h2>Phễu thật</h2><span className={styles.tag}>Doanh thu booking: {vnd(s.funnel.booking_revenue_vnd||0)}</span></div>
     <div className={styles.funnel}>{FUNNEL.map(([k,l])=><div key={k}><strong>{k==="qualified"?s.cases.filter(c=>c.kind==="public_opportunity"&&c.status!=="rejected").length:s.funnel[k]??0}</strong><small>{l}</small></div>)}</div>
    </section>
    <section className={styles.card}>
     <div className={styles.nav} role="tablist" style={{display:"flex",gap:6,marginBottom:12}}>
      {([["ceo","Cần CEO",groups.ceo.length],["waiting","Chờ khách",groups.waiting.length],["closed","Đã xong / dừng",groups.closed.length]] as const).map(([k,l,n])=><button key={k} role="tab" aria-current={tab===k?"page":undefined} onClick={()=>setTab(k)}>{l} <small>{n}</small></button>)}
     </div>
     {groups[tab].length===0&&<p className={styles.muted}>Không có ca nào.</p>}
     {groups[tab].map(c=><CaseCard key={c.id+c.updated_at} c={c} env={env} busy={busy} act={act} copy={async(v)=>{try{await navigator.clipboard.writeText(v);setMsg("Đã chép bản nháp. Chưa gửi ở đâu cả.");}catch{setMsg("Không chép được, hãy chọn và chép thủ công.");}}}/>)}
    </section>
    <section className={styles.card}>
     <div className={styles.sectionHead}><h2>Lịch sử chạy</h2><span className={styles.tag}>{s.engine}</span></div>
     <div style={{overflowX:"auto"}}><table className={styles.runs}><thead><tr><th>Run ID</th><th>Kích hoạt</th><th>Bắt đầu</th><th>Kết quả</th><th>Tìm/đạt</th><th>Lỗi</th></tr></thead><tbody>
      {s.runs.map(r=>{const st=(r.stats||{}) as Record<string,number|string[]>;const errs=(st.errors as string[]|undefined)||[];return <tr key={r.run_id}><td><code>{r.run_id}</code></td><td>{r.trigger}</td><td>{t(r.started_at)}</td><td>{r.status}</td><td>{String(st.new_found??0)}/{String(st.qualified??0)}</td><td title={errs.join("\n")}>{errs.length?`${errs.length} — ${errs[0].slice(0,70)}`:"0"}</td></tr>;})}
     </tbody></table></div>
    </section>
    <section className={styles.card}>
     <div className={styles.sectionHead}><h2>Bài học gửi Central Intelligence (#8)</h2></div>
     {s.knowledge.length===0&&<p className={styles.muted}>Chưa có.</p>}
     {s.knowledge.map(k=><p key={k.id} className={styles.muted}><b>{k.candidate.category}</b> · {k.candidate.record.lesson} — <i>{k.ingested?"đã nạp":"chưa nạp, chờ CEO duyệt qua #8"}</i></p>)}
    </section>
   </>}
  </div>
 </main>;
}

function CaseCard({c,env,busy,act,copy}:{c:SalesCase;env:SalesEnv;busy:string;act:(c:SalesCase,a:SalesAction,x?:Record<string,unknown>)=>Promise<void>;copy:(v:string)=>Promise<void>}){
 const [text,setText]=useState(c.draft||"");
 const [note,setNote]=useState("");
 const [facts,setFacts]=useState({tour_date:c.tour_date||"",adults:"",children:"",hotel:""});
 const acts=actionsFor(c);
 const stop=c.stop_reason?(Array.isArray(c.stop_reason)?c.stop_reason.join(", "):String(c.stop_reason)):null;
 const run=(a:SalesAction)=>{
  if(a==="approve")return act(c,a,{text});
  if(a==="published")return act(c,a,{url:c.url,note});
  if(a==="update_facts")return act(c,a,{facts:{...facts,adults:facts.adults?Number(facts.adults):undefined,children:facts.children?Number(facts.children):undefined}});
  return act(c,a,{note:note||undefined});
 };
 return <article className={styles.case}>
  <div className={styles.sectionHead}>
   <div><h3 style={{margin:0}}>{c.kind==="public_opportunity"?`TravelAsk · ${NEED_VI[c.need||"other"]||c.need}`:`Khách web ${c.inquiry_code||""}`}</h3>
    <small className={styles.muted}>{c.kind==="public_opportunity"?<>Đăng {t(c.posted_at)} · <a href={c.url||"#"} target="_blank" rel="noreferrer">mở câu hỏi gốc ↗</a></>:<>{c.product||"chưa rõ tour"} · ngày đi {c.tour_date||"?"}</>} · cập nhật {t(c.updated_at)}</small></div>
   <span className={c.status==="won"?styles.goodTag:styles.tag}>{STATUS_VI[c.status]||c.status}</span>
  </div>
  {c.text&&<p className={styles.muted}>“{c.text.slice(0,260)}”</p>}
  {c.exception&&<p className={styles.bad}>⚠ {c.exception}</p>}
  {stop&&<p className={styles.muted}>Lý do dừng: {stop}</p>}
  {c.next_followup&&<p className={styles.muted}>Nhắc lần {c.next_followup.n} dự kiến {t(c.next_followup.dueAt)} (chỉ khi khách chưa trả lời).</p>}
  {c.quote&&<details className={styles.details}><summary>Báo giá {vnd(c.quote.totalVnd)} · cọc {vnd(c.quote.depositVnd)} · hiệu lực đến {c.quote.validUntil}</summary>
   {c.quote.lines.map(l=><div key={l.label}>{l.label}: {l.qty} × {vnd(l.unitVnd)} = {vnd(l.totalVnd)}</div>)}
   <div>Giá vốn: {c.quote.costVnd===null?"chưa có":vnd(c.quote.costVnd)} · Biên: {c.quote.marginPct===null?"chưa kiểm được":Math.round(c.quote.marginPct*100)+"%"}</div><div>Căn cứ: {c.quote.basis}</div></details>}
  {c.booking&&<p className={styles.muted}>Booking {String(c.booking.booking_code)} · {String(c.booking.booking_status)} · thanh toán {String(c.booking.payment_status)} · {vnd(Number(c.booking.gross_revenue_vnd||0))}</p>}
  {c.draft&&acts.length>0&&<label className={styles.field}>Bản nháp ({c.draft_kind}) — tiếng Nga, sửa được trước khi duyệt<textarea rows={7} value={text} onChange={e=>setText(e.target.value)}/></label>}
  {acts.includes("update_facts")&&<div className={styles.row}>
   <input aria-label="Ngày đi" type="date" value={facts.tour_date} onChange={e=>setFacts({...facts,tour_date:e.target.value})}/>
   <input aria-label="Người lớn" placeholder="Người lớn" inputMode="numeric" size={6} value={facts.adults} onChange={e=>setFacts({...facts,adults:e.target.value})}/>
   <input aria-label="Trẻ em" placeholder="Trẻ em" inputMode="numeric" size={6} value={facts.children} onChange={e=>setFacts({...facts,children:e.target.value})}/>
   <input aria-label="Khách sạn" placeholder="Khách sạn" value={facts.hotel} onChange={e=>setFacts({...facts,hotel:e.target.value})}/>
  </div>}
  {acts.some(a=>["declined","dismiss","replied","confirmed"].includes(a))&&<input className={styles.note} aria-label="Ghi chú" placeholder="Ghi chú (không ghi số điện thoại/tên)" value={note} onChange={e=>setNote(e.target.value)}/>}
  <div className={styles.row}>
   {c.draft&&acts.length>0&&<button className={styles.btn} onClick={()=>void copy(text)}>Chép bản nháp</button>}
   {acts.map(a=><button key={a} className={a==="approve"||a==="sent"||a==="confirmed"?styles.primary:styles.btn} disabled={!!busy} onClick={()=>void run(a)}>{busy===c.id+a?"…":ACTION_VI[a]}</button>)}
   {c.booking_url&&(env==="production"?<a className={styles.primary} href={c.booking_url}>Mở form Booking (Admin) →</a>:<span className={styles.tag}>Staging: booking thử tạo bằng dữ liệu đánh dấu, không mở Admin production</span>)}
  </div>
 </article>;
}
