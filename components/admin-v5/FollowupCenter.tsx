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
  ["upcoming", "Sắp tới"], ["drafts", "Bản nháp"], ["sent", "Đã gửi"],
  ["overdue", "Quá hạn"], ["failed", "Lỗi thông báo"], ["changes", "Booking thay đổi"],
] as const;

const STATUS: Record<string, [string, string]> = {
  needs_draft: ["Đang soạn", "gvf-b-gray"], draft: ["Bản nháp", "gvf-b-blue"], sent: ["Đã gửi", "gvf-b-green"],
  snoozed: ["Đang hoãn", "gvf-b-gray"], not_required: ["Không cần", "gvf-b-gray"], obsolete: ["Đã hủy nhắc", "gvf-b-red"],
};
const STAGE: Record<string, string> = { d_minus_5: "Nhắc 5 ngày", d_minus_2: "Xác nhận giờ đón (2 ngày)", d_minus_1: "Nhắc cuối (1 ngày)", d_plus_1: "Cảm ơn (sau 1 ngày)", d_plus_3: "Xin đánh giá (sau 3 ngày)" };
const LANG: Record<string, string> = { en: "English", ru: "Русский", it: "Italiano", "zh-TW": "繁體中文", ko: "한국어", ja: "日本語", de: "Deutsch", vi: "Tiếng Việt" };
const OBSOLETE: Record<string, string> = { booking_not_confirmed: "Booking không còn ở trạng thái xác nhận.", service_date_changed: "Ngày dịch vụ đã đổi." };

// Friendly Vietnamese text for the review codes produced by the draft builder.
function reasonText(code: string): string {
  if (code.startsWith("unsupported_language:")) return `Ngôn ngữ "${code.split(":")[1]}" chưa hỗ trợ. Hãy tự soạn tin.`;
  const map: Record<string, string> = {
    missing_pickup_time: "Chưa có giờ đón. Tin đã ghi “chưa xác nhận”.",
    missing_hotel: "Chưa có khách sạn. Tin đã nhờ khách cho biết.",
    incomplete_itinerary: "Chưa có lịch trình gửi khách. Xem khung tham khảo bên dưới và tự thêm nếu cần.",
    saved_notes_check_special_requests: "Booking có ghi chú. Hãy kiểm tra yêu cầu đặc biệt của khách.",
    language_unknown: "Không rõ ngôn ngữ của khách. Hãy tự soạn tin.",
    stage_not_supported: "Mốc nhắc này chưa có mẫu tin. Hãy tự soạn tin.",
    language_from_phone_country_only: "Ngôn ngữ chỉ đoán theo mã vùng điện thoại. Hãy xác nhận lại.",
    chinese_variant_unclear: "Chưa rõ tiếng Trung phồn thể hay giản thể.",
    chinese_variant_unclear_mainland_contact: "Khách có thể ở Trung Quốc đại lục. Kiểm tra phồn thể/giản thể.",
    chinese_variant_not_specified_assumed_traditional: "Booking chỉ ghi “Chinese”, hệ thống soạn bằng phồn thể.",
  };
  return map[code] ?? code;
}

