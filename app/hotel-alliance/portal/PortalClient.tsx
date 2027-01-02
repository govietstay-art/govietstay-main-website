"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  applyEdit, basicErrors, canEditKey, checklist, completeness, dayKind, formatVnd, isWholeType, monthDays, nextKind, setDayKind, keyForListingField, MAX_PHOTOS, newSubmission,
  OTHER_CITY, PILOT_CITIES, PROPERTY_TYPES, rangeErrors, rateErrors, rateStatus, RECOMMENDED_PHOTOS, REVIEW_KEYS, startRevision, stepEditable,
  submit, submitBlockers, todayIct, TransitionError, unitErrors,
} from "../../../lib/stay-alliance/logic";
import { newId } from "../../../lib/stay-alliance/repo";
import { store, type Store } from "../../../lib/stay-alliance/store";
import { useBackend, useStagingMe } from "../../../lib/stay-alliance/useStaging";
import { setBackend, stagingClient } from "../../../lib/stay-alliance/staging";
import { deviceTenant } from "../../../lib/stay-alliance/auth";
import { processPhoto } from "../../../lib/stay-alliance/photo";
import type { Actor, Listing, RatePeriod, Submission, SubmissionData, Unit } from "../../../lib/stay-alliance/types";
import { DemoBar, StatusBadge, Summary, typeLabel, useDemoActor } from "./shared";
import { useMe, type Me } from "../../../lib/stay-alliance/useMe";
import { signOut } from "../../../lib/stay-alliance/authClient";
import Welcome from "./Welcome";
import SignIn from "./SignIn";
import s from "./portal.module.css";

const STEPS = ["Thông tin chính", "Phòng / căn", "Ảnh", "Giá & ngày", "Điều kiện & gửi"];
type SaveState = { kind: "idle" | "saving" | "saved" | "error"; at?: string; msg?: string };

export default function PortalClient() {
  const { id: actorId, actor: demoActor, choose } = useDemoActor("me");
  const backend = useBackend();
  const simMe = useMe();
  const stg = useStagingMe(backend === "staging");
  const onStaging = backend === "staging";
  // On the test database, "me" is the signed-in account; before sign-in, drafts stay on this device.
  const me: Me | null = !backend || !simMe ? null
    : !onStaging ? simMe
    : !stg.ready ? null
    : stg.me?.signedIn ? stg.me
    : { actor: { kind: "partner", tenantId: deviceTenant(simMe.device), userId: "device-" + simMe.device }, email: null, signedIn: false, device: simMe.device };
  const remoteOn = onStaging && actorId === "me" && !!me?.signedIn;
  const st = useMemo(() => store(remoteOn), [remoteOn, backend]); // eslint-disable-line react-hooks/exhaustive-deps
  const actor: Actor | null = actorId === "me" ? me?.actor ?? null : (onStaging ? null : demoActor);
  const [items, setItems] = useState<Submission[] | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [opened, setOpened] = useState<{ actor: string; id: string; step: number | null } | null>(null);
  const [loadErr, setLoadErr] = useState("");
  const openId = opened && opened.actor === actorId ? opened.id : null;
  const openStep = opened?.step ?? null;
  const setOpenId = (id: string | null, step: number | null = null) => setOpened(id ? { actor: actorId, id, step } : null);

  const reload = useCallback(() => { if (actor) void st.listFor(actor).then(x => { setItems(x); setLoadErr(""); }, e => setLoadErr(e instanceof Error ? e.message : String(e))); }, [actor, st]);
  useEffect(() => {
    let alive = true;
    if (!actor) return;
    st.listFor(actor).then(x => { if (alive) { setItems(x); setLoadErr(""); } }, e => { if (alive) setLoadErr(e instanceof Error ? e.message : String(e)); });
    return () => { alive = false; };
  }, [actor, st]);
  // Arriving from the sign-in link with a draft: go straight to the send step.
  const [goSend, setGoSend] = useState(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("buoc") === "gui");
  useEffect(() => {
    if (!goSend || !items || !me?.signedIn) return;
    const d = items.find(x => x.status === "draft" || x.status === "returned");
    setTimeout(() => { setGoSend(false); if (d) setOpened({ actor: actorId, id: d.id, step: 5 }); window.history.replaceState(null, "", "/hotel-alliance/portal"); }, 0);
  }, [goSend, items, me, actorId]);

  if (onStaging && actorId !== "me") return <div data-stay-portal="" className={s.wrap} lang="vi"><DemoBar id={actorId} onChoose={choose} backend={backend} />
    <main className={s.main}><div className={s.notice}>Trên kho thử chỉ dùng tài khoản thật (đăng nhập bằng email). Đối tác giả A/B và vai duyệt chỉ có ở chế độ Trên máy.</div></main></div>;
  if (stg.error && onStaging) return <div data-stay-portal="" className={s.wrap} lang="vi"><DemoBar id={actorId} onChoose={choose} backend={backend} />
    <main className={s.main}><div className={s.notice} role="alert">Chưa kết nối được kho thử: {stg.error}</div></main></div>;
  if (!actor) return <div data-stay-portal="" className={s.wrap} />;
  if (actor.kind === "admin") {
    return <div data-stay-portal="" className={s.wrap}><DemoBar id={actorId} onChoose={choose} backend={backend} />
      <div className={s.head}><h1>Đang ở vai GoVietStay</h1><p><a href="/hotel-alliance/portal/admin">Mở trang duyệt hồ sơ →</a></p></div></div>;
  }

  const list = items ?? [];
  const open = list.find(x => x.id === openId) ?? null;
  const isMe = actorId === "me" && !!me;
  const create = async () => {
    try { const sub = await st.create(actor, newSubmission(actor, newId())); setItems(v => [sub, ...(v ?? [])]); setOpenId(sub.id); } catch (e) { setLoadErr(e instanceof Error ? e.message : String(e)); }
  };
  const showWelcome = isMe && items !== null && list.length === 0 && !open && !signInOpen;
  return (
    <div data-stay-portal="" className={s.wrap} lang="vi">
      <DemoBar id={actorId} onChoose={choose} backend={backend} />
      {isMe && <AccountBar me={me} hasDrafts={list.length > 0} onSignIn={() => setSignInOpen(true)} onSignOut={() => { if (onStaging) void stagingClient().auth.signOut(); else signOut(); }} />}
      {!showWelcome && <div className={s.head}>
        <h1>Cổng đối tác GoVietStay Stay Alliance</h1>
        <p>Điền thông tin chỗ ở theo từng bước. Mọi thay đổi tự lưu; đóng trang rồi mở lại vẫn còn.</p>
      </div>}
      <main className={s.main}>
        {loadErr && <div className={s.notice}>{loadErr} <button className={`${s.btn} ${s.ghost}`} onClick={() => void reload()}>Thử lại</button></div>}
        {signInOpen && isMe && !me.signedIn && !open && <div className={s.card}>
          <SignIn staging={onStaging} title="Nhận link đăng nhập" note="Nhập email đã dùng khi gửi hồ sơ. Hồ sơ nháp trên máy này sẽ tự chuyển vào tài khoản." />
          <button className={`${s.btn} ${s.ghost}`} onClick={() => setSignInOpen(false)}>← Quay lại</button>
        </div>}
        {showWelcome && <Welcome onStart={() => void create()} onSignIn={() => setSignInOpen(true)} signedIn={me.signedIn} />}
        {open
          ? <Editor key={open.id} st={st} staging={onStaging} actor={actor} me={isMe ? me : null} initial={open} initialStep={openStep} onBack={() => { setOpenId(null); void reload(); }} onChanged={x => setItems(v => (v ?? []).map(i => i.id === x.id ? x : i))} />
          : !showWelcome && !signInOpen && items !== null && <ListView items={list} onOpen={(id, st) => setOpenId(id, st ?? null)} onCreate={() => void create()} />}
      </main>
    </div>
  );
}

