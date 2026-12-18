"use client";
import {useMemo, useState} from "react";
import {AS_OF, signals, inquiries, growthManualPilot} from "../../../lib/bos/intel/fixtures-ru-pq-s23";
import {runMarketIntelligence} from "../../../lib/bos/intel/market-intelligence";
import {runLeadGeneration} from "../../../lib/bos/leads/lead-generation";
import {runGrowthIntelligence} from "../../../lib/bos/growth/growth-intelligence";
import {edit, markReady, validateDraft, type MarketingDraft} from "../../../lib/bos/marketing/desk";
import {collect, claudeLessons} from "../../../lib/bos/knowledge/collect";
import {ADMIN, DAY, backlog, briefs, opportunity, tasks} from "../../../lib/bos/daily/today";
import type {BosBrief} from "../../../lib/bos/daily/types";
import styles from "./bos.module.css";

// Daily acquisition surface: Research → Marketing/Sales → canonical Admin. Static, reviewed data only; nothing is published, sent or stored.
const toDraft = (b: BosBrief): MarketingDraft => ({id: b.id, name: b.name, market: b.draftMarket, channel: b.channel, url: b.url, title: b.title, body: b.body, handoff: b.handoff, status: "draft", publication: "not_published_requires_owner_approval"});
const intel = runMarketIntelligence(signals, AS_OF), leads = runLeadGeneration(inquiries, AS_OF), growth = runGrowthIntelligence(growthManualPilot, AS_OF);

