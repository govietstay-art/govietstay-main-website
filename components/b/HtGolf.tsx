import "./HtMore.css";
// The Bluffs golf day on request. Quote first: tee time, course fees and the full price are confirmed for the guest's date.
// Source: ops-hub release-gates/en-2027/hotram-cicada GOLF handoff and scenic-route addendum (24 Dec 2026).
const WA = "https://wa.me/84937762607?text=" + encodeURIComponent("Hello GoVietStay, I would like a quote for The Bluffs golf, seafood and hot springs day. Number of golfers and non-golfers, preferred date and hotel are:");

const day = [
  ["06:30–07:30", "Pickup at your Ho Tram resort, timed to your confirmed tee time."],
  ["07:30–12:00", "About 18 holes at The Bluffs, with caddie and shared cart, at the course's pace."],
  ["12:00–13:15", "Local seafood lunch near Ho Tram or Ho Coc."],
  ["13:15–14:30", "The coastal road to Ho Coc, where the forest meets the sea, and the forest road through Binh Chau–Phuoc Buu. A short stop at a freshwater lake only if access and parking are confirmed; lotus only in season."],
  ["14:30–17:00", "Binh Chau mineral pools."],
  ["17:00–18:00", "Back at your resort."],
];

export default function HtGolf() {
  return (
    <section id="bluffs-golf-day" className="htm-golf">
      <p className="htm-ey">GOLF DAY · ON REQUEST</p>
      <h2>The Bluffs golf, seafood and coastal wellness day</h2>
      <p>
        Start with 18 holes at The Bluffs, savor a local seafood lunch, then follow Ho Tram&apos;s coastal road toward Ho Coc and end the afternoon in Binh Chau&apos;s mineral pools
        before your private ride back. We arrange the tee time on request and confirm the day&apos;s road conditions and the complete price before you book.
      </p>
      {/* SOURCE TO BE CONFIRMED BY DAVID before release (looks like the resort's own photo, 27/12). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="htm-golfPhoto" src="/b/sat/hotram/the-bluffs-golf-cart.webp" alt="Two golfers and a golf cart on a fairway at The Bluffs Ho Tram" width={1000} height={750} loading="lazy" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="htm-map" src="/b/hotram-new/golf-scenic-route.svg" alt="Schematic route, not to scale: resort pickup, The Bluffs, seafood lunch, Ho Coc coast, forest road, optional lake, Binh Chau mineral pools, resort" width={1120} height={520} loading="lazy" />
      <ol className="htm-day">{day.map(([t, x]) => <li key={t}><b>{t}</b><span>{x}</span></li>)}</ol>
      <p className="htm-note">Times are a plan, not a promise: a later tee time or a slower round means we drop optional stops rather than rush the pools, or suggest the pools on another day.</p>
      <div className="htm-two">
        <div><h3>Included when quoted</h3><ul>
          <li>Tee-time arrangement and one 18-hole round with caddie and shared cart</li>
          <li>Private round-trip car from your Ho Tram resort, with room for golf bags as confirmed</li>
          <li>Local seafood lunch and the coastal drive</li>
          <li>Mineral pool entry, if you choose it</li>
          <li>Local planning and support from GoVietStay on WhatsApp</li></ul></div>
        <div><h3>Not included</h3><ul>
          <li>Rental clubs, shoes, balls and caddie tips</li>
          <li>Single cart or spectator fees, a private playing group</li>
          <li>Hotel nights, and transfers from Ho Chi Minh City, the airport or a cruise port (quoted separately)</li>
          <li>Extra drinks or meal upgrades</li></ul></div>
      </div>
      <div className="htm-faq">
        <h3>Golf questions</h3>
        <dl>
          <dt>How much does it cost?</dt><dd>Course fees change by weekday, weekend and holiday, so we quote the full day in VND (USD for reference) once you send your date and number of golfers. Published 2026 course rates apply only through December 31, 2026; for 2027 dates we confirm current fees and holiday rules in your quote before any deposit.</dd>
          <dt>Can a non-golfer come?</dt><dd>Yes. They join lunch, the coastal drive and the pools; we can plan a separate forest or resort morning for them while you play.</dd>
          <dt>Will we play as our own group?</dt><dd>Groups of 1–4 golfers are ideal. Two or three players may be paired with others unless the course confirms otherwise.</dd>
        </dl>
      </div>
      <p><a className="HoTram_primary" href={WA} target="_blank" rel="noreferrer">Ask for a golf day quote</a></p>
    </section>
  );
}