function AccountBar({ me, hasDrafts, onSignIn, onSignOut }: { me: Me; hasDrafts: boolean; onSignIn: () => void; onSignOut: () => void }) {
  return (
    <div className={s.account} data-testid="account">
      {me.signedIn
        ? <><span>Đã đăng nhập: <b>{me.email}</b></span><button className={s.linkBtn} onClick={onSignOut} data-testid="sign-out">Đăng xuất</button></>
        : <><span>Chưa đăng nhập · nháp lưu trên trình duyệt này</span><button className={s.linkBtn} onClick={onSignIn}>{hasDrafts ? "Lưu vào tài khoản" : "Đăng nhập"}</button>
          {hasDrafts && <small className={s.keepHint} data-testid="keep-hint">Để làm tiếp trên máy khác và giữ hồ sơ lâu dài, hãy đăng nhập bằng email. Safari trên iPhone có thể xóa nháp nếu 7 ngày không mở trang.</small>}</>}
    </div>
  );
}

function GuestPreview({ sub }: { sub: Submission }) {
  const l = sub.listing;
  const cover = sub.photos.find(p => p.unitId === null) ?? sub.photos[0];
  const prices = sub.rates.map(r => Number(String(r.weekdayVnd).replace(/\D/g, ""))).filter(n => n > 0);
  const guests = sub.units.reduce((m, u) => Math.max(m, Number(u.maxAdults) || 0), 0);
  return (
    <div className={s.preview} data-testid="guest-preview">
      <div className={s.pvImg}>{cover
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={cover.dataUrl} alt="" />
        : <span>Ảnh đẹp nhất sẽ hiện ở đây</span>}</div>
      <div className={s.pvText}>
        <small>Khách sẽ thấy gần như thế này</small>
        <b>{l.name || "Tên chỗ ở của anh/chị"}</b>
        <span>{typeLabel(l.type)}{l.city ? " · " + l.city : ""}{guests ? ` · tối đa ${guests} người lớn` : ""}</span>
        {prices.length > 0 && <span>Từ <b>{formatVnd(String(Math.min(...prices)))}</b>/đêm <small>(lễ, Tết giá có thể khác)</small></span>}
      </div>
    </div>
  );
}

function ListView({ items, onOpen, onCreate }: { items: Submission[]; onOpen: (id: string, step?: number) => void; onCreate: () => void }) {
  return (
    <>
      <div className={s.row}><h2 className={s.h}>Chỗ ở của tôi</h2><button className={s.btn} onClick={onCreate}>＋ Thêm chỗ ở</button></div>
      {items.length === 0 && <div className={s.card}><p>Chưa có chỗ ở nào. Bấm <b>Thêm chỗ ở</b> để bắt đầu. Bước đầu chỉ cần 7 thông tin bắt buộc, khoảng 2 phút.</p></div>}
      <div className={s.list}>
        {items.map(x => (
          <div key={x.id} className={s.itemWrap}>
            <button className={s.item} onClick={() => onOpen(x.id)} data-testid="listing-item">
              <span><b>{x.listing.name || "Chỗ ở chưa đặt tên"}</b><br /><small>{typeLabel(x.listing.type)} · {x.listing.city || "chưa chọn nơi"} · đủ {completeness(x)}%</small>
                {x.approved && <><br /><small>Bản đã duyệt: v{x.approved.version}</small></>}</span>
              <StatusBadge status={x.status} />
            </button>
            {x.units.length > 0 && x.status !== "rejected" && <button className={`${s.btn} ${s.ghost}`} onClick={() => onOpen(x.id, 4)} data-testid="quick-calendar">📅 Cập nhật lịch trống</button>}
          </div>
        ))}
      </div>
    </>
  );
}

