"use client";
/**
 * Shared English tour request form (EN 2027): send request → GoVietStay confirms seats and price →
 * 30% deposit is requested later from Admin → Payment Center. No bank details are shown here.
 * Saves through the existing public inquiry gateway (Admin: "Yêu cầu từ website" → "Tạo booking").
 * Markup, ids and class names are those of design B's tour pages (tools/tour_booking.py: bform, pq-*,
 * bk-*), so the page only needs the design's stylesheet around it. One form per page.
 */
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { EN_TOUR_BY_CODE } from "../lib/enTourCatalog";
import { buildInquiryPayload, clampCount, estimate, pickOption, validate, vnd, MAX_GUESTS } from "../lib/enTourInquiry";
import { sendPublicInquiry } from "../lib/publicInquiryClient";
import { browserToday, noServerDate, noSubscription } from "../lib/tourDate";

const WA = "https://wa.me/84937762607";
type Props = { labels?: Readonly<Record<string,string>>; tourCode: string; sourcePage: string; /** "transfer" only changes two visible labels; field names and data stay the same. */ kind?: "tour" | "transfer";
  /** Shown above the fields when set (e.g. holiday pricing). Display only; nothing is sent differently. */
  note?: string;
  /** "MM-DD" or "YYYY-MM-DD" dates that get an extra holiday line when picked. Display only. */
  holidayMonthDays?: string[];
  /** "height": child count labels follow a height rule. Labels only; the same fields are sent. */
  childRule?: "height" };

