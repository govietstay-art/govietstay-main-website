"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { MOMENTS, MOMENT_KINDS, type MomentKind } from "./moments";
import { Shield } from "./VerifyChecker";

const SAVED_KEY = "gvs-moments-saved";
const PAGE = "https://www.govietstay.com/social";

type Filter = MomentKind | "all" | "saved";

/* Saved postcards live in localStorage only. A tiny store keeps React and storage in step. */
const listeners = new Set<() => void>();
let memory = "[]";
function savedSnapshot(): string {
  try {
    return localStorage.getItem(SAVED_KEY) || "[]";
  } catch {
    return memory;
  }
}
function subscribeSaved(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => e.key === SAVED_KEY && fn();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}
function writeSaved(ids: string[]) {
  memory = JSON.stringify(ids);
  try {
    localStorage.setItem(SAVED_KEY, memory);
  } catch {
    /* private mode: keep it for this visit only */
  }
  listeners.forEach((fn) => fn());
}
function parseSaved(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
const noop = () => () => {};

/** Copies text; true only when the browser confirms the copy. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the older method */
  }
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(el);
  return ok;
}

/** Day number in Vietnam (UTC+7), so "today's moment" changes at local midnight. */
function vietnamDay(): number {
  return Math.floor((Date.now() + 7 * 3600 * 1000) / 86400000);
}
const noSub = () => () => {};

/** Clock for Vietnam time. Renders a plain note on the server, the live time after hydration. */
function VietnamClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", weekday: "short" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const t = window.setInterval(tick, 30000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <p className="mo-clock" aria-live="off">
      <span className="mo-dot" aria-hidden="true" />
      {now ? <>It is <b>{now}</b> in Vietnam right now (UTC+7)</> : <>Vietnam time is UTC+7</>}
    </p>
  );
}

