"use client";
import { useEffect, useRef, useState } from "react";
import { OFFICIAL_COUNT, OFFICIAL_WHATSAPP, verifyAll, type Check } from "../../../../lib/social/verify";

/* Illustrations only: made-up look-alikes and our public number. */
const EXAMPLES = ["+84 93 776 26 07", "g0vietstay.com", "govietstay.com.secure-pay.net", "t.me/GoVietStay_support"];
const EXAMPLE_VALUES = EXAMPLES;

const STEPS = ["Reading the address", `Comparing with ${OFFICIAL_COUNT} official addresses`, "Looking for look-alike letters"];

export function Shield({ kind = "check", size = 18 }: { kind?: "check" | "alert" | "x" | "plain"; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2.5 4 5.6v6.1c0 4.7 3.3 8.6 8 9.8 4.7-1.2 8-5.1 8-9.8V5.6L12 2.5Z" fill="currentColor" opacity=".18" />
      <path d="M12 2.5 4 5.6v6.1c0 4.7 3.3 8.6 8 9.8 4.7-1.2 8-5.1 8-9.8V5.6L12 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      {kind === "check" && <path d="m8.3 12.2 2.6 2.6 4.9-5.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === "alert" && <path d="M12 7.8v5M12 16.2v.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />}
      {kind === "x" && <path d="m9.2 9.2 5.6 5.6m0-5.6-5.6 5.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
    </svg>
  );
}

const TONE: Record<Check["verdict"], { cls: string; icon: "check" | "alert" | "x"; label: string }> = {
  official: { cls: "ok", icon: "check", label: "On our official list" },
  other: { cls: "mid", icon: "alert", label: "Ours, but not for guests" },
  caution: { cls: "mid", icon: "alert", label: "Unusual form, don't pay" },
  name: { cls: "mid", icon: "alert", label: "Name matches, check the link" },
  notlisted: { cls: "mid", icon: "alert", label: "Not on our official list" },
  unclear: { cls: "mid", icon: "alert", label: "Can't check this here" },
  lookalike: { cls: "bad", icon: "x", label: "Look-alike, not ours" },
};

export default function VerifyChecker() {
  const [value, setValue] = useState("");
  const [results, setResults] = useState<Check[] | null>(null);
  const [step, setStep] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const out = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  // Any link to #check (hero button, the floating button) puts the cursor in the field.
  useEffect(() => {
    const focus = () => window.setTimeout(() => input.current?.focus({ preventScroll: true }), 350);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.('a[href="#check"]');
      if (a) focus();
    };
    document.addEventListener("click", onClick);
    if (location.hash === "#check") focus();
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  // While the checker itself is on screen, the floating "Verify" shortcut steps aside.
  useEffect(() => {
    const el = document.getElementById("check");
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => document.documentElement.classList.toggle("vx-on", e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => {
      io.disconnect();
      document.documentElement.classList.remove("vx-on");
    };
  }, []);

  function run(text: string) {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    const r = verifyAll(text);
    if (!r.length) {
      setResults(null);
      setStep(-1);
      input.current?.focus();
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(-1);
      setResults(r);
      window.setTimeout(() => out.current?.focus(), 0);
      return;
    }
    setResults(null);
    setStep(0);
    STEPS.forEach((_, i) => timers.current.push(window.setTimeout(() => setStep(i), i * 260)));
    timers.current.push(
      window.setTimeout(() => {
        setStep(-1);
        setResults(r);
        window.setTimeout(() => out.current?.focus(), 0);
      }, STEPS.length * 260 + 120),
    );
  }

  return (
    <section className="vx" id="check" aria-labelledby="vx-h">
      <div className="vx-in">
        <div className="vx-top">
          <p className="vx-ey"><Shield kind="check" size={16} /> GoVietStay Verify</p>
          <h2 id="vx-h">Check a link, number or account before you pay</h2>
          <p className="vx-lead">Paste what you received. Your browser compares it with our official list, letter by letter, and marks anything that only looks like us.</p>
        </div>

        <form
          className="vx-form"
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
          }}
        >
          <label htmlFor="vx-in" className="vx-lbl">Link, phone number, email, @name or WeChat ID (one at a time works best)</label>
          <div className="vx-row">
            <input
              ref={input}
              id="vx-in"
              type="text"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              placeholder="Paste a link, number or @name"
              value={value}
              maxLength={600}
              onChange={(e) => setValue(e.target.value)}
              onPaste={(e) => {
                // A one-line field drops line breaks, which would join two pasted items; keep them apart.
                const text = e.clipboardData.getData("text");
                if (!/[\r\n]/.test(text)) return;
                e.preventDefault();
                const el = e.currentTarget;
                const start = el.selectionStart ?? value.length;
                const end = el.selectionEnd ?? value.length;
                setValue((value.slice(0, start) + text.replace(/\s*[\r\n]+\s*/g, " ") + value.slice(end)).slice(0, 600));
              }}
            />
            {value && (
              <button
                type="button"
                className="vx-clear"
                aria-label="Clear"
                onClick={() => {
                  setValue("");
                  setResults(null);
                  setStep(-1);
                  input.current?.focus();
                }}
              >
                ×
              </button>
            )}
            <button type="submit" className="vx-go">Check</button>
          </div>
          <p className="vx-limit">This matches addresses only. It can&apos;t check who sent it, a booking, an amount or whether a payment went through.</p>
          <p className="vx-try">
            <span>Try:</span>
            {EXAMPLES.map((ex, i) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  setValue(EXAMPLE_VALUES[i]);
                  run(EXAMPLE_VALUES[i]);
                }}
              >
                {ex}
              </button>
            ))}
          </p>
        </form>

        <div className="vx-out" ref={out} tabIndex={-1} aria-live="polite">
          {step >= 0 && (
            <ol className="vx-scan" aria-label="Checking">
              {STEPS.map((s, i) => (
                <li key={s} className={i < step ? "done" : i === step ? "now" : ""}>{s}</li>
              ))}
            </ol>
          )}
          {results?.map((c, k) => {
            const tone = TONE[c.verdict];
            return (
              <article key={k} className={`vx-res ${tone.cls}`}>
                <p className="vx-badge"><Shield kind={tone.icon} size={20} /> {tone.label}</p>
                <h3>{c.title}</h3>
                {c.shown && c.shown.length > 0 && (
                  <p className="vx-addr" translate="no">
                    {c.shown.map((p, i) => (p.bad ? <mark key={i}>{p.t}</mark> : <span key={i}>{p.t}</span>))}
                  </p>
                )}
                <p>{c.detail}</p>
                {c.notes?.map((n) => <p key={n} className="vx-note">{n}</p>)}
                <p className="vx-act">
                  <a className="vx-wa" href={OFFICIAL_WHATSAPP} target="_blank" rel="noopener noreferrer">{c.verdict === "official" ? "Questions? Ask us on WhatsApp" : "Ask us on WhatsApp"}</a>
                  <a href="#verify">See the official list</a>
                </p>
              </article>
            );
          })}
        </div>

        <noscript>
          <p className="vx-nojs">This check needs JavaScript. You can still compare with <a href="#verify">our official list and the three checks below</a>.</p>
        </noscript>

        <ul className="vx-facts">
          <li><b>{OFFICIAL_COUNT}</b> official addresses</li>
          <li><b>0</b> data sent or stored</li>
          <li><b>0</b> links opened</li>
        </ul>
        <p className="vx-how">
          How it works: the check runs on your device against the official list on this page. A match means the address is ours; it can&apos;t tell you who sent it, and caller names or numbers can be faked. Before you pay on any page, look for <b>govietstay.com</b> in the address bar, because a copied page could copy this check too. We never ask for a one-time code (OTP), a password or a card PIN.
        </p>
      </div>
    </section>
  );
}
