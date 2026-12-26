import "./HtMore.css";
import { catalog, type Item } from "./htCatalog";
// New Ho Tram experiences on request (Cicada forest family, Tam Bo hike, licensed fishing, golf day, scenic helicopter flight).
// Quote first: no price is published until GoVietStay confirms it with the venue for the guest's date.
// Source: ops-hub release-gates/en-2027/hotram-cicada (24 Dec 2026).
// Layout (ops-hub #16 8058304656): three signature cards with a visual, the rest grouped by intent.
// Photos: GoVietStay own, Wikimedia Commons CC0, and one public-domain illustrative golf photo (not The Bluffs);
// Cicada venue photos per package (public use confirmed by Thang 25/12); no other supplier photos.
const WA = (t: string) => "https://wa.me/84937762607?text=" + encodeURIComponent(t);

type Card = { n: string; time: string; title: string; body: string; ask: string; href?: string; cta?: string; id?: string; more?: string; moreLabel?: string };

const cards: Card[] = [
  { n: "01", time: "About 4–5 hours", title: "Forest discovery and a local lunch",
    body: "A guided woodland walk at Cicada, a few kilometers inland from the resorts, with the mini farm, maze and pottery village, then a Vietnamese home-style lunch. Best for families and small groups, with private pickup from your resort. 1,450,000 VND for two guests (about 56 USD); prices for 4 and 6 guests are in the list below.",
    more: "The guided trail is about 3–4 km; ask for shorter venue activities if you prefer less walking. Optional horseback or ATV rides depend on the venue's rider rules and availability. Tell us each child's age and height, any mobility or dietary needs, and we confirm the pace, guide language and price before any deposit.", moreLabel: "Walking, rides and children",
    ask: "Hello GoVietStay, I am interested in the Ho Tram forest discovery and local lunch. My date, group size, children's ages and hotel are:" },
  { n: "08", time: "Full day", title: "The Bluffs golf, seafood and hot springs",
    body: "18 holes at The Bluffs, a local seafood lunch, the coastal road toward Ho Coc and Binh Chau's mineral pools before your ride back. Tee time on request.",
    ask: "", href: "/golf-and-resort-planning#bluffs-golf-day", cta: "See the golf day" },
  // Scenic helicopter flights (ops-hub #16 8056940610, 25/12): flights depart from and return to Vung Tau Airport
  // (VinaGroup / Ho Chi Minh City Press Center, checked 25/12). Quote only: no price until the operator confirms.
  { n: "09", id: "helicopter-flights", time: "Flight about 40 minutes", title: "The Ho Tram coastline from above",
    body: "A scenic helicopter flight from Vung Tau Airport along the Long Hai–Ho Tram coast, with our private car from your resort and back. The flight starts and ends at Vung Tau Airport. Flight days depend on weather and seats.",
    more: "This is not a helicopter transfer to Ho Tram. Other routes fly over Vung Tau, the Can Gio mangroves or the Saigon skyline. Minimum passenger numbers apply, and we check availability and the full price with the operator before you book. Passengers bring a passport, are weighed with their hand luggage and answer basic health questions; tell us about anyone with mobility or health needs.",
    ask: "Hello GoVietStay, I would like to check scenic helicopter flight availability from Vung Tau Airport. Our preferred route, dates, number of passengers and Ho Tram hotel are:", cta: "Request flight availability" },
];

const byN = (n: string) => cards.find((c) => c.n === n)!;
const link = (c: Card) => ({ href: c.href ?? WA(c.ask), ...(c.href ? {} : { target: "_blank", rel: "noreferrer" }) });

type Sig = { c: Card; kicker: string; img?: { src: string; alt: string; credit: string }; art?: "golf" | "heli" };
const signature: Sig[] = [
  { c: byN("01"), kicker: "Nature & family",
    img: { src: "/b/sat/hotram/ht-forest.webp", alt: "Coastal forest near Ho Tram", credit: "Ho Tram coastal forest · Photo: GoVietStay" } },
  { c: byN("08"), kicker: "Golf & slow coast",
    img: { src: "/b/sat/hotram/the-bluffs-ho-tram-golf.webp", alt: "The Bluffs Ho Tram Strip clubhouse above the coastal sand dunes and fairway", credit: "The Bluffs Ho Tram Strip · Photo: GoVietStay" } },
  { c: byN("09"), kicker: "Premium · quote only",
    img: { src: "/b/sat/hotram/ht-beach.webp", alt: "Ho Tram beach and coastline from above", credit: "Ho Tram coast, not from the flight · GoVietStay" } },
];