export default function Moments() {
  const [filter, setFilter] = useState<Filter>("all");
  const savedRaw = useSyncExternalStore(subscribeSaved, savedSnapshot, () => "[]");
  const saved = useMemo(() => parseSaved(savedRaw), [savedRaw]);
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const [note, setNote] = useState<{ id: string; text: string } | null>(null);
  const [lit, setLit] = useState<string | null>(null);
  const rail = useRef<HTMLUListElement>(null);
  const day = useSyncExternalStore(noSub, vietnamDay, () => -1);
  const today = MOMENTS[day < 0 ? 0 : day % MOMENTS.length];
  const dateLabel = day < 0 ? "" : new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", weekday: "long", day: "numeric", month: "long" }).format(new Date());

  const visible = useMemo(
    () => MOMENTS.filter((m) => (filter === "all" ? true : filter === "saved" ? saved.includes(m.id) : m.kind === filter)),
    [filter, saved],
  );

  const show = useCallback((id: string) => {
    const el = document.getElementById(`m-${id}`);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center", inline: "center" });
    el.focus({ preventScroll: true });
    setLit(id);
    window.setTimeout(() => setLit((x) => (x === id ? null : x)), 1600);
  }, []);

  const pick = (f: Filter) => (e: React.MouseEvent) => {
    e.preventDefault();
    setFilter(f);
    if (rail.current) rail.current.scrollLeft = 0;
  };

  const surprise = () => {
    const pool = visible.length > 1 ? visible : MOMENTS;
    if (pool !== visible) setFilter("all");
    const choices = pool.filter((m) => m.id !== lit);
    const m = choices[Math.floor(Math.random() * choices.length)];
    window.setTimeout(() => show(m.id), pool !== visible ? 60 : 0);
  };

  const toggleSave = (id: string) => {
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    writeSaved(next);
    if (filter === "saved" && next.length === 0) setFilter("all");
  };

  const share = async (id: string, title: string) => {
    const url = `${PAGE}#m-${id}`;
    const data = { title: `${title} · A moment in Vietnam`, text: `${title}, a moment in Vietnam from GoVietStay`, url };
    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      try {
        await navigator.share(data);
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    if (await copyText(url)) {
      setNote({ id, text: "Link copied" });
      window.setTimeout(() => setNote((n) => (n?.id === id ? null : n)), 2200);
    } else {
      window.prompt("Copy this link:", url);
    }
  };

  const firstOf = (k: MomentKind) => MOMENTS.find((m) => m.kind === k)?.id;

  return (
    <section className="part mo" id="moments" aria-labelledby="mo-h">
      <div className="mo-head">
        <div>
          <p className="eyebrow">A moment in Vietnam</p>
          <h2 className="title" id="mo-h">Vietnam in 60 seconds</h2>
          <p className="lp">Real photos from around Vietnam, each with a short local story. Nothing to book here. Look around, then share a postcard with someone who would love it.</p>
        </div>
        <VietnamClock />
      </div>

      <article className="mo-today" aria-labelledby="mo-today-t">
        <figure>
          <img src={today.img} alt={today.alt} loading="eager" decoding="async" />
        </figure>
        <div className="mo-today-b">
          <p className="mo-where">Today&apos;s moment{dateLabel ? ` · ${dateLabel}` : ""}</p>
          <h3 id="mo-today-t">{today.place}</h3>
          <p>{today.story}</p>
          <details className="mo-dyk">
            <summary>Did you know?</summary>
            <p>{today.detail}</p>
          </details>
          <p className="mo-act2">
            <a className="go" href={today.href}>{today.linkLabel}</a>
            {ready && (
              <button type="button" onClick={() => share(today.id, today.place)}>
                {note?.id === today.id ? note.text : "Share"}
              </button>
            )}
          </p>
          <p className="caption">A new moment every day, Vietnam time. Photo from our collection, not taken today.</p>
        </div>
      </article>

      <div className="mo-chips" role="group" aria-label="Show moments">
        <a href="#moments" className="mo-chip" aria-current={filter === "all" ? "true" : undefined} onClick={pick("all")}>All</a>
        {MOMENT_KINDS.map((k) => (
          <a key={k.id} href={`#m-${firstOf(k.id)}`} className="mo-chip" aria-current={filter === k.id ? "true" : undefined} onClick={pick(k.id)}>
            {k.label}
          </a>
        ))}
        {saved.length > 0 && (
          <button type="button" className="mo-chip" aria-pressed={filter === "saved"} onClick={() => setFilter("saved")}>
            ♥ Saved ({saved.length})
          </button>
        )}
        {ready && (
          <button type="button" className="mo-chip mo-surprise" onClick={surprise}>
            ✦ Surprise me
          </button>
        )}
      </div>

      <ul className="mo-rail" ref={rail} aria-live="polite">
        {MOMENTS.map((m, i) => {
          const on = visible.includes(m);
          const isSaved = saved.includes(m.id);
          const kind = MOMENT_KINDS.find((k) => k.id === m.kind)?.label;
          return (
            <li key={m.id} hidden={!on}>
              <article className={`mo-card${lit === m.id ? " lit" : ""}`} id={`m-${m.id}`} tabIndex={-1} aria-labelledby={`m-${m.id}-t`}>
                <figure>
                  <img src={m.img} alt={m.alt} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                  <figcaption><span>{kind}</span> · Real photo</figcaption>
                </figure>
                <div className="mo-body">
                  <p className="mo-where">{m.region}</p>
                  <h3 id={`m-${m.id}-t`}>{m.place}</h3>
                  <p>{m.story}</p>
                  <p className="mo-detail"><b>Local detail:</b> {m.detail}</p>
                  <div className="mo-act">
                    <a className="go" href={m.href}>{m.linkLabel}</a>
                    {ready && <span className="mo-btns">
                      <button type="button" onClick={() => share(m.id, m.place)} aria-label={`Share ${m.place}`}>
                        {note?.id === m.id ? note.text : "Share"}
                      </button>
                      <button type="button" onClick={() => toggleSave(m.id)} aria-pressed={isSaved} aria-label={isSaved ? `Remove ${m.place} from saved` : `Save ${m.place}`}>
                        {isSaved ? "♥" : "♡"}
                      </button>
                    </span>}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <p className="mo-safe">
        <Shield kind="check" size={18} /> Before you pay anyone for a trip, <a href="#check">check that the contact or payment link is really GoVietStay</a>.
        <span className="caption"> Saved postcards stay on this device only. No sign-in, nothing sent to us.</span>
      </p>
    </section>
  );
}
