import "./HtConcierge.css";
// Golf and resort block on the Ho Tram home (Thang 26/12 15:39: information and reasons first, contact after; no bare "Ask for a quote").
// Facts read at the source on 26/12/2026 (team checks in ops-hub #16 8088918885):
// - Golf Digest World's 100 Greatest, Jan 2018 edition without US courses: No. 35 (thebluffshotram.com, 8 Jan 2018).
// - Top 100 Golf Courses: ranked 1st in Vietnam, 11th in Asia (top100golfcourses.com, read 26/12/2026).
// - GOLF.com Top 100 Golf Resorts in the World, 2023: The Bluffs Grand Ho Tram Strip; dunes up to about 100 ft, coastal winds.
// - The Grand Ho Tram (thegrandhotram.com; Media OutReach 14 Dec 2026); IHG page: InterContinental 541 rooms (Work #16 8089765965);
//   Fusion: Ixora 164 rooms + 46 villas (7 Aug 2023), Ixora Grand grand opening 11 Dec 2026, 512 + 63 (22 Dec 2026). Earlier: InterContinental 538 rooms, Holiday Inn Resort 502,
//   Ixora Ho Tram 164 residences, Ixora Grand Ho Tram 575 keys opened 14 Dec 2026; 2.2 km of coastline.
// More resorts (coordinator list 26/12 16:04, read at source by Dual): Meliá (hospitalitynet/Meliá 26 Mar 2019: 152 rooms and suites + 61 villas),
// Angsana (angsana.com: 96 suites and villas), Dhawa (dhawa.com, taking bookings), Hyatt (Hyatt 27 Feb 2021: 280 rooms, 63 villas, then 2024; 2027 per
// press reports), Radisson (27 May 2024: 225 keys, 2028), Regent (IHG 3 Jun 2026: 220 keys, 2030). Maia and Best Western: no operator date.
// No star ratings, no room prices, no partner or agent claim. Resort photos wait for licensed images (Grok, #16).
const WA = (t: string) => "https://wa.me/84937762607?text=" + encodeURIComponent(t);

type Resort = { name: string; brand: string; fit: string; facts: string; where: string; img?: { src: string; alt: string; pos?: string } };
// Open now: each checked on the operator's own site or announcement, 26/12/2026.
const RESORTS: Resort[] = [
  { name: "InterContinental Grand Ho Tram", brand: "InterContinental · IHG", where: "The Grand Ho Tram", fit: "Couples and golfers who want views over the dunes of The Bluffs.",
    facts: "541 rooms; sea views or views over The Bluffs' sand dunes.",
    img: { src: "/b/sat/hotram/guest-intercontinental-ho-tram-pool-dusk.webp", alt: "The InterContinental Grand Ho Tram tower above its pool at dusk", pos: "50% 40%" } },
  { name: "Holiday Inn Resort Ho Tram Beach", brand: "Holiday Inn Resort · IHG", where: "The Grand Ho Tram", fit: "Families who want an easy, lively beach resort.",
    facts: "502 rooms and suites; sea views and a family-friendly style." },
  { name: "Ixora Ho Tram by Fusion", brand: "Ixora by Fusion", where: "The Grand Ho Tram", fit: "Longer stays and groups who like a residence with more space.",
    facts: "164 rooms and 46 villas beside the InterContinental and Holiday Inn towers.",
    img: { src: "/b/sat/hotram/guest-ixora-ho-tram-sign.webp", alt: "The Ixora Ho Tram by Fusion building and its sign above the sea", pos: "10% 20%" } },
  { name: "Ixora Grand Ho Tram by Fusion", brand: "Ixora by Fusion · opened 11 Dec 2026", where: "The Grand Ho Tram", fit: "Families and groups who want villas, pools and the newest rooms.",
    facts: "512 residences and suites and 63 villas on the beachfront, with two pools, a spa and a kids' corner.",
    img: { src: "/b/sat/hotram/ixora-grand-ho-tram-pool-villa.webp", alt: "A two-storey villa with its own pool at Ixora Grand Ho Tram" } },
  { name: "Meliá Ho Tram Beach Resort", brand: "Meliá Hotels International · opened 2019", where: "Ho Tram beach", fit: "Couples and families who want a pool villa by the sea.",
    facts: "152 rooms and suites plus 61 villas.",
    img: { src: "/b/sat/hotram/guest-melia-ho-tram-sign.webp", alt: "The Meliá Ho Tram sign in the garden, with the hotel building behind", pos: "30% 60%" } },
  { name: "Angsana Ho Tram", brand: "Angsana · Banyan Group", where: "Between Ho Tram and Binh Chau", fit: "Families and friends who want a suite or villa with its own pool.",
    facts: "96 suites and villas on a 280-metre stretch of coast.",
    img: { src: "/b/sat/hotram/guest-angsana-ho-tram-swing.webp", alt: "Guests at breakfast facing the sea and the Angsana Ho Tram swing" } },
  { name: "Dhawa Ho Tram", brand: "Dhawa · Banyan Group", where: "Beside Angsana Ho Tram", fit: "Travelers who want a relaxed, casual beach stay.",
    facts: "Direct beach access, about 15 minutes by car from The Bluffs.",
    img: { src: "/b/sat/hotram/dhawa-ho-tram-exterior.webp", alt: "The Dhawa Ho Tram building with its purple logo" } },
];
// Announced or in development: dates are the operators' own where given; they can change.
const SOON: { name: string; brand: string; note: string }[] = [
  { name: "Hyatt Regency Ho Tram Resort and Spa and Residences", brand: "Hyatt", note: "Reported for 2027; Hyatt has not confirmed a date." },
  { name: "Maia Resort Ho Tram by Fusion", brand: "Fusion", note: "Opening date not yet confirmed by Fusion." },
  { name: "Radisson Blu Resort, Ho Tram", brand: "Radisson Hotel Group", note: "225 rooms, scheduled for 2028 (Radisson, May 2024)." },
  { name: "Regent Ho Tram", brand: "IHG", note: "220-key beachfront resort, opening in 2030 (IHG, June 2026)." },
  { name: "Best Western Premier at Charm Resort Ho Tram", brand: "Best Western", note: "Announced; Best Western has not given an opening date." },
];

