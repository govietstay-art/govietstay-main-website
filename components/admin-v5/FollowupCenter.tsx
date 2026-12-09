"use client";
// Booking Follow-up Center. Drafts guest reminders; the admin sends them manually.
// Nothing here ever sends a message to a guest.

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./admin-v5.css";
import { buildDraft, whatsappLink, type Snapshot } from "../../lib/followup/message";

const supabase = createClient("https://vscffgnxaexestnayvae.supabase.co", "sb_publishable_BI1rIhiGB5cEUyJbnKGI5w_kCMI--oV", {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});

type Row = {
  id: string; booking_id: string; service_date: string; stage: string; status: string; language: string | null;
  language_source: string | null; needs_manual_review: boolean; review_reasons: string[]; draft_message: string | null;
  edited_message: string | null; snapshot: Snapshot; booking_changed: boolean; snooze_until: string | null;
  sent_at: string | null; obsolete_reason: string | null; notify_status: string; last_error: string | null;
};
type Log = { id: number; action: string; created_at: string; detail: Record<string, unknown> };

const VIEWS = [
  ["upcoming", "Upcoming Reminders"], ["drafts", "Draft Messages"], ["sent", "Sent Reminders"],
  ["overdue", "Overdue Reminders"], ["failed", "Failed Notifications"], ["changes", "Booking Changes"],
] as const;

function daysLeft(date: string) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
  return Math.round((Date.parse(date) - Date.parse(today)) / 86400000);
}

