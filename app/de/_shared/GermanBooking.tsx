"use client";
/**
 * German booking request for the Phú Quốc standard join-in tours.
 *
 * It reuses the EXISTING flow without changing it:
 *   - prices come from lib/phuQuocPublishedRates.ts through lib/germanMarketConfig.ts
 *   - the request is posted to the existing /api/phu-quoc-booking-request route
 *   - the API itself computes the 30 % deposit and files the request in Admin
 * No payment is taken here, no new backend, no database, no new dependency.
 * Private, personalised or non-standard trips are sent to the enquiry card instead.
 */
import { attemptDone, attemptIdFor, sendTimeout } from "../../../lib/bookingRequestId";
import { useMemo, useState } from "react";
import { formatEurHint, formatVnd, germanFx } from "../../../lib/germanMarketConfig";
import { germanBookingCopy, germanWhatsapp } from "../../../lib/markets/germany/hub";
import type { GermanPrice } from "../../../lib/germanMarketConfig";
import s from "../../../components/market-hub/MarketHub.module.css";
import g from "./GermanHub.module.css";

type Props = {
  /** Bookable tours for this page; each must carry a John's Tours booking code. */
  tours: GermanPrice[];
  /** Prefilled WhatsApp link of the page, for private / non-standard requests. */
  quoteUrl: string;
};

