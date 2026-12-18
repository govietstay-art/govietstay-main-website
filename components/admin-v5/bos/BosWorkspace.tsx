"use client";
import {useMemo, useState} from "react";
import {AS_OF, signals, inquiries, growthManualPilot, rateOk, rateStale, booking, costs, deposits, screenshotReceipt, verifiedReceipt} from "../../../lib/bos/intel/fixtures-ru-pq-s23";
import {runMarketIntelligence} from "../../../lib/bos/intel/market-intelligence";
import {runLeadGeneration, type LeadDecision} from "../../../lib/bos/leads/lead-generation";
import {runGrowthIntelligence} from "../../../lib/bos/growth/growth-intelligence";
import {checkRate, toPublicRateResult, summarizeBookingFinance, requestMutation} from "../../../lib/bos/supplier/supplier-finance";
import {fromBrief, edit, markReady, validateDraft, type MarketingDraft} from "../../../lib/bos/marketing/desk";
import {accept, quoteGate, type SalesRecord} from "../../../lib/bos/sales/queue";
import {buildCareTasks, raiseIssue} from "../../../lib/bos/care/tasks";
import {collect, claudeLessons} from "../../../lib/bos/knowledge/collect";
import type {CareTask} from "../../../lib/bos/contract";
import styles from "./bos.module.css";

const TODAY = "2026-12-18"; // fixture clock (ICT); the fixtures are dated around this day
const TABS = ["Market Intelligence", "Marketing", "Lead Generation", "International Sales", "Customer Care", "Growth", "Supplier & Finance", "Tri thức"] as const;
type Tab = (typeof TABS)[number];
const intel = runMarketIntelligence(signals, AS_OF);
const leads = runLeadGeneration(inquiries, AS_OF);
const growth = runGrowthIntelligence(growthManualPilot, AS_OF);