const groupImg: Record<string, { src: string; alt: string; credit: string }> = {
  "forest-family": { src: "/b/hotram-new/binh-chau-forest-rocks.webp", alt: "Rocks and trees in the coastal forest near Ho Tram", credit: "Coastal forest near Ho Tram. Photo: Wikimedia Commons, CC0." },
  "coast-hike": { src: "/b/hotram-new/binh-chau-forest-trail.webp", alt: "A forest path in the Binh Chau–Phuoc Buu Nature Reserve near Ho Tram", credit: "Binh Chau–Phuoc Buu Nature Reserve. Photo: Syced, Wikimedia Commons, CC0." },
};

// Photos inside the packages: Cicada files by name; "gvs:" files are GoVietStay's own (26/12), in /b/sat/hotram/.
const CICADA_ALT: Record<string, string> = {
  "gvs:cacao-farm-family": "A mother and her son holding fresh cacao pods on a cacao farm near Ho Tram",
  "gvs:cacao-pod-open": "An opened cacao pod showing the sweet white pulp",
  "gvs:cacao-tree-pods": "Cacao pods growing on the trunk of a cacao tree",
  "forest-lake": "Calm lake in the woodland at Cicada, Ho Tram",
  "hiking-gear": "Hat, boots, binoculars and a trail map on the forest floor",
  "mini-farm-deer": "Deer in the mini farm at Cicada",
  "mini-farm-rabbit": "Rabbit in the mini farm at Cicada",
  "forest-horseback": "Rider on a horse on a forest trail at Cicada",
  "local-vietnamese-meal": "Vietnamese home-style dishes on a wooden table",
  "outdoor-bbq": "Grilled meat, seafood and fried rice laid out for a camp BBQ",
  "tent-view": "View from inside a tent toward the forest and lake",
  "forest-camping": "Blue tents and a shaded dining area in the woodland campsite",
  "team-activity": "Group games with a rope net and balance pipes in the forest",
};

const vnd = (v: number) => v.toLocaleString("en-US");
const usd = (v: number) => Math.round(v / 26000);

function Detail({ it }: { it: Item }) {
  return (
    <details className={"htm-item" + (it.status === "hold" ? " htm-hold" : "")} data-code={it.code}>
      <summary><b>{it.title}</b><small>{it.status === "hold" ? "Not open for booking yet" : <>{it.duration}<span className="htm-sumPrice">{it.prices ? `${vnd(it.prices[0])} VND for 2 guests` : "Quote on request"}</span></>}</small></summary>
      <div className="htm-detail">
        <div className="htm-dMain">
          {it.photos && (
            <div className={"htm-photos n" + it.photos.length}>
              {it.photos.map((f) => (
                <figure key={f}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.startsWith("gvs:") ? `/b/sat/hotram/${f.slice(4)}.webp` : `/b/sat/hotram/cicada/${f}.webp`} alt={CICADA_ALT[f]} loading="lazy" />
                </figure>
              ))}
            </div>
          )}
          {!(it.status === "hold" && it.format === "Not open for booking yet") && <p className="htm-dMeta">{it.format}</p>}
          <p>{it.summary}</p>
          {it.choose && <p className="htm-choose">{it.choose}</p>}
          {it.timeline && (
            <ol className="htm-time">{it.timeline.map(([t, d]) => <li key={t + d}><b>{t}</b><span>{d}</span></li>)}</ol>
          )}
        </div>
        <div className="htm-dSide">
          {it.includes && <div className="htm-inc"><h4>Included</h4><ul>{it.includes.map((x) => <li key={x}>{x}</li>)}</ul></div>}
          {it.excludes && <div className="htm-inc"><h4>Not included</h4><ul>{it.excludes.map((x) => <li key={x}>{x}</li>)}</ul></div>}
          {it.note && <p className="htm-dNote">{it.note}</p>}
          {it.status !== "hold" && (it.prices ? (
            <div className="htm-price" data-price={it.code}>
              <h4>Price for your private group</h4>
              <ul>{it.prices.map((v, i) => <li key={i}><span>{[2, 4, 6][i]} guests</span><b>{vnd(v)} VND</b><small>about {usd(v)} USD</small></li>)}</ul>
              <p>Total for the group of adults, including your private car around the Ho Tram resort area. Children are priced by age and height; groups of 15 or more get a separate quote. USD is approximate. GoVietStay confirms the price and services for your date before taking any deposit.</p>
            </div>
          ) : <p className="htm-price" data-price={it.code}>Price in VND (with USD for reference) confirmed for your group and date before you book. Nothing is due until we confirm.</p>)}
          <a className="HoTram_secondary" href={WA(it.ask)} target="_blank" rel="noreferrer">{it.status === "hold" ? (it.code === "HT-FISHING" ? "Ask about the port visit" : "Ask when it opens") : it.prices ? "Check your date" : "Ask for a quote"}</a>
        </div>
      </div>
    </details>
  );
}

