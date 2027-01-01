"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AuthFailure, deviceTenant } from "../../../../lib/stay-alliance/auth";
import { deviceId, openLink } from "../../../../lib/stay-alliance/authClient";
import { claimDeviceDrafts } from "../../../../lib/stay-alliance/repo";
import SignIn from "../SignIn";
import s from "../portal.module.css";

type View = { kind: "checking" } | { kind: "ok"; email: string; moved: number; crossDevice: boolean } | { kind: "error"; msg: string };

export default function LoginClient() {
  const token = useSearchParams().get("t") ?? "";
  const [view, setView] = useState<View>({ kind: "checking" });

  useEffect(() => {
    let alive = true;
    openLink(token, false)
      .then(async r => {
        const moved = await claimDeviceDrafts(deviceTenant(deviceId()), r.session.tenantId, r.session.userId).catch(() => 0);
        if (alive) setView({ kind: "ok", email: r.session.email, moved, crossDevice: r.crossDevice });
      })
      .catch(e => { if (alive) setView({ kind: "error", msg: e instanceof AuthFailure || e instanceof Error ? e.message : String(e) }); });
    return () => { alive = false; };
  }, [token]);

  return (
    <div data-stay-portal="" className={s.wrap} lang="vi">
      <style>{"body:has([data-stay-portal]) .gvs-langfoot{display:none}"}</style>
      <main className={s.main}>
        <div className={s.card} style={{ marginTop: 24 }}>
          {view.kind === "checking" && <p>Đang kiểm tra link…</p>}
          {view.kind === "ok" && <div data-testid="login-ok">
            <h1 className={s.h}>Đã đăng nhập</h1>
            <p>Tài khoản <b>{view.email}</b>.{view.moved > 0 ? ` ${view.moved} hồ sơ nháp trên máy này đã được chuyển vào tài khoản.` : ""}</p>
            {view.crossDevice && <p className={s.hint}>Anh/chị mở link trên máy khác với máy đã yêu cầu. Từ giờ máy này cũng vào được cổng.</p>}
            <a className={`${s.btn} ${s.big}`} href="/hotel-alliance/portal" data-testid="enter-portal">Vào cổng đối tác</a>
          </div>}
          {view.kind === "error" && <div data-testid="login-error">
            <h1 className={s.h}>Chưa đăng nhập được</h1>
            <div className={s.notice} role="alert">{view.msg}</div>
            <SignIn title="Gửi link mới" />
            <p><a href="/hotel-alliance/portal">← Về cổng đối tác</a></p>
          </div>}
        </div>
      </main>
    </div>
  );
}
