import "./HtMore.css";
// New Ho Tram experiences on request (Cicada forest family, Tam Bo hike, licensed fishing, golf day, scenic helicopter flight).
// Quote first: no price is published until GoVietStay confirms it with the venue for the guest's date.
// Source: ops-hub release-gates/en-2027/hotram-cicada (24 Dec 2026). Photos: Wikimedia Commons, CC0.
const WA = (t: string) => "https://wa.me/84937762607?text=" + encodeURIComponent(t);

type Card = { n: string; time: string; title: string; body: string; ask: string; href?: string; cta?: string; id?: string };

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
    body: "A scenic helicopter flight from Vung Tau Airport along the Long Hai–Ho Tram coast, with our private car from your resort to the airport and back, and a seafood lunch on the way if you like. Other routes fly over Vung Tau, the Can Gio mangroves or the Saigon skyline. The flight starts and ends at Vung Tau Airport; it is not a helicopter transfer to Ho Tram. Flight days, minimum passenger numbers and weather decide what is possible, so we check availability and the full price with the operator before you book. Passengers bring a passport, are weighed with their hand luggage and answer basic health questions; tell us about anyone with mobility or health needs.",
    ask: "Hello GoVietStay, I would like to check scenic helicopter flight availability from Vung Tau Airport. Our preferred route, dates, number of passengers and Ho Tram hotel are:", cta: "Request flight availability" },
];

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
      <figure className="htm-fig">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/b/hotram-new/binh-chau-forest-trail.webp" alt="A forest path in the Binh Chau–Phuoc Buu Nature Reserve near Ho Tram" width={768} height={578} loading="lazy" />
        <figcaption>Forest path in the Binh Chau–Phuoc Buu Nature Reserve. Photo: Syced, Wikimedia Commons, CC0.</figcaption>
      </figure>
      <div className="HoTram_grid">
        {cards.map((c) => (
          <article className="HoTram_card" key={c.n} id={c.id}>
            <div className="HoTram_cardTop"><span>{c.n}</span><small>{c.time}</small></div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <a className="HoTram_primary" href={c.href ?? WA(c.ask)} {...(c.href ? {} : { target: "_blank", rel: "noreferrer" })} style={{ marginTop: "auto" }}>{c.cta ?? "Ask for a quote"}</a>
          </article>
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
