"use client";
/**
 * Shared English tour request form (EN 2027): send request → GoVietStay confirms seats and price →
 * 30% deposit is requested later from Admin → Payment Center. No bank details are shown here.
 * Saves through the existing public inquiry gateway (Admin: "Yêu cầu từ website" → "Tạo booking").
 * Element ids follow the EN 2027 design preview (bk-*), so the design can style it directly.
 */
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { EN_TOUR_BY_CODE } from "../lib/enTourCatalog";
import { buildInquiryPayload, clampCount, dedupeKey, DEDUPE_WINDOW_MS, estimate, pickOption, validate, vnd, MAX_GUESTS } from "../lib/enTourInquiry";
import { sendPublicInquiry } from "../lib/publicInquiryClient";
import { vietnamToday } from "../lib/tourDate";

const WA = "https://wa.me/84937762607";
type Props = { tourCode: string; sourcePage: string };

function rememberedCode(key: string): string | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(key) || "null");
    return v && Date.now() - v.at < DEDUPE_WINDOW_MS && typeof v.code === "string" ? v.code : null;
  } catch { return null; }
}

export default function EnTourRequestForm({ tourCode, sourcePage }: Props) {
  const tour = EN_TOUR_BY_CODE[tourCode];
  const [f, setF] = useState({ optionId: tour?.options[0]?.id ?? "", fullName: "", whatsapp: "", email: "", tourDate: "", adults: "2", children: "0", infants: "0", childDetails: "", hotel: "", pickup: "", language: "English", request: "", website: "" });
  const [state, setState] = useState<{ kind: "idle" | "sending" | "done" | "error"; code?: string; msg?: string; again?: boolean; test?: boolean }>({ kind: "idle" });
  const busy = useRef(false);
  const second = useRef(false); // stays set until the second request is stored, so a retry is not mistaken for the first
  const [minDate, setMinDate] = useState("");
  useEffect(() => setMinDate(vietnamToday()), []);
  const opt = tour ? pickOption(tour, f.optionId) : null;
  const est = useMemo(() => (opt ? estimate(opt, f.adults, f.children, f.infants) : null), [opt, f.adults, f.children, f.infants]);
  if (!tour) return null;
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await send(false);
  }

  /** separate = the guest chose to send the same details again as a second request. */
  async function send(separate: boolean) {
    if (separate) second.current = true;
    if (busy.current || (state.kind === "done" && !separate)) return;
    if (f.website) return; // honeypot
    const err = validate(f);
    if (err) { setState({ kind: "error", msg: err }); return; }
    const payload = buildInquiryPayload(tour!, f, sourcePage);
    const key = dedupeKey(payload);
    const prev = rememberedCode(key);
    if (prev && !second.current) { setState({ kind: "done", code: prev, again: true }); return; }
    busy.current = true; setState({ kind: "sending" });
    try {
      const r = await sendPublicInquiry(payload);
      try { sessionStorage.setItem(key, JSON.stringify({ code: r.inquiry_code, at: Date.now() })); } catch {}
      second.current = false;
      setState({ kind: "done", code: r.inquiry_code, test: r.test === true });
    } catch {
      setState({ kind: "error", msg: "We could not confirm that your request arrived. Press send again: the same details will not create a second request. You can also send them on WhatsApp." });
    } finally { busy.current = false; }
  }

  const waText = (code?: string) => WA + "?text=" + encodeURIComponent(`Hello GoVietStay! ${code ? "Request code: " + code + "\n" : ""}${tour.name}${opt && tour.options.length > 1 ? " — " + opt.label : ""}\nDate: ${f.tourDate || "__"}\nAdults: ${clampCount(f.adults)}\nChildren: ${clampCount(f.children)}${clampCount(f.infants) ? `\nToddlers under 4: ${clampCount(f.infants)}` : ""}`);

  if (state.kind === "done") return (
    <div id="bk-ok" className="bk-ok" role="status">
      <p><b>{state.again ? "We already have this request." : "Request received."}</b> Your request code is <b id="bk-code">{state.code}</b>.{state.test ? " (Test only: nothing was saved.)" : ""}</p>
      <p>This is a pending request, not yet a confirmed tour. GoVietStay checks availability and confirms seats and the final price on WhatsApp first. Only then do we send your 30% deposit link.</p>
      {est && !est.quoteOnly && tour.mode === "estimate" && <div className="bk-est"><div><span>Estimated total</span><b id="bk-ok-total">{vnd(est.total)}</b></div><div><span>30% deposit, after confirmation</span><b id="bk-ok-dep">{vnd(est.deposit)}</b></div></div>}
      {!state.test && <a className="btn wa" href={waText(state.code)} target="_blank" rel="noreferrer">Message us on WhatsApp</a>}
      {state.again && <button type="button" id="bk-separate" className="btn" onClick={() => void send(true)}>This is a second group: send another request</button>}
    </div>
  );

  return (
    <form id="bk-form" className="bform" onSubmit={submit} noValidate data-tour-code={tour.code}>
      {tour.options.length > 1 && <label className="full">Option<select name="opt" value={f.optionId} onChange={set("optionId")}>{tour.options.map((o) => <option key={o.id} value={o.id}>{o.label} · {vnd(o.adult)}</option>)}</select></label>}
      <label>Full name<input name="fullName" autoComplete="name" value={f.fullName} onChange={set("fullName")} required /></label>
      <label>WhatsApp<input name="whatsapp" type="tel" autoComplete="tel" value={f.whatsapp} onChange={set("whatsapp")} required /></label>
      <label>Email (optional)<input name="email" type="email" autoComplete="email" value={f.email} onChange={set("email")} /></label>
      <label>Tour date<input name="tourDate" type="date" min={minDate || undefined} value={f.tourDate} onChange={set("tourDate")} required /></label>
      <label>Adults<input name="adults" type="number" min={0} max={MAX_GUESTS} inputMode="numeric" value={f.adults} onChange={set("adults")} /></label>
      <label>Children<input name="children" type="number" min={0} max={MAX_GUESTS} inputMode="numeric" value={f.children} onChange={set("children")} /></label>
      <label>Toddlers under 4<input name="infants" type="number" min={0} max={MAX_GUESTS} inputMode="numeric" value={f.infants} onChange={set("infants")} /></label>
      <label className="full">Child ages or heights<input name="childDetails" value={f.childDetails} onChange={set("childDetails")} /></label>
      <label className="full">Hotel<input name="hotel" value={f.hotel} onChange={set("hotel")} /></label>
      <label className="full">Pickup details<input name="pickup" value={f.pickup} onChange={set("pickup")} /></label>
      <label className="full">Anything we should know?<textarea name="request" value={f.request} onChange={set("request")} /></label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} />
      {est && !est.quoteOnly && tour.mode === "estimate" ? (
        <div className="full bk-est" aria-live="polite">
          <div><span>Estimated total</span><b id="bk-total">{vnd(est.total)}</b></div>
          <div><span>30% deposit, only after we confirm</span><b id="bk-dep">{vnd(est.deposit)}</b></div>
          <p id="bk-note">Calculated from the published tour price. We confirm seats, child rules, pickup and the final price before any payment.</p>
        </div>
      ) : <p className="full" id="bk-note">Price on request: send your details and we reply with a quote. No payment is taken now.</p>}
      {state.kind === "error" && <p id="bk-err" className="full bk-err" role="alert">{state.msg}</p>}
      <button id="bk-send" className="btn gold full" type="submit" disabled={state.kind === "sending"}>{state.kind === "sending" ? "Sending…" : tour.mode === "quote" || est?.quoteOnly ? "Request a quote" : "Send booking request"}</button>
      <a id="bk-wa" className="full" href={waText()} target="_blank" rel="noreferrer">Or send the details on WhatsApp</a>
    </form>
  );
}
