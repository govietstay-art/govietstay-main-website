"use client";
/**
 * Design B homepage: the 15 Central Vietnam tours have no page of their own on the live site
 * (they open as a pop-up on the homepage), so a card link "#tour-CODE" opens this dialog:
 * the tour's full details from lib/homeTours.ts (same text as the live pop-up), prices from
 * lib/enTourCatalog.ts, then the shared EnTourRequestForm (PR #243). No new URL is created;
 * Phu Quoc cards keep linking to /tours/phu-quoc?tour=…#book.
 */
import { useEffect, useRef, useState } from "react";
import EnTourRequestForm from "../EnTourRequestForm";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import { tours } from "../../lib/homeTours";
import "./BTourDialog.css";

const codeFromHash = (h: string) => (h.startsWith("#tour-") ? decodeURIComponent(h.slice(6)) : "");
const vnd = (n: number) => n.toLocaleString("en-US") + " VND";
const usd = (n: number) => "≈ " + Math.round(n / 26000) + " USD";
// Ba Na Hills: the live pop-up note still shows the old morning/afternoon rates; the approved rate is in the catalog.
const HIDE_NOTE = new Set(["DN-BANA"]);
// How each tour runs, as the homepage catalog row shows it (same source text, no new claims).
const TYPE: Record<string, string> = {
  // From lib/homeTours.ts, plus four labels confirmed for the catalogue in ops-hub #16 8052396378 (25/12 08:38):
  // Ba Na Hills, Marble Mountains and Basket Boat are joined tours (David 23/12 for the last two), Jungle ATV is private.
  "DN-BANA": "Joined tour", "DN-MARBLE": "Joined tour", "HA-BASKET": "Joined tour", "DN-ATV": "Private tour",
  "DN-RAFTING": "Joined tour", "DN-HAIVAN": "Private tour", "DN-FOOD": "Joined tour", "DN-SUNSET": "Cruise package",
  "DN-OMAKASE": "Private customized journey", "DN-THANTAI": "Joined tour", "HA-NIGHT": "Joined tour", "HA-MEMORIES": "Joined tour",
  "HA-CHAM": "Joined tour", "HUE-CITY": "Joined tour", "HUE-TRAIN": "Joined tour",
};
// Pickup: the tour's own itinerary line that mentions pickup, without its clock time.
const pickupOf = (it?: string[]) => {
  const x = it?.find((l) => /pick ?up|pickup/i.test(l));
  return x ? x.replace(/^[\d:\s–\-/]+:\s*/, "") : "";
};
const guideOf = (inc?: string[]) => inc?.find((l) => /guide/i.test(l)) || "";

function List({ title, items, ordered = false }: { title: string; items?: string[]; ordered?: boolean }) {
  if (!items?.length) return null;
  const Tag = ordered ? "ol" : "ul";
  return (
    <section className="dlg-sec">
      <h3>{title}</h3>
      <Tag>{items.map((x) => <li key={x}>{x}</li>)}</Tag>
    </section>
  );
}

export default function BTourDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [code, setCode] = useState("");
  useEffect(() => {
    const sync = () => {
      const c = codeFromHash(location.hash);
      if (c && EN_TOUR_BY_CODE[c]) { setCode(c); if (!ref.current?.open) ref.current?.showModal(); }
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  const close = () => {
    ref.current?.close();
    if (location.hash.startsWith("#tour-")) history.replaceState(null, "", location.pathname + location.search + "#experiences");
  };
  const tour = code ? EN_TOUR_BY_CODE[code] : null;
  const d = tour ? tours.find((t) => t.title === tour.name) : undefined;
  const toForm = () => document.getElementById("dlg-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <dialog ref={ref} className="gvsb-dlg" aria-labelledby="gvsb-dlg-h" onClose={close} onCancel={close}>
      <div className="dlg-in">
        <button type="button" className="dlg-x" aria-label="Close" onClick={close}>×</button>
        {tour ? <>
          {d?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={code} className="dlg-img" src={d.image} alt={tour.name} decoding="async" />
          ) : null}
          {d?.category ? <p className="dlg-ey">{d.category}</p> : null}
          <h2 id="gvsb-dlg-h">{tour.name}</h2>
          {d?.duration ? <p className="dlg-meta">{d.duration}</p> : null}
          {d?.overview ? <p>{d.overview}</p> : null}
          <dl className="dlg-facts">
            {d?.duration ? <div><dt>Time</dt><dd>{d.duration}</dd></div> : null}
            {TYPE[tour.code] ? <div><dt>Tour type</dt><dd>{TYPE[tour.code]}</dd></div> : null}
            {pickupOf(d?.itinerary) ? <div><dt>Pickup</dt><dd>{pickupOf(d?.itinerary)}</dd></div> : null}
            {guideOf(d?.included) ? <div><dt>Guide</dt><dd>{guideOf(d?.included)}. Need a Russian-speaking guide? Ask us before you book.</dd></div> : null}
          </dl>
          <section className="dlg-sec">
            <h3>Price</h3>
            {tour.mode === "quote" || !tour.options.length ? <p>Price on request. GoVietStay sends a quote for your date and group.</p> : (
              <table className="dlg-price">
                <thead><tr><th>Option</th><th>Adult</th><th>Child</th></tr></thead>
                <tbody>
                  {tour.options.map((o) => (
                    <tr key={o.id}>
                      <th>{o.label}</th>
                      <td><b>{vnd(o.adult)}</b><small>{usd(o.adult)}</small></td>
                      <td>{o.child ? <><b>{vnd(o.child)}</b><small>{usd(o.child)}</small></> : "Ask us"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {d?.price.note && !HIDE_NOTE.has(tour.code) ? <p className="dlg-note">{d.price.note}</p> : null}
            <p className="dlg-note">VND is the price you pay; USD is for reference only. Nothing is due until GoVietStay confirms your booking.</p>
          </section>
          <List title="Highlights" items={d?.highlights} />
          <List title="Itinerary" items={d?.itinerary} ordered />
          <div className="dlg-two">
            <List title="Included" items={d?.included} />
            <List title="Not included" items={d?.notIncluded} />
          </div>
          <div className="dlg-two">
            <List title="Children" items={d?.childPolicy} />
            <List title="Best for" items={d?.bestFor} />
          </div>
          <List title="Local tips" items={d?.localTips} />
          <p><button type="button" className="cta" onClick={toForm}>Book this tour</button></p>
          <div id="dlg-form">
            <h3>Send your request</h3>
            <p>Send one request. GoVietStay confirms seats and the final price first; the 30% deposit link comes only after that.</p>
            <EnTourRequestForm key={code} tourCode={code} sourcePage={"/#tour-" + code} />
          </div>
        </> : null}
      </div>
    </dialog>
  );
}