export default function BosWorkspace({logout}: {logout: () => void}) {
  const [tab, setTab] = useState<Tab>("Market Intelligence");
  const [drafts, setDrafts] = useState<MarketingDraft[]>([]);
  const [rows, setRows] = useState<SalesRecord[]>([]);
  const [tasks, setTasks] = useState<CareTask[]>(() => buildCareTasks(booking));
  const [msg, setMsg] = useState("");
  const [rateKind, setRateKind] = useState<"ok" | "stale">("ok");
  const [receiptKind, setReceiptKind] = useState<"screenshot" | "bank">("screenshot");
  const lessons = useMemo(() => collect(intel.lessons, leads.lessons, growth.lessons, claudeLessons("2026-12-18")), []);
  const gate = quoteGate(checkRate(rateKind === "ok" ? rateOk : rateStale, TODAY));
  const fin = summarizeBookingFinance(booking, costs, deposits, [receiptKind === "screenshot" ? screenshotReceipt : verifiedReceipt]);
  const upd = (id: string, f: (d: MarketingDraft) => MarketingDraft) => setDrafts((r) => r.map((d) => (d.id === id ? f(d) : d)));
  function toSales(d: LeadDecision) {
    const r = accept(rows, d, drafts, TODAY);
    if (r.ok) { setRows([...rows, r.record]); setMsg("Đã chuyển cho Sales: " + r.record.ref); } else setMsg("Không chuyển được: " + r.why);
  }
  return <main className={styles.shell}>
    <header className={styles.top}><strong>GoVietStay / Admin · BOS 2027</strong><button className={styles.btn} onClick={logout}>Đăng xuất</button></header>
    <p className={styles.notice}>Bản thử · dữ liệu giả lập §23 RU Phú Quốc. Không gửi tin, không đăng bài, không đổi booking/thanh toán, không ghi vào hệ thống thật. Dữ liệu chỉ nằm trong bộ nhớ trang này.</p>
    <nav aria-label="Công cụ BOS" className={styles.tabs}>{TABS.map((t) => <button key={t} aria-pressed={tab === t} onClick={() => { setTab(t); setMsg(""); }}>{t}</button>)}</nav>
    <p role="status" aria-live="polite">{msg}</p>

    {tab === "Market Intelligence" && <section>
      <h2>Tín hiệu thị trường → brief</h2>
      <p className={styles.muted}>Tín hiệu nghiên cứu không phải lead. {intel.accepted.length} chấp nhận · {intel.rejected.length} bị loại.</p>
      {intel.marketingHandoff.map((h) => <div key={h.brief.id} className={styles.card}>
        <strong>{h.brief.market} · ưu tiên {h.brief.priority}</strong><div>{h.brief.angle}</div><small className={styles.muted}>{h.brief.limits}</small>
        <div className={styles.row}><button className={styles.btn} disabled={drafts.length > 0} onClick={() => { setDrafts([...drafts, {...fromBrief(h), id: "phu-quoc-ru-sample"}]); setTab("Marketing"); }}>Tạo bản nháp Marketing</button></div></div>)}
      {intel.rejected.map((r) => <div key={r.id} className={styles.card}><span className={styles.bad}>Loại {r.id}</span>: {r.reasons.join(", ")}</div>)}
    </section>}

    {tab === "Marketing" && <section>
      <h2>Marketing · bản nháp</h2><p className={styles.muted}>“Sẵn sàng” chỉ là sẵn sàng để duyệt, chưa phải đã đăng. Mọi chỉnh sửa đưa bản nháp về trạng thái nháp.</p>
      {!drafts.length && <p>Chưa có bản nháp. Tạo từ tab Market Intelligence.</p>}
      {drafts.map((d) => { const errs = validateDraft(d); return <div key={d.id} className={styles.card}>
        <strong>{d.name}</strong> · {d.channel} (dự kiến) · <b className={d.status === "ready" ? styles.ok : ""}>{d.status === "ready" ? "Sẵn sàng để duyệt" : "Nháp"}</b> · Chưa đăng
        <label>Tiêu đề<input value={d.title} onChange={(e) => upd(d.id, (x) => edit(x, {title: e.target.value}))} /></label>
        <label>Nội dung<textarea rows={5} value={d.body} onChange={(e) => upd(d.id, (x) => edit(x, {body: e.target.value}))} /></label>
        <label>Trang đích<input value={d.url} onChange={(e) => upd(d.id, (x) => edit(x, {url: e.target.value}))} /></label>
        {errs.length > 0 && <p className={styles.bad}>Cần sửa: {errs.join(", ")}</p>}
        <button className={styles.btn} onClick={() => { const r = markReady(d); if (r.ok) upd(d.id, () => r.draft); else setMsg("Chưa thể đánh dấu sẵn sàng: " + r.errors.join(", ")); }}>Đánh dấu sẵn sàng</button></div>; })}
    </section>}

    {tab === "Lead Generation" && <section>
      <h2>Khách hỏi → lead đủ điều kiện</h2><p className={styles.muted}>Chỉ khách chủ động hỏi, có nhu cầu cụ thể, có đồng ý, một owner. Lượt xem/thời tiết không phải lead.</p>
      {leads.decisions.map((d, i) => <div key={i} className={styles.card}>{d.ok
        ? <><b className={styles.ok}>Đủ điều kiện</b> {d.lead.ref} · {d.salesHandoff.need} · owner: {d.salesHandoff.owner} · hạn {d.salesHandoff.due}<div className={styles.row}><button className={styles.btn} onClick={() => toSales(d)}>Chuyển cho Sales</button></div></>
        : <><b className={styles.bad}>Loại</b> {d.ref}: {d.reason}</>}</div>)}
    </section>}

    {tab === "International Sales" && <section>
      <h2>Bàn Sales quốc tế</h2><p className={styles.muted}>Một owner, một việc kế tiếp. Chưa gửi cho khách, chưa phải báo giá hay booking.</p>
      <div className={styles.card}><strong>Việc thật làm trong Admin hiện có</strong>
        <p className={styles.muted}>Admin là nơi duy nhất cho khách thật: yêu cầu từ website, lead, báo giá, booking, chăm sóc, thanh toán. Bản BOS này không đọc dữ liệu production và không nhập thông tin đăng nhập production.</p>
        <p><a href="https://www.govietstay.com/admin" target="_blank" rel="noreferrer">Mở Admin hiện có</a> (đăng nhập tại đó, trong mục “Yêu cầu từ website” và “Chăm sóc / Follow-up”). Bàn giao: chép mã yêu cầu và việc kế tiếp từ danh sách mẫu bên dưới vào Admin.</p></div>
      {!rows.length && <p>Chưa có yêu cầu. Chuyển từ Lead Generation (cần bản nháp chiến dịch đã “sẵn sàng”).</p>}
      {rows.map((r) => <div key={r.ref} className={styles.card}><strong>{r.ref}</strong> · {r.need}<br />Owner: {r.owner} · Việc kế: {r.action} · Hạn: {r.due}<br /><small>Trạng thái: chờ xử lý thủ công · chưa gửi · chưa báo giá</small></div>)}
      <div className={styles.card}><label>Kiểm tra giá trước khi soạn báo giá<select value={rateKind} onChange={(e) => setRateKind(e.target.value as "ok" | "stale")}><option value="ok">Bảng giá hợp lệ (mẫu)</option><option value="stale">Bảng giá hết hạn (mẫu)</option></select></label>
        <b className={gate.allowed ? styles.ok : styles.bad}>{gate.allowed ? "Được soạn báo giá nháp" : "Chặn: " + gate.blockers.join(", ")}</b></div>
    </section>}

    {tab === "Customer Care" && <section>
      <h2>Chăm sóc khách</h2><p className={styles.muted}>Việc theo booking đã được Điều hành xác nhận ({booking.bookingRef}). Không có hồ sơ riêng.</p>
      {tasks.map((t) => <CareCard key={t.stage} t={t} onIssue={(issue, owner, due) => { const n = raiseIssue(t, issue, owner, due); if (!n) { setMsg("Cần mô tả, owner và ngày hạn hợp lệ."); return; } setMsg(""); setTasks((r) => r.map((x) => (x.stage === t.stage ? n : x))); }} />)}
    </section>}

    {tab === "Growth" && <section>
      <h2>Phễu tăng trưởng (nhập tay thử nghiệm)</h2>
      <table><thead><tr><th>Bước</th><th>Số</th><th>Mẫu số</th><th>Độ mới</th></tr></thead><tbody>{growth.stages.map((s) => <tr key={s.stage}><td>{s.stage}</td><td>{s.valueState === "unknown" ? "Chưa biết" : s.n}</td><td>{s.denominator ?? "—"}</td><td>{s.freshness}</td></tr>)}</tbody></table>
      {growth.conversions.map((c, i) => <p key={i}>{c.from}→{c.to}: {c.state === "known" && c.rate !== null ? (c.rate * 100).toFixed(0) + "% (" + c.numerator + "/" + c.denominator + ")" : "chưa biết" + (c.reason ? " · " + c.reason : "")}</p>)}
    </section>}

    {tab === "Supplier & Finance" && <section>
      <h2>Nhà cung cấp & tài chính (chỉ kiểm tra)</h2><p className={styles.muted}>Số tiền, giá vốn không hiển thị. Không ghi thanh toán hay sổ kế toán.</p>
      <div className={styles.card}><b>Kiểm tra giá ({rateKind === "ok" ? "hợp lệ" : "hết hạn"}):</b> <span className={toPublicRateResult(checkRate(rateKind === "ok" ? rateOk : rateStale, TODAY)).ok ? styles.ok : styles.bad}>{toPublicRateResult(checkRate(rateKind === "ok" ? rateOk : rateStale, TODAY)).ok ? "Đạt" : "Không đạt: " + toPublicRateResult(checkRate(rateKind === "ok" ? rateOk : rateStale, TODAY)).failures.join(", ")}</span></div>
      <div className={styles.card}><label>Chứng từ<select value={receiptKind} onChange={(e) => setReceiptKind(e.target.value as "screenshot" | "bank")}><option value="screenshot">Ảnh chụp màn hình</option><option value="bank">Dòng sao kê ngân hàng đã xác minh</option></select></label>
        Biên lai đã xác minh: <b>{fin.verifiedReceipts.length}</b> · đặt cọc: {fin.public.depositState}</div>
      <div className={styles.card}><button className={styles.btn} onClick={() => setMsg("Từ chối: " + requestMutation("mark_paid").code)}>Thử ghi “đã thanh toán”</button> (luôn bị chặn)</div>
    </section>}

    {tab === "Tri thức" && <section>
      <h2>Ứng viên tri thức (DEMO, chưa nạp)</h2>
      <p className={styles.notice}>Chỉ dữ liệu giả lập, không được nạp như bài học kinh doanh thật. Chưa có cổng tiếp nhận được cấp quyền: chỉ xuất ứng viên để bàn giao thủ công cho chủ #8. Chưa nạp, chưa xuất bản.</p>
      <p>Chia sẻ được: {lessons.shared.length} · hạn chế nội bộ: {lessons.internalRestricted.length} · bị chặn: {lessons.blocked.length} · trùng đã bỏ: {lessons.duplicatesDropped.length} · nạp: {String(lessons.receipt.ingested)}</p>
      <pre>{JSON.stringify(lessons.shared.map((e) => ({...e.candidate, demoOnly: true})), null, 1)}</pre>
    </section>}
  </main>;
}

function CareCard({t, onIssue}: {t: CareTask; onIssue: (issue: string, owner: string, due: string) => void}) {
  const [issue, setIssue] = useState(""), [owner, setOwner] = useState(t.ownerRole), [due, setDue] = useState(t.due);
  return <div className={styles.card}><strong>{t.stage}</strong> · hạn {t.due} · {t.ownerRole}
    <ul>{t.checklist.map((c) => <li key={c}>{c}</li>)}</ul>
    {t.unresolved && <p className={styles.bad}>Chưa giải quyết: {t.unresolved}</p>}
    <label>Vấn đề chưa giải quyết<input value={issue} onChange={(e) => setIssue(e.target.value)} /></label>
    <label>Owner<input value={owner} onChange={(e) => setOwner(e.target.value)} /></label>
    <label>Hạn (YYYY-MM-DD)<input value={due} onChange={(e) => setDue(e.target.value)} /></label>
    <button className={styles.btn} onClick={() => onIssue(issue, owner, due)}>Ghi nhận</button></div>;
}
