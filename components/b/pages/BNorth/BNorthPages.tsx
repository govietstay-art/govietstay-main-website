/* eslint-disable @next/next/no-img-element */
/* Northern Vietnam draft (29/12/2026): hub list and one page per tour. Data in lib/northTours.ts. */
import BNorthShell from "./BNorthShell";
import EnTourRequestForm from "../../../EnTourRequestForm";
import "../../BTourDialog.css";
import { HOLIDAYS_GENERAL, NORTH_COMPARE, NORTH_GUIDES, NORTH_HUB_FAQ, NORTH_HUB, NORTH_SOURCES, NORTH_TOURS, childNote, CHILD_RULE, holidayDates, holidayNote, type NorthPhoto, type NorthTour } from "../../../../lib/northTours";

const BASE = "https://www.govietstay.com";
// Same reference rate and rounding as the home page tour list (VND main, USD for reference).
const RATE = 26000;
const vnd = (n: number) => n.toLocaleString("en-US") + " VND";
const usd = (n: number) => "≈ " + Math.round(n / RATE) + " USD";
const faqOf = (t: NorthTour) => [
  ...t.faq,
  ...(t.noChildRule ? [] : [{ q: "How are children priced?", a: "By height: " + CHILD_RULE.map((c) => `${c.label.toLowerCase()}: ${c.text.toLowerCase()}`).join("; ") + ". " + childNote(t) }]),
  { q: "Is the price the same on public holidays?", a: holidayNote(t) },
];
const fromPrice = (t: NorthTour) => t.prices.reduce((m, p) => Math.min(m, p.vnd), Infinity);
const tourUrl = (t: NorthTour) => `${NORTH_HUB.path}/${t.slug}`;

