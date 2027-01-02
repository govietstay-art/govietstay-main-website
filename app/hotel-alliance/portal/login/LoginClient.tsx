"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AUTH_MESSAGES, AuthFailure, deviceTenant } from "../../../../lib/stay-alliance/auth";
import { deviceId, openLink } from "../../../../lib/stay-alliance/authClient";
import { claimDeviceDrafts, listFor as localList, removeTenant } from "../../../../lib/stay-alliance/repo";
import { claimFromDevice, remoteActor } from "../../../../lib/stay-alliance/remote";
import { setBackend, stagingClient } from "../../../../lib/stay-alliance/staging";
import SignIn from "../SignIn";
import s from "../portal.module.css";

type View = { kind: "checking" } | { kind: "ok"; email: string; moved: number; crossDevice: boolean } | { kind: "error"; msg: string };

export default function LoginClient() {
  const params = useSearchParams();
  const token = params.get("t") ?? "";
  const staging = params.get("kho") === "thu";
  const [view, setView] = useState<View>({ kind: "checking" });

  useEffect(() => {
    let alive = true;
    if (staging) {
      setBackend("staging");
      const hash = new URLSearchParams(window.location.hash.slice(1));
      const code = hash.get("error_code") ?? "";
      if (code) {
        const msg = code === "otp_expired" ? AUTH_MESSAGES.expired + " Nếu link đã được mở một lần rồi, link cũng không dùng lại được." : "Link không hợp lệ (" + code + "). Gửi link mới để đăng nhập.";
        setTimeout(() => { if (alive) setView({ kind: "error", msg }); }, 0);
        return () => { alive = false; };
      }
      (async () => {
        const sb = stagingClient();
        const { data } = await sb.auth.getSession();
        if (!data.session) throw new Error(AUTH_MESSAGES.unknown);
        const actor = await remoteActor();
        if (!actor) throw new Error(AUTH_MESSAGES.unknown);
        const devTenant = deviceTenant(deviceId());
        const drafts = await localList({ kind: "partner", tenantId: devTenant, userId: "device" }).catch(() => []);
        const moved = actor.kind === "partner" && drafts.length ? await claimFromDevice(actor, drafts) : 0;
        if (moved) await removeTenant(devTenant);
        return { email: data.session.user.email ?? "", moved };
      })().then(r => { if (alive) setView({ kind: "ok", email: r.email, moved: r.moved, crossDevice: false }); },
        e => { if (alive) setView({ kind: "error", msg: e instanceof Error ? e.message : String(e) }); });
      return () => { alive = false; };
    }
    openLink(token, false)
      .then(async r => {
        const moved = await claimDeviceDrafts(deviceTenant(deviceId()), r.session.tenantId, r.session.userId).catch(() => 0);
        if (alive) setView({ kind: "ok", email: r.session.email, moved, crossDevice: r.crossDevice });
      })
      .catch(e => { if (alive) setView({ kind: "error", msg: e instanceof AuthFailure || e instanceof Error ? e.message : String(e) }); });
    return () => { alive = false; };
  }, [token, staging]);

  return (
    <div data-stay-portal="" className={s.wrap} lang="vi">
      <style>{"body:has([data-stay-portal]) .gvs-langfoot{display:none}"}</style>
      <main className={s.main}>
        <div className={s.card} style={{ marginTop: 24 }}>
          {view.kind === "checking" && <p>Đang kiểm tra link…</p>}
          {view.kind === "ok" && <div data-testid="login-ok">
            <div className={s.brand}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/govietstay-logo.jpg" alt="GoVietStay" width={44} height={44} /><span><b>GoVietStay</b><br /><small>Cổng đối tác Stay Alliance</small></span>
            </div>
            <h1 className={s.h}>Đã đăng nhập</h1>
            <p>Tài khoản <b>{view.email}</b>.{view.moved > 0 ? ` ${view.moved} hồ sơ nháp trên máy này đã được chuyển vào tài khoản.` : ""}</p>
            {view.moved === 0 && <p className={s.hint}>Không thấy hồ sơ nháp trên trình duyệt này. Nếu anh/chị đã điền ở máy hoặc trình duyệt khác, hãy mở cổng trên đúng nơi đó và gửi link mới từ đó, hồ sơ sẽ được chuyển vào tài khoản.</p>}
            <a className={`${s.btn} ${s.big}`} href={view.moved > 0 ? "/hotel-alliance/portal?buoc=gui" : "/hotel-alliance/portal"} data-testid="enter-portal">{view.moved > 0 ? "Tới bước gửi hồ sơ" : "Vào cổng đối tác"}</a>
          </div>}
          {view.kind === "error" && <div data-testid="login-error">
            <h1 className={s.h}>Chưa đăng nhập được</h1>
            <div className={s.notice} role="alert">{view.msg}</div>
            <SignIn staging={staging} title="Gửi link mới" />
            <p><a href="/hotel-alliance/portal">← Về cổng đối tác</a></p>
          </div>}
        </div>
      </main>
    </div>
  );
}