function Editor({ st, staging, actor, me, initial, initialStep, onBack, onChanged }: { st: Store; staging: boolean; actor: Actor; me: Me | null; initial: Submission; initialStep: number | null; onBack: () => void; onChanged: (x: Submission) => void }) {
  const [sub, setSub] = useState(initial);
  const [step, setStep] = useState(() => initialStep ?? (initial.status === "returned" ? firstReturnedStep(initial) : firstOpenStep(initial)));
  const navRef = useRef<HTMLElement | null>(null);
  const submitRef = useRef<HTMLDivElement | null>(null);
  const [justSent, setJustSent] = useState(false);
  useEffect(() => { navRef.current?.querySelector<HTMLElement>("[aria-current=step]")?.scrollIntoView({ block: "nearest", inline: "center" }); }, [step]);
  useEffect(() => { if (initialStep === 5) setTimeout(() => submitRef.current?.scrollIntoView({ block: "center" }), 300); }, [initialStep]);
  const [saveState, setSaveState] = useState<SaveState>({ kind: "idle" });
  const [actionErr, setActionErr] = useState("");
  const [showReadback, setShowReadback] = useState(false);
  const pending = useRef<Submission | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const today = todayIct();

  const flush = useCallback(async () => {
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
    const next = pending.current; if (!next) return;
    setSaveState({ kind: "saving" });
    try {
      await st.save(actor, next);
      if (pending.current === next) pending.current = null;
      setSaveState({ kind: "saved", at: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) });
      onChanged(next);
    } catch (e) {
      setSaveState({ kind: "error", msg: e instanceof Error ? e.message : String(e) });
    }
  }, [actor, onChanged, st]);

  useEffect(() => {
    const onHide = () => { if (document.visibilityState === "hidden") void flush(); };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onHide);
    return () => { document.removeEventListener("visibilitychange", onHide); window.removeEventListener("pagehide", onHide); void flush(); };
  }, [flush]);

  const latest = useRef(sub);
  const queue = (next: Submission) => {
    latest.current = next; setSub(next); pending.current = next;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void flush(), 500);
  };
  const edit = (key: string, patch: Partial<SubmissionData> | ((cur: Submission) => Partial<SubmissionData>)) => {
    try { setActionErr(""); const cur = latest.current; queue(applyEdit(actor, cur, key, typeof patch === "function" ? patch(cur) : patch)); } catch (e) { setActionErr(e instanceof Error ? e.message : String(e)); }
  };
  const setField = <K extends keyof Listing>(f: K, v: Listing[K]) => edit(keyForListingField(f), { listing: { [f]: v } as Partial<Listing> as Listing });

  const doTransition = async (fn: () => Submission) => {
    setActionErr("");
    try {
      await flush();
      const next = fn();
      await st.save(actor, next);
      latest.current = next; setSub(next); onChanged(next); setSaveState({ kind: "saved", at: new Date().toLocaleTimeString("vi-VN") });
      if (next.status === "draft") setStep(1);
      if (next.status === "submitted") { setJustSent(true); window.scrollTo({ top: 0, behavior: "smooth" }); }
    } catch (e) { setActionErr(e instanceof TransitionError || e instanceof Error ? e.message : String(e)); }
  };

  const unitIds = sub.units.map(u => u.id);
  const checks = useMemo(() => checklist(sub, today), [sub, today]);
  const blockers = useMemo(() => submitBlockers(sub, today), [sub, today]);
  const pct = completeness(sub, today);
  const editable = (n: number) => stepEditable(actor, sub, n);
  const returnedSteps = new Set(Object.keys(sub.returned).map(k => REVIEW_KEYS.find(r => r.key === k)?.step));

  return (
    <>
      <div className={s.row}>
        <button className={`${s.btn} ${s.ghost}`} onClick={() => { void flush(); onBack(); }}>← Danh sách</button>
        <StatusBadge status={sub.status} />
      </div>
      <div className={s.card}>
        <GuestPreview sub={sub} />
        <div className={s.bar} aria-label={`Đủ ${pct}%`}><i style={{ width: pct + "%" }} /></div>
        <small className={s.hint}>Hồ sơ đủ {pct}%. Chỉ bước 1 là bắt buộc để gửi; phần còn lại có thể bổ sung dần.</small>
        {justSent && sub.status === "submitted" && <div className={`${s.notice} ${s.ok}`} role="status" data-testid="thanks">
          <b>Cảm ơn anh/chị, hồ sơ đã gửi tới GoVietStay.</b><br />
          Bước tiếp theo: GoVietStay xem từng mục rồi báo lại tại đây và qua số điện thoại anh/chị để lại. Nếu cần bổ sung, chỉ mục đó được mở để sửa. Trong lúc chờ, anh/chị vẫn cập nhật lịch trống được.</div>}
        <StatusNotice sub={sub} onRevise={() => void doTransition(() => startRevision(actor, sub))} onReadback={() => setShowReadback(v => !v)} showReadback={showReadback} />
        {showReadback && sub.approved && <div className={s.sub}><b>Bản đã duyệt v{sub.approved.version}</b><Summary data={sub.approved.data} today={today} /></div>}
        <nav className={s.steps} aria-label="Các bước" ref={navRef}>
          {STEPS.map((label, i) => {
            const n = i + 1; const done = stepDone(n, sub, today);
            return <button key={n} type="button" aria-current={step === n ? "step" : undefined}
              className={`${done ? s.done : ""} ${returnedSteps.has(n) ? s.flag : ""}`} onClick={() => setStep(n)}>{n}. {label}</button>;
          })}
        </nav>
      </div>

      {actionErr && <div className={s.notice} role="alert">{actionErr}</div>}

      <section className={`${s.card} ${returnedSteps.has(step) && sub.status === "returned" ? s.mark : ""}`} aria-label={STEPS[step - 1]}>
        <h2 className={s.h}>{step}. {STEPS[step - 1]}</h2>
        <ReturnedNotes sub={sub} step={step} />
        {step === 1 && <StepBasic l={sub.listing} setField={setField} can={k => canEditKey(actor, sub, k)} touched={sub.status !== "draft"} />}
        {step === 2 && <fieldset disabled={!editable(2)}><StepUnits sub={sub} edit={edit} /></fieldset>}
        {step === 3 && <fieldset disabled={!editable(3)}><StepPhotos sub={sub} edit={edit} /></fieldset>}
        {step === 4 && <>
          <fieldset disabled={!canEditKey(actor, sub, "rates")}><StepRates sub={sub} edit={edit} unitIds={unitIds} today={today} /></fieldset>
          <Availability sub={sub} edit={edit} unitIds={unitIds} today={today} disabled={!canEditKey(actor, sub, "ranges")} />
        </>}
        {step === 5 && <fieldset disabled={!canEditKey(actor, sub, "terms")}><StepTerms l={sub.listing} setField={setField} /></fieldset>}
        {step === 5 && (
          <div style={{ marginTop: 14 }} ref={submitRef}>
            <h3 className={s.h}>Kiểm tra trước khi gửi</h3>
            <ul className={s.checklist}>{checks.map(c => <li key={c.key} className={`${c.ok ? s.ok : ""} ${c.required ? s.req : ""}`}>{c.label}{c.key === "photoRights" ? " (bắt buộc khi có ảnh)" : c.required ? " (bắt buộc)" : ""}</li>)}</ul>
            {blockers.length > 0 && (sub.status === "draft" || sub.status === "returned") && <div className={s.notice}>Chưa gửi được:<ul>{blockers.map(b => <li key={b}>{b}</li>)}</ul></div>}
            {me && !me.signedIn && (sub.status === "draft" || sub.status === "returned") && (
              <SignIn staging={staging} title="Nhập email để gửi hồ sơ" note="GoVietStay gửi link đăng nhập tới email này. Bấm link xong, hồ sơ nháp tự chuyển vào tài khoản và anh/chị bấm Gửi là xong." />
            )}
            {(!me || me.signedIn) && (sub.status === "draft" || sub.status === "returned") && (
              <button className={s.btn} disabled={blockers.length > 0} onClick={() => void doTransition(() => submit(actor, sub, today))} data-testid="submit">
                {sub.status === "returned" ? "Gửi lại cho GoVietStay" : "Gửi cả hồ sơ cho GoVietStay"}
              </button>
            )}
          </div>
        )}
        <div className={s.row} style={{ marginTop: 14 }}>
          <button className={`${s.btn} ${s.ghost}`} disabled={step === 1} onClick={() => setStep(step - 1)}>← Trước</button>
          {step < 5 && <button className={s.btn} onClick={() => setStep(step + 1)}>Tiếp →</button>}
        </div>
      </section>

      <div className={s.save} aria-live="polite">
        <span data-testid="save-state">
          {saveState.kind === "saving" && "Đang lưu…"}
          {saveState.kind === "saved" && `Đã lưu lúc ${saveState.at}`}
          {saveState.kind === "idle" && "Tự lưu khi anh/chị nhập"}
          {saveState.kind === "error" && <span className={s.err}>Chưa lưu được: {saveState.msg}</span>}
        </span>
        {saveState.kind === "error" && <button className={s.btn} onClick={() => { pending.current = pending.current ?? sub; void flush(); }}>Lưu lại</button>}
      </div>
    </>
  );
}

