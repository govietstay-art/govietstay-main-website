"use client";
import { useState, useSyncExternalStore } from "react";
import { AUTH_MESSAGES, AuthFailure, emailOk, normalizeEmail } from "../../../lib/stay-alliance/auth";
import { stagingClient } from "../../../lib/stay-alliance/staging";
import { loadAuth, onAuthChange, sendLink } from "../../../lib/stay-alliance/authClient";
import s from "./portal.module.css";

const outboxSnap = () => JSON.stringify(loadAuth().outbox);

/** Email-link sign-in. In this preview the email lands in a simulated inbox below. */
/** Supabase's message, said plainly. */
export function stagingAuthMessage(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes("rate") || m.includes("security purposes")) return "Đã gửi nhiều link trong thời gian ngắn. Mở link mới nhất trong hộp thư, hoặc đợi ít phút rồi gửi lại.";
  if (m.includes("not authorized")) return "Kho thử chỉ gửi được email tới thành viên nhóm Supabase của GoVietStay. Thử bằng email đó, hoặc dùng chế độ Trên máy.";
  if (m.includes("fetch") || m.includes("network")) return "Không kết nối được kho thử. Kiểm tra mạng rồi bấm gửi lại.";
  if (m.includes("redirect")) return "Địa chỉ trả về chưa được thêm trong Supabase, nên link chưa dùng được.";
  return "Chưa gửi được link: " + msg;
}

export default function SignIn({ title, note, staging = false }: { title: string; note?: string; staging?: boolean }) {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const outboxRaw = useSyncExternalStore(onAuthChange, outboxSnap, () => "[]");
  const mails = sentTo && !staging ? (JSON.parse(outboxRaw) as { id: string; to: string; subject: string; link: string; at: number }[]).filter(m => m.to === sentTo).slice(-3).reverse() : [];

  const send = async () => {
    setErr(""); setBusy(true);
    try {
      if (staging) {
        if (!emailOk(email)) throw new AuthFailure("bad_email", AUTH_MESSAGES.bad_email);
        const { error } = await stagingClient().auth.signInWithOtp({ email: normalizeEmail(email), options: { shouldCreateUser: true, emailRedirectTo: `${window.location.origin}/hotel-alliance/portal/login?kho=thu` } });
        if (error) throw new Error(stagingAuthMessage(error.message));
      } else await sendLink(email);
      setSentTo(normalizeEmail(email));
    }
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
          Đã gửi link tới <b>{sentTo}</b>. Mở email <b>trên chính điện thoại và trình duyệt này</b> rồi bấm link, để hồ sơ nháp đang điền được chuyển vào tài khoản. Link dùng được 1 lần, trong 60 phút.
          <br /><small>iPhone: nếu link mở trong ứng dụng email, nhấn giữ link rồi chọn <b>Mở trong Safari</b> (hoặc trình duyệt anh/chị đang dùng để điền).</small>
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
