"use client";
import {useState} from "react";
import {edit, markReady, validateDraft, type MarketingDraft} from "../../../lib/bos/marketing/desk";
import {ADMIN, DAY, backlog, briefs, opportunity, tasks} from "../../../lib/bos/daily/today";
import type {BosBrief} from "../../../lib/bos/daily/types";
import styles from "./bos.module.css";

const OFFICE = "https://github.com/govietstay-art/govietstay-ops-hub/issues/18";
const KNOWLEDGE = "https://github.com/govietstay-art/govietstay-ops-hub/issues/8";
const VIEWS = [
  ["overview", "Tổng quan"], ["tasks", "Điều phối AI"], ["research", "Thị trường"], ["marketing", "Marketing"], ["sales", "Cơ hội Sales"],
] as const;
type View = (typeof VIEWS)[number][0];
const toDraft = (b: BosBrief): MarketingDraft => ({id:b.id,name:b.name,market:b.draftMarket,channel:b.channel,url:b.url,title:b.title,body:b.body,handoff:b.handoff,status:"draft",publication:"not_published_requires_owner_approval"});
const MARKET = ["Nga / CIS", "Quốc tế · EN", "Đài Loan", "Hàn Quốc"];
const labels: Record<string,string> = {"ready-for-human-review":"Chờ duyệt","in_progress":"Đang xử lý","queued":"Chờ giao"};
const formatDay = (d:string) => d.split("-").reverse().join("/");