/** Reopening a draft lands on the first step that still needs something. */
function firstOpenStep(sub: Submission): number {
  if (sub.status !== "draft") return 1;
  for (const n of [1, 2, 3, 4, 5]) if (!stepDone(n, sub, todayIct())) return n;
  return 5;
}

function firstReturnedStep(sub: Submission): number {
  const steps = Object.keys(sub.returned).map(k => REVIEW_KEYS.find(r => r.key === k)?.step ?? 1);
  return steps.length ? Math.min(...steps) : 1;
}

function stepDone(n: number, sub: Submission, today: string): boolean {
  const c = checklist(sub, today);
  const ok = (k: string) => c.find(x => x.key === k)?.ok ?? false;
  if (n === 1) return ok("basic");
  if (n === 2) return ok("units");
  if (n === 3) return sub.photos.length > 0 && ok("photoRights");
  if (n === 4) return ok("rates") && ok("ranges");
  return ok("terms");
}

function StatusNotice({ sub, onRevise, onReadback, showReadback }: { sub: Submission; onRevise: () => void; onReadback: () => void; showReadback: boolean }) {
  const readback = sub.approved && <button className={`${s.btn} ${s.ghost}`} onClick={onReadback}>{showReadback ? "Ẩn" : "Xem"} bản đã duyệt v{sub.approved.version}</button>;
  if (sub.status === "submitted") return <div className={`${s.notice} ${s.info}`}>Hồ sơ đã gửi và đang chờ GoVietStay xem. Trong lúc chờ, thông tin được khóa để khỏi lệch. {readback}</div>;
  if (sub.status === "returned") return <div className={s.notice}>GoVietStay cần bổ sung {Object.keys(sub.returned).length} mục. Chỉ các mục đó mở để sửa; phần khác giữ nguyên.
    <ul>{Object.entries(sub.returned).map(([k, v]) => <li key={k}><b>{REVIEW_KEYS.find(r => r.key === k)?.label ?? k}:</b> {v}</li>)}</ul>{readback}</div>;
  if (sub.status === "approved") return <div className={`${s.notice} ${s.ok}`}>Đã duyệt bản v{sub.approved?.version}. Muốn đổi thông tin, bấm <b>Sửa thông tin</b>: bản đã duyệt vẫn giữ nguyên cho tới khi bản mới được duyệt.
    <div className={s.row} style={{ marginTop: 8 }}><button className={s.btn} onClick={onRevise}>Sửa thông tin</button>{readback}</div></div>;
  if (sub.status === "rejected") return <div className={s.notice}>GoVietStay chưa duyệt hồ sơ: {sub.reviewNote}
    <div style={{ marginTop: 8 }}><button className={s.btn} onClick={onRevise}>Sửa và gửi lại</button></div></div>;
  if (sub.approved) return <div className={`${s.notice} ${s.info}`}>Đang sửa. Bản đã duyệt v{sub.approved.version} vẫn là bản đang dùng. {readback}</div>;
  return null;
}

function ReturnedNotes({ sub, step }: { sub: Submission; step: number }) {
  if (sub.status !== "returned") return null;
  const here = REVIEW_KEYS.filter(r => r.step === step && sub.returned[r.key]);
  if (!here.length) return <p className={s.hint}>Bước này không cần sửa.</p>;
  return <div className={s.notice}>{here.map(r => <div key={r.key}><b>{r.label}:</b> {sub.returned[r.key]}</div>)}</div>;
}

type EditFn = (k: string, p: Partial<SubmissionData> | ((cur: Submission) => Partial<SubmissionData>)) => void;
function FieldErr({ show, msg }: { show: boolean; msg?: string }) {
  return show && msg ? <span className={s.err}>{msg}</span> : null;
}

type SetField = <K extends keyof Listing>(f: K, v: Listing[K]) => void;

