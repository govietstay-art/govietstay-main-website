"use client";

import { useEffect, useState } from "react";
import {
  formatTicketUSD,
  formatTicketVND,
  ticketAttractions,
  ticketWhatsAppLink,
  type TicketAttraction,
  type TicketPackage,
} from "../../lib/homeTickets";

type Form = Record<"fullName" | "whatsapp" | "email" | "travelDate" | "adults" | "children" | "hotel" | "pickupLocation" | "specialRequest", string>;
// Guests see the operator's listed (gate) price only; no GoVietStay discount line (Thang 25/12 22:50: "bỏ câu giảm 20 ngàn đi").
// Rows without a verified gate price (#42 8070626909) read "Check current price", on the card and in the WhatsApp message.
// A listed price past its published year (validUntil, VN date) also reads "Check current price" (#42 8084380590: Nui Than Tai 2026 list ends 31/12/2026).
const vnToday = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
const listed = (p: TicketPackage, today?: string) => (p.quoteOnly || (p.validUntil && today && today > p.validUntil) ? 0 : p.officialPrice ?? 0);
const CHECK = "Check current price";

const empty: Form = { fullName: "", whatsapp: "", email: "", travelDate: "", adults: "", children: "", hotel: "", pickupLocation: "", specialRequest: "" };
const fields: [keyof Form, string, string][] = [
  ["fullName", "Full name *", "Your full name"],
  ["whatsapp", "WhatsApp or phone *", "+84 / +7 / +39 ..."],
  ["email", "Email", "Your email address"],
  ["travelDate", "Travel date", "dd/mm/yyyy"],
  ["adults", "Adults *", "e.g. 2"],
  ["children", "Children", "e.g. 1 child, 6 years old"],
  ["hotel", "Hotel name", "Your hotel name"],
  ["pickupLocation", "Pickup or delivery point", "Hotel, airport or ticket delivery point"],
];

// Same WhatsApp message as the current live homepage, so the team receives the request in the usual format.
function message(t: TicketAttraction, f: Form) {
  const today = vnToday();
  const pk = t.packages.map((p) => { const v = listed(p, today); return `- ${p.name}: ${v > 0 ? formatTicketVND(v) : CHECK}`; }).join("\n");
  return (
    `TICKET BOOKING REQUEST - GoVietStay\n\n` +
    `Ticket: ${t.title}\n` +
    `Location: ${t.location}\n\n` +
    `GoVietStay reference prices:\n${pk}\n\n` +
    `Guest name: ${f.fullName || "Not provided"}\n` +
    `WhatsApp / Phone: ${f.whatsapp || "Not provided"}\n` +
    `Email: ${f.email || "Not provided"}\n` +
    `Travel date: ${f.travelDate || "Not specified"}\n` +
    `Adults: ${f.adults || "Not specified"}\n` +
    `Children: ${f.children || "None / Not specified"}\n` +
    `Hotel: ${f.hotel || "Not specified"}\n` +
    `Pickup location: ${f.pickupLocation || "Not specified"}\n` +
    `Special request: ${f.specialRequest || "None"}\n\n` +
    `Please confirm the latest ticket availability, exact price, pickup/transfer support if needed and payment details. Thank you.\n` +
    `Website: GoVietStay.com`
  );
}

export default function BTickets() {
  const [sel, setSel] = useState<TicketAttraction | null>(null);
  const [form, setForm] = useState<Form>(empty);
  const [asking, setAsking] = useState(false);
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(vnToday()), []);
  const close = () => { setSel(null); setAsking(false); };
  return (
    <>
      <ul className="tk">
        {ticketAttractions.map((t) => (
          <li key={t.title}>
            <button type="button" className="tkb" onClick={() => { setSel(t); setForm(empty); setAsking(false); }}>
              {t.title.replace(/ Tickets$/, "")}
            </button>
            <span className="tkd">{t.description}</span>
          </li>
        ))}
      </ul>
      <p className="src">Tap a ticket for prices. GoVietStay confirms the latest rate before you pay.</p>
      <p className="tkwa"><a className="go" href="https://wa.me/84937762607?text=Hello%20GoVietStay%2C%20I%20would%20like%20to%20book%20attraction%20tickets%20and%20need%20local%20support." target="_blank" rel="noopener noreferrer">Book tickets on WhatsApp →</a></p>
      {sel ? (
        <div className="tkov" role="dialog" aria-modal="true" aria-labelledby="tk-title" onClick={close}>
          <div className="tkp" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="tkx" onClick={close} aria-label="Close ticket details">×</button>
            <p className="ey">{sel.location}</p>
            <h3 id="tk-title">{sel.title}</h3>
            <p className="mut">{sel.description}</p>
            <div className="tw">
              <table className="cars">
                <thead><tr><th>Ticket</th><th>Listed price</th></tr></thead>
                <tbody>
                  {sel.packages.map((p) => (
                    <tr key={p.name}>
                      <th>{p.name}{p.details ? <small>{p.details}</small> : null}</th>
                      <td>
                        {listed(p, today) > 0 ? (<><b>{formatTicketVND(listed(p, today))}</b><small>≈ {formatTicketUSD(listed(p, today))} USD, for reference</small></>) : <span className="tkq">{CHECK}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="tkn">{sel.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            {asking ? (
              <form className="tkf" onSubmit={(e) => { e.preventDefault(); window.open(ticketWhatsAppLink(message(sel, form)), "_blank", "noopener,noreferrer"); }}>
                <p className="mut">WhatsApp opens with the ticket, reference prices and your details ready to send.</p>
                {fields.map(([k, label, ph]) => (
                  <label key={k}><span>{label}</span>
                    <input name={k} value={form[k]} placeholder={ph} required={label.endsWith("*")} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
                  </label>
                ))}
                <label className="full"><span>Special requests</span>
                  <textarea name="specialRequest" rows={3} value={form.specialRequest} placeholder="Ticket type, preferred time, car transfer, children's height…" onChange={(e) => setForm({ ...form, specialRequest: e.target.value })} />
                </label>
                <button type="submit" className="cta wa">Send on WhatsApp</button>
              </form>
            ) : (
              <button type="button" className="cta wa" onClick={() => setAsking(true)}>Book this ticket</button>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