function Art({ kind }: { kind: "golf" | "heli" }) {
  return (
    <svg className="htm-art" viewBox="0 0 400 240" role="img" aria-label={kind === "golf" ? "Drawing of a coastal golf course" : "Drawing of a helicopter over the coast"}>
      <rect width="400" height="240" fill="#efe5d1" />
      <path d="M0 170 C80 150 140 185 220 165 C300 145 340 170 400 160 V240 H0Z" fill="#cfe0d3" />
      <path d="M0 195 C90 180 170 210 260 192 C330 180 370 198 400 190 V240 H0Z" fill="#9cc3ae" />
      {kind === "golf" ? (
        <g fill="none" stroke="#0b6b4f" strokeWidth="3" strokeLinecap="round">
          <path d="M250 160 V88" /><path d="M250 88 L282 100 L250 112" fill="#0b6b4f" />
          <ellipse cx="250" cy="162" rx="34" ry="7" />
          <circle cx="170" cy="170" r="5" fill="#fbfaf5" />
        </g>
      ) : (
        <g fill="none" stroke="#0b6b4f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M150 62 H290" /><path d="M220 62 V74" />
          <path d="M180 96 C180 80 200 74 222 74 H246 C262 74 268 88 266 100 C264 112 252 116 238 116 H200 C188 116 180 108 180 96Z" />
          <path d="M180 92 H120 L108 80" /><path d="M204 116 L198 128 M240 116 L246 128 M190 128 H256" />
        </g>
      )}
    </svg>
  );
}

