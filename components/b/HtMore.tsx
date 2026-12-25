import "./HtMore.css";
// New Ho Tram experiences on request (Cicada forest family, Tam Bo hike, licensed fishing, golf day, scenic helicopter flight).
// Quote first: no price is published until GoVietStay confirms it with the venue for the guest's date.
// Source: ops-hub release-gates/en-2027/hotram-cicada (24 Dec 2026).
// Layout (ops-hub #16 8058304656): three signature cards with a visual, the rest grouped by intent.
// Photos: GoVietStay own (ht-forest) and Wikimedia Commons CC0 (forest trail). Golf and helicopter have no licensed
// photo yet, so their cards use a drawn frame; no supplier or brochure photos.
const WA = (t: string) => "https://wa.me/84937762607?text=" + encodeURIComponent(t);

type Card = { n: string; time: string; title: string; body: string; ask: string; href?: string; cta?: string; id?: string; more?: string };

const cards: Card[] = [
  { n: "01", time: "About 4–5 hours", title: "Forest discovery and a local lunch",
    body: "A guided woodland walk at Cicada, a few kilometers inland from the resorts, with the mini farm, maze and pottery village, then a Vietnamese home-style lunch. A gentle day for families and anyone who wants a break from the beach. A shorter version works for limited mobility.",
    ask: "Hello GoVietStay, I am interested in the Ho Tram forest discovery and local lunch. My date, group size, children's ages and hotel are:" },
  { n: "02", time: "Half day", title: "Forest ATV and horseback riding",
    body: "The forest walk and lunch, plus a short ATV ride on the venue's forest track or a horseback introduction. Riders must meet the venue's age, height, weight and health limits; we check these with you before quoting, and plan something else for anyone who prefers not to ride.",
    ask: "Hello GoVietStay, I am interested in the Ho Tram forest ATV or horseback day. Riders' ages, heights and weights, our date and hotel are:" },
  { n: "03", time: "2–3 hours on site", title: "Plant a tree and walk the forest",
    body: "Plant a sapling with the venue team's tools and guidance, then explore the woodland trail and maze. A hands-on outing that children remember; add lunch if you like.",
    ask: "Hello GoVietStay, I am interested in the Ho Tram tree planting and nature walk. My date, group size and hotel are:" },
  { n: "04", time: "2 days, 1 night", title: "Forest camping and barbecue",
    body: "Arrive in the afternoon, walk the forest, help set up camp, share a barbecue dinner and sleep in a tent; breakfast and a slow morning before your ride back. We confirm tent sizes, bathrooms, insects and weather for your date before you decide.",
    ask: "Hello GoVietStay, I am interested in Ho Tram forest camping and barbecue. Our dates, group size, children's ages and hotel are:" },
  { n: "05", time: "Groups of 15 or more", title: "Forest team day",
    body: "A morning of easy, safe team games among the trees, rest time and a group lunch, planned around your group's abilities. For companies, families and friends traveling together.",
    ask: "Hello GoVietStay, I would like a quote for a Ho Tram forest team day. Group size, date and hotel are:" },
  { n: "06", time: "Morning", title: "Guided Tam Bo forest hike",
    body: "A morning hike in the Binh Chau–Phuoc Buu Nature Reserve toward Tam Bo, a low forested peak. Only with a reserve-authorized guide on a permitted route; we confirm the route, length and difficulty before quoting.",
    ask: "Hello GoVietStay, I am interested in a guided Tam Bo forest hike near Ho Tram. Our date, group size, fitness level and hotel are:" },
  { n: "07", time: "Not open for booking yet", title: "Sea fishing trip (in preparation)",
    body: "A concept we are still checking: we will only offer sea fishing on a boat licensed to carry visitors, with insurance and life jackets confirmed. Until then, the Binh Chau fishing port at sunrise, below, shows the fishing life from the shore.",
    ask: "Hello GoVietStay, I am interested in the Binh Chau fishing port at sunrise. Our date, group size and hotel are:", cta: "Ask about the port visit" },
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
  { c: byN("08"), kicker: "Golf & slow coast", art: "golf" },
  { c: byN("09"), kicker: "Premium · quote only",
    img: { src: "/b/sat/hotram/ht-beach.webp", alt: "Ho Tram beach and coastline from above", credit: "Ho Tram coastline, not a photo from the flight · Photo: GoVietStay" } },
];

const groups: { title: string; lead: string; ns: string[] }[] = [
  { title: "Nature and family", lead: "Easy days among the trees, planned around children and grandparents.", ns: ["03", "04", "05"] },
  { title: "Adventure and sea", lead: "More active outings, each run only within the venue's or reserve's rules.", ns: ["02", "06", "07"] },
];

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
                  <summary>Conditions and other routes</summary>
                  <p>{c.more}</p>
                </details>
              )}
              <a className="HoTram_primary" {...link(c)}>{c.cta ?? "Ask for a quote"}</a>
            </div>
          </article>
        ))}
      </div>
      <div className="htm-groups">
        {groups.map((g, i) => (
          <div className="htm-group" key={g.title}>
            {i === 1 && (
              <figure className="htm-groupFig">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/b/hotram-new/binh-chau-forest-trail.webp" alt="A forest path in the Binh Chau–Phuoc Buu Nature Reserve near Ho Tram" width={768} height={578} loading="lazy" />
                <figcaption>Binh Chau–Phuoc Buu Nature Reserve. Photo: Syced, Wikimedia Commons, CC0.</figcaption>
              </figure>
            )}
            <h3>{g.title}</h3>
            <p className="htm-groupLead">{g.lead}</p>
            {g.ns.map((n) => {
              const c = byN(n);
              return (
                <details className="htm-item" key={c.n}>
                  <summary><b>{c.title}</b><small>{c.time}</small></summary>
                  <p>{c.body}</p>
                  <a className="HoTram_secondary" {...link(c)}>{c.cta ?? "Ask for a quote"}</a>
                </details>
              );
            })}
          </div>
        ))}
      </div>
      <div className="HoTram_grid htm-who" aria-label="Trips for two kinds of travelers">
        <article className="HoTram_card">
          <div className="HoTram_cardTop"><span>For your parents</span><small>3 days, 2 nights</small></div>
          <h3>An unhurried Ho Tram trip for your parents</h3>
          <p>A private car from Ho Chi Minh City (roughly two to three hours), a calm beach morning, a seafood lunch and, if they like, the mineral pools at Binh Chau. We keep walking short, plan shade and rest stops, and can keep a birthday or anniversary surprise between you and us.</p>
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
          <dt>Can you plan for older parents who can&apos;t walk far?</dt><dd>Yes: a private air-conditioned car, flat stops, shade and restroom breaks, and a flexible return time.</dd>
          <dt>Where can I go for a quiet 2–3 day break from Ho Chi Minh City without flying?</dt><dd>Ho Tram: quiet beaches, seafood and mineral springs, roughly two to three hours by private car from central Ho Chi Minh City, depending on traffic.</dd>
          <dt>What if it rains?</dt><dd>The venue decides what runs safely. We suggest an indoor or shorter plan, or another day.</dd>
        </dl>
      </div>
    </section>
  );
}