function daysLeft(date: string) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
  return Math.round((Date.parse(date) - Date.parse(today)) / 86400000);
}
function dayChip(date: string): [string, string] {
  const d = daysLeft(date);
  if (d < 0) return [`Quá ${-d} ngày`, "gvf-b-red"];
  if (d === 0) return ["Hôm nay", "gvf-b-red"];
  return [`Còn ${d} ngày`, d <= 2 ? "gvf-b-amber" : "gvf-b-blue"];
}
function fmtDate(date: string) {
  return new Intl.DateTimeFormat("vi-VN", { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

const CSS = `
.gvf{width:100%;box-sizing:border-box;min-width:0;max-width:900px;margin:0 auto;padding:16px 14px 60px;font-size:15px;color:#172033}
.gvf h1{font-size:24px;margin:0 0 4px}.gvf .sub{color:#5b6b82;margin:0 0 14px;font-size:14px}
.gvf-tabs{max-width:100%;display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:10px}
.gvf-tab{border:0;border-radius:999px;padding:8px 14px;font-weight:700;font-size:13px;white-space:nowrap;cursor:pointer;background:#e9eff7;color:#19375d}
.gvf-tab.on{background:#1657a6;color:#fff}
.gvf-toast{position:sticky;top:8px;z-index:5;margin:8px 0;padding:10px 14px;border-radius:10px;background:#e8f5ec;color:#17612f;font-weight:700;font-size:14px;box-shadow:0 4px 14px rgba(0,0,0,.08)}
.gvf-toast.err{background:#fff0f0;color:#8b1f1f}
.gvf-empty{text-align:center;color:#5b6b82;padding:36px 12px;border:2px dashed #d8e0eb;border-radius:14px}
.gvf-card{background:#fff;border:1px solid #dbe3ee;border-radius:14px;margin:10px 0;overflow:hidden;box-shadow:0 1px 3px rgba(20,40,70,.05)}
.gvf-card.open{border-color:#1657a6;box-shadow:0 4px 16px rgba(22,87,166,.12)}
.gvf-head{display:flex;gap:10px;align-items:center;justify-content:space-between;width:100%;text-align:left;border:0;background:none;padding:14px;cursor:pointer;font:inherit;color:inherit}
.gvf-name{font-weight:800;font-size:16px}.gvf-meta{color:#5b6b82;font-size:13px;margin-top:2px}
.gvf-chips{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.gvf-b{display:inline-block;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:800;white-space:nowrap}
.gvf-b-blue{background:#e3effd;color:#1657a6}.gvf-b-green{background:#e0f4e6;color:#17612f}.gvf-b-amber{background:#fff1d6;color:#8a5a00}
.gvf-b-red{background:#ffe3e3;color:#a02020}.gvf-b-gray{background:#eceff3;color:#4b5a6e}
.gvf-body{padding:0 14px 16px;border-top:1px solid #edf1f6}
.gvf-to{display:flex;gap:10px;align-items:center;background:#f4f8fd;border-radius:10px;padding:10px 12px;margin:12px 0;flex-wrap:wrap}
.gvf-to b{font-size:15px}.gvf-to .num{font-family:ui-monospace,monospace;font-size:14px;color:#19375d}
.gvf-warn{background:#fff8e6;border:1px solid #f1d795;border-radius:10px;padding:10px 12px;margin:10px 0;font-size:13.5px;color:#6b4a00}
.gvf-warn ul{margin:4px 0 0 18px;padding:0;list-style:disc}
.gvf-warn.red{background:#fff0f0;border-color:#f0b8b8;color:#8b1f1f}
.gvf-steps{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;font-size:13px;color:#5b6b82}
.gvf-steps span{background:#f0f3f8;border-radius:999px;padding:4px 10px}.gvf-steps span.cur{background:#1657a6;color:#fff;font-weight:700}
.gvf textarea{width:100%;min-height:230px;box-sizing:border-box;border:1px solid #cbd6e4;border-radius:10px;padding:12px;font:inherit;line-height:1.5;resize:vertical}
.gvf-wa{display:block;text-align:center;background:#1fa855;color:#fff;font-weight:800;font-size:17px;border-radius:12px;padding:15px 18px;margin:12px 0 8px;text-decoration:none}
.gvf-wa.off{background:#c9d2de;color:#5b6b82;pointer-events:none}
.gvf-done{display:block;width:100%;border:0;border-radius:12px;padding:14px;font-weight:800;font-size:16px;cursor:pointer;background:#e9eff7;color:#19375d;margin:6px 0}
.gvf-done.hot{background:#1657a6;color:#fff;box-shadow:0 0 0 4px rgba(22,87,166,.18)}
.gvf-done:disabled{opacity:.5;cursor:not-allowed}
.gvf-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.gvf-sm{border:0;border-radius:9px;padding:9px 12px;font-weight:700;font-size:13px;cursor:pointer;background:#e9eff7;color:#19375d;text-decoration:none;display:inline-block}
.gvf-link{border:0;background:none;color:#5b6b82;text-decoration:underline;cursor:pointer;font-size:13px;padding:8px 4px}
.gvf-ref{border:1px solid #bfdbfe;background:#eff6ff;border-radius:10px;padding:10px 12px;margin:12px 0;white-space:pre-wrap;font-size:13.5px}
.gvf-ref h4{margin:0 0 6px;font-size:13px;color:#1657a6}.gvf-ref div+div{margin-top:8px}
.gvf details{margin-top:10px;font-size:13px;color:#4b5a6e}
@media(max-width:560px){.gvf-head{flex-direction:column;align-items:flex-start}.gvf-chips{justify-content:flex-start}}
`;

export default function FollowupCenter() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [view, setView] = useState<(typeof VIEWS)[number][0]>("upcoming");
  const [rows, setRows] = useState<Row[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [history, setHistory] = useState<Log[]>([]);
  const [text, setText] = useState("");
  const [toast, setToast] = useState<{ t: string; err?: boolean } | null>(null);
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const [login, setLogin] = useState({ email: "", password: "" });
  const say = (t: string, err = false) => setToast({ t, err });

  const load = useCallback(async () => {
    const { error } = await supabase.rpc("followup_unsnooze_due");
    if (error) { setToast({ t: error.message === "not authorized" ? "Chỉ owner/admin/desk được xem mục này." : error.message, err: true }); return; }
    const { data, error: e2 } = await supabase.rpc("followup_list", { p_view: view });
    if (e2) { setToast({ t: e2.message, err: true }); return; }
    const list = (data ?? []) as Row[];
    setRows(list);
    // Generate drafts for freshly scanned reminders (deterministic, from saved booking data only).
    for (const r of list.filter((x) => x.status === "needs_draft")) {
      const d = buildDraft(r.snapshot, r.stage);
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
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  async function act(fn: string, args: Record<string, unknown>, ok: string) {
    const { error } = await supabase.rpc(fn, args);
    if (error) say(error.message, true); else say(ok);
    await load();
  }
  async function toggle(r: Row) {
    if (open === r.id) { setOpen(null); return; }
    setOpen(r.id); setText(r.edited_message ?? r.draft_message ?? "");
    const { data } = await supabase.rpc("followup_history", { p_id: r.id });
    setHistory((data ?? []) as Log[]);
  }
  async function regenerate(r: Row) {
    const current = r.edited_message ?? r.draft_message ?? "";
    if (text !== current && !window.confirm("Bản sửa chưa lưu sẽ mất. Tạo lại từ dữ liệu booking hiện tại?")) return;
    const d = buildDraft(r.snapshot, r.stage);
    await act("followup_save_draft", { p_id: r.id, p_message: d.message ?? "", p_language: d.language ?? "", p_language_source: d.languageSource, p_needs_review: d.needsReview, p_reasons: d.reasons }, "Đã tạo lại bản nháp từ dữ liệu booking.");
    setOpen(null);
  }

  if (authed === null) return <main className="gvf"><style>{CSS}</style><p>Đang tải…</p></main>;
  if (!authed) return (
    <main className="gvf"><style>{CSS}</style><h1>Follow-up Center</h1><p className="sub">Đăng nhập tài khoản quản trị GoVietStay.</p>
      <form onSubmit={async (e) => { e.preventDefault(); const { error } = await supabase.auth.signInWithPassword(login); if (error) say(error.message, true); }} style={{ display: "grid", gap: 10, maxWidth: 360 }}>
        <input className="gva-input" type="email" placeholder="Email" value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} required />
        <input className="gva-input" type="password" placeholder="Mật khẩu" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} required />
        <button className="gva-btn" type="submit">Đăng nhập</button>
        {toast && <div className="gvf-toast err">{toast.t}</div>}
      </form></main>
  );

  return (
    <main className="gvf">
      <style>{CSS}</style>
      <h1>Follow-up Center</h1>
      <p className="sub">Nhắc khách trước ngày đi tour. Hệ thống chỉ soạn nháp: anh xem lại, mở WhatsApp, tự bấm gửi rồi xác nhận “Đã gửi”.</p>
      <nav className="gvf-tabs" aria-label="Danh mục">
        {VIEWS.map(([k, label]) => <button key={k} className={`gvf-tab ${view === k ? "on" : ""}`} onClick={() => { setView(k); setOpen(null); }}>{label}</button>)}
      </nav>
      {toast && <div className={`gvf-toast ${toast.err ? "err" : ""}`} role="status">{toast.t}</div>}
      {rows.length === 0 && <div className="gvf-empty">Không có mục nào ở danh mục này.</div>}
      {rows.map((r) => {
        const isOpen = open === r.id;
        const [stLabel, stCls] = STATUS[r.status] ?? [r.status, "gvf-b-gray"];
        const [dLabel, dCls] = dayChip(r.service_date);
        const final = (isOpen ? text : r.edited_message ?? r.draft_message ?? "").trim();
        const link = final ? whatsappLink(r.snapshot, final) : null;
        const number = (r.snapshot.customer_whatsapp || r.snapshot.customer_phone || "").trim();
        const editable = ["draft", "snoozed"].includes(r.status);
        const hot = !!opened[r.id];
        return (
          <article key={r.id} className={`gvf-card ${isOpen ? "open" : ""}`}>
            <button className="gvf-head" onClick={() => toggle(r)} aria-expanded={isOpen}>
              <div>
                <div className="gvf-name">{r.snapshot.customer_name ?? "Khách"}</div>
                <div className="gvf-meta">{r.snapshot.booking_code ?? r.booking_id.slice(0, 8)} · {fmtDate(r.service_date)}{r.snapshot.tour_name ? ` · ${r.snapshot.tour_name}` : ""}</div>
              </div>
              <div className="gvf-chips">
                <span className="gvf-b gvf-b-gray">{STAGE[r.stage] ?? r.stage}</span>
                <span className={`gvf-b ${dCls}`}>{dLabel}</span>
                {r.language && <span className="gvf-b gvf-b-gray">{LANG[r.language] ?? r.language}</span>}
                {r.needs_manual_review && r.status !== "sent" && <span className="gvf-b gvf-b-amber">Cần xem lại</span>}
                {r.booking_changed && <span className="gvf-b gvf-b-red">Booking đã đổi</span>}
                <span className={`gvf-b ${stCls}`}>{stLabel}</span>
              </div>
            </button>
            {isOpen && (
              <div className="gvf-body">
                {r.status === "obsolete" && <div className="gvf-warn red">Đã hủy nhắc: {OBSOLETE[r.obsolete_reason ?? ""] ?? r.obsolete_reason}</div>}
                {r.booking_changed && <div className="gvf-warn red"><b>Booking đã thay đổi sau khi soạn bản nháp.</b> Bản nháp cũ được giữ nguyên. Bấm “Tạo lại” để cập nhật theo dữ liệu mới.</div>}
                {r.needs_manual_review && r.review_reasons.length > 0 && (
                  <div className="gvf-warn"><b>Xem lại trước khi gửi:</b><ul>{r.review_reasons.map((c) => <li key={c}>{reasonText(c)}</li>)}</ul></div>
                )}
                <div className="gvf-to">
                  <span>Gửi tới:</span><b>{r.snapshot.customer_name ?? "Khách"}</b>
                  <span className="num">{number || "chưa có số điện thoại"}</span>
                </div>
                {editable && (
                  <div className="gvf-steps"><span className={!hot ? "cur" : ""}>① Xem lại tin</span><span className={!hot ? "" : "cur"}>② Mở WhatsApp và bấm gửi</span><span>③ Quay lại bấm “Đã gửi”</span></div>
                )}
                <textarea value={text} onChange={(e) => setText(e.target.value)} disabled={!editable} aria-label="Nội dung tin nhắn" />
                {editable && (
                  <>
                    {link
                      ? <a className="gvf-wa" href={link} target="_blank" rel="noopener noreferrer" onClick={() => setOpened({ ...opened, [r.id]: true })}>Mở WhatsApp và gửi cho khách</a>
                      : <><span className="gvf-wa off">Mở WhatsApp</span><div className="gvf-warn red">{final ? "Booking này chưa có số WhatsApp/điện thoại kèm mã quốc gia (+84, +7…). Hãy Copy tin và gửi bằng kênh khác." : "Chưa có nội dung tin. Hãy soạn tin trước."}</div></>}
                    {r.status === "draft" && (
                      <button className={`gvf-done ${hot ? "hot" : ""}`} disabled={!final} onClick={() => { if (window.confirm("Anh xác nhận ĐÃ gửi tin này cho khách?")) void act("followup_mark_sent", { p_id: r.id }, "Đã ghi nhận gửi."); }}>
                        {hot ? "Đã gửi xong trong WhatsApp" : "Đã gửi cho khách"}
                      </button>
                    )}
                    <div className="gvf-row">
                      <button className="gvf-sm" onClick={() => navigator.clipboard.writeText(final).then(() => say("Đã copy tin nhắn."))}>Copy</button>
                      <button className="gvf-sm" onClick={() => act("followup_edit", { p_id: r.id, p_message: text }, "Đã lưu chỉnh sửa.")}>Lưu chỉnh sửa</button>
                      <button className="gvf-sm" onClick={() => regenerate(r)}>Tạo lại</button>
                      <a className="gvf-sm" href={`/admin/operations?q=${encodeURIComponent(r.snapshot.booking_code ?? "")}`} target="_blank" rel="noopener noreferrer">Xem booking</a>
                    </div>
                    <div className="gvf-row">
                      <button className="gvf-link" onClick={() => act("followup_snooze", { p_id: r.id, p_until: new Date(Date.now() + 86400000).toISOString() }, "Đã hoãn 24 giờ.")}>Hoãn 24 giờ</button>
                      <button className="gvf-link" onClick={() => { const why = window.prompt("Lý do không cần nhắc?") ?? ""; if (why) void act("followup_not_required", { p_id: r.id, p_reason: why }, "Đã đánh dấu không cần nhắc."); }}>Không cần nhắc</button>
                    </div>
                  </>
                )}
                {(r.snapshot.internal_itinerary_vi || r.snapshot.booking_notes || r.snapshot.customer_notes) && (
                  <section className="gvf-ref" aria-label="Tham khảo nội bộ">
                    <h4>Tham khảo nội bộ (chỉ để xem, không tự đưa vào tin gửi khách)</h4>
                    {r.snapshot.internal_itinerary_vi && <div><b>Lịch trình nội bộ</b><div>{r.snapshot.internal_itinerary_vi}</div></div>}
                    {r.snapshot.booking_notes && <div><b>Ghi chú booking</b><div>{r.snapshot.booking_notes}</div></div>}
                    {r.snapshot.customer_notes && <div><b>Ghi chú khách</b><div>{r.snapshot.customer_notes}</div></div>}
                  </section>
                )}
                <details><summary>Lịch sử thao tác</summary><ul>{history.map((h) => <li key={h.id}>{new Date(h.created_at).toLocaleString("vi-VN")} · {h.action}</li>)}</ul></details>
              </div>
            )}
          </article>
        );
      })}
    </main>
  );
}
