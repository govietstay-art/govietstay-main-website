import { PHU_QUOC_PUBLISHED_RATES } from "../../lib/phuQuocPublishedRates";
import { PHU_QUOC_TOUR_DETAILS } from "../../lib/phuQuocTourDetails";
import BPqOpen from "./BPqOpen";

const vnd = (n: number) => n.toLocaleString("en-US") + " VND";
const usd = (n: number) => "≈ " + Math.round(n / 26000) + " USD";
const RU_GUIDE = "https://wa.me/84937762607?text=" + encodeURIComponent("Hello! I need a Russian-speaking guide for a Phu Quoc tour. Please send me the price.");

// Full details of the 13 Phu Quoc join-in tours, server-rendered from the same data as the live page
// (lib/phuQuocTourDetails.ts, lib/phuQuocPublishedRates.ts), including the Russian-speaking guide note.
export default function BPqDetails() {
  return (
    <section className="part" id="tour-details" aria-labelledby="pq-details-h">
      <BPqOpen />
      <h2 className="title" id="pq-details-h">Tour details: times, itinerary and what is included</h2>
      <div className="pqd-ru">
        <p><b>Need a Russian-speaking guide?</b></p>
        <p>All join-in tours listed on this page operate with an English-speaking guide. If you need a Russian-speaking guide or private Russian-language assistance, contact GoVietStay directly for the most suitable option and best available quote.</p>
        <p><a className="go" href={RU_GUIDE} target="_blank" rel="noopener noreferrer">Ask for Russian guide price</a></p>
      </div>
      <div className="pqd-list">
        {Object.entries(PHU_QUOC_PUBLISHED_RATES).map(([key, r]) => {
          const d = PHU_QUOC_TOUR_DETAILS[key];
          if (!d) return null;
          return (
            <details className="pqd" id={"detail-" + r.slug} key={key}>
              <summary><span><b>{r.name}</b><small>{d.time} · {d.transportEn}</small></span><span className="pqd-p">{vnd(r.adult)} <small>{usd(r.adult)} · adult</small><em className="pqd-more" aria-hidden="true">Itinerary and what is included</em></span></summary>
              <div className="pqd-b">
                <p className="pqd-px">Adult {vnd(r.adult)} ({usd(r.adult)}) · Child {vnd(r.child)} ({usd(r.child)}). VND is the price you pay; USD is for reference.</p>
                <h3>Itinerary</h3>
                <ol>{d.itineraryEn.map((x) => <li key={x}>{x}</li>)}</ol>
                <h3>Included</h3>
                <ul>{d.includesEn.map((x) => <li key={x}>{x}</li>)}</ul>
                {d.noteEn ? <p className="pqd-note"><b>Important: </b>{d.noteEn}</p> : null}
                <p><a className="btn gold pq-cardbtn" href="#book" data-tour={key}>Book this tour</a></p>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
