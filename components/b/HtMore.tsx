import HtOpenLinked from "./HtOpenLinked";
import "./HtMore.css";
import type { ReactNode } from "react";
import "./HtTours.css";
import { catalog, type Item } from "./htCatalog";
// Ho Tram tours in ONE ordered list of picture cards, built like the 28-tour cards on the English home page
// (Thang 26/12 15:15: "hình ảnh nó phải xuất hiện trước các tua", "xếp hàng nó theo thứ tự", "lấy y chang như 28 tua").
// Replaces the separate "six core experiences", signature cards, catalog groups and countryside cards; content, prices,
// links and quote-only status are unchanged. Quote first: GoVietStay confirms price and services before any deposit.
// Prices: six signature days as on their own pages (per person, 2 guests); forest venue packages from the price list
// approved by David 24/12 (group total, 2 guests). No supplier rates, costs or margins here.
// Photos: GoVietStay own; Cicada venue files (public use confirmed by Thang 25/12); Wikimedia Commons (credited once below).
const WA = (t: string) => "https://wa.me/84937762607?text=" + encodeURIComponent(t);

type Card = { n: string; time: string; title: string; body: string; ask: string; href?: string; cta?: string; id?: string; more?: string; moreLabel?: string };

// Kept from the earlier signature cards. Card 01 (forest discovery and lunch) is the same tour as HT-NATURE-LUNCH, so it shows once.
const FOREST_LUNCH_MORE = { label: "Walking, rides and children", text: "The guided trail is about 3–4 km; ask for shorter venue activities if you prefer less walking. Optional horseback or ATV rides depend on the venue's rider rules and availability. Tell us each child's age and height, any mobility or dietary needs, and we confirm the pace, guide language and price before any deposit." };
const cards: Card[] = [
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

// The six signature days have their own pages (unchanged); price = 2-guest price per person shown on each page.
type Linked = { href: string; title: string; time: string; body: string; pp: number };
const SIX: Linked[] = [
  { href: "/forest-ocean-hot-spring", title: "Forest · Ocean · Hot Spring", time: "Full day · about 8–9 hours", pp: 2790000,
    body: "One private day connecting Ho Tram's three strongest landscapes: coastal forest, wild beach and natural mineral springs." },
  { href: "/a-day-as-a-local", title: "A Day As A Local", time: "5–6 hours", pp: 1790000,
    body: "A private morning-to-afternoon route built around fishing life, local markets, countryside and food instead of resort sightseeing." },
  { href: "/sunrise-to-sunset", title: "Sunrise To Sunset", time: "Split day · sunrise + sunset", pp: 2190000,
    body: "Two private coastal windows — sunrise and sunset — with the middle of the day left free for the resort instead of being filled with unnecessary stops." },
  { href: "/hidden-ho-tram-expedition", title: "Hidden Ho Tram Expedition", time: "6–8 hours", pp: 2190000,
    body: "The more active private route: primitive forest atmosphere, lesser-known coastal corners and an optional adventure element when conditions allow." },
  { href: "/omakase-ho-tram", title: "Omakase Ho Tram", time: "4–6 hours", pp: 2290000,
    body: "Tell us your appetite, budget and pace; we curate one private food-led Ho Tram experience around what is freshest and most worthwhile that day." },
  { href: "/ho-tram-resort-discovery", title: "Ho Tram Resort Discovery", time: "3–5 hours", pp: 1590000,
    body: "A compact private escape for resort guests: one meaningful local stop, one easy food or coffee stop, then back before the resort day disappears." },
];

// Countryside routes (were their own section; quote only, confirmed with local hosts for the date and season).
type Simple = { title: string; time: string; body: string; ask: string };
const COUNTRY: Simple[] = [
  { title: "Countryside by bicycle", time: "About 4 hours",
    body: "Flat inland lanes past pepper, cashew and dragon-fruit gardens and rice fields, with stops to meet the farmers, seasonal fruit tasting and a village lunch. Bicycles or e-bikes, with a support car the whole way. The Hoi An-style countryside ride, on lanes where you rarely meet another group.",
    ask: "Hello GoVietStay, I am interested in the Ho Tram countryside bicycle ride. My date, group size and hotel are:" },
  { title: "Mekong-style farm and fishing day", time: "Half or full day",
    body: "Spend time with a local farming family: garden work, simple fishing in a farm pond or stream, rice fields and farm animals depending on the season, then cook and share what you caught or picked. Offered only after we confirm a suitable host family and season for your dates.",
    ask: "Hello GoVietStay, I am interested in a Ho Tram farm and fishing day with a local family. My date, group size and hotel are:" },
  { title: "Binh Chau fishing port at sunrise", time: "About 3–4 hours",
    body: "Boats coming in at first light, the morning seafood market with a local who explains the catch and fair prices, and breakfast by the harbour. A short boat crossing to the breakwater only when the sea is calm. We never promise a specific catch or boat time.",
    ask: "Hello GoVietStay, I am interested in a sunrise visit to Binh Chau fishing port. My date, group size and hotel are:" },
];

// One photo per card. Paths under /b/. Repeats only where no other fitting photo exists (listed in the 26/12 handoff).
type Img = { src: string; alt: string; pos?: string };
const S = (f: string) => "/b/sat/hotram/" + f + ".webp";
const C = (f: string) => "/b/sat/hotram/cicada/" + f + ".webp";
const IMG: Record<string, Img> = {
  "/forest-ocean-hot-spring": { src: S("minera-hot-springs-binh-chau"), alt: "Guests relaxing in a mineral hot spring pool at Binh Chau" },
  "/a-day-as-a-local": { src: S("binh-chau-market"), alt: "Binh Chau market near Ho Tram" },
  "/sunrise-to-sunset": { src: S("ho-coc-beach-rocks-2013"), alt: "Rocks and sea at Ho Coc beach in warm light" },
  "/hidden-ho-tram-expedition": { src: S("ht-forest"), alt: "Coastal forest near Ho Tram" },
  "/omakase-ho-tram": { src: S("illustration-vietnam-seafood-prawn-clams"), alt: "A plate of prawns and clams, a Vietnamese seafood dish" },
  "/ho-tram-resort-discovery": { src: S("ho-tram-hamptons-pier-close"), alt: "The pier on the beach at Ho Tram" },
  "HT-NATURE": { src: C("mini-farm-deer"), alt: "Deer in the mini farm at Cicada" },
  "HT-NATURE-LUNCH": { src: C("forest-lake"), alt: "Calm lake in the woodland at Cicada, Ho Tram" },
  "HT-TREE": { src: C("hiking-gear"), alt: "Hat, boots, binoculars and a trail map on the forest floor" },
  "HT-HORSE15": { src: C("forest-horseback"), alt: "Rider on a horse on a forest trail at Cicada", pos: "50% 40%" },
  "HT-ATV20": { src: C("hiking-gear"), alt: "Hat, boots, binoculars and a trail map; the ATV day starts with a guided forest walk at Cicada", pos: "50% 70%" },
  "HT-ACTIVITY07": { src: C("forest-lake"), alt: "The woodland lake at Cicada, the venue for this day", pos: "20% 60%" },
  "HT-ACTIVITY05": { src: C("local-vietnamese-meal"), alt: "Vietnamese home-style dishes on a wooden table" },
  "HT-ACTIVITY06": { src: C("tent-view"), alt: "View from inside a tent toward the forest and lake" },
  "HT-CAMP01": { src: C("outdoor-bbq"), alt: "Grilled meat, seafood and fried rice laid out for a camp BBQ" },
  "HT-CAMP02": { src: C("forest-camping"), alt: "Blue tents and a shaded dining area in the woodland campsite" },
  "HT-CAMP03": { src: C("forest-camping"), alt: "Tents in the woodland campsite at Cicada", pos: "85% 60%" },
  "HT-TEAM": { src: C("team-activity"), alt: "Group games with a rope net and balance pipes in the forest" },
  "HT-CAMP04": { src: C("team-activity"), alt: "A group playing team games in the forest at Cicada", pos: "80% 50%" },
  "HT-TAMBO": { src: S("binh-chau-forest-trail"), alt: "A forest path in the Binh Chau–Phuoc Buu Nature Reserve near Ho Tram" },
  "HT-HISTORY": { src: S("long-phuoc-tunnels-gate"), alt: "The gate of the Long Phuoc tunnels heritage site, seen across a garden", pos: "40% 60%" },
  "HT-COAST": { src: S("phuoc-hai-fishing-boats"), alt: "Fishing boats on the sea off Phuoc Hai", pos: "50% 65%" },
  "HT-COUNTRY": { src: S("cacao-farm-family"), alt: "A mother and her son holding fresh cacao pods on a cacao farm" },
  "Countryside by bicycle": { src: S("ht-ricefields"), alt: "Green rice fields and countryside near Ho Tram from above" },
  "Mekong-style farm and fishing day": { src: S("cacao-tree-pods"), alt: "Cacao pods on a tree at a farm near Ho Tram", pos: "50% 78%" },
  "Binh Chau fishing port at sunrise": { src: S("ho-tram-fishing-boats"), alt: "Fishing boats at anchor off the Ho Tram coast" },
  "08": { src: S("the-bluffs-ho-tram-golf"), alt: "The Bluffs Ho Tram Strip clubhouse above the coastal sand dunes and fairway" },
  "09": { src: S("ht-beach"), alt: "Ho Tram beach and coastline from above" },
  "HT-WATERFALL": { src: S("ho-coc-lagoon-sandbar-2024"), alt: "Calm water and green banks near Ho Coc" },
  "HT-FISHING": { src: S("ho-tram-boats-on-beach"), alt: "Fishing boats pulled up on the beach at Ho Tram" },
  "HT-NIGHTSEA": { src: S("ho-tram-fishing-beach"), alt: "Round basket boats and fishing boats on the shore near Ho Tram" },
};

// One complete short sentence per card, so nothing is cut mid-sentence (coordinator 26/12). Details are unchanged.
const SHORT: Record<string, string> = {
  "/forest-ocean-hot-spring": "Coastal forest, a wild beach and natural mineral springs in one private day.",
  "/a-day-as-a-local": "Fishing life, local markets, countryside and food instead of resort sightseeing.",
  "/sunrise-to-sunset": "A sunrise and a sunset by the sea, with the middle of the day free at your resort.",
  "/hidden-ho-tram-expedition": "The more active route: old forest and quiet corners of the coast.",
  "/omakase-ho-tram": "A food-led day built around your appetite and what is freshest that day.",
  "/ho-tram-resort-discovery": "One local stop and one food or coffee stop, then back to your resort.",
  "HT-NATURE": "A gentle woodland walk, then the mini farm, maze and pottery village.",
  "HT-NATURE-LUNCH": "The woodland walk and farm, then a Vietnamese home-style lunch.",
  "HT-TREE": "Plant a sapling with the venue team, then explore the woodland.",
  "HT-HORSE15": "A guided forest walk, lunch and a 15-minute horseback introduction.",
  "HT-ATV20": "The forest walk and lunch, plus a 20-minute ATV ride on the forest track.",
  "HT-ACTIVITY07": "One ride of your choice, horse or ATV, plus a nature art workshop.",
  "HT-ACTIVITY05": "30 minutes on horseback and 30 minutes on an ATV in one day.",
  "HT-ACTIVITY06": "Both rides, plus a tent at the campsite to rest between activities.",
  "HT-CAMP01": "Walk the forest, share a barbecue dinner and sleep in a tent.",
  "HT-CAMP02": "The forest camp and barbecue, plus one ride.",
  "HT-CAMP03": "Our fullest camp: three meals and both rides, horse and ATV.",
  "HT-TEAM": "Easy team games among the trees, with rest time and a group lunch.",
  "HT-CAMP04": "Team building, meals and a night in tents for groups traveling together.",
  "HT-TAMBO": "A morning hike in the nature reserve toward Tam Bo, a low forested peak.",
  "HT-HISTORY": "A quiet, respectful day at the Long Phuoc tunnels and the Long Tan Cross.",
  "HT-COAST": "A fishing village, the Minh Dam mountains and the temple by the sea.",
  "HT-COUNTRY": "The Suoi Nghe sheep field, then a cacao farm to see how chocolate is made.",
  "Countryside by bicycle": "Flat lanes past pepper, cashew and dragon-fruit gardens, with a village lunch.",
  "Mekong-style farm and fishing day": "A day with a farming family: garden work, simple fishing and cooking together.",
  "Binh Chau fishing port at sunrise": "Boats coming in at first light and the morning seafood market.",
  "sig-08": "18 holes at The Bluffs, a seafood lunch and Binh Chau's mineral pools.",
  "sig-09": "A scenic flight from Vung Tau Airport along the Long Hai–Ho Tram coast.",
  "HT-WATERFALL": "A countryside picnic by a waterfall. We are still confirming the site.",
  "HT-FISHING": "Only on a boat licensed to carry visitors. Not open yet.",
  "HT-NIGHTSEA": "A longer after-dark fishing trip that we are still planning.",
};

// Photos inside an opened package: Cicada files by name; "gvs:" files are GoVietStay's own (26/12), in /b/sat/hotram/.
const CICADA_ALT: Record<string, string> = {
  "gvs:cacao-farm-family": "A mother and her son holding fresh cacao pods on a cacao farm",
  "gvs:cacao-pod-open": "An opened cacao pod showing the sweet white pulp",
  "gvs:cacao-tree-pods": "Cacao pods growing on the trunk of a cacao tree",
  "gvs:long-phuoc-tunnels-gate-4x3": "The gate of the Long Phuoc tunnels heritage site",
  "gvs:long-tan-cross-rubber-plantation": "The memorial cross at the Long Tan battle site in a rubber plantation",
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

// The opened part of a catalog package: unchanged content from the earlier package rows.
function ItemBody({ it }: { it: Item }) {
  return (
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
        {it.code === "HT-NATURE-LUNCH" && <p className="htm-dNote"><b>{FOREST_LUNCH_MORE.label}:</b> {FOREST_LUNCH_MORE.text}</p>}
        {it.status !== "hold" && (it.prices ? (
          <div className="htm-price" data-price={it.code}>
            <h4>Price per person</h4>
            <ul>{it.prices.map((v, i) => {
              const n = [2, 4, 6][i];
              const pp = v / n;
              return (
                <li key={i}><span>{n} guests</span>
                  {Number.isInteger(pp)
                    ? <><b>{vnd(pp)} VND</b><small><span>per person · about {usd(pp)} USD</span><span>total {vnd(v)} VND for the group</span></small></>
                    : <><b>about {vnd(Math.round(pp / 1000) * 1000)} VND</b><small><span>per person · about {usd(pp)} USD</span><span>total {vnd(v)} VND for the group</span></small></>}
                </li>
              );
            })}</ul>
            <p>Per adult, for a private group of that size; the group total is the price that applies. Prices include your private car around the Ho Tram resort area. Children are priced by age and height; groups of 15 or more get a separate quote. USD is approximate. GoVietStay confirms the price and services for your date before taking any deposit.</p>
          </div>
        ) : <p className="htm-price" data-price={it.code}>Price in VND (with USD for reference) confirmed for your group and date before you book. Nothing is due until we confirm.</p>)}
        <a className="HoTram_secondary" href={WA(it.ask)} target="_blank" rel="noreferrer">{it.status === "hold" ? (it.code === "HT-FISHING" ? "Ask about the port visit" : "Ask when it opens") : it.prices ? "Check your date" : "Ask for a quote"}</a>
      </div>
    </div>
  );
}

type Row = { key: string; id?: string; title: string; meta: string; body: string; img?: Img;
  price: { main: string; sub?: string }; href?: string; open?: ReactNode; hold?: boolean };

function priceOf(it: Item): Row["price"] {
  if (it.status === "hold") return { main: "Not open for booking yet" };
  if (it.prices) return { main: `${vnd(it.prices[0] / 2)} VND`, sub: `per person for 2 guests · ≈ ${usd(it.prices[0] / 2)} USD` };
  return { main: "Quote on request", sub: "price confirmed before you book" };
}

function rows(): Row[] {
  const all = catalog.flatMap((g) => g.items);
  const item = (code: string) => all.find((i) => i.code === code)!;
  const fromItem = (code: string): Row => {
    const it = item(code);
    return { key: code, id: "tour-" + code, title: it.title, meta: it.status === "hold" ? it.duration : it.duration + " · private car", body: it.summary,
      img: IMG[code], price: priceOf(it), open: <ItemBody it={it} />, hold: it.status === "hold" };
  };
  const six: Row[] = SIX.map((t) => ({ key: t.href, title: t.title, meta: t.time + " · private", body: t.body, img: IMG[t.href], href: t.href,
    price: { main: `${vnd(t.pp)} VND`, sub: `per person for 2 guests · ≈ ${usd(t.pp)} USD` } }));
  const sig = (n: string): Row => {
    const c = byN(n);
    return { key: "sig-" + n, id: c.id, title: c.title, meta: c.time, body: c.body, img: IMG[n], price: { main: "Quote on request", sub: n === "08" ? "tee time and fees confirmed first" : "flight and price confirmed first" },
      open: (
        <div className="htt-simple">
          <p>{c.body}</p>
          {c.more && <p className="htm-dNote"><b>{c.moreLabel ?? "Conditions and other routes"}:</b> {c.more}</p>}
          <a className="HoTram_primary" href={c.href ?? WA(c.ask)} {...(c.href ? {} : { target: "_blank", rel: "noreferrer" })}>{c.cta ?? "Ask for a quote"}</a>
        </div>
      ) };
  };
  const country = (c: Simple): Row => ({ key: c.title, title: c.title, meta: c.time + " · private", body: c.body, img: IMG[c.title],
    price: { main: "Quote on request", sub: "confirmed with local hosts first" },
    open: (
      <div className="htt-simple">
        <p>{c.body}</p>
        <a className="HoTram_primary" href={WA(c.ask)} target="_blank" rel="noreferrer">Ask about this</a>
      </div>
    ) });
  const codes = ["HT-NATURE", "HT-NATURE-LUNCH", "HT-TREE", "HT-HORSE15", "HT-ATV20", "HT-ACTIVITY07", "HT-ACTIVITY05", "HT-ACTIVITY06",
    "HT-CAMP01", "HT-CAMP02", "HT-CAMP03", "HT-TEAM", "HT-CAMP04", "HT-TAMBO", "HT-HISTORY", "HT-COAST", "HT-COUNTRY"];
  const holds = ["HT-WATERFALL", "HT-FISHING", "HT-NIGHTSEA"];
  const out = [...six, ...codes.map(fromItem), ...COUNTRY.map(country), sig("08"), sig("09"), ...holds.map(fromItem)];
  // Every catalog package appears exactly once.
  if (process.env.NODE_ENV !== "production") {
    const shown = new Set([...codes, ...holds]);
    for (const i of all) if (!shown.has(i.code)) throw new Error("Ho Tram tour missing from the list: " + i.code);
  }
  return out;
}

function Face({ r, i }: { r: Row; i: number }) {
  return (
    <>
      {r.img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="htt-ph" src={r.img.src} alt={r.img.alt} loading="lazy" style={r.img.pos ? { objectPosition: r.img.pos } : undefined} />
      )}
      <div className="htt-in">
        <p className="htt-meta">{r.meta}</p>
        <h3>{r.href ? <a className="htt-stretch" href={r.href}>{r.title}</a> : r.title}</h3>
        <p className="htt-desc">{SHORT[r.key] ?? r.body}</p>
        <p className={"htt-pr" + (r.price.sub ? "" : " htt-prNo")}>{r.price.main}{r.price.sub && <> <small>{r.price.sub}</small></>}</p>
        <p className="htt-more">{r.href ? "View details →" : <><span className="htt-closed">View details ↓</span><span className="htt-opened">Hide details ↑</span></>}</p>
      </div>
      <span className="htt-num" aria-hidden="true">{i + 1}</span>
    </>
  );
}

const CC0 = "https://creativecommons.org/publicdomain/zero/1.0/";
const BYSA3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const F = (f: string) => "https://commons.wikimedia.org/wiki/File:" + f;

const card = (r: Row, i: number) =>
  r.href ? (
    <article className="htt-card" key={r.key}><Face r={r} i={i} /></article>
  ) : (
    <details className={"htt-card htt-x" + (r.hold ? " htt-hold" : "")} key={r.key} id={r.id} data-code={r.key}>
      <summary><Face r={r} i={i} /></summary>
      <div className="htt-open">{r.open}</div>
    </details>
  );

export default function HtMore() {
  const list = rows();
  return (
    <section className="HoTram_tours" id="six-experiences" aria-labelledby="ho-tram-tours-title">
      <span id="forest-adventures" className="htt-anchor" aria-hidden="true" />
      <span id="countryside" className="htt-anchor" aria-hidden="true" />
      <div className="HoTram_sectionHead">
        <p>GOVIETSTAY · HO TRAM TOURS</p>
        <h2 id="ho-tram-tours-title">Ho Tram tours, all in one list</h2>
        <p className="HoTram_sectionLead">
          Private days from your Ho Tram resort in our own car. Tap a photo for the plan and prices. We confirm the activities, safety rules,
          guide language and total price before you book, and nothing is due until then.
        </p>
      </div>
      <p className="htm-catNote">Prices in VND per person, with USD for reference. Card prices are for 2 guests; open a tour to see other group sizes.</p>
      <div id="ho-tram-experience-catalog">
        <div className="htt-grid htt-top">{list.slice(0, 6).map(card)}</div>
        <details className="htt-all">
          <summary>See all {list.length} Ho Tram tours →</summary>
          <div className="htt-grid">{list.slice(6).map((r, i) => card(r, i + 6))}</div>
        </details>
        <HtOpenLinked />
      </div>
      <p className="htm-photoNote">
        Photos: GoVietStay, including the Long Phuoc tunnels; forest venue packages: Cicada Ho Tram. From Wikimedia Commons: Binh Chau market and Ho Coc beach by{" "}
        <a href={F("Ch%E1%BB%A3_B%C3%ACnh_Ch%C3%A2u.jpg")} target="_blank" rel="noreferrer">Bùi Thụy Đào Nguyên</a>
        {" "}(<a href={BYSA3} target="_blank" rel="noreferrer">CC BY-SA 3.0</a>, cropped and resized; <a href={F("Bi%E1%BB%83n_%E1%BB%9F_H%E1%BB%93_C%C3%B3c.jpg")} target="_blank" rel="noreferrer">beach file</a>); Ho Coc lagoon by{" "}
        <a href={F("Doi_c%C3%A1t_ven_bi%E1%BB%83n_H%E1%BB%93_C%E1%BB%91c,_th%C3%A1ng_11-2024.png")} target="_blank" rel="noreferrer">Hoang1708</a>
        {" "}(<a href={BYSA4} target="_blank" rel="noreferrer">CC BY-SA 4.0</a>, cropped and resized); seafood illustration, not taken in Ho Tram, by{" "}
        <a href={F("Coquillages_et_crevettes_au_Vietnam.jpg")} target="_blank" rel="noreferrer">Ji-Elle</a>
        {" "}(<a href={BYSA4} target="_blank" rel="noreferrer">CC BY-SA 4.0</a>, resized); the Long Tan Cross site by{" "}
        <a href={F("The_Memorial_Cross_in_the_Long_Tan_rubber_plantation.jpg")} target="_blank" rel="noreferrer">Tacintop</a>
        {" "}(public domain); forest, pier and boat photos by Syced and others (<a href={CC0} target="_blank" rel="noreferrer">CC0</a>).
      </p>
      <div className="HoTram_grid htm-who" aria-label="Trips for two kinds of travelers">
        <article className="HoTram_card">
          <div className="HoTram_cardTop"><span>For your parents</span><small>3 days, 2 nights</small></div>
          <h3>An unhurried Ho Tram trip for your parents</h3>
          <p>A private car from Ho Chi Minh City (roughly 2.5 to 3.5 hours), a calm beach morning, a seafood lunch and, if they like, the mineral pools at Binh Chau. We keep walking short, plan shade and rest stops, and can keep a birthday or anniversary surprise between you and us.</p>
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
          <dt>Where can I go for a quiet 2–3 day break from Ho Chi Minh City without flying?</dt><dd>Ho Tram: quiet beaches, seafood and mineral springs, roughly 2.5 to 3.5 hours by private car from central Ho Chi Minh City, depending on traffic.</dd>
          <dt>What if it rains?</dt><dd>The venue decides what runs safely. We suggest an indoor or shorter plan, or another day.</dd>
        </dl>
      </div>
    </section>
  );
}