function StepBasic({ l, setField, can, touched }: { l: Listing; setField: SetField; can: (key: string) => boolean; touched: boolean }) {
  const e = basicErrors(l);
  // Show a field's error only after the owner has left that field (or once the file was sent back).
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  const mark = (k: string) => setSeen(v => (v.has(k) ? v : new Set(v).add(k)));
  const on = (k: string) => touched || seen.has(k);
  return (
    <div className={s.grid}>
      <div><b>Loại chỗ ở *</b>
        <div className={s.types} role="radiogroup" aria-label="Loại chỗ ở">
          {PROPERTY_TYPES.map(p => <label key={p.value}><input type="radio" name="ptype" disabled={!can("listing.type")} checked={l.type === p.value} onChange={() => { setField("type", p.value); mark("type"); }} />{p.label}</label>)}
        </div><FieldErr show={on("type")} msg={e.type} /></div>
      <label className={s.f}>Tên chỗ ở *<input type="text" disabled={!can("listing.name")} value={l.name} onChange={x => setField("name", x.target.value)} onBlur={() => mark("name")} placeholder="VD: Villa Biển Xanh" autoComplete="off" /><FieldErr show={on("name")} msg={e.name} /></label>
      <div className={`${s.grid} ${s.two}`}>
        <label className={s.f}>Tỉnh / thành *<select disabled={!can("listing.location")} value={l.city} onChange={x => { setField("city", x.target.value); mark("city"); }}><option value="">Chọn</option>{PILOT_CITIES.map(c => <option key={c}>{c}</option>)}<option value={OTHER_CITY}>Nơi khác (ghi rõ ở ô địa chỉ)</option></select><FieldErr show={on("city") || l.city === OTHER_CITY} msg={e.city} /></label>
        <label className={s.f}>Địa chỉ <small>(có thể bổ sung sau)</small><input type="text" disabled={!can("listing.location")} value={l.address} onChange={x => setField("address", x.target.value)} /></label>
      </div>
      <label className={s.f}>Link Google Maps <small>(không bắt buộc)</small><input type="url" inputMode="url" disabled={!can("listing.location")} value={l.mapsUrl} onChange={x => setField("mapsUrl", x.target.value.trim())} onBlur={() => mark("mapsUrl")} placeholder="https://maps.app.goo.gl/..." /><FieldErr show={on("mapsUrl")} msg={e.mapsUrl} /></label>
      <div className={`${s.grid} ${s.two}`}>
        <label className={s.f}>Người liên hệ *<input type="text" disabled={!can("listing.contact")} value={l.contactName} onChange={x => setField("contactName", x.target.value)} onBlur={() => mark("contactName")} autoComplete="name" /><FieldErr show={on("contactName")} msg={e.contactName} /></label>
        <label className={s.f}>Số điện thoại / Zalo *<input type="tel" inputMode="tel" disabled={!can("listing.contact")} value={l.contactPhone} onChange={x => setField("contactPhone", x.target.value)} onBlur={() => mark("contactPhone")} autoComplete="tel" /><FieldErr show={on("contactPhone")} msg={e.contactPhone} /></label>
      </div>
      <label className={s.f}>Anh/chị là *<select disabled={!can("listing.authority")} value={l.authority} onChange={x => { setField("authority", x.target.value as Listing["authority"]); mark("authority"); }}>
        <option value="">Chọn</option><option value="owner">Chủ sở hữu</option><option value="manager">Quản lý được chủ ủy quyền</option><option value="agent">Đại lý / môi giới</option></select><FieldErr show={on("authority")} msg={e.authority} /></label>
      <label className={s.check}><input type="checkbox" disabled={!can("listing.authority")} checked={l.authorityConfirmed} onChange={x => { setField("authorityConfirmed", x.target.checked); mark("authorityConfirmed"); }} />
        <span>Tôi xác nhận có quyền cho thuê chỗ ở này (hoặc được chủ ủy quyền). GoVietStay có thể hỏi giấy tờ khi xác minh, không đăng công khai. *</span></label><FieldErr show={on("authorityConfirmed")} msg={e.authorityConfirmed} />
      <label className={s.f}>Mô tả ngắn <small>(có thể bổ sung sau)</small><textarea disabled={!can("listing.description")} value={l.description} onChange={x => setField("description", x.target.value)} maxLength={2000} /></label>
    </div>
  );
}

function StepUnits({ sub, edit }: { sub: Submission; edit: EditFn }) {
  const whole = isWholeType(sub.listing.type);
  const add = (kind: Unit["kind"]) => edit("units", { units: [...sub.units, { id: newId(), kind, name: kind === "whole" ? (sub.listing.name || "Nguyên căn") : "", quantity: 1, bedrooms: "", beds: "", maxAdults: kind === "whole" ? "" : "2", maxChildren: "", areaSqm: "" }] });
  const upd = (id: string, p: Partial<Unit>) => edit("units", { units: sub.units.map(u => u.id === id ? { ...u, ...p } : u) });
  const del = (id: string) => edit("units", { units: sub.units.filter(u => u.id !== id), rates: sub.rates.filter(r => r.unitId !== id), ranges: sub.ranges.filter(r => r.unitId !== id), photos: sub.photos.map(p => p.unitId === id ? { ...p, unitId: null } : p) });
  return (
    <div className={s.grid}>
      <p className={s.hint}>{whole ? "Cho thuê nguyên căn: thêm một căn, ghi số phòng ngủ và số khách tối đa." : "Khách sạn/resort: thêm từng hạng phòng và số phòng của hạng đó."}</p>
      {sub.units.map(u => { const e = unitErrors(u); return (
        <div key={u.id} className={s.sub}>
          <div className={`${s.grid} ${s.two}`}>
            <label className={s.f}>Tên {u.kind === "whole" ? "căn" : "hạng phòng"} *<input type="text" value={u.name} onChange={x => upd(u.id, { name: x.target.value })} />{e.name && <span className={s.err}>{e.name}</span>}</label>
            <label className={s.f}>Kiểu<select value={u.kind} onChange={x => upd(u.id, { kind: x.target.value as Unit["kind"], quantity: 1 })}><option value="whole">Nguyên căn</option><option value="room">Hạng phòng</option></select></label>
            {u.kind === "room" && <label className={s.f}>Số phòng của hạng này *<input type="number" inputMode="numeric" min={1} value={u.quantity} onChange={x => upd(u.id, { quantity: Number(x.target.value) })} />{e.quantity && <span className={s.err}>{e.quantity}</span>}</label>}
            <label className={s.f}>Số phòng ngủ<input type="number" inputMode="numeric" min={0} value={u.bedrooms} onChange={x => upd(u.id, { bedrooms: x.target.value })} /></label>
            <label className={s.f}>Giường<input type="text" value={u.beds} onChange={x => upd(u.id, { beds: x.target.value })} placeholder="VD: 3 giường đôi, 2 đơn" /></label>
            <label className={s.f}>Người lớn tối đa *<input type="number" inputMode="numeric" min={1} value={u.maxAdults} onChange={x => upd(u.id, { maxAdults: x.target.value })} />{e.maxAdults && <span className={s.err}>{e.maxAdults}</span>}</label>
            <label className={s.f}>Trẻ em tối đa<input type="number" inputMode="numeric" min={0} value={u.maxChildren} onChange={x => upd(u.id, { maxChildren: x.target.value })} /></label>
            <label className={s.f}>Diện tích (m²)<input type="number" inputMode="numeric" min={0} value={u.areaSqm} onChange={x => upd(u.id, { areaSqm: x.target.value })} /></label>
          </div>
          <button type="button" className={`${s.btn} ${s.danger}`} onClick={() => del(u.id)}>Xóa {u.kind === "whole" ? "căn" : "hạng phòng"} này</button>
        </div>); })}
      <div className={s.row}>
        <button type="button" className={`${s.btn} ${whole ? "" : s.ghost}`} onClick={() => add("whole")}>＋ Thêm căn nguyên căn</button>
        <button type="button" className={`${s.btn} ${whole ? s.ghost : ""}`} onClick={() => add("room")}>＋ Thêm hạng phòng</button>
      </div>
    </div>
  );
}