export default function EnTourRequestForm({ labels, tourCode, sourcePage, kind = "tour", note, holidayMonthDays, childRule }: Props) {
  const tour = EN_TOUR_BY_CODE[tourCode];
  const [f, setF] = useState({ optionId: tour?.options[0]?.id ?? "", fullName: "", whatsapp: "", email: "", tourDate: "", adults: "1", children: "0", infants: "0", childDetails: "", hotel: "", pickup: "", language: "English", request: "", website: "" });
  const [state, setState] = useState<{ kind: "idle" | "sending" | "done" | "error"; code?: string; msg?: string; test?: boolean }>({ kind: "idle" });
  const busy = useRef(false);
  const label = (text: string) => labels?.[text] ?? text;
  const minDate = useSyncExternalStore(noSubscription, browserToday, noServerDate);
  const okBox = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state.kind === "done") okBox.current?.focus(); }, [state.kind]);
  const opt = tour ? pickOption(tour, f.optionId) : null;
  const est = useMemo(() => (opt ? estimate(opt, f.adults, f.children, f.infants) : null), [opt, f.adults, f.children, f.infants]);
  if (!tour) return null;
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current || state.kind === "done") return;
    if (f.website) return; // honeypot
    const err = validate(f);
    if (err) { setState({ kind: "error", msg: err }); return; }
    const payload = buildInquiryPayload(tour!, f, sourcePage);
    busy.current = true; setState({ kind: "sending" });
    try {
      const r = await sendPublicInquiry(payload);
      setState({ kind: "done", code: r.inquiry_code, test: r.test === true });
    } catch {
      setState({ kind: "error", msg: "We could not confirm that your request arrived. Press send again: the same details will not create a second request. You can also send them on WhatsApp." });
    } finally { busy.current = false; }
  }

  const waText = (code?: string) => WA + "?text=" + encodeURIComponent(`Hello GoVietStay! ${code ? "Request code: " + code + "\n" : ""}${tour.name}${opt && tour.options.length > 1 ? " — " + opt.label : ""}\nDate: ${f.tourDate || "__"}\nAdults: ${clampCount(f.adults)}\nChildren: ${clampCount(f.children)}${clampCount(f.infants) ? `\nToddlers under 4: ${clampCount(f.infants)}` : ""}`);

  const priced = est !== null && !est.quoteOnly && tour.mode === "estimate";

  if (state.kind === "done") return (
    <div id="bk-ok" className="pq-ok" role="status" tabIndex={-1} ref={okBox}>
      <p className="caption" id="bk-ok-kind">{priced ? label("Request received") : label("Quote request received")}</p>
      <p>{label("Request code:")} <b id="bk-code">{state.code}</b>{state.test ? label(" (Test only: nothing was saved.)") : ""}</p>
      <p className="muted" id="bk-ok-text">{priced
        ? label("Your request is pending, not yet a confirmed tour, and nothing is due yet. GoVietStay checks availability and the final price, then sends you a secure payment link for the 30% deposit. Please do not transfer money before you receive that link.")
        : label("GoVietStay replies with the price for your group. Nothing is due yet; the 30% deposit link comes only after you accept the quote and we confirm your booking.")}</p>
      {priced && <div className="pq-split" id="bk-ok-nums">
        <div><span>{label("Estimated total")}</span><b id="bk-ok-total">{vnd(est.total)}</b></div>
        <div><span>{label("Estimated 30% deposit (after confirmation)")}</span><b id="bk-ok-dep">{vnd(est.deposit)}</b></div>
        <div><span>{label("Balance 70% after deposit")}</span><b id="bk-ok-bal">{vnd(est.balance)}</b></div>
      </div>}
      <p className="pq-act">
        {!state.test && <a className="btn wa" id="bk-ask" href={waText(state.code)} target="_blank" rel="noopener noreferrer">{label("Ask about my request on WhatsApp")}</a>}
      </p>
    </div>
  );

  return (
    <form id="bk-form" className="bform" onSubmit={submit} noValidate data-tour-code={tour.code}>
      {note && <p className="full pq-est">{note}</p>}
      {tour.options.length > 1 && <label className="full">{label("Option")}<select name="opt" value={f.optionId} onChange={set("optionId")}>{tour.options.map((o) => <option key={o.id} value={o.id}>{label(o.label)} · {vnd(o.adult)}</option>)}</select></label>}
      <label>{label("Full name *")}<input name="fullName" autoComplete="name" value={f.fullName} onChange={set("fullName")} required /></label>
      <label>{label("WhatsApp / phone *")}<input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" value={f.whatsapp} onChange={set("whatsapp")} required /></label>
      <label>{label("Email")}<input name="email" type="email" autoComplete="email" value={f.email} onChange={set("email")} /></label>
      <label>{kind === "transfer" ? label("Transfer date *") : label("Tour date *")}<input name="tourDate" type="date" min={minDate || undefined} value={f.tourDate} onChange={set("tourDate")} required /></label>
      {holidayMonthDays && f.tourDate && (holidayMonthDays.includes(f.tourDate) || holidayMonthDays.includes(f.tourDate.slice(5))) && <p className="full pq-est" role="status">{label("This is a holiday date. The price is higher than on normal dates; we confirm it before any deposit.")}</p>}
      <label>{childRule === "height" ? label("Adults and children from 1.2 m") : label("Adults")}<input name="adults" type="number" min={0} max={MAX_GUESTS} inputMode="numeric" value={f.adults} onChange={set("adults")} /></label>
      <label>{childRule === "height" ? label("Children 1 m to under 1.2 m") : label("Children")}<input name="children" type="number" min={0} max={MAX_GUESTS} inputMode="numeric" value={f.children} onChange={set("children")} /></label>
      <label>{childRule === "height" ? label("Children under 1 m") : kind === "transfer" ? label("Children under 4") : label("Toddlers under 4")}<input name="infants" type="number" min={0} max={MAX_GUESTS} inputMode="numeric" value={f.infants} onChange={set("infants")} /></label>
      <label>{label("Support language")}<select name="language" value={f.language} onChange={set("language")}><option value="English">{label("English")}</option><option value="Русский">{label("Русский")}</option><option value="Vietnamese">{label("Vietnamese")}</option></select></label>
      <label className="full">{label("Children ages & heights")}<input name="childDetails" placeholder={label("Example: age 6 — 118 cm")} value={f.childDetails} onChange={set("childDetails")} /></label>
      <label>{label("Hotel")}<input name="hotel" value={f.hotel} onChange={set("hotel")} /></label>
      <label>{label("Pickup point / address")}<input name="pickup" value={f.pickup} onChange={set("pickup")} /></label>
      <label className="full">{label("Special request")}<textarea name="request" rows={3} value={f.request} onChange={set("request")} /></label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} />
      <div className="full pq-est" aria-live="polite">
        {priced && <>
          <div><span>{label("Estimated total")}</span><b id="bk-total">{vnd(est.total)}</b></div>
          <div className="dep30"><span>{label("Estimated 30% deposit (paid after confirmation)")}</span><b id="bk-dep">{vnd(est.deposit)}</b></div>
        </>}
        <p id="bk-note">{priced
          ? label("Calculated from the published tour price. Child rules, pickup, holiday dates and availability are confirmed before you pay anything.")
          : label("This becomes a quote request: GoVietStay replies with the price for your group. No total or deposit is due now.")}</p>
      </div>
      <p className="full pq-pass">{label("Passport details are not sent through this public form. If an operator needs them, we ask after availability is confirmed.")}</p>
      {state.kind === "error" && <p id="bk-err" className="full pq-err" role="alert">{label(state.msg ?? "")}</p>}
      <div className="full pq-act">
        <button id="bk-send" className="btn wa" type="submit" disabled={state.kind === "sending"}>{state.kind === "sending" ? label("Sending…") : priced ? label("Send booking request") : label("Send quote request")}</button>
        <a id="bk-wa" className="btn ghost" href={waText()} target="_blank" rel="noopener noreferrer">{label("Send via WhatsApp")}</a>
      </div>
    </form>
  );
}