export default function HtConcierge() {
  return (
    <section className="HoTram_tours htc" id="luxury-concierge" aria-labelledby="concierge-title">
      <div className="HoTram_sectionHead">
        <p>GOVIETSTAY · LOCAL CONCIERGE</p>
        <h2 id="concierge-title">Golf, luxury stays and private travel in Ho Tram</h2>
        <p className="HoTram_sectionLead">Our founder previously worked at The Bluffs Ho Tram. We bring firsthand local knowledge to your trip, independently of the golf course and resort operators.</p>
      </div>

      <article className="htc-golf" id="the-bluffs-golf">
        <figure className="htc-golfFig">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/b/sat/hotram/the-bluffs-ho-tram-golf.webp" alt="The Bluffs Ho Tram Strip clubhouse above the coastal sand dunes and fairway" loading="lazy" />
        </figure>
        <div className="htc-golfBody">
          <p className="htc-k">The Bluffs Grand Ho Tram Strip</p>
          <h3>Greg Norman&apos;s dune course by the sea</h3>
          <p>An 18-hole course laid over tall coastal sand dunes, with a links-like feel shaped by the sea wind. It sits next to the resorts of The Grand Ho Tram and ranks among the top courses in Asia.</p>
          <ul className="htc-facts">
            <li><b>No. 1 in Vietnam</b><span>and No. 11 in Asia, Top 100 Golf Courses, December 2026</span></li>
            <li><b>No. 35 in the world</b><span>Golf Digest, 2018 list of courses outside the US</span></li>
            <li><b>Top 100 golf resorts</b><span>in the world, GOLF.com (2023)</span></li>
          </ul>
          <h4>Good to know</h4>
          <ul className="htc-know">
            <li>About 2.5 to 3.5 hours by private car from central Ho Chi Minh City, depending on traffic.</li>
            <li>Tee times, caddie, buggy and rental clubs depend on the course; we check them for your date.</li>
          </ul>
          <p className="htc-links">
            <a href="/golf-and-resort-planning#bluffs-golf-day">See the golf day plan →</a>
            <a href={WA("Hello GoVietStay, I would like help planning golf at The Bluffs Ho Tram. Our dates, number of golfers and hotel are:")} target="_blank" rel="noreferrer">Want help planning? Message us</a>
          </p>
        </div>
      </article>

      <div className="htc-res">
        <h3>Resorts along the Ho Tram coast</h3>
        <p className="htc-resLead">International hotel brands line the beach from Ho Tram to Binh Chau, with more on the way. Book where you like; we can plan the car, tours and golf around your stay.</p>
        <figure className="htc-grand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/b/sat/hotram/guest-grand-ho-tram-aerial-dusk.webp" alt="The Grand Ho Tram and its beachfront from above at dusk" loading="lazy" />
          <figcaption>The Grand Ho Tram from above, home to four of the resorts below.</figcaption>
        </figure>
        {/* The Grand's own photos; David confirmed 27/12 22:31 that The Grand lets us use them. */}
        <div className="htc-grandMore">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/b/sat/hotram/the-grand-ho-tram-pool-bar.webp" alt="A swim-up pool bar at The Grand Ho Tram, with a resort tower behind" width={1000} height={648} loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/b/sat/hotram/the-grand-ho-tram-spa.webp" alt="A guest in the spa at The Grand Ho Tram" width={900} height={600} loading="lazy" />
          <p>The pool bar and the spa at The Grand Ho Tram.</p>
        </div>
        <h4 className="htc-grp">Open now</h4>
        <div className="htc-resGrid">
          {RESORTS.map((r) => (
            <article className={"htc-resCard" + (r.img ? " htc-hasImg" : "")} key={r.name}>
              {r.img && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="htc-resImg" src={r.img.src} alt={r.img.alt} loading="lazy" style={r.img.pos ? { objectPosition: r.img.pos } : undefined} />
              )}
              <div className="htc-resIn">
              <p className="htc-brand">{r.brand}</p>
              <h4>{r.name}</h4>
              <p className="htc-where">{r.where}</p>
              <p className="htc-fit">{r.fit}</p>
              <p className="htc-rf">{r.facts}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="htc-days" aria-label="Beach and pool days on the Ho Tram coast">
          {[
            ["guest-ho-tram-beach-daybed", "A guest resting on a beach daybed under the palms"],
            ["guest-ho-tram-pool-sea", "A resort pool with umbrellas and sun loungers facing the sea"],
            ["guest-ho-tram-jars-pond", "Clay jars standing in a still garden pool at a resort"],
          ].map(([f, alt]) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={f} src={"/b/sat/hotram/" + f + ".webp"} alt={alt} loading="lazy" />
          ))}
          <p>Beach and pool days on the Ho Tram coast, from our guests.</p>
        </div>
        <h4 className="htc-grp">Announced or in development</h4>
        <ul className="htc-soon">
          {SOON.map((r) => (
            <li key={r.name}><b>{r.name}</b><span className="htc-brand">{r.brand}</span><span>{r.note}</span></li>
          ))}
        </ul>
        <p className="htc-src">Opening dates can change. Sources: the websites and announcements of The Grand Ho Tram, IHG, Fusion (August 2023 and 22 December 2026), Meliá (March 2019), Angsana and Dhawa, Hyatt (February 2021) and later press reports, Radisson (May 2024) and IHG (June 2026); Top 100 Golf Courses; Golf Digest via The Bluffs, 8 January 2018; GOLF.com, 2023. GoVietStay is independent of these hotels and the golf course. Photos: shared by GoVietStay guests, except Dhawa, from Wikimedia Commons by{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Dhawa_Ho_Tram,_ph%C6%B0%E1%BB%9Bc_thu%E1%BA%ADn,_xuy%C3%AAn_m%E1%BB%99c,_b%C3%A0_r%E1%BB%8Ba-v%C5%A9ng_t%C3%A0u.jpg" target="_blank" rel="noreferrer">Xuanphuocle</a>{" "}
          (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>, cropped and resized).</p>
      </div>

      <div className="htc-more">
        <article className="htc-mini">
          <h3>Private and VIP transfers</h3>
          <p>Request a private vehicle between Ho Chi Minh City, Tan Son Nhat Airport and Ho Tram, or a local resort pickup. Tell us your luggage, golf bags and passenger count so we can confirm a suitable vehicle and quote.</p>
          <a className="HoTram_secondary" href={WA("Hello GoVietStay, I need a private Ho Tram transfer. My pickup, destination, date, passengers and luggage are:")} target="_blank" rel="noreferrer">Ask about a transfer</a>
        </article>
        <article className="htc-mini">
          <h3>The Grand Ho Tram: visitor information</h3>
          <p>The resort complex includes accommodation, dining, entertainment and a casino. Casino access is subject to applicable law and the operator’s current eligibility and identification requirements. Confirm those requirements directly with the operator before visiting. GoVietStay provides independent travel assistance, not gambling services or casino privileges.</p>
          <a className="HoTram_secondary" href="#six-experiences">See all Ho Tram tours</a>
        </article>
      </div>
    </section>
  );
}