type Upload = { name: string; state: "working" | "done" | "error"; msg?: string; file?: File };

function StepPhotos({ sub, edit }: { sub: Submission; edit: EditFn }) {
  const [uploads, setUploads] = useState<Upload[]>([]);
  const subRef = useRef(sub); subRef.current = sub;
  const room = MAX_PHOTOS - sub.photos.length;

  const run = async (files: File[]) => {
    const take = files.slice(0, Math.max(0, MAX_PHOTOS - subRef.current.photos.length));
    if (files.length > take.length) setUploads(v => [...v, { name: `${files.length - take.length} ảnh`, state: "error", msg: `Tối đa ${MAX_PHOTOS} ảnh mỗi chỗ ở.` }]);
    for (const f of take) {
      setUploads(v => [...v.filter(u => u.name !== f.name), { name: f.name, state: "working", file: f }]);
      try {
        const p = await processPhoto(f);
        if (subRef.current.photos.length >= MAX_PHOTOS) throw new Error(`Tối đa ${MAX_PHOTOS} ảnh.`);
        edit("photos", cur => ({ photos: [...cur.photos, { id: newId(), unitId: null, caption: "", ...p }].slice(0, MAX_PHOTOS) }));
        setUploads(v => v.map(u => u.name === f.name ? { name: f.name, state: "done", msg: `${Math.round(p.bytes / 1024)} KB · ${p.mime.replace("image/", "")}` } : u));
      } catch (e) {
        setUploads(v => v.map(u => u.name === f.name ? { ...u, state: "error", msg: e instanceof Error ? e.message : String(e) } : u));
      }
    }
  };
  const upd = (id: string, patch: Partial<SubmissionData["photos"][number]>) => edit("photos", { photos: sub.photos.map(p => p.id === id ? { ...p, ...patch } : p) });
  const move = (id: string, d: -1 | 1) => { const i = sub.photos.findIndex(p => p.id === id); const j = i + d; if (j < 0 || j >= sub.photos.length) return; const arr = [...sub.photos]; [arr[i], arr[j]] = [arr[j], arr[i]]; edit("photos", { photos: arr }); };

  return (
    <div className={s.grid}>
      <p className={s.hint}>Nên có ít nhất {RECOMMENDED_PHOTOS} ảnh thật của chỗ ở. Ảnh được thu nhỏ ngay trên máy trước khi lưu. Ảnh đầu tiên là ảnh bìa.</p>
      <label className={`${s.btn} ${s.big} ${s.pickPhotos} ${room <= 0 ? s.off : ""}`}>
        📷 {sub.photos.length ? "Thêm ảnh" : "Chọn ảnh từ điện thoại"} ({sub.photos.length}/{MAX_PHOTOS})
        <input className={s.fileHidden} type="file" accept="image/*" multiple disabled={room <= 0} onChange={x => { const fs = Array.from(x.target.files ?? []); x.target.value = ""; void run(fs); }} data-testid="photo-input" />
      </label>
      <p className={s.hint}>Chọn nhiều ảnh một lần được. Ảnh HEIC trên iPhone: chọn từ Thư viện ảnh, máy tự chuyển sang JPG.</p>
      {uploads.length > 0 && <div className={s.up} aria-live="polite">{uploads.map(u => (
        <div key={u.name}>{u.state === "working" ? "⏳" : u.state === "done" ? "✓" : "⚠"} {u.name} {u.msg && <span className={u.state === "error" ? s.err : s.hint}>· {u.msg}</span>}
          {u.state === "error" && u.file && <button type="button" className={`${s.btn} ${s.ghost}`} style={{ minHeight: 32, padding: "2px 10px", marginLeft: 6 }} onClick={() => void run([u.file!])}>Thử lại</button>}</div>))}</div>}
      <div className={s.photos}>{sub.photos.map((p, i) => (
        <figure key={p.id} className={s.photo} style={{ margin: 0 }}>
          <img src={p.dataUrl} alt={p.caption || `Ảnh ${i + 1}`} />
          <div>
            <select value={p.unitId ?? ""} onChange={x => upd(p.id, { unitId: x.target.value || null })} aria-label="Ảnh của">
              <option value="">Toàn khu</option>{sub.units.map(u => <option key={u.id} value={u.id}>{u.name || "Phòng/căn"}</option>)}
            </select>
            <input type="text" value={p.caption} placeholder="Chú thích" onChange={x => upd(p.id, { caption: x.target.value })} style={{ minHeight: 36, fontSize: 14, padding: "4px 8px" }} />
            <span className={s.row}>
              <button type="button" className={`${s.btn} ${s.ghost}`} style={{ minHeight: 32, padding: "2px 8px" }} onClick={() => move(p.id, -1)} aria-label="Lên trước">↑</button>
              <button type="button" className={`${s.btn} ${s.ghost}`} style={{ minHeight: 32, padding: "2px 8px" }} onClick={() => move(p.id, 1)} aria-label="Xuống sau">↓</button>
              <button type="button" className={`${s.btn} ${s.danger}`} style={{ minHeight: 32, padding: "2px 8px" }} onClick={() => edit("photos", { photos: sub.photos.filter(x => x.id !== p.id) })}>Xóa</button>
            </span>
          </div>
        </figure>))}</div>
      <label className={s.check}><input type="checkbox" checked={sub.listing.photoRightsConfirmed} onChange={x => edit("photos", { listing: { photoRightsConfirmed: x.target.checked } as Listing })} />
        <span>Tôi xác nhận ảnh là của tôi hoặc tôi được phép dùng, và đồng ý để GoVietStay dùng ảnh khi giới thiệu chỗ ở này.</span></label>
    </div>
  );
}