export default function FollowupCenter() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [view, setView] = useState<(typeof VIEWS)[number][0]>("upcoming");
  const [rows, setRows] = useState<Row[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [history, setHistory] = useState<Log[]>([]);
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [login, setLogin] = useState({ email: "", password: "" });

  const load = useCallback(async () => {
    const { error } = await supabase.rpc("followup_unsnooze_due");
    if (error) { setMsg(error.message === "not authorized" ? "Chỉ owner/admin/desk được xem mục này." : error.message); return; }
    const { data, error: e2 } = await supabase.rpc("followup_list", { p_view: view });
    if (e2) { setMsg(e2.message); return; }
    const list = (data ?? []) as Row[];
    setRows(list); setMsg("");
    // Generate drafts for freshly scanned reminders (deterministic, from saved booking data only).
    for (const r of list.filter((x) => x.status === "needs_draft")) {
      const d = buildDraft(r.snapshot);
      await supabase.rpc("followup_save_draft", {
        p_id: r.id, p_message: d.message ?? "", p_language: d.language ?? "", p_language_source: d.languageSource,
        p_needs_review: d.needsReview, p_reasons: d.reasons,
      });
    }
    if (list.some((x) => x.status === "needs_draft")) {
      const again = await supabase.rpc("followup_list", { p_view: view });
      setRows((again.data ?? []) as Row[]);
    }
  }, [view]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setAuthed(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setAuthed(!!s));
    return () => sub.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!authed) return;
    const t = setTimeout(() => void load(), 0);
    return () => clearTimeout(t);
  }, [authed, load]);

  async function act(fn: string, args: Record<string, unknown>, ok: string) {
    const { error } = await supabase.rpc(fn, args);
    setMsg(error ? error.message : ok);
    await load();
  }
  async function openRow(r: Row) {
    setOpen(r.id); setText(r.edited_message ?? r.draft_message ?? "");
    const { data } = await supabase.rpc("followup_history", { p_id: r.id });
    setHistory((data ?? []) as Log[]);
  }
  async function regenerate(r: Row) {
    const d = buildDraft(r.snapshot);
    await act("followup_save_draft", { p_id: r.id, p_message: d.message ?? "", p_language: d.language ?? "", p_language_source: d.languageSource, p_needs_review: d.needsReview, p_reasons: d.reasons }, "Đã tạo lại bản nháp từ dữ liệu booking hiện tại.");
  }

  if (authed === null) return <main className="gva-wrap"><p>Đang tải…</p></main>;
  if (!authed) return (
    <main className="gva-wrap"><h1>Booking Follow-up Center</h1>
      <form onSubmit={async (e) => { e.preventDefault(); const { error } = await supabase.auth.signInWithPassword(login); if (error) setMsg(error.message); }}>
        <input className="gva-input" type="email" placeholder="Email" value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} required />
        <input className="gva-input" type="password" placeholder="Mật khẩu" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} required />
        <button className="gva-btn" type="submit">Đăng nhập</button>{msg && <div className="gva-msg err">{msg}</div>}
      </form></main>
  );

  const current = rows.find((r) => r.id === open);
  const final = text || current?.draft_message || "";
  return (
    <main className="gva-wrap">
      <h1>Booking Follow-up Center</h1>
      <p>Bản nháp nhắc khách. Hệ thống <b>không tự gửi</b>: anh bấm “Mở WhatsApp”, tự gửi, rồi bấm “Đã gửi”.</p>
      <nav style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {VIEWS.map(([k, label]) => <button key={k} className={`gva-btn ${view === k ? "" : "secondary"}`} onClick={() => { setView(k); setOpen(null); }}>{label}</button>)}
      </nav>
      {msg && <div className="gva-msg">{msg}</div>}
      {rows.length === 0 && <p>Không có mục nào.</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {rows.map((r) => (
          <li key={r.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10, margin: "8px 0" }}>
            <button className="gva-btn secondary" onClick={() => openRow(r)}>
              {r.snapshot.booking_code ?? r.booking_id.slice(0, 8)} · {r.snapshot.customer_name ?? "?"} · {r.service_date} (còn {daysLeft(r.service_date)} ngày) · {r.language ?? "ngôn ngữ?"} · <b>{r.status}</b>
            </button>
            {r.needs_manual_review && <div className="gva-msg err">Cần xem lại: {r.review_reasons.join(", ")}</div>}
            {r.booking_changed && <div className="gva-msg err">Booking đã thay đổi sau khi tạo bản nháp. Bản nháp cũ được giữ nguyên; bấm “Tạo lại”.</div>}
            {r.status === "obsolete" && <div className="gva-msg">Đã hủy nhắc: {r.obsolete_reason}</div>}
            {open === r.id && (
              <div>
                {(r.snapshot.internal_itinerary_vi || r.snapshot.booking_notes || r.snapshot.customer_notes) && (
                  <section aria-label="Tham khảo nội bộ" style={{ border: "1px solid #bfdbfe", background: "#eff6ff", borderRadius: 8, padding: 10, margin: "8px 0", whiteSpace: "pre-wrap" }}>
                    <b>Tham khảo nội bộ (chỉ để xem, KHÔNG tự đưa vào tin gửi khách)</b>
                    {r.snapshot.internal_itinerary_vi && <div><b>Lịch trình nội bộ (tiếng Việt)</b><div>{r.snapshot.internal_itinerary_vi}</div></div>}
                    {r.snapshot.booking_notes && <div><b>Ghi chú booking</b><div>{r.snapshot.booking_notes}</div></div>}
                    {r.snapshot.customer_notes && <div><b>Ghi chú khách</b><div>{r.snapshot.customer_notes}</div></div>}
                  </section>
                )}
                <textarea className="gva-input" rows={12} value={text} onChange={(e) => setText(e.target.value)} disabled={!["draft", "snoozed"].includes(r.status)} />
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <button className="gva-btn secondary" onClick={() => navigator.clipboard.writeText(final).then(() => setMsg("Đã copy."))}>Copy</button>
                  {(() => { const link = whatsappLink(r.snapshot, final); return link
                    ? <a className="gva-btn" href={link} target="_blank" rel="noopener noreferrer">Mở WhatsApp</a>
                    : <span className="gva-msg err">Không có số WhatsApp có mã quốc gia xác thực: copy tin và gửi thủ công.</span>; })()}
                  <button className="gva-btn secondary" onClick={() => act("followup_edit", { p_id: r.id, p_message: text }, "Đã lưu chỉnh sửa.")}>Lưu chỉnh sửa</button>
                  <button className="gva-btn secondary" onClick={() => regenerate(r)}>Tạo lại</button>
                  <a className="gva-btn secondary" href={`/admin/operations?q=${encodeURIComponent(r.snapshot.booking_code ?? "")}`} target="_blank" rel="noopener noreferrer">Xem booking</a>
                  <button className="gva-btn secondary" onClick={() => act("followup_snooze", { p_id: r.id, p_until: new Date(Date.now() + 86400000).toISOString() }, "Hoãn 24 giờ.")}>Snooze 24h</button>
                  <button className="gva-btn secondary" onClick={() => { const why = window.prompt("Lý do không cần nhắc?") ?? ""; if (why) void act("followup_not_required", { p_id: r.id, p_reason: why }, "Đã đánh dấu không cần."); }}>Không cần</button>
                  {r.status === "draft" && <button className="gva-btn" onClick={() => { if (window.confirm("Anh xác nhận ĐÃ gửi tin này cho khách?")) void act("followup_mark_sent", { p_id: r.id }, "Đã ghi nhận gửi."); }}>Đã gửi</button>}
                </div>
                <details><summary>Lịch sử</summary><ul>{history.map((h) => <li key={h.id}>{new Date(h.created_at).toLocaleString("vi-VN")} · {h.action}</li>)}</ul></details>
              </div>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
