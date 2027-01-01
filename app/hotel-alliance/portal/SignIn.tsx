"use client";
import { useState, useSyncExternalStore } from "react";
import { AuthFailure, normalizeEmail } from "../../../lib/stay-alliance/auth";
import { loadAuth, onAuthChange, sendLink } from "../../../lib/stay-alliance/authClient";
import s from "./portal.module.css";

const outboxSnap = () => JSON.stringify(loadAuth().outbox);

/** Email-link sign-in. In this preview the email lands in a simulated inbox below. */
export default function SignIn({ title, note }: { title: string; note?: string }) {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const outboxRaw = useSyncExternalStore(onAuthChange, outboxSnap, () => "[]");
  const mails = sentTo ? (JSON.parse(outboxRaw) as { id: string; to: string; subject: string; link: string; at: number }[]).filter(m => m.to === sentTo).slice(-3).reverse() : [];

  const send = async () => {
    setErr(""); setBusy(true);
    try { await sendLink(email); setSentTo(normalizeEmail(email)); }
    catch (e) { setErr(e instanceof AuthFailure || e instanceof Error ? e.message : String(e)); }
    finally { setBusy(false); }
  };

  return (
    <div className={s.signin} data-testid="signin">
      <h3 className={s.h}>{title}</h3>
      {note && <p className={s.hint}>{note}</p>}
      <form className={s.signRow} onSubmit={e => { e.preventDefault(); void send(); }}>
        <label className={s.f}>Email của anh/chị
          <input type="email" inputMode="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ten@email.com" required data-testid="email" />
        </label>
        <button className={s.btn} disabled={busy} data-testid="send-link">{sentTo ? "Gửi lại link" : "Gửi link đăng nhập"}</button>
      </form>
      {err && <p className={s.err} role="alert">{err}</p>}
      {sentTo && (
        <div className={`${s.notice} ${s.ok}`} role="status">
          Đã gửi link tới <b>{sentTo}</b>. Mở email và bấm link, trên máy này hay điện thoại khác đều được. Link dùng được 1 lần, trong 60 phút.
        </div>
      )}
      {mails.length > 0 && (
        <div className={s.inbox} data-testid="sim-inbox">
          <b>Hộp thư mô phỏng (chỉ có ở bản thử)</b>
          {mails.map((m, i) => (
            <div key={m.id} className={s.mail}>
              <small>{new Date(m.at).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })} · {m.subject}{i > 0 ? " · link cũ hơn" : ""}</small>
              <p>Chào anh/chị, bấm nút dưới để vào cổng đối tác GoVietStay. Nếu không phải anh/chị yêu cầu, hãy bỏ qua email này.</p>
              <a className={s.btn} href={m.link} data-testid="open-link">Đăng nhập vào cổng đối tác</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