export default function BosWorkspace({logout}: {logout: () => void}) {
  const [drafts, setDrafts] = useState<MarketingDraft[]>(() => briefs.map(toDraft));
  const [msg, setMsg] = useState("");
  const lessons = useMemo(() => collect(intel.lessons, leads.lessons, growth.lessons, claudeLessons(DAY)), []);
  const upd = (id: string, f: (d: MarketingDraft) => MarketingDraft) => setDrafts((r) => r.map((d) => (d.id === id ? f(d) : d)));
  async function copy(text: string, what: string) { try { await navigator.clipboard.writeText(text); setMsg("Đã chép " + what + ". Chưa đăng ở đâu cả."); } catch { setMsg("Không chép được; hãy chọn và chép thủ công."); } }
  const o = opportunity;
  return <main className={styles.shell}>
    <header className={styles.top}><strong>GoVietStay / Admin · BOS 2027</strong><button className={styles.btn} onClick={logout}>Đăng xuất</button></header>
    <p className={styles.notice}>Bản thử · {DAY}. Nghiên cứu → Marketing/Sales → Admin hiện có. Không đăng bài, không gửi tin, không đọc hay ghi dữ liệu production. Khách thật xử lý trong Admin.</p>
    <p role="status" aria-live="polite">{msg}</p>
    <div className={styles.grid}>
      <section className={styles.card} aria-labelledby="c1"><h2 id="c1">1 · Giao việc & luân phiên AI</h2>
        <p><span className={styles.badge}>THỦ CÔNG: bàn giao qua GitHub #18</span></p>
        <p className={styles.muted}>Bình luận GitHub không tự kích hoạt trợ lý. Grok Bot có check-in 09:30 ICT; lịch Claude 08:00 đang tạm dừng; còn lại do ChatGPT/CEO kích hoạt.</p>
        <p><b>Đang chạy:</b> RU Phú Quốc · <b>Chờ:</b> {backlog.join(" · ")}</p>
        {tasks.map((t) => <div key={t.taskId} className={styles.item}><b>{t.taskId}</b> · {t.assignedTo} · <i>{t.status}</i><br />{t.nextAction}</div>)}
      </section>

      <section className={styles.card} aria-labelledby="c2"><h2 id="c2">2 · Tín hiệu thị trường có nguồn</h2>
        <p className={styles.muted}>Tín hiệu ≠ lead. Không dùng thời tiết/lượt xem đơn thuần.</p>
        <div className={styles.item}><b>{o.id}</b> · RU/CIS · đăng {o.postedAt.slice(0, 10)}, kiểm {o.verifiedAt}<br />{o.intentSummary}<br />
          <a href={o.sourceUrl} target="_blank" rel="noreferrer">Nguồn: {o.sourcePlatform}</a></div>
        <p>{Object.entries(o.gate).map(([k, v]) => <span key={k} className={v ? styles.ok : styles.bad}>{v ? "✓" : "✗"} {k} </span>)}</p>
        <p className={styles.muted}>Báo cáo đã giao: <a href="https://github.com/govietstay-art/govietstay-ops-hub/issues/18#issuecomment-7830776528" target="_blank" rel="noreferrer">Gemini</a> · <a href="https://github.com/govietstay-art/govietstay-ops-hub/issues/18#issuecomment-7830767753" target="_blank" rel="noreferrer">Grok Web</a></p>
      </section>

      <section className={styles.card} aria-labelledby="c3"><h2 id="c3">3 · Nội dung Marketing (4 brief)</h2>
        <p className={styles.muted}>“Sẵn sàng để duyệt” chưa phải đã đăng. Người thật duyệt và đăng. Sửa nội dung sẽ đưa về nháp.</p>
        {drafts.map((d) => { const b = briefs.find((x) => x.id === d.id)!; const errs = validateDraft(d); return <div key={d.id} className={styles.item}>
          <b>{d.name}</b> · {d.channel} · <b className={d.status === "ready" ? styles.ok : ""}>{d.status === "ready" ? "Sẵn sàng để duyệt · Chưa đăng" : "Nháp · Chưa đăng"}</b>
          <label>Tiêu đề<input value={d.title} onChange={(e) => upd(d.id, (x) => edit(x, {title: e.target.value}))} /></label>
          <label>Nội dung<textarea rows={4} value={d.body} onChange={(e) => upd(d.id, (x) => edit(x, {body: e.target.value}))} /></label>
          <small className={styles.muted}>{b.viGloss}</small>
          <div><a href={b.url} target="_blank" rel="noreferrer">Trang đích</a> · <a href={b.cta} target="_blank" rel="noreferrer">{b.ctaLabel}</a></div>
          {b.note && <small className={styles.muted}>Lưu ý: {b.note}</small>}
          {errs.length > 0 && <p className={styles.bad}>Cần sửa: {errs.join(", ")}</p>}
          <div className={styles.row}>
            <button className={styles.btn} onClick={() => { const r = markReady(d); if (r.ok) upd(d.id, () => r.draft); else setMsg("Chưa thể đánh dấu: " + r.errors.join(", ")); }}>Đánh dấu sẵn sàng</button>
            <button className={styles.btn} onClick={() => void copy(d.title + "\n\n" + d.body + "\n\n" + b.cta, "bài " + d.name)}>Chép bài</button>
          </div></div>; })}
      </section>

      <section className={styles.card} aria-labelledby="c4"><h2 id="c4">4 · Cơ hội Sales & bàn giao sang Admin</h2>
        <div className={styles.item}><b>{o.id}</b> · <i>{o.status}</i> · chưa gửi tin · chưa phải lead · chờ khách chủ động liên hệ
          <p className={styles.muted}>Câu hỏi công khai không phải lead và chưa có đồng ý. Chỉ thành yêu cầu trong Admin khi khách tự nhắn (Telegram/WhatsApp/form).</p>
          <label>Bản trả lời công khai (RU) — người thật duyệt rồi mới đăng<textarea readOnly rows={5} value={o.replyDraft} /></label>
          <small className={styles.muted}>{o.replyGlossVi}</small>
          <small className={styles.muted}>Nếu trang không cho chèn liên kết, đăng bản không có liên kết.</small>
          <div className={styles.row}><button className={styles.btn} onClick={() => void copy(o.replyDraft, "bản trả lời")}>Chép bản trả lời</button></div></div>
        <p><b>Việc thật làm trong Admin hiện có</b> (đăng nhập tại đó, không nhập mật khẩu production vào bản thử này):</p>
        <div className={styles.row}>
          <a className={styles.btn} href={ADMIN.inquiries} target="_blank" rel="noreferrer">Mở “Yêu cầu từ website”</a>
          <a className={styles.btn} href={ADMIN.followup} target="_blank" rel="noreferrer">Mở Follow-up</a>
          <a className={styles.btn} href={ADMIN.home} target="_blank" rel="noreferrer">Mở Admin</a>
        </div>
        <small className={styles.muted}>Leads / Bookings / Phú Quốc Sales / Tài chính: chọn tab trong Admin.</small>
      </section>
    </div>
    <footer className={styles.card}><b>Hàng đợi tri thức</b> · ứng viên đã khử danh tính chỉ để chủ #8 xem xét thủ công; mẫu DEMO không lẫn với bài học thật · nạp: {String(lessons.receipt.ingested)} · ghi Backbone: {lessons.backbone_writes}</footer>
  </main>;
}
