"use client";
import {createClient} from "@supabase/supabase-js";
import {useEffect, useMemo, useRef, useState, type FormEvent} from "react";
import styles from "./bos.module.css";

// The Owner opens the emailed link, sets their OWN password here (never seen by anyone else), then signs in on the preview.
export default function BosSetPassword({url, publishableKey}: {url: string; publishableKey: string}) {
  const db = useMemo(() => createClient(url, publishableKey, {auth: {persistSession: false, autoRefreshToken: false, detectSessionInUrl: true, storageKey: "gvs-bos-password-reset"}}), [url, publishableKey]);
  const [state, setState] = useState<"waiting" | "ready" | "done" | "invalid">("waiting"), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  const a = useRef<HTMLInputElement>(null), b = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const {data} = db.auth.onAuthStateChange((e) => { if (e === "PASSWORD_RECOVERY") setState("ready"); });
    const t = setTimeout(() => setState((s) => (s === "waiting" ? "invalid" : s)), 8000);
    return () => { clearTimeout(t); data.subscription.unsubscribe(); };
  }, [db]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy) return;
    const p = a.current?.value || "", q = b.current?.value || "";
    if (p.length < 12) return setError("Mật khẩu cần ít nhất 12 ký tự.");
    if (p !== q) return setError("Hai mật khẩu không khớp.");
    setBusy(true); setError("");
    const r = await db.auth.updateUser({password: p});
    if (r.error) { setError("Không đặt được mật khẩu. Hãy yêu cầu liên kết mới."); setBusy(false); return; }
    await db.auth.signOut({scope: "local"}).catch(() => undefined); setState("done");
  }
  return <main className={styles.login}>
    <small>GOVIETSTAY ADMIN · STAGING</small><h1>Đặt mật khẩu Owner</h1>
    {state === "waiting" && <p role="status">Đang kiểm tra liên kết…</p>}
    {state === "invalid" && <p role="status">Liên kết không hợp lệ hoặc đã hết hạn. Quay lại <a href="/admin">trang đăng nhập</a> và chọn “Gửi email đặt mật khẩu”.</p>}
    {state === "ready" && <form onSubmit={submit}><label>Mật khẩu mới (≥ 12 ký tự)<input ref={a} type="password" autoComplete="new-password" minLength={12} required /></label>
      <label>Nhập lại mật khẩu<input ref={b} type="password" autoComplete="new-password" minLength={12} required /></label><button disabled={busy}>{busy ? "Đang lưu…" : "Lưu mật khẩu"}</button><p role="status">{error}</p></form>}
    {state === "done" && <p role="status">Đã đặt mật khẩu. <a href="/admin">Đăng nhập vào bản thử</a>.</p>}
  </main>;
}