export default function GermanBooking({ tours, quoteUrl }: Props) {
  const c = germanBookingCopy;
  const bookable = tours.filter((t) => t.bookingCode);
  const [tourKey, setTourKey] = useState(bookable[0]?.key ?? "");
  const [tourDate, setTourDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [hotel, setHotel] = useState("");
  const [childDetails, setChildDetails] = useState("");
  const [request, setRequest] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ booking_code: string; total_vnd: number; deposit_due_vnd: number } | null>(null);

  const tour = bookable.find((t) => t.key === tourKey) ?? bookable[0];
  const calc = useMemo(() => {
    if (!tour) return { gross: 0, deposit: 0 };
    const gross = tour.adultVnd * adults + tour.childVnd * children;
    return { gross, deposit: Math.round(gross * 0.3) };
  }, [tour, adults, children]);

  if (!tour) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!fullName.trim() || !contact.trim() || !tourDate) return setError(c.errorRequired);
    if (adults + children < 1) return setError(c.errorGuests);
    setSubmitting(true);
    try {
      const details = [tour.bookingCode, tourDate, adults, children, infants, fullName, contact, email, hotel, childDetails, request];
      const res = await fetch("/api/phu-quoc-booking-request", {
        signal: sendTimeout(),
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourCode: tour!.bookingCode,
          tourDate,
          adults,
          children,
          infants,
          fullName: fullName.trim(),
          whatsapp: contact.trim(),
          email: email.trim(),
          hotel: hotel.trim(),
          childDetails: childDetails.trim(),
          request: request.trim(),
          language: "German",
          languageKey: "de",
          requestId: attemptIdFor(details),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) return setError(c.errorSend);
      attemptDone(details);
      setResult({ booking_code: data.booking_code, total_vnd: data.total_vnd, deposit_due_vnd: data.deposit_due_vnd });
    } catch {
      setError(c.errorNetwork);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={g.booking} id="anfrage" aria-labelledby="anfrage-title">
      <div className={g.bookingHead}>
        <p className={s.eyebrow}>{c.eyebrow}</p>
        <h2 id="anfrage-title">{c.title}</h2>
        <p>
          {c.intro} <strong>{c.noPayment}</strong>
        </p>
      </div>

      {result ? (
        <div className={g.success} role="status">
          <p className={g.successTitle}>{c.successTitle}</p>
          <p>
            {c.successCode}: <strong>{result.booking_code}</strong>
          </p>
          <p>
            {c.successTotal}: <strong>{formatVnd(result.total_vnd)}</strong> ({formatEurHint(result.total_vnd)})
          </p>
          <p>
            {c.successDeposit}: <strong>{formatVnd(result.deposit_due_vnd)}</strong>
          </p>
          <p>{c.successNote}</p>
        </div>
      ) : (
        <form className={g.form} onSubmit={onSubmit} noValidate>
          <div className={g.row}>
            <label htmlFor="de-tour">{c.tourLabel}</label>
            <select id="de-tour" value={tourKey} onChange={(e) => setTourKey(e.target.value)}>
              {bookable.map((t) => (
                <option key={t.key} value={t.key}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className={g.grid3}>
            <div className={g.row}>
              <label htmlFor="de-date">{c.dateLabel} *</label>
              <input id="de-date" type="date" value={tourDate} onChange={(e) => setTourDate(e.target.value)} required />
            </div>
            <div className={g.row}>
              <label htmlFor="de-adults">
                {c.adultsLabel} ({formatVnd(tour.adultVnd)})
              </label>
              <input
                id="de-adults"
                type="number"
                inputMode="numeric"
                min={1}
                max={40}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Math.min(40, Number(e.target.value) || 1)))}
              />
            </div>
            <div className={g.row}>
              <label htmlFor="de-children">
                {c.childrenLabel} ({formatVnd(tour.childVnd)})
              </label>
              <input
                id="de-children"
                type="number"
                inputMode="numeric"
                min={0}
                max={40}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Math.min(40, Number(e.target.value) || 0)))}
              />
            </div>
          </div>

          <div className={g.calc} aria-live="polite">
            <div>
              <span>{c.totalLabel}</span>
              <strong>
                {formatVnd(calc.gross)}
                <small>{formatEurHint(calc.gross)} · Richtwert</small>
              </strong>
            </div>
            <div>
              <span>{c.depositLabel}</span>
              <strong>
                {formatVnd(calc.deposit)}
                <small>{formatEurHint(calc.deposit)} · Richtwert</small>
              </strong>
            </div>
          </div>

          <div className={g.grid2}>
            <div className={g.row}>
              <label htmlFor="de-name">{c.nameLabel} *</label>
              <input id="de-name" type="text" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
            <div className={g.row}>
              <label htmlFor="de-contact">{c.contactLabel} *</label>
              <input
                id="de-contact"
                type="text"
                inputMode="tel"
                placeholder="+49 170 0000000"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
              />
            </div>
          </div>

          <div className={g.grid2}>
            <div className={g.row}>
              <label htmlFor="de-hotel">{c.hotelLabel}</label>
              <input id="de-hotel" type="text" value={hotel} onChange={(e) => setHotel(e.target.value)} />
            </div>
            <div className={g.row}>
              <label htmlFor="de-email">{c.emailLabel}</label>
              <input id="de-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>

          <div className={g.grid2}>
            <div className={g.row}>
              <label htmlFor="de-infants">{c.infantsLabel}</label>
              <input
                id="de-infants"
                type="number"
                inputMode="numeric"
                min={0}
                max={10}
                value={infants}
                onChange={(e) => setInfants(Math.max(0, Math.min(10, Number(e.target.value) || 0)))}
              />
            </div>
            <div className={g.row}>
              <label htmlFor="de-childdetails">{c.childDetailsLabel}</label>
              <input id="de-childdetails" type="text" placeholder="z. B. 7 Jahre, 120 cm" value={childDetails} onChange={(e) => setChildDetails(e.target.value)} />
            </div>
          </div>

          <div className={g.row}>
            <label htmlFor="de-request">{c.requestLabel}</label>
            <textarea id="de-request" rows={3} placeholder={c.requestPlaceholder} value={request} onChange={(e) => setRequest(e.target.value)} />
          </div>

          {error && (
            <p className={g.formError} role="alert">
              {error}
            </p>
          )}

          <div>
            <button className={g.submit} type="submit" disabled={submitting}>
              {submitting ? c.submitting : c.submit}
            </button>
            <p className={g.formNote}>{c.footnote}</p>
            <p className={g.formNote}>
              {germanFx.label} Kurs zuletzt geprüft am{" "}
              {new Date(germanFx.checkedOn + "T00:00:00Z").toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" })}.
            </p>
          </div>
        </form>
      )}

      <div className={g.quote}>
        <h3>{c.quoteTitle}</h3>
        <p>{c.quoteText}</p>
        <a className={s.btnWa} href={quoteUrl || germanWhatsapp} target="_blank" rel="noopener noreferrer">
          {c.quoteCta}
        </a>
      </div>
    </section>
  );
}
