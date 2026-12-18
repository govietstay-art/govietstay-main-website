"use client";
import {createClient} from "@supabase/supabase-js";
import {useMemo, useRef, useState, type FormEvent} from "react";
import {runInquiryAdapter, type InquiryRow} from "../../../lib/bos/adapters/inquiries";
import styles from "./bos.module.css";

// Read-only view of REAL website inquiries (RU Phú Quốc). Separate in-memory production session; no contact data, no writes.
const URL_ = "https://vscffgnxaexestnayvae.supabase.co", KEY = "sb_publishable_BI1rIhiGB5cEUyJbnKGI5w_kCMI--oV";
export default function RealSalesPanel() {
  const db = useMemo(() => createClient(URL_, KEY, {auth: {persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: "gvs-bos-prod-read"}}), []);
  const email = useRef<HTMLInputElement>(null), password = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"out" | "busy" | "ok" | "off" | "denied">("out");
  const [result, setResult] = useState<ReturnType<typeof runInquiryAdapter> | null>(null);
  async function load(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; setState("busy");
    try {
      const s = await db.auth.signInWithPassword({email: email.current?.value || "", password: password.current?.value || ""});
      const token = s.data.session?.access_token; if (s.error || !token) throw Error();
      const r = await fetch("/api/admin/bos/sales-inquiries", {headers: {Authorization: "Bearer " + token}, cache: "no-store"});
      await db.auth.signOut({scope: "local"}).catch(() => undefined); // token is not kept
      if (r.status === 503) return setState("off");
      if (!r.ok) return setState("denied");
      const j = await r.json(); setResult(runInquiryAdapter(j.rows as InquiryRow[], new Date().toISOString())); setState("ok");
    } catch { setState("denied"); } finally { form.reset(); }
  }
  const q = result?.run.qualified ?? [], rej = result?.run.rejected ?? [];
  return <div className={styles.card}>
    <strong>Khách hỏi thật · RU Phú Quốc (chỉ đọc)</strong>
    <p className={styles.muted}>Lấy từ “Yêu cầu từ website” của Admin hiện có. Không hiển thị tên, điện thoại, email. Liên hệ và tạo booking làm tại <a href="https://www.govietstay.com/admin" target="_blank" rel="noreferrer">Admin hiện có</a>. Đăng nhập production của Owner/Admin, không lưu phiên.</p>
    <form onSubmit={load}><label>Email Admin<input ref={email} type="email" autoComplete="off" required /></label><label>Mật khẩu<input ref={password} type="password" autoComplete="off" required /></label>
      <button className={styles.btn} disabled={state === "busy"}>{state === "busy" ? "Đang tải…" : "Tải khách hỏi thật"}</button></form>
    {state === "off" && <p className={styles.bad} role="status">Kết nối đọc production chưa được bật cho bản thử này.</p>}
    {state === "denied" && <p className={styles.bad} role="status">Không đăng nhập được hoặc tài khoản không phải Owner/Admin.</p>}
    {state === "ok" && result && <div role="status">
      <p><b>{result.totalRu}</b> yêu cầu RU Phú Quốc · <b>{result.pending}</b> chờ xử lý · <b className={styles.ok}>{q.length}</b> đủ điều kiện · {rej.length} bị loại</p>
      {q.map((l) => <div key={l.ref} className={styles.card}><b className={styles.ok}>{l.ref}</b> · {l.need} · owner: {l.ownerRole} · hạn {l.dueDate}</div>)}
      {rej.map((x) => <div key={x.ref} className={styles.card}><b className={styles.bad}>Loại {x.ref}</b>: {x.reason}</div>)}
      {!q.length && !rej.length && <p>Không có yêu cầu chờ xử lý.</p>}
    </div>}
  </div>;
}