export default function BosWorkspace({logout}: {logout: () => void}) {
  const [view,setView] = useState<View>("overview");
  const [drafts,setDrafts] = useState<MarketingDraft[]>(() => briefs.map(toDraft));
  const [selected,setSelected] = useState(briefs[0].id);
  const [msg,setMsg] = useState("");
  const readyCount = drafts.filter(d=>d.status==="ready").length;
  const d = drafts.find(x=>x.id===selected)!;
  const b = briefs.find(x=>x.id===selected)!;
  const o = opportunity;
  const upd=(id:string,f:(d:MarketingDraft)=>MarketingDraft)=>setDrafts(r=>r.map(x=>x.id===id?f(x):x));
  const go=(v:View)=>{setView(v);setMsg("");};
  async function copy(value:string,what:string) {try {await navigator.clipboard.writeText(value);setMsg("Đã chép "+what+". Chưa đăng ở đâu cả.");}catch{setMsg("Không chép được; hãy chọn và chép thủ công.");}}
  const adminLinks = <div className={styles.quickLinks}>
    <a href={ADMIN.inquiries} target="_blank" rel="noreferrer">Yêu cầu từ website <span>↗</span></a>
    <a href={ADMIN.followup} target="_blank" rel="noreferrer">Chăm sóc & Follow-up <span>↗</span></a>
    <a href={ADMIN.home} target="_blank" rel="noreferrer">Booking · Nhà cung cấp · Tài chính <span>↗</span></a>
  </div>;
  return <main className={styles.shell}>
    <header className={styles.top}>
      <div className={styles.brand}><span className={styles.mark}>G</span><div><strong>GoVietStay</strong><small>Business Operating System</small></div></div>
      <div className={styles.headerActions}><a className={styles.headerLink} href={ADMIN.home} target="_blank" rel="noreferrer">Mở Admin ↗</a><button className={styles.btn} onClick={logout}>Đăng xuất</button></div>
    </header>
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.sideTitle}>Không gian tăng trưởng <small>BOS 2027</small></div>
        <nav aria-label="Công cụ BOS" className={styles.nav}>
          {VIEWS.map(([key,label])=><button key={key} type="button" aria-current={view===key?"page":undefined} onClick={()=>go(key)}><span>{label}</span>{key==="marketing"&&<small>{drafts.length}</small>}{key==="sales"&&<small>1</small>}</button>)}
        </nav>
        <div className={styles.sideFoot}>
          <a href={OFFICE} target="_blank" rel="noreferrer">Văn phòng AI ↗</a>
          <a href={KNOWLEDGE} target="_blank" rel="noreferrer">Central Intelligence ↗</a>
          <span>Điều phối thủ công</span>
        </div>
      </aside>
      <div className={styles.content}>
        <div className={styles.notice}><span className={styles.dot}/> <div><b>Bản thử nghiệm</b> · dữ liệu bàn giao ngày {formatDay(DAY)}. Không đồng bộ trực tiếp Admin; chưa đăng/gửi tự động. Chỉnh sửa chỉ giữ trong phiên.</div></div>
        <div className={styles.status} role="status" aria-live="polite">{msg}</div>
        {view==="overview"&&<>
          <div className={styles.pageHead}><div><h1>Tổng quan tăng trưởng</h1><p>Chọn việc cần xử lý. Khách thật, booking và doanh thu vẫn ở Admin.</p></div><a className={styles.btn} href={OFFICE} target="_blank" rel="noreferrer">Văn phòng chung ↗</a></div>
          <div className={styles.metrics}>
            <button onClick={()=>go("tasks")}><small>Việc AI trong bản bàn giao</small><strong>{tasks.length}</strong><span>Xem phân công →</span></button>
            <button onClick={()=>go("marketing")}><small>Chiến dịch chờ duyệt</small><strong>{readyCount}<span> / {drafts.length}</span></strong><span>Mở Marketing →</span></button>
            <button onClick={()=>go("sales")}><small>Cơ hội công khai</small><strong>1</strong><span>Chưa phải lead →</span></button>
          </div>
          <div className={styles.overviewGrid}>
            <section className={styles.card}>
              <div className={styles.sectionHead}><div><h2>Việc ưu tiên</h2><p>Thị trường Nga · Phú Quốc</p></div><span className={styles.tag}>Chờ duyệt</span></div>
              <h3>Hỗ trợ khách đang ở Phú Quốc</h3><p>{o.intentSummary}</p>
              <div className={styles.row}><button className={styles.primary} onClick={()=>go("sales")}>Xem cơ hội & bản trả lời</button><a href={o.sourceUrl} target="_blank" rel="noreferrer">Xem nguồn ↗</a></div>
            </section>
            <section className={styles.card}><div className={styles.sectionHead}><div><h2>Thị trường</h2><p>4 chiến dịch hiện có</p></div><button className={styles.linkButton} onClick={()=>go("marketing")}>Tất cả →</button></div>
              {briefs.map((x,i)=><button className={styles.marketRow} key={x.id} onClick={()=>{setSelected(x.id);go("marketing");}}><span><b>{MARKET[i]}</b><small>{x.name}</small></span><span className={styles.tag}>{drafts[i].status==="ready"?"Chờ duyệt":"Nháp"}</span></button>)}
            </section>
            <section className={styles.card}><div className={styles.sectionHead}><div><h2>Admin hiện có</h2><p>Toàn bộ nghiệp vụ và khách hàng thật</p></div></div>{adminLinks}</section>
            <section className={styles.card}><div className={styles.sectionHead}><div><h2>Tri thức trung tâm</h2><p>Central Intelligence</p></div></div><p>Ứng viên đã khử danh tính chuyển qua hàng đợi xét duyệt hiện có. Dữ liệu mẫu không được nhập.</p><div className={styles.row}><a className={styles.btn} href={KNOWLEDGE} target="_blank" rel="noreferrer">Mở hàng đợi duyệt ↗</a></div><small className={styles.muted}>Chưa tự động nạp · không ghi Backbone</small></section>
          </div>
          <section className={styles.card}><h2>Hiệu quả kinh doanh</h2><p className={styles.muted}>Traffic, lead thật, báo giá, booking và doanh thu chưa được đồng bộ trong bản thử nghiệm. Xem số liệu hiện hữu trong Admin; không tính bản nháp hoặc câu hỏi công khai là kết quả bán hàng.</p><a href={ADMIN.home} target="_blank" rel="noreferrer">Mở báo cáo Admin ↗</a></section>
        </>}
        {view==="tasks"&&<>
          <div className={styles.pageHead}><div><h1>Điều phối AI</h1><p>Phân công và việc tiếp theo từ bản bàn giao {formatDay(DAY)}.</p></div><a className={styles.primary} href={OFFICE} target="_blank" rel="noreferrer">Mở nhiệm vụ #18 ↗</a></div>
          <section className={styles.card}><div className={styles.sectionHead}><div><h2>Danh sách bàn giao</h2><p>RU Phú Quốc · {backlog.join(" · ")}</p></div><span className={styles.tag}>THỦ CÔNG</span></div>
            {tasks.map(t=><div className={styles.task} key={t.taskId}><span className={styles.avatar}>{t.assignedTo.slice(0,1)}</span><div><b>{t.assignedTo}</b><small>{t.taskId}</small><p>{t.nextAction}</p></div><span className={styles.tag}>{labels[t.status]||t.status}</span></div>)}
          </section><p className={styles.muted}>GitHub không tự kích hoạt trợ lý. Giao và nhận kết quả qua văn phòng chung; không hiển thị bản bàn giao này như trạng thái trực tiếp.</p>
        </>}
        {view==="research"&&<>
          <div className={styles.pageHead}><div><h1>Thị trường & nghiên cứu</h1><p>Tín hiệu có nguồn để xây dựng nội dung và tìm cơ hội.</p></div></div>
          <section className={styles.card}><div className={styles.sectionHead}><h2>Phú Quốc · Nga/CIS</h2><span className={styles.tag}>Tín hiệu công khai</span></div><p>{o.intentSummary}</p><p className={styles.muted}>Đăng {o.postedAt.slice(0,10)} · kiểm {o.verifiedAt} · chưa phải lead.</p><div className={styles.row}><a className={styles.btn} href={o.sourceUrl} target="_blank" rel="noreferrer">Nguồn: {o.sourcePlatform} ↗</a><button className={styles.primary} onClick={()=>{setSelected(briefs[0].id);go("marketing");}}>Mở chiến dịch liên quan</button></div></section>
          <section className={styles.card}><h2>Báo cáo đã bàn giao</h2><div className={styles.quickLinks}><a href={OFFICE+"#issuecomment-7830776528"} target="_blank" rel="noreferrer">Gemini · Google & nhu cầu tìm kiếm ↗</a><a href={OFFICE+"#issuecomment-7830767753"} target="_blank" rel="noreferrer">Grok Web · Xu hướng xã hội ↗</a><a href={KNOWLEDGE} target="_blank" rel="noreferrer">Ứng viên tri thức · Chờ duyệt ↗</a></div></section>
        </>}
        {view==="marketing"&&<>
          <div className={styles.pageHead}><div><h1>Marketing</h1><p>Lựa chọn một chiến dịch, chỉnh sửa và chuẩn bị để duyệt.</p></div><span className={styles.tag}>{readyCount}/{drafts.length} sẵn sàng</span></div>
          <div className={styles.editorLayout}>
            <section className={styles.card} aria-label="Chiến dịch"><h2>Chiến dịch</h2>{briefs.map((x,i)=><button className={styles.campaign} key={x.id} aria-pressed={selected===x.id} onClick={()=>{setSelected(x.id);setMsg("");}}><span><b>{MARKET[i]}</b><small>{x.name} · {x.channel}</small></span><span className={styles.tag}>{drafts[i].status==="ready"?"Chờ duyệt":"Nháp"}</span></button>)}</section>
            <section className={styles.card}><div className={styles.sectionHead}><div><h2>{d.name}</h2><p>{d.channel}</p></div><span className={d.status==="ready"?styles.goodTag:styles.tag}>{d.status==="ready"?"Sẵn sàng để duyệt · Chưa đăng":"Nháp · Chưa đăng"}</span></div>
              <label className={styles.field}>Tiêu đề<input value={d.title} onChange={e=>upd(d.id,x=>edit(x,{title:e.target.value}))}/></label>
              <label className={styles.field}>Nội dung<textarea rows={7} value={d.body} onChange={e=>upd(d.id,x=>edit(x,{body:e.target.value}))}/></label>
              <details className={styles.details}><summary>Nghĩa tiếng Việt & lưu ý</summary><p>{b.viGloss}</p>{b.note&&<p>{b.note}</p>}</details>
              <div className={styles.row}><a href={b.url} target="_blank" rel="noreferrer">Trang đích ↗</a><a href={b.cta} target="_blank" rel="noreferrer">{b.ctaLabel} ↗</a></div>
              {validateDraft(d).length>0&&<p className={styles.bad}>Cần sửa: {validateDraft(d).join(", ")}</p>}
              <div className={styles.actionBar}><button className={styles.primary} onClick={()=>{const r=markReady(d);if(r.ok){upd(d.id,()=>r.draft);setMsg("Sẵn sàng để duyệt. Chưa đăng.");}else setMsg("Chưa thể đánh dấu: "+r.errors.join(", "));}}>Đánh dấu sẵn sàng</button><button className={styles.btn} onClick={()=>void copy(d.title+"\n\n"+d.body+"\n\n"+b.cta,"bài "+d.name)}>Chép bài</button></div>
            </section>
          </div>
        </>}
        {view==="sales"&&<>
          <div className={styles.pageHead}><div><h1>Cơ hội Sales</h1><p>Câu hỏi công khai là cơ hội, chỉ khách chủ động liên hệ mới chuyển thành lead.</p></div><a className={styles.primary} href={ADMIN.inquiries} target="_blank" rel="noreferrer">Mở yêu cầu thật ↗</a></div>
          <section className={styles.card}><div className={styles.sectionHead}><div><h2>Khách Nga · Phú Quốc</h2><p>{o.sourcePlatform} · {o.verifiedAt}</p></div><span className={styles.tag}>Chờ duyệt · Chưa gửi</span></div><p>{o.intentSummary}</p><a href={o.sourceUrl} target="_blank" rel="noreferrer">Xem câu hỏi gốc ↗</a>
            <label className={styles.field}>Bản trả lời công khai (RU)<textarea readOnly rows={7} value={o.replyDraft}/></label>
            <details className={styles.details}><summary>Nghĩa tiếng Việt & quy tắc gửi</summary><p>{o.replyGlossVi}</p><p>Không DM; chỉ đăng nếu quy định cộng đồng cho phép. Bỏ link nếu không được phép.</p></details>
            <div className={styles.row}><button className={styles.primary} onClick={()=>void copy(o.replyDraft,"bản trả lời")}>Chép bản trả lời</button><span className={styles.muted}>Chưa phải lead · chưa có đồng ý</span></div></section>
          <section className={styles.card}><h2>Bàn giao sang Admin</h2><p>Khách tự nhắn qua Telegram, WhatsApp hoặc form: xử lý và báo giá trong Admin hiện có.</p>{adminLinks}</section>
        </>}
      </div>
    </div>
  </main>;
}