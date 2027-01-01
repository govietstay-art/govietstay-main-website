"use client";
import { useCallback, useEffect, useState } from "react";
import { approve, checklist, completeness, reject, returnForFix, REVIEW_KEYS, todayIct, waitingHours } from "../../../../lib/stay-alliance/logic";
import { clearAll, listFor, save } from "../../../../lib/stay-alliance/repo";
import type { Submission } from "../../../../lib/stay-alliance/types";
import { ACTORS, DemoBar, StatusBadge, Summary, typeLabel, useDemoActor } from "../shared";
import s from "../portal.module.css";

const tenantName = (id: string) => Object.values(ACTORS).find(a => a.actor.kind === "partner" && a.actor.tenantId === id)?.label ?? id;
const ORDER: Record<string, number> = { submitted: 0, returned: 1, draft: 2, approved: 3, rejected: 4 };

export default function AdminClient() {
  const { id: actorId, actor, choose } = useDemoActor("admin");
  const [items, setItems] = useState<Submission[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const today = todayIct();

  const reload = useCallback(() => listFor(actor).then(x => { setItems(x); setErr(""); }, e => setErr(e instanceof Error ? e.message : String(e))), [actor]);
  useEffect(() => {
    let alive = true;
    listFor(actor).then(x => { if (alive) { setItems(x); setErr(""); } }, e => { if (alive) setErr(e instanceof Error ? e.message : String(e)); });
    return () => { alive = false; };
  }, [actor]);

  if (actor.kind !== "admin") {
    return <div data-stay-portal="" className={s.wrap} lang="vi"><DemoBar id={actorId} onChoose={choose} />
      <div className={s.head}><h1>Trang này chỉ dành cho GoVietStay</h1>
        <p>Vai hiện tại thấy {items.length} hồ sơ (chỉ của chính mình). <a href="/hotel-alliance/portal">Về cổng đối tác →</a></p></div></div>;
  }

  const sorted = [...items].sort((a, b) => (ORDER[a.status] - ORDER[b.status]) || (completeness(b, today) - completeness(a, today)) || (a.submittedAt ?? "").localeCompare(b.submittedAt ?? ""));
  const open = items.find(x => x.id === openId) ?? null;
  const waiting = items.filter(x => x.status === "submitted").length;

  return (
    <div data-stay-portal="" className={s.wrap} lang="vi">
      <DemoBar id={actorId} onChoose={choose} />
      <div className={s.head}><h1>Duyệt hồ sơ Stay Alliance</h1><p>{waiting} hồ sơ chờ duyệt. Mỗi hồ sơ là một lần gửi gộp; trả lại từng mục thiếu, duyệt thì lưu thành bản có số phiên bản.</p></div>
      <main className={s.main}>
        {err && <div className={s.notice} role="alert">{err}</div>}
        {open ? <Review sub={open} today={today} onBack={() => setOpenId(null)} onDone={x => { setItems(v => v.map(i => i.id === x.id ? x : i)); }} act={async next => { await save(actor, next); }} actor={actor} />
          : <>
            <div className={s.list}>
              {sorted.length === 0 && <div className={s.card}>Chưa có hồ sơ nào. Chuyển sang vai Đối tác giả A hoặc B để tạo thử.</div>}
              {sorted.map(x => { const h = waitingHours(x); return (
                <button key={x.id} className={s.item} onClick={() => setOpenId(x.id)} data-testid="queue-item">
                  <span><b>{x.listing.name || "Chưa đặt tên"}</b> · {tenantName(x.tenantId)}<br />
                    <small>{typeLabel(x.listing.type)} · {x.listing.city || "—"} · đủ {completeness(x, today)}%{x.status === "submitted" ? ` · chờ ${h} giờ${h >= 24 ? " ⚠ quá 24 giờ" : ""}` : ""}{x.approved ? ` · đang dùng v${x.approved.version}` : ""}</small></span>
                  <StatusBadge status={x.status} />
                </button>); })}
            </div>
            <div className={s.card}><b>Dọn dữ liệu thử</b><p className={s.hint}>Xóa toàn bộ hồ sơ giả trên trình duyệt này.</p>
              <button className={`${s.btn} ${s.danger}`} onClick={async () => { if (window.confirm("Xóa toàn bộ dữ liệu thử trên máy này?")) { await clearAll(); await reload(); } }}>Xóa dữ liệu thử</button></div>
          </>}
      </main>
    </div>
  );
}

function Review({ sub, today, onBack, onDone, act, actor }: { sub: Submission; today: string; onBack: () => void; onDone: (x: Submission) => void; act: (x: Submission) => Promise<void>; actor: Parameters<typeof approve>[0] }) {
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [showApproved, setShowApproved] = useState(false);
  const run = async (fn: () => Submission, ok: string) => {
    setErr(""); setMsg("");
    try { const next = fn(); await act(next); onDone(next); setMsg(ok); setPicked({}); setNotes({}); } catch (e) { setErr(e instanceof Error ? e.message : String(e)); }
  };
  const chosen = Object.fromEntries(Object.entries(notes).filter(([k]) => picked[k]));
  const checks = checklist(sub, today);
  return (
    <>
      <div className={s.row}><button className={`${s.btn} ${s.ghost}`} onClick={onBack}>← Hàng chờ</button><StatusBadge status={sub.status} /></div>
      <div className={s.card}>
        <h2 className={s.h}>{sub.listing.name || "Chưa đặt tên"}</h2>
        <p className={s.hint}>{tenantName(sub.tenantId)} · gửi lúc {sub.submittedAt ? new Date(sub.submittedAt).toLocaleString("vi-VN") : "—"} · sửa {sub.revision} lần · đủ {completeness(sub, today)}%</p>
        <ul className={s.checklist}>{checks.map(c => <li key={c.key} className={c.ok ? s.ok : ""}>{c.label}</li>)}</ul>
        {sub.approved && <button className={`${s.btn} ${s.ghost}`} onClick={() => setShowApproved(v => !v)}>{showApproved ? "Ẩn" : "Xem"} bản đang dùng v{sub.approved.version}</button>}
        {showApproved && sub.approved && <div className={s.sub}><Summary data={sub.approved.data} today={today} /></div>}
      </div>
      <div className={s.card}><h2 className={s.h}>Hồ sơ đối tác gửi</h2><Summary data={sub} today={today} /></div>
      {msg && <div className={`${s.notice} ${s.ok}`} role="status">{msg}</div>}
      {err && <div className={s.notice} role="alert">{err}</div>}
      {sub.status === "submitted" ? (
        <div className={s.card}>
          <h2 className={s.h}>Trả lại mục cần bổ sung</h2>
          <p className={s.hint}>Tích mục nào thì đối tác chỉ sửa được mục đó; phần còn lại giữ nguyên.</p>
          {REVIEW_KEYS.map(r => (
            <div key={r.key} className={s.returnRow}>
              <label className={s.check}><input type="checkbox" checked={!!picked[r.key]} onChange={x => setPicked(v => ({ ...v, [r.key]: x.target.checked }))} data-testid={`ret-${r.key}`} /><span>{r.label}</span></label>
              {picked[r.key] && <input type="text" value={notes[r.key] ?? ""} onChange={x => setNotes(v => ({ ...v, [r.key]: x.target.value }))} placeholder="Cần sửa gì?" data-testid={`note-${r.key}`} />}
            </div>))}
          <div className={s.row} style={{ marginTop: 12 }}>
            <button className={`${s.btn} ${s.ghost}`} onClick={() => void run(() => returnForFix(actor, sub, chosen), "Đã trả lại cho đối tác.")} data-testid="return">Trả lại {Object.keys(chosen).length || ""} mục</button>
            <button className={s.btn} onClick={() => void run(() => approve(actor, sub, note), "Đã duyệt. Bản mới được lưu thành phiên bản riêng.")} data-testid="approve">Duyệt hồ sơ</button>
          </div>
          <label className={s.f} style={{ marginTop: 12 }}>Ghi chú duyệt / lý do từ chối<input type="text" value={note} onChange={x => setNote(x.target.value)} /></label>
          <button className={`${s.btn} ${s.danger}`} style={{ marginTop: 8 }} onClick={() => void run(() => reject(actor, sub, note), "Đã từ chối.")}>Từ chối</button>
        </div>
      ) : <div className={`${s.notice} ${s.info}`}>Hồ sơ không ở trạng thái chờ duyệt, chỉ xem.</div>}
      <div className={s.card}><h3 className={s.h}>Lịch sử</h3><ul>{sub.history.map((h, i) => <li key={i}>{new Date(h.at).toLocaleString("vi-VN")} · {h.by} · {h.action}{h.note ? ` · ${h.note}` : ""}</li>)}</ul></div>
    </>
  );
}
