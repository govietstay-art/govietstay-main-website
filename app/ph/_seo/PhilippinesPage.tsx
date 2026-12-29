import Shopping from "./Shopping";
import TripNotes from "./TripNotes";
import "../../../components/b/BShared.css";
import type { PhilippinesSeoPage } from "../../../lib/philippinesSeoPages";
import { philippinesMarketConfig as market } from "../../../lib/philippinesMarketConfig";
import s from "../../in/_seo/IndiaSeoGuidePage.module.css";
import styles from "./PhilippinesPage.module.css";

function cover(slug: string) {
  if (slug.includes("airport") || slug === "manila-to-danang")
    return ["transfer", "Travelers and luggage beside a private vehicle"];
  if (slug.includes("visa"))
    return ["s-airport", "Travelers meeting at the airport"];
  if (slug.includes("cham"))
    return ["x-cham", "The rocky coast of Cham Island"];
  if (slug.includes("ba-na"))
    return ["gr-bana", "Golden Bridge at Ba Na Hills"];
  if (slug.includes("coconut"))
    return ["gr-basket", "Basket boat ride near Hoi An"];
  if (slug.includes("hoi-an"))
    return ["x-hoian", "Lantern boats on the river in Hoi An"];
  if (slug.includes("hue")) return ["x-hue", "The Imperial City in Hue"];
  if (slug.includes("food"))
    return ["s-food", "Friends sharing a meal in Vietnam"];
  if (slug.includes("4-islands"))
    return ["x-4islands", "The cable car over the islands of Phu Quoc"];
  if (slug.includes("3-islands"))
    return ["pc-6", "Guests on a speedboat excursion"];
  if (slug.includes("phu-quoc")) return ["r-pq", "Coastline of Phu Quoc"];
  if (slug.includes("family"))
    return ["gr-family", "A family taking a photo on a day out"];
  if (slug.includes("couple")) return ["hero", "Lanterns at dusk in Hoi An"];
  if (slug.includes("private-car"))
    return ["haivan", "Coastal road through Hai Van Pass"];
  if (slug.includes("barkada"))
    return ["gr-sontra", "Friends visiting Son Tra"];
  if (slug.includes("4d3n"))
    return ["day-dragon", "Da Nang’s Dragon Bridge in the evening"];
  return ["danang", "Da Nang riverfront after dark"];
}
export default function PhilippinesPage({
  page,
  related,
}: {
  page: PhilippinesSeoPage;
  related: PhilippinesSeoPage[];
}) {
  const shopping = page.slug === "vietnam-shopping-pasalubong-guide";
  const canonical = "https://www.govietstay.com/ph/" + page.slug;
  const [image, alt] = cover(page.slug);
  const pq = page.slug.includes("phu-quoc");
  const privateLike =
    page.type === "private" || /family|barkada|couple/.test(page.slug);
  const rate = page.priceKey ? market.prices[page.priceKey] : null;
  const from = rate
    ? "From " + rate.fromVnd.toLocaleString("en-PH") + " VND"
    : "";

  const wa =
    market.whatsapp +
    "?text=" +
    encodeURIComponent(
      shopping ? "Hello from /ph/vietnam-shopping-pasalubong-guide. Please quote a private ride with a shopping stop. City and store … Date and time … Pickup and destination … Flight … Passengers and bags … Please confirm space, waiting time, fees and group total in VND." : [
        "Hello from /ph/" + page.slug + ". Please check " + page.h1 + ".",
        rate
          ? "Philippines offer: " +
            from +
            ". Please confirm whether this applies per person, vehicle or group for our dates."
          : "Please quote our itinerary.",
        "Date and local time … Hotel … Adults … Children (ages and heights) …",
        page.type === "transfer"
          ? "Flight number … Bags … Pickup and drop-off …"
          : "Private or shared … Meal and mobility needs …",
        "Please confirm the group total in VND, inclusions, extra fees and cancellation terms before payment.",
      ].join("\n"),
    );
  const schema = {
    "@context": "https://schema.org",
    "@type":
      page.type === "guide" || page.type === "arrival" ? "Article" : "WebPage",
    headline: page.h1,
    description: page.desc,
    url: canonical,
    inLanguage: "en-PH",
    dateModified: page.updated,
    author: { "@type": "Organization", name: "GoVietStay" },
  };
  const faqs: [string, string][] =
    page.slug === "vietnam-visa-free-for-filipinos"
      ? [
          ...page.faqs.filter(
            ([question]) => question !== "Does this also cover Phu Quoc?",
          ),
          [
            "Can Filipinos stay in Phu Quoc visa-free for 30 days?",
            "Eligible travelers can stay up to 30 days on Phu Quoc only. Fly directly to Phu Quoc International Airport from abroad or remain in the international transit area at a Vietnamese international airport while connecting to the island. A mainland visit falls outside this exemption. The separate 21-day rule for ordinary Philippine passports does not add extra days. Confirm your route and entry requirements with your airline and Vietnamese immigration before booking.",
          ],
          [
            "How much is the Philippine travel tax for an economy flight?",
            "The full TIEZA travel tax is PHP 1,620 per economy passenger. Check your fare breakdown and receipt before paying separately so you don’t pay twice. Ask TIEZA whether you qualify for a reduced rate or exemption and what documents you need.",
          ],
        ]
      : page.faqs;
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const trail = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ["Home", "/"],
      ["Philippines", "/ph"],
      [page.h1, "/ph/" + page.slug],
    ].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: "https://www.govietstay.com" + path,
    })),
  };
  return (
    <div className={`gvsb ${s.page}`}>
      {[schema, faq, trail].map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <header className="w top">
        <a className="brand" href="/ph">
          <img
            src="/b/img/logo.webp"
            alt=""
            width="44"
            height="44"
            fetchPriority="low"
          />
          <span>
            GoVietStay<small>Philippines · English</small>
          </span>
        </a>
        <nav aria-label="Main">
          <a href="/ph">PH home</a>
          <a href="/ph/da-nang-free-travel">Da Nang</a>
          <a href="/ph/phu-quoc-free-travel">Phu Quoc</a>
          <a href="/ph/vietnam-visa-free-for-filipinos">Visa</a>
          <a href="/ph#guides">Guides</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={wa}>
            WhatsApp
          </a>
        </div>
      </header>
      <nav className="crumbs wrap" aria-label="Breadcrumb">
        <a href="/">Home</a> › <a href="/ph">Philippines</a> ›{" "}
        <span aria-current="page">{page.title.split(" |")[0]}</span>
      </nav>
      <main>
        <div className="wrap">
          <header className="pagehead" style={{ paddingInline: 0 }}>
            <p className="eyebrow">{page.destination} · DIY travel</p>
            <h1>{page.h1}</h1>
            <p className="answer">{page.desc}</p>
            <div className={s.chips}>
              <span>For Filipino travelers</span>
              <span>{page.destination}</span>
              <span>Local team in Da Nang</span>
            </div>
            <p className="caption" style={{ marginTop: 16 }}>
              Updated {page.updated}
            </p>
            <div className={s.actions}>
              <a className="go" href={shopping ? "#budget" : "#price"}>
                {shopping ? "Plan my budget" : rate ? "Check the PH rate" : "Request a group quote"} →
              </a>
              <a className="go" href={shopping ? "#shops" : pq ? "/ph#phu-quoc" : "/ph#central"}>
                {shopping ? "Find a shop" : "Compare standard tours"} →
              </a>
            </div>
          </header>
        </div>
        <div className={`wrap ${s.photo}`}>
          <img
            src={shopping ? "/local-food/han-market.jpg" : "/b/img/" + image + ".webp"}
            alt={shopping ? "Food stalls inside a busy market in Da Nang" : alt}
            fetchPriority="high"
          />
        </div>
        <div className={`wrap withaside ${s.layout}`}>
          <article>
            <p className={s.intro}>{page.hook}</p>
            <section className={s.check}>
              <h2 className="title">{shopping ? "Who’s on your list?" : "Before you book"}</h2>
              <ul className={styles.points}>
                {page.bullets.map((x) => (
                  <li key={x}>
                    {x.startsWith("Trial ")
                      ? "Confirm the dates and package covered by the starting rate before you compare quotes."
                      : x}
                  </li>
                ))}
              </ul>
            </section>
            {shopping ? <Shopping wa={wa}/> : <>
            <TripNotes slug={page.slug} />
            {["da-nang-4d3n-itinerary","da-nang-food-guide","da-nang-barkada-trip","last-day-hoi-an-airport","phu-quoc-free-travel"].includes(page.slug) && <a className={s.action} href="/ph/vietnam-shopping-pasalubong-guide">Compare shops and budget for pasalubong →</a>}
            {page.officialUrl && (
              <section className={s.official}>
                <h2 className="title">Check before you fly</h2>
                <p>
                  Confirm current requirements with the authorities and your
                  airline for your exact passport and itinerary. A published
                  route does not confirm a flight on your date.
                </p>
                <a
                  href={
                    page.slug === "vietnam-visa-free-for-filipinos"
                      ? "https://mofa.gov.vn/tin-chi-tiet/chi-tiet/viet-nam-39-s-visa-exemption-list-57163-596.html"
                      : page.officialUrl
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  Open the official source ↗
                </a>
              </section>
            )}
            <section className={s.part} id="price">
              <p className="eyebrow">
                {rate
                  ? "Philippines offer · selected dates"
                  : "Plan with the local team"}
              </p>
              <h2 className="title">
                {rate ? from : "What will your group pay?"}
              </h2>
              {rate && (
                <>
                  <p>
                    About ₱{rate.approxPhp.toLocaleString("en-PH")} at the{" "}
                    {market.fx.label.match(/\d{4}-\d{2}-\d{2}/)?.[0]} exchange
                    rate. This historical estimate is for comparison only.
                    Payment is in VND.
                  </p>
                  <p>
                    This starting rate depends on date, party size and package.
                    Standard tours and private upgrades have separate prices.
                    Confirm the pricing unit (per person, vehicle or group),
                    inclusions and eligibility before using this rate in your
                    budget.
                  </p>
                </>
              )}
              <p>
                Send your dates, hotel and headcount, including children’s ages
                and heights. Ask for the full cost in VND with pickup, tickets
                and meals listed separately. Confirm any waiting time, holiday
                charges and cancellation terms before paying.
              </p>
              <a className={s.action} href={wa}>
                Check availability on WhatsApp →
              </a>
            </section>
            <section className={s.part}>
              <h2 className="title">
                {privateLike ? "A private day at your pace" : "If plans change"}
              </h2>
              <p>
                {privateLike
                  ? "Only your party joins the confirmed private vehicle or tour component. Attractions are open to the public. Ask about walking distances, meal stops and a flexible return time before settling on the route."
                  : "If weather, sea conditions or flight delays affect your plans, send the local team your booking details and ask what can be moved. Check any additional cost before agreeing to a change."}
              </p>
              <a
                className={s.action}
                href={pq ? "/ph/phu-quoc-private-car" : "/ph#cars"}
              >
                Plan your ride →
              </a>
            </section>
            </>}
            <section className={s.section}>
              <p className="eyebrow">FAQ</p>
              <h2>{shopping ? "Pasalubong questions" : "Questions before paying"}</h2>
              <div className={s.faqs}>
                {faqs.map(([q, a]) => (
                  <details key={q}>
                    <summary>
                      {q}
                      <span>＋</span>
                    </summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>
          <aside className={`aside ${s.sticky}`}>
            <p className="eyebrow">Local support</p>
            <h3>Flights and hotel sorted?</h3>
            <p>
              Share what you’ve already booked so we can check just the missing
              parts.
            </p>
            <a className={s.whatsapp} href={wa}>
              Ask on WhatsApp
            </a>
            <a className={s.action} href="/ph#tickets">
              Attraction tickets
            </a>
            <a className={s.action} href="/esim">
              Vietnam eSIM
            </a>
            <a className={s.action} href="/social">
              Official channels
            </a>
          </aside>
        </div>
        <section className={s.related}>
          <div className={s.relatedHead}>
            <p className="eyebrow">Next steps</p>
            <h2>Plan the rest of your trip</h2>
          </div>
          <div className={s.relatedGrid}>
            {related.map((r) => (
              <a key={r.slug} href={"/ph/" + r.slug}>
                <small>{r.destination}</small>
                <strong>{r.h1}</strong>
                <span>Read guide →</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className={s.footer}>
        <a href="/ph">Philippines home</a>
        <a href="/ph/ba-na-hills-private-flex">Ba Na Hills</a>
        <a href="/ph/phu-quoc-free-travel">Phu Quoc</a>
        <a href="/ph#guides">All guides</a>
      </footer>
    </div>
  );
}