function UnitSelect({ units, v, on }: { units: Unit[]; v: string; on: (v: string) => void }) {
  return <select value={v} onChange={x => on(x.target.value)}>{units.map(u => <option key={u.id} value={u.id}>{u.name || "Phòng/căn"}</option>)}</select>;
}

function StepRates({ sub, edit, unitIds, today }: { sub: Submission; edit: EditFn; unitIds: string[]; today: string }) {
  const first = sub.units[0]?.id ?? "";
  const addRate = () => edit("rates", { rates: [...sub.rates, { id: newId(), unitId: first, from: "", to: "", weekdayVnd: "", weekendVnd: "", minNights: "1", note: "" }] });
  const updRate = (id: string, p: Partial<RatePeriod>) => edit("rates", { rates: sub.rates.map(r => r.id === id ? { ...r, ...p } : r) });
  if (!sub.units.length) return <p className={s.notice}>Thêm ít nhất một phòng/căn ở bước 2 trước, rồi nhập giá và ngày cho phòng/căn đó.</p>;
  return (
    <div className={s.grid}>
      <h3 className={s.h}>Giá theo giai đoạn (VND, giá anh/chị muốn nhận)</h3>
      <p className={s.hint}>Mỗi giai đoạn một dòng, không trùng ngày. Ngày lễ có giá khác thì tạo giai đoạn riêng.</p>
      {sub.rates.map(r => { const e = rateErrors(r, sub.rates, unitIds); const st = r.from && r.to ? rateStatus(r, today) : null; return (
        <div key={r.id} className={s.sub}>
          <div className={`${s.grid} ${s.two}`}>
            <label className={s.f}>Phòng/căn<UnitSelect units={sub.units} v={r.unitId} on={v => updRate(r.id, { unitId: v })} /></label>
            <label className={s.f}>Số đêm tối thiểu<input type="number" inputMode="numeric" min={1} value={r.minNights} onChange={x => updRate(r.id, { minNights: x.target.value })} />{e.minNights && r.minNights && <span className={s.err}>{e.minNights}</span>}</label>
            <label className={s.f}>Giá từ ngày<input type="date" value={r.from} onChange={x => updRate(r.id, { from: x.target.value })} />{e.from && r.from && <span className={s.err}>{e.from}</span>}</label>
            <label className={s.f}>Giá đến ngày<input type="date" value={r.to} min={r.from || undefined} onChange={x => updRate(r.id, { to: x.target.value })} />{e.to && r.to && <span className={s.err}>{e.to}</span>}</label>
            <label className={s.f}>Giá ngày thường (CN–T5)<input type="text" inputMode="numeric" value={r.weekdayVnd} onChange={x => updRate(r.id, { weekdayVnd: x.target.value })} onBlur={x => updRate(r.id, { weekdayVnd: formatVnd(x.target.value).replace(" ₫", "") })} placeholder="VD: 5.000.000" />{e.weekdayVnd && r.weekdayVnd && <span className={s.err}>{e.weekdayVnd}</span>}</label>
            <label className={s.f}>Giá cuối tuần (T6–T7)<input type="text" inputMode="numeric" value={r.weekendVnd} onChange={x => updRate(r.id, { weekendVnd: x.target.value })} onBlur={x => updRate(r.id, { weekendVnd: formatVnd(x.target.value).replace(" ₫", "") })} placeholder="Để trống nếu như ngày thường" />{e.weekendVnd && r.weekendVnd && <span className={s.err}>{e.weekendVnd}</span>}</label>
          </div>
          <label className={s.f}>Ghi chú<input type="text" value={r.note} onChange={x => updRate(r.id, { note: x.target.value })} placeholder="VD: đã gồm ăn sáng, phụ thu Tết" /></label>
          {(!r.from || !r.to || !r.weekdayVnd) && <p className={s.hint}>Điền ngày bắt đầu, ngày kết thúc và giá ngày thường để dòng giá này có hiệu lực.</p>}
          <div className={s.row}>{st && <span className={s.hint}>{st === "expired" ? "Giai đoạn đã hết hạn" : st === "upcoming" ? "Sắp áp dụng" : "Đang áp dụng"}</span>}
            <button type="button" className={`${s.btn} ${s.danger}`} onClick={() => edit("rates", { rates: sub.rates.filter(x => x.id !== r.id) })}>Xóa dòng giá</button></div>
        </div>); })}
      <button type="button" className={`${s.btn} ${s.ghost}`} onClick={addRate}>＋ Thêm giai đoạn giá</button>
    </div>
  );
}

const WEEK = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

