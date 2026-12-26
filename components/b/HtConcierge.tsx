import "./HtConcierge.css";
// Golf and resort block on the Ho Tram home (Thang 26/12 15:39: information and reasons first, contact after; no bare "Ask for a quote").
// Facts read at the source on 26/12/2026 (team checks in ops-hub #16 8088918885):
// - Golf Digest World's 100 Greatest, Jan 2018 edition without US courses: No. 35 (thebluffshotram.com, 8 Jan 2018).
// - Top 100 Golf Courses: ranked 1st in Vietnam, 11th in Asia (top100golfcourses.com, read 26/12/2026).
// - GOLF.com Top 100 Golf Resorts in the World, 2023: The Bluffs Grand Ho Tram Strip; dunes up to about 100 ft, coastal winds.
// - The Grand Ho Tram (thegrandhotram.com; Media OutReach 14 Dec 2026): InterContinental 538 rooms, Holiday Inn Resort 502,
//   Ixora Ho Tram 164 residences, Ixora Grand Ho Tram 575 keys opened 14 Dec 2026; 2.2 km of coastline.
// No star ratings (no official source given), no room prices, no partner or agent claim. Resort photos wait for licensed images.
const WA = (t: string) => "https://wa.me/84937762607?text=" + encodeURIComponent(t);

type Resort = { name: string; brand: string; fit: string; facts: string };
const RESORTS: Resort[] = [
  { name: "InterContinental Grand Ho Tram", brand: "InterContinental · IHG", fit: "Couples and golfers who want views over the dunes of The Bluffs.",
    facts: "538 rooms; sea views or views over The Bluffs' sand dunes." },
  { name: "Holiday Inn Resort Ho Tram Beach", brand: "Holiday Inn Resort · IHG", fit: "Families who want an easy, lively beach resort.",
    facts: "502 rooms and suites; sea views and a family-friendly style." },
  { name: "Ixora Ho Tram by Fusion", brand: "Ixora by Fusion", fit: "Longer stays and groups who like a residence with more space.",
    facts: "164 residences beside the InterContinental and Holiday Inn towers." },
  { name: "Ixora Grand Ho Tram by Fusion", brand: "Ixora by Fusion · opened 14 Dec 2026", fit: "Families and groups who want villas, pools and the newest rooms.",
    facts: "575 residences, suites and villas on the beachfront, with two pools, a spa and a kids' corner." },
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
        <h3>Resorts at The Grand Ho Tram</h3>
        <p className="htc-resLead">Four resorts share 2.2 km of beach next to The Bluffs, from a lively family resort to new villas. Book where you like; we can plan the car, tours and golf around your stay.</p>
        <div className="htc-resGrid">
          {RESORTS.map((r) => (
            <article className="htc-resCard" key={r.name}>
              <p className="htc-brand">{r.brand}</p>
              <h4>{r.name}</h4>
              <p className="htc-fit">{r.fit}</p>
              <p className="htc-rf">{r.facts}</p>
            </article>
          ))}
        </div>
        <p className="htc-src">Sources: The Grand Ho Tram website and its 14 December 2026 announcement; Top 100 Golf Courses; Golf Digest via The Bluffs, 8 January 2018; GOLF.com, 2023. GoVietStay is independent of these resorts and the golf course.</p>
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
