/* eslint-disable @next/next/no-img-element */
/* Northern Vietnam draft (29/12/2026): hub list and one page per tour. Data in lib/northTours.ts. */
import BNorthShell from "./BNorthShell";
import EnTourRequestForm from "../../../EnTourRequestForm";
import "../../BTourDialog.css";
import { NORTH_HUB, NORTH_SOURCES, NORTH_TOURS, type NorthPhoto, type NorthTour } from "../../../../lib/northTours";

const BASE = "https://www.govietstay.com";
const tourUrl = (t: NorthTour) => `${NORTH_HUB.path}/${t.slug}`;

function Img({ p, eager = false, sizes }: { p: NorthPhoto; eager?: boolean; sizes: string }) {
  // GoVietStay's own images (waitingPermission false) keep their existing file names under /b/img.
  if (!p.waitingPermission) {
    const src = p.src.replace("/b/img/north/", p.src.includes("transfer") ? "/b/img/" : "/b/img/guests/") + ".webp";
    return <img src={src} alt={p.alt} loading={eager ? "eager" : "lazy"} decoding="async" />;
  }
  return (
    <img
      src={`${p.src}-1200w.webp`}
      srcSet={`${p.src}-640w.webp 640w, ${p.src}-1200w.webp 1200w`}
      sizes={sizes}
      alt={p.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      data-permission="waiting"
    />
  );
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
  ];
  return (
    <BNorthShell crumbs={[{ href: "/", label: "Home" }, { label: "Northern Vietnam tours" }]}>
      <Ld data={ld} />
      <div className="w">
        <header className="nv-head">
          <p className="ey">Hanoi · Ha Long · Ninh Binh · Sapa</p>
          <h1>Northern Vietnam tours from Hanoi</h1>
          <p className="nv-answer">{NORTH_HUB.answer}</p>
          <p className="nv-flow">How booking works: send a request, we confirm seats and the price for your date, then you pay a 30% deposit.</p>
        </header>
        <ol className="nv-list" aria-label="Northern Vietnam tours">
          {NORTH_TOURS.map((t, i) => (
            <li className="nv-card" key={t.code}>
              <Img p={t.photo} sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 380px" />
              <span className="num" aria-hidden="true">{i + 1}</span>
              <div className="in">
                <p className="meta">{t.meta}</p>
                <h2><a href={tourUrl(t)}>{t.name}</a></h2>
                <p className="pr">Price on request</p>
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
        </section>
      </div>
    </BNorthShell>
  );
}

export function BNorthTour({ t }: { t: NorthTour }) {
  const url = BASE + tourUrl(t);
  const img = t.photo.waitingPermission ? `${BASE}${t.photo.src}-1200w.webp` : undefined;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: t.name,
      description: t.description,
      url,
      ...(img ? { image: img } : {}),
      touristType: "Travelers visiting Northern Vietnam",
      provider: { "@type": "TravelAgency", name: "GoVietStay", url: BASE },
      itinerary: {
        "@type": "ItemList",
        itemListElement: t.steps.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: (s.time ? s.time + " " : "") + s.text })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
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
              <div><small>Price</small><b>On request</b></div>
              {t.options ? <div><small>Options</small><b>{t.options.join(" or ")}</b></div> : null}
              <div><small>Booking</small><b>We confirm, then 30% deposit</b></div>
            </div>
            <a className="nv-cta" href="#book">Request a quote</a>
          </div>
          <Img p={t.photo} eager sizes="(max-width: 900px) 92vw, 560px" />
        </div>

        <section className="nv-sec" aria-labelledby="nv-plan">
          <h2 id="nv-plan">The day, step by step</h2>
          <ol className="nv-steps">
            {t.steps.map((s, i) => <li key={i}><b>{s.time || ""}</b><span>{s.text}</span></li>)}
          </ol>
          <p className="nv-flow">Times are the operator&apos;s usual plan and can shift with traffic and the season.</p>
        </section>

        {t.photo2 ? <figure className="gvs-gshot" style={{ maxWidth: 720 }}><Img p={t.photo2} sizes="(max-width: 760px) 92vw, 720px" /></figure> : null}

        <section className="nv-sec nv-cols">
          <div className="nv-box"><h3>Included</h3><ul>{t.includes.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="nv-box"><h3>What to bring</h3><ul>{t.bring.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </section>

        <section className="nv-sec">
          <div className="nv-box nv-confirm">
            <h3>We confirm these before you pay</h3>
            <ul>{t.confirm.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </section>

        <section className="nv-sec nv-faq" aria-labelledby="nv-faq">
          <h2 id="nv-faq">Questions guests ask</h2>
          {t.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </section>

        <section className="nv-sec" id="book" aria-labelledby="nv-book">
          <h2 id="nv-book">Request a quote</h2>
          <p>Send your date and group. We check seats and send the price for your date. You pay the 30% deposit only after we confirm.</p>
          <div className="gvsb-dlg nv-formwrap" style={{ marginTop: 14 }}><EnTourRequestForm tourCode={t.code} sourcePage={tourUrl(t)} /></div>
        </section>

        <section className="nv-sec">
          <h2>More from Hanoi</h2>
          <ul>{others.map((x) => <li key={x.slug}><a href={tourUrl(x)}>{x.name}</a></li>)}</ul>
          <p style={{ marginTop: 10 }}><a href={NORTH_HUB.path}>All Northern Vietnam tours</a></p>
        </section>

        <section className="nv-sec nv-src">
          <h2>Sources</h2>
          <p>Itinerary times come from the local operator we work with in the north{srcs.length ? ". Public facts on this page:" : "."}</p>
          {srcs.length ? <ul>{srcs.map((s) => <li key={s.href}><a href={s.href} rel="nofollow noopener">{s.label}</a></li>)}</ul> : null}
        </section>
      </div>
    </BNorthShell>
  );
}