export default function HtMore() {
  return (
    <section className="HoTram_tours" id="forest-adventures" aria-labelledby="forest-adventures-title">
      <div className="HoTram_sectionHead">
        <p>FOREST · ADVENTURE · GOLF</p>
        <h2 id="forest-adventures-title">A different side of Ho Tram: forest adventures and local flavors</h2>
        <p className="HoTram_sectionLead">
          Take a break from the beach and spend a day among the trees, on a forest trail or on the golf course. We pick you up at your Ho Tram resort in our own car, and
          we confirm the activities, the venue&apos;s safety rules, your guide&apos;s language and the total price in VND (with USD for reference) before you book. Nothing is due until we confirm.
        </p>
      </div>
      <div className="htm-sig">
        {signature.map(({ c, kicker, img, art }) => (
          <article className="htm-sigCard" key={c.n} id={c.id}>
            <figure className="htm-sigVisual">
              {img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={img.src} alt={img.alt} loading="lazy" />
              ) : (
                <Art kind={art!} />
              )}
              {img && <figcaption>{img.credit}</figcaption>}
            </figure>
            <div className="htm-sigBody">
              <p className="htm-sigMeta"><span>{kicker}</span><span>{c.time}</span></p>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              {c.more && (
                <details className="htm-sigMore">
                  <summary>{c.moreLabel ?? "Conditions and other routes"}</summary>
                  <p>{c.more}</p>
                </details>
              )}
              <a className="HoTram_primary" {...link(c)}>{c.cta ?? "Ask for a quote"}</a>
            </div>
          </article>
        ))}
      </div>
      <p className="htm-catNote">Prices are in VND, the total for your private group; open a package to see the price for 4 or 6 guests.</p>
      <div className="htm-groups" id="ho-tram-experience-catalog">
        {catalog.map((g) => (
          <div className="htm-group" key={g.id} id={g.id}>
            {groupImg[g.id] && (
              <figure className="htm-groupFig">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={groupImg[g.id].src} alt={groupImg[g.id].alt} loading="lazy" />
                <figcaption>{groupImg[g.id].credit}</figcaption>
              </figure>
            )}
            <h3>{g.title}</h3>
            <p className="htm-groupLead">{g.lead}</p>
            {g.items.map((it) => <Detail it={it} key={it.code} />)}
          </div>
        ))}
      </div>
      <p className="htm-photoNote">Photos inside the packages: Cicada Ho Tram; cacao photos: GoVietStay.</p>
      <div className="HoTram_grid htm-who" aria-label="Trips for two kinds of travelers">
        <article className="HoTram_card">
          <div className="HoTram_cardTop"><span>For your parents</span><small>3 days, 2 nights</small></div>
          <h3>An unhurried Ho Tram trip for your parents</h3>
          <p>A private car from Ho Chi Minh City (roughly two to three hours), a calm beach morning, a seafood lunch and, if they like, the mineral pools at Binh Chau. We keep walking short, plan shade and rest stops, and can keep a birthday or anniversary surprise between you and us.</p>
          <details className="htm-plan">
            <summary>A sample 2–3 day plan</summary>
            <ol>
              <li><b>Day 1:</b> private car from Ho Chi Minh City, check in at your own hotel, then the beach and dinner if the weather suits.</li>
              <li><b>Day 2:</b> gentle forest venue activities or a quiet resort day; the Binh Chau mineral pools if they are open that day. On a 2-day trip, the drive back follows.</li>
              <li><b>Day 3:</b> breakfast, an optional local market stop, then the drive back.</li>
            </ol>
            <p>Your hotel is booked separately; we quote the private car and any activities.</p>
          </details>
          <a className="HoTram_primary" href={WA("Hello GoVietStay, I would like to plan a relaxed Ho Tram trip for my parents. Their ages, how far they walk comfortably, our dates and any celebration are:")} target="_blank" rel="noreferrer" style={{ marginTop: "auto" }}>Plan it with us</a>
        </article>
        <article className="HoTram_card">
          <div className="HoTram_cardTop"><span>Short on time</span><small>2–3 days</small></div>
          <h3>A quiet weekend without flying</h3>
          <p>For a real break from Ho Chi Minh City: private transfers both ways, quiet beaches, local seafood, the mineral pools or a round at The Bluffs. Planned around your schedule; 2027 entry and course rates are confirmed in your quote.</p>
          <a className="HoTram_primary" href={WA("Hello GoVietStay, I would like a quiet 2–3 day Ho Tram break from Ho Chi Minh City. Our dates, group size and what we enjoy are:")} target="_blank" rel="noreferrer" style={{ marginTop: "auto" }}>Ask for a quote</a>
        </article>
      </div>
      <div className="htm-faq">
        <h3>Good to know</h3>
        <dl>
          <dt>Is it private?</dt><dd>Your car and driver are private. Venue guides and activities may be shared with other guests unless we confirm a private guide for you.</dd>
          <dt>Can children join?</dt><dd>Usually yes. Send each child&apos;s age, height and weight; ride eligibility and child prices depend on the venue&apos;s rules.</dd>
          <dt>Can you plan for older parents who can&apos;t walk far?</dt><dd>Yes: a private air-conditioned car, short stops, shade and restroom breaks, and a flexible return time.</dd>
          <dt>Where can I go for a quiet 2–3 day break from Ho Chi Minh City without flying?</dt><dd>Ho Tram: quiet beaches, seafood and mineral springs, roughly two to three hours by private car from central Ho Chi Minh City, depending on traffic.</dd>
          <dt>What if it rains?</dt><dd>The venue decides what runs safely. We suggest an indoor or shorter plan, or another day.</dd>
        </dl>
      </div>
    </section>
  );
}