function Img({ p, eager = false, sizes, dims = false }: { p: NorthPhoto; eager?: boolean; sizes: string; dims?: boolean }) {
  // GoVietStay's own images keep their existing file names under /b/img.
  if (p.own) {
    const src = p.src.replace("/b/img/north/", p.src.includes("transfer") ? "/b/img/" : "/b/img/guests/") + ".webp";
    return <img src={src} alt={p.alt} loading={eager ? "eager" : "lazy"} decoding="async" />;
  }
  return (
    <img
      src={`${p.src}-1200w.webp`}
      srcSet={`${p.src}-640w.webp 640w, ${p.src}-1200w.webp 1200w`}
      sizes={sizes}
      {...(dims ? { width: 1200, height: 900 } : {})}
      alt={p.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

/** One credit line per free-licence photo, at the bottom of the page (David 25/12: credits once, at the bottom). */
function Credits({ photos }: { photos: (NorthPhoto | undefined)[] }) {
  const cs = photos.filter((p): p is NorthPhoto => !!p?.credit);
  if (!cs.length) return null;
  return <p className="nv-credit">{cs.map((p) => <span key={p.src}>{p.credit!.text}, <a href={p.credit!.href} rel="nofollow noopener">source</a>, <a href={p.credit!.licenceHref} rel="nofollow noopener license">{p.credit!.licence}</a>. </span>)}</p>;
}

/** Renders "See our cancellation policy." as a link inside FAQ answers. */
function Answer({ a }: { a: string }) {
  const k = "See our cancellation policy.";
  if (!a.includes(k)) return <>{a}</>;
  const [x, y] = a.split(k);
  return <>{x}See our <a href="/cancellation-policy">cancellation policy</a>.{y}</>;
}

function Ld({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function BNorthHub() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Northern Vietnam tours from Hanoi",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: NORTH_TOURS.length,
      itemListElement: NORTH_TOURS.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: BASE + tourUrl(t), name: t.name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "Northern Vietnam tours", item: BASE + NORTH_HUB.path },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: NORTH_HUB_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  const lead = NORTH_TOURS.find((x) => x.code === "HL-DAY");
  return (
    <BNorthShell crumbs={[{ href: "/", label: "Home" }, { label: "Northern Vietnam tours" }]}>
      <Ld data={ld} />
      <div className="w">
        {lead?.heroPhoto ? <figure className="nv-herofig"><Img p={lead.heroPhoto} eager sizes="(max-width: 1240px) 92vw, 1160px" /></figure> : null}
        <header className="nv-head">
          <p className="ey">Hanoi · Ha Long · Ninh Binh · Sapa</p>
          <h1>Northern Vietnam tours from Hanoi</h1>
          <p className="nv-answer">{NORTH_HUB.answer}</p>
          <p className="nv-flow">How booking works: send a request, we confirm seats and the price for your date, then you pay a 30% deposit.</p>
        </header>
        <ol className="nv-list" aria-label="Northern Vietnam tours">
          {NORTH_TOURS.map((t, i) => (
            <li className="nv-card" key={t.code}>
              <Img p={t.cardPhoto ?? t.photo} sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 380px" />
              <div className="in">
                <span className="num" aria-hidden="true">{i + 1}</span>
                <p className="meta">{t.meta}</p>
                <h2><a href={tourUrl(t)}>{t.name}</a></h2>
                <p className="pr">From {vnd(fromPrice(t))} <small>{t.prices[0].unit} · {usd(fromPrice(t))}</small><small className="nv-hol">Normal dates. Holidays cost more.</small></p>
                <p className="more">View details →</p>
              </div>
            </li>
          ))}
        </ol>
        <section className="nv-sec">
          <h2>Which northern trip fits your time?</h2>
          <ul>
            <li><b>One free day in Hanoi:</b> the Hanoi city tour, or one day trip to Ninh Binh or Ha Long Bay.</li>
            <li><b>Ninh Binh, which day trip?</b> Tam Coc with Hoa Lu and cycling, or Trang An with Bai Dinh Pagoda. Both end at the Mua Cave viewpoint.</li>
            <li><b>Two days or more:</b> Sapa with Cat Cat village and the Fansipan cable car.</li>
            <li><b>Arriving at Noi Bai:</b> a private car with name-sign pickup to your hotel.</li>
          </ul>
          <p style={{ marginTop: 12 }}>Planning Central Vietnam too? See our <a href="/#experiences">Da Nang, Hoi An and Hue day tours</a> and the <a href="/travel/vietnam-honeymoon-private-trip">two-region honeymoon route</a>.</p>
          <p className="nv-holbox" style={{ marginTop: 12 }}><b>Holiday dates:</b> Prices shown are for normal dates. On {HOLIDAYS_GENERAL} the price is higher; we confirm the price for your date before any deposit. Prices are in VND with USD for reference.</p>
        </section>
        <section className="nv-sec" id="compare" aria-labelledby="nv-compare">
          <h2 id="nv-compare">Compare the northern tours</h2>
          <div className="nv-tw"><table className="nv-compare">
            <thead><tr><th scope="col">Tour</th><th scope="col">Time</th><th scope="col">On your feet</th><th scope="col">Best for</th><th scope="col">From (normal dates; holidays cost more)</th></tr></thead>
            <tbody>{NORTH_COMPARE.map((c) => <tr key={c.slug}><th scope="row"><a href={`${NORTH_HUB.path}/${c.slug}`}>{c.tour}</a></th><td>{c.time}</td><td>{c.feet}</td><td>{c.best}</td><td>{c.from}</td></tr>)}</tbody>
          </table></div>
        </section>
        <section className="nv-sec nv-faq" aria-labelledby="nv-hubfaq">
          <h2 id="nv-hubfaq">Questions guests ask before they choose</h2>
          {NORTH_HUB_FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p><Answer a={f.a} /></p></details>)}
        </section>
        <section className="nv-sec">
          <h2>Planning it yourself?</h2>
          <ul>{NORTH_GUIDES.map((g) => <li key={g.href}><a href={g.href}>{g.label}</a></li>)}</ul>
          <p className="nv-flow" style={{ marginTop: 14 }}>Prices and programme checked by GoVietStay on 29 December 2026.</p>
          <Credits photos={NORTH_TOURS.map((t) => t.photo)} />
        </section>
      </div>
    </BNorthShell>
  );
}

export function BNorthTour({ t }: { t: NorthTour }) {
  const url = BASE + tourUrl(t);
  const img = t.photo.own ? `${BASE}${t.photo.src.replace("/b/img/north/", "/b/img/guests/")}.webp` : `${BASE}${t.photo.src}-1200w.webp`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: t.name,
      description: t.description,
      url,
      ...(img ? { image: img } : {}),
      touristType: "Travelers visiting Northern Vietnam",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "VND",
        lowPrice: Math.min(...t.prices.map((p) => p.vnd)),
        highPrice: Math.max(...t.prices.map((p) => p.vnd)),
        offerCount: t.prices.length,
        description: holidayNote(t),
        url: url + "#book",
      },
      provider: { "@type": "TravelAgency", name: "GoVietStay", url: BASE },
      itinerary: {
        "@type": "ItemList",
        itemListElement: t.steps.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: (s.time ? s.time + " " : "") + s.text })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqOf(t).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "Northern Vietnam tours", item: BASE + NORTH_HUB.path },
        { "@type": "ListItem", position: 3, name: t.name, item: url },
      ],
    },
  ];
  const others = NORTH_TOURS.filter((x) => x.slug !== t.slug);
  const srcs = NORTH_SOURCES.filter((x) => x.tours.includes(t.code));
  return (
    <BNorthShell crumbs={[{ href: "/", label: "Home" }, { href: NORTH_HUB.path, label: "Northern Vietnam tours" }, { label: t.area }]}>
      <Ld data={ld} />
      <div className="w">
        <div className="nv-hero">
          <div>
            <header className="nv-head" style={{ paddingTop: 0 }}>
              <p className="ey">{t.meta}</p>
              <h1>{t.name}</h1>
              <p className="nv-answer">{t.answer}</p>
            </header>
            <div className="nv-facts">
              <div><small>Length</small><b>{t.duration}</b></div>
              <div><small>Price</small><b>From {vnd(fromPrice(t))}</b><small>{t.prices[0].unit} · {usd(fromPrice(t))}</small><small className="nv-hol">Normal dates. Holidays cost more.</small></div>
              {t.options ? <div><small>Options</small><b>{t.options.join(" or ")}</b></div> : null}
              <div><small>Booking</small><b>We confirm, then 30% deposit</b></div>
            </div>
            <a className="nv-cta" href="#book">Request a quote</a>
          </div>
          <Img p={t.heroPhoto ?? t.photo} eager sizes="(max-width: 900px) 92vw, 560px" />
        </div>

        <section className="nv-sec" aria-labelledby="nv-price">
          <h2 id="nv-price">Price</h2>
          <table className="nv-prices">
            <tbody>
              {t.prices.map((p) => <tr key={p.label}><th scope="row">{p.label}</th><td><b>{vnd(p.vnd)}</b><small>{p.unit} · {usd(p.vnd)}</small></td></tr>)}
              {t.onRequest.map((x) => <tr key={x}><th scope="row">{x}</th><td><b>On request</b></td></tr>)}
              {t.noChildRule ? null : CHILD_RULE.map((c) => <tr key={c.label}><th scope="row">{c.label}</th><td><b>{c.text}</b></td></tr>)}
            </tbody>
          </table>
          {t.noChildRule ? null : <p className="nv-flow">{childNote(t)}</p>}
          <p className="nv-holbox"><b>Holiday dates:</b> {holidayNote(t)}</p>
          <p className="nv-flow">Prices in VND; USD is for reference. You pay the 30% deposit only after we confirm.</p>
        </section>

        {t.cars?.length ? (
          <section className="nv-sec" aria-labelledby="nv-cars">
            <h2 id="nv-cars">Which car fits your group?</h2>
            <table className="nv-prices nv-cars">
              <thead><tr><th scope="col">Car</th><th scope="col">Guests, at most</th><th scope="col">Luggage</th></tr></thead>
              <tbody>{t.cars.map((c) => <tr key={c.car}><th scope="row">{c.car}</th><td><b>{c.guests}</b></td><td>{c.luggage}</td></tr>)}</tbody>
            </table>
            <p className="nv-flow">Tell us how many bags you have and how big they are, and we suggest the right car.</p>
          </section>
        ) : null}

        <section className="nv-sec" aria-labelledby="nv-plan">
          <h2 id="nv-plan">{t.stepsHeading || "The day, step by step"}</h2>
          <ol className="nv-steps">
            {t.steps.map((s, i) => <li key={i}><b>{s.time || ""}</b><span>{s.text}</span></li>)}
          </ol>
          <p className="nv-flow">Times are the operator&apos;s usual plan and can shift with traffic and the season.</p>
        </section>

        {t.photo2 ? <figure className="gvs-gshot" style={{ maxWidth: 720 }}><Img p={t.photo2} dims sizes="(max-width: 760px) 92vw, 720px" /></figure> : null}

        {t.guestPhotos?.length ? (
          <section className="nv-sec" aria-label="Guest photos">
            <h2>From our guests</h2>
            {t.guestPhotosWide?.length ? <div className="nv-gallery wide">{t.guestPhotosWide.map((p) => <figure key={p.src}><Img p={p} sizes="(max-width: 760px) 92vw, 480px" /></figure>)}</div> : null}
            <div className="nv-gallery">
              {t.guestPhotos.map((p) => <figure key={p.src}><Img p={p} sizes="(max-width: 760px) 80vw, 300px" /></figure>)}
            </div>
          </section>
        ) : null}

        <section className="nv-sec nv-cols">
          <div className="nv-box"><h3>Included</h3><ul>{t.includes.map((x) => <li key={x}>{x}</li>)}</ul>{t.excludes ? <><h3 style={{ marginTop: 14 }}>Not included</h3><ul>{t.excludes.map((x) => <li key={x}>{x}</li>)}</ul></> : null}</div>
          <div className="nv-box"><h3>What to bring</h3><ul>{t.bring.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </section>

        {t.morePhotos?.map((p) => <figure className="gvs-gshot" style={{ maxWidth: 720 }} key={p.src}><Img p={p} dims sizes="(max-width: 760px) 92vw, 720px" /></figure>)}

        {t.confirm.length ? (
          <section className="nv-sec">
            <div className="nv-box nv-confirm">
              <h3>We confirm these before you pay</h3>
              <ul>{t.confirm.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </section>
        ) : null}

        <section className="nv-sec nv-faq" aria-labelledby="nv-faq">
          <h2 id="nv-faq">Questions guests ask</h2>
          {faqOf(t).map((f) => <details key={f.q}><summary>{f.q}</summary><p><Answer a={f.a} /></p></details>)}
        </section>

        <section className="nv-sec" id="book" aria-labelledby="nv-book">
          <h2 id="nv-book">Request a quote</h2>
          <p>{t.kind === "transfer"
            ? "Send your date, flight and group. We confirm the car and send the price. You pay the 30% deposit only after we confirm."
            : "Send your date and group. We check seats and send the price for your date. You pay the 30% deposit only after we confirm."}</p>
          <div className="gvsb-dlg nv-formwrap" style={{ marginTop: 14 }}><EnTourRequestForm tourCode={t.code} sourcePage={tourUrl(t)} kind={t.kind} note={holidayNote(t)} holidayMonthDays={holidayDates(t)} childRule={t.noChildRule ? undefined : "height"} /></div>
        </section>

        <section className="nv-sec">
          <h2>More from Hanoi</h2>
          {t.guide ? <p>Planning it yourself? Read <a href={t.guide.href}>{t.guide.label}</a>.</p> : null}
          <ul>{others.map((x) => <li key={x.slug}><a href={tourUrl(x)}>{x.name}</a></li>)}</ul>
          <p style={{ marginTop: 10 }}><a href={NORTH_HUB.path}>All Northern Vietnam tours</a></p>
        </section>

        <section className="nv-sec nv-src">
          <h2>Sources</h2>
          <p>Itinerary times come from the local operator we work with in the north{srcs.length ? ". Public facts on this page:" : "."}</p>
          {srcs.length ? <ul>{srcs.map((s) => <li key={s.href}><a href={s.href} rel="nofollow noopener">{s.label}</a></li>)}</ul> : null}
          <Credits photos={[t.photo, t.photo2]} />
        </section>
      </div>
    </BNorthShell>
  );
}
