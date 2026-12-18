"use client";
import {createClient} from "@supabase/supabase-js";
import {useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent} from "react";
import BosWorkspace from "./BosWorkspace";
import styles from "./bos.module.css";

// Isolated staging Owner identity only: reads its own staff profile, never lead/finance data, in-memory session.
const subscribeHydration = () => () => {};
export default function BosOwnerPreview({url, publishableKey}: {url: string; publishableKey: string}) {
  const db = useMemo(() => createClient(url, publishableKey, {auth: {persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: "gvs-bos-fixture-owner"}}), [url, publishableKey]);
  const [allowed, setAllowed] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState("");
  const generation = useRef(0), email = useRef<HTMLInputElement>(null), password = useRef<HTMLInputElement>(null);
  const ready = useSyncExternalStore(subscribeHydration, () => true, () => false);
  useEffect(() => {
    const {data} = db.auth.onAuthStateChange((e) => { if (e === "SIGNED_OUT" || e === "TOKEN_REFRESHED" || e === "USER_UPDATED") { generation.current++; setAllowed(false); } });
    const g = generation;
    return () => { g.current++; data.subscription.unsubscribe(); };
  }, [db]);
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy) return;
    const form = e.currentTarget, seq = ++generation.current;
    setAllowed(false); setBusy(true); setError("");
    try {
      const r = await db.auth.signInWithPassword({email: email.current?.value || "", password: password.current?.value || ""});
      if (r.error) throw Error();
      const u = await db.auth.getUser(); if (u.error || !u.data.user) throw Error();
      const p = await db.from("staff_profiles").select("role,active").eq("auth_user_id", u.data.user.id).maybeSingle();
      if (p.error || p.data?.active !== true || p.data.role !== "owner") throw Error();
      if (seq === generation.current) setAllowed(true);
    } catch {
      if (seq === generation.current) setError("Không xác minh được Owner staging. Không hiển thị dữ liệu mẫu.");
      await db.auth.signOut({scope: "local"}).catch(() => undefined);
    } finally { form.reset(); setBusy(false); }
  }
  async function sendLink() {
    const v = email.current?.value.trim() || ""; if (!v) { setError("Nhập email staging trước."); return; }
    await db.auth.resetPasswordForEmail(v, {redirectTo: location.origin + "/admin/bos-preview/set-password"}).catch(() => undefined);
    setError("Nếu email đã được cấp quyền, liên kết đặt mật khẩu sẽ được gửi.");
  }
  async function logout() { generation.current++; setAllowed(false); await db.auth.signOut({scope: "local"}).catch(() => undefined); }
  return allowed ? <BosWorkspace logout={() => void logout()} /> : <main className={styles.login}>
    <small>GOVIETSTAY ADMIN · STAGING</small><h1>BOS 2027 · bản thử</h1>
    <p>Đăng nhập bằng tài khoản Owner của môi trường thử nghiệm. Không dùng tài khoản production.</p>
    <form method="post" onSubmit={login}><label>Email staging<input ref={email} disabled={!ready} type="email" autoComplete="off" required /></label>
    <label>Mật khẩu staging<input ref={password} disabled={!ready} type="password" autoComplete="off" required /></label>
    <button disabled={!ready || busy}>{busy ? "Đang kiểm tra…" : "Mở bản thử"}</button> <button type="button" disabled={!ready || busy} onClick={() => void sendLink()}>Gửi email đặt mật khẩu</button></form><p role="status">{error}</p>
  </main>;
}