/** The quickest action: tap a day to mark it open for sale, blocked, or clear. */
export function Availability({ sub, edit, unitIds, today, disabled }: { sub: Submission; edit: EditFn; unitIds: string[]; today: string; disabled: boolean }) {
  const [picked, setUnitId] = useState(sub.units[0]?.id ?? "");
  const [openMsg, setOpenMsg] = useState("");
  const [offset, setOffset] = useState(0);
  const [showRows, setShowRows] = useState(false);
  const unitId = unitIds.includes(picked) ? picked : sub.units[0]?.id ?? "";
  if (!sub.units.length) return null;
  const [y, m] = today.split("-").map(Number);
  const months = [0, 1].map(k => { const d = new Date(Date.UTC(y, m - 1 + offset + k, 1)); return { y: d.getUTCFullYear(), m: d.getUTCMonth() }; });
  const toggle = (day: string) => edit("ranges", cur => ({ ranges: setDayKind(cur.ranges, unitId, day, nextKind(dayKind(cur.ranges, unitId, day)), newId) }));
  const setRange = (kind: "open" | "blocked" | "none", days: string[]) => edit("ranges", cur => ({ ranges: days.reduce((acc, d) => setDayKind(acc, unitId, d, kind, newId), cur.ranges) }));
  const mine = sub.ranges.filter(r => r.unitId === unitId);
  const upcoming = (n: number) => Array.from({ length: n }, (_, i) => new Date(Date.parse(today + "T00:00:00Z") + i * 86400000).toISOString().slice(0, 10));
  // Quick buttons open only days that already have a price for this unit.
  const priced = (d: string) => sub.rates.some(r => r.unitId === unitId && r.from && r.to && r.weekdayVnd && r.from <= d && d <= r.to);
  const openDays = (days: string[]) => {
    const free = days.filter(d => dayKind(sub.ranges, unitId, d) !== "blocked");
    const ok = free.filter(priced);
    if (!ok.length) { setOpenMsg("Chưa có giá cho những ngày này. Nhập giá ở trên trước, rồi bấm lại."); return; }
    setRange("open", ok);
    setOpenMsg(ok.length < free.length ? `Đã mở ${ok.length} ngày có giá; ${free.length - ok.length} ngày chưa có giá nên chưa mở.` : `Đã mở ${ok.length} ngày.`);
  };
  return (
    <div className={s.grid} style={{ marginTop: 16 }} data-testid="availability">
      <h3 className={s.h}>Lịch trống</h3>
      <p className={s.hint}>Chạm một ngày: <b>mở bán</b> → <b>khóa</b> → bỏ chọn. Cập nhật lúc nào cũng được, kể cả khi hồ sơ đã duyệt, không cần duyệt lại. GoVietStay luôn hỏi lại anh/chị trước khi báo giá cho khách.</p>
      <fieldset disabled={disabled} className={s.grid}>
        {sub.units.length > 1 && <label className={s.f}>Phòng/căn<UnitSelect units={sub.units} v={unitId} on={setUnitId} /></label>}
        <div className={s.row}>
          <button type="button" className={`${s.btn} ${s.ghost}`} onClick={() => openDays(upcoming(30))} data-testid="open30">Mở bán 30 ngày tới</button>
          <button type="button" className={`${s.btn} ${s.ghost}`} onClick={() => openDays(upcoming(60).filter(d => { const w = new Date(d + "T00:00:00Z").getUTCDay(); return w >= 0 && w <= 4; }))}>Mở ngày thường 60 ngày</button>
        </div>
        {openMsg && <p className={s.hint} role="status" data-testid="open-msg">{openMsg}</p>}
        <div className={s.row}>
          <button type="button" className={`${s.btn} ${s.ghost}`} disabled={offset <= 0} onClick={() => setOffset(offset - 1)} aria-label="Tháng trước">←</button>
          <span className={s.hint}><i className={s.lgOpen} /> mở bán · <i className={s.lgBlock} /> khóa · <i className={s.lgNone} /> chưa chọn</span>
          <button type="button" className={`${s.btn} ${s.ghost}`} disabled={offset >= 22} onClick={() => setOffset(offset + 1)} aria-label="Tháng sau">→</button>
        </div>
        <div className={s.months}>
          {months.map(({ y: yy, m: mm }) => { const days = monthDays(yy, mm); const lead = (new Date(Date.UTC(yy, mm, 1)).getUTCDay() + 6) % 7; return (
            <div key={`${yy}-${mm}`}>
              <b>Tháng {mm + 1}/{yy}</b>
              <div className={s.cal} role="grid" aria-label={`Tháng ${mm + 1}/${yy}`}>
                {WEEK.map(w => <span key={w} className={s.wk}>{w}</span>)}
                {Array.from({ length: lead }, (_, i) => <span key={"e" + i} />)}
                {days.map(d => { const k = dayKind(sub.ranges, unitId, d); const past = d < today; return (
                  <button type="button" key={d} disabled={past} className={`${s.day} ${s["d-" + k]}`} onClick={() => toggle(d)}
                    aria-label={`${d}: ${k === "open" ? "mở bán" : k === "blocked" ? "khóa" : "chưa chọn"}`} data-day={d}>{Number(d.slice(8))}</button>); })}
              </div>
            </div>); })}
        </div>
        <button type="button" className={`${s.btn} ${s.ghost}`} onClick={() => setShowRows(v => !v)}>{showRows ? "Ẩn" : "Xem"} danh sách khoảng ngày ({mine.length})</button>
        {showRows && <ul>{mine.map(r => { const e = rangeErrors(r, sub.ranges, unitIds); return <li key={r.id}>{r.from} → {r.to}: {r.kind === "open" ? "mở bán" : "khóa"}{e.from ? <span className={s.err}> · {e.from}</span> : null}</li>; })}</ul>}
      </fieldset>
    </div>
  );
}

function StepTerms({ l, setField }: { l: Listing; setField: SetField }) {
  const money = (f: "cleaningFeeVnd" | "extraGuestFeeVnd") => ({
    value: l[f], inputMode: "numeric" as const, type: "text",
    onChange: (x: React.ChangeEvent<HTMLInputElement>) => setField(f, x.target.value),
    onBlur: (x: React.FocusEvent<HTMLInputElement>) => setField(f, formatVnd(x.target.value).replace(" ₫", "")),
  });
  return (
    <div className={s.grid}>
      <div className={`${s.grid} ${s.two}`}>
        <label className={s.f}>Hồ bơi<select value={l.pool} onChange={x => setField("pool", x.target.value as Listing["pool"])}><option value="">Chọn</option><option value="private">Hồ bơi riêng</option><option value="shared">Hồ bơi chung</option><option value="none">Không có</option></select></label>
        <label className={s.f}>Số phòng tắm<input type="number" inputMode="numeric" min={0} value={l.bathrooms} onChange={x => setField("bathrooms", x.target.value)} /></label>
        <label className={s.f}>Phí dọn dẹp (VND/lượt)<input {...money("cleaningFeeVnd")} placeholder="Để trống nếu đã gồm" /></label>
        <label className={s.f}>Phụ thu thêm khách (VND/người/đêm)<input {...money("extraGuestFeeVnd")} /></label>
      </div>
      <label className={s.check}><input type="checkbox" checked={l.vatIncluded} onChange={x => setField("vatIncluded", x.target.checked)} /><span>Giá đã gồm VAT</span></label>
      <label className={s.f}>Nội quy nhà <small>(giờ nhận/trả, thú cưng, tiệc, tiếng ồn, BBQ…)</small><textarea value={l.houseRules} onChange={x => setField("houseRules", x.target.value)} maxLength={2000} /></label>
      <label className={s.f}>Điều kiện hủy và đặt cọc của chủ<textarea value={l.cancellation} onChange={x => setField("cancellation", x.target.value)} maxLength={1000} placeholder="VD: hủy trước 7 ngày hoàn cọc; sau đó không hoàn" /></label>
      <label className={s.check}><input type="checkbox" checked={l.photoRightsConfirmed} onChange={x => setField("photoRightsConfirmed", x.target.checked)} /><span>Tôi xác nhận quyền dùng ảnh đã tải lên.</span></label>
      <p className={s.hint}>Điều khoản hợp tác GoVietStay trao đổi riêng với anh/chị sau khi xem hồ sơ.</p>
    </div>
  );
}
