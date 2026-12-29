import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import { philippinesSeoPages } from "../../lib/philippinesSeoPages";
import styles from "./PhilippinesHub.module.css";
export const metadata: Metadata = {
  title: {
    absolute:
      "Vietnam DIY & Private Tours for Filipinos 2026–2027 | Da Nang · Hoi An · Phu Quoc",
  },
  description:
    "GoVietStay Philippines: DIY-friendly Vietnam local support, private tours, airport transfer, Ba Na Hills, Hoi An, Cham Island and Phu Quoc with clear from-prices and WhatsApp help.",
  alternates: {
    canonical: "https://www.govietstay.com/ph",
    languages: hreflangFor("https://www.govietstay.com/ph", {
      "en-PH": "https://www.govietstay.com/ph",
    }),
  },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  openGraph: {
    type: "website",
    url: "https://www.govietstay.com/ph",
    title: "GoVietStay for Filipino Travelers | DIY + Private Vietnam",
    description:
      "Book your flight and hotel yourself. We handle the part that gets complicated once you arrive.",
    locale: "en_PH",
    siteName: "GoVietStay",
    images: [
      {
        url: "https://www.govietstay.com/og/hoi-an-lanterns.jpg",
        alt: "Vietnam travel with GoVietStay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://www.govietstay.com/og/hoi-an-lanterns.jpg"],
  },
};

import "../../components/b/home/BHome.css";
import s from "../in/Hub.module.css";
import Postcard from "../in/Postcard";
import Tours, { quote } from "./Tours";
import RequestDialog from "../in/RequestDialog";
import Services from "./Services";
const offerLabels: Record<string, string> = {
  bana: "Ba Na flexible day",
  hoian: "Coconut forest & lanterns",
  cham: "Cham Island",
  hue: "Hue",
  dadTransfer: "Da Nang airport",
  pq3: "Three islands",
  pq4: "Four islands & Hon Thom",
};
const faq = [
  [
    "Can I use GCash for Grab rides in Vietnam?",
    "Check the payment methods shown in Grab for your Vietnam pickup before you book. A GCash wallet linked in the Philippines may not appear for that ride. Carry VND and check with your bank that your card works abroad. Confirm fees before converting your pocket money.",
  ],
  [
    "How do we plan a DIY Vietnam trip for Holy Week?",
    "Compare flights from Manila, Clark or Cebu for your actual dates, including connections, bags and time off work. Keep one base for a short break and check holiday pickup times and supplements before booking side trips.",
  ],
  [
    "How much should each person in our barkada set aside?",
    "Start with the confirmed amount for your vehicle, driver and any waiting time. Divide it among the people sharing the ride. Add each person’s tickets, meals and optional activities. Keep a separate line for children until the operator checks age and height.",
  ],
  [
    "Can we book just one private day?",
    "Yes, you can request a private day even if you booked your own flights and hotel. Specify whether you need a car, a guide or both. Public attractions and cable cars may still be shared. Confirm the itinerary and group total before paying.",
  ],
  [
    "What if our flights arrive at different times?",
    "Send all flight numbers, local arrival dates, checked bags and hotel addresses. Compare one pickup with waiting time against two separate rides. For a flight just after midnight, check the calendar date carefully.",
  ],
  [
    "Can we request a particular meal or guide language?",
    "Send each guest’s requirements, allergies and preferred language with your trip dates. Ask for written confirmation of the menu, availability and any extra cost before a deposit.",
  ],
  [
    "Do we need a visa for a short trip?",
    "Check the current rules for your passport, length of stay and route with the Vietnamese authorities. Entry is subject to immigration checks. See our passport guide for the official source.",
  ],
];
const groups = [
  {
    title: "Before you fly",
    slugs: [
      "vietnam-visa-free-for-filipinos",
      "manila-to-danang",
      "vietnam-shopping-pasalubong-guide",
      "da-nang-vs-phu-quoc",
    ],
  },
  {
    title: "Da Nang, Hoi An and Hue",
    slugs: philippinesSeoPages
      .filter(
        (p) =>
          !p.slug.includes("phu-quoc") &&
          !["vietnam-shopping-pasalubong-guide", "vietnam-visa-free-for-filipinos", "manila-to-danang"].includes(
            p.slug,
          ),
      )
      .map((p) => p.slug),
  },
  {
    title: "Phu Quoc",
    slugs: philippinesSeoPages
      .filter(
        (p) => p.slug.includes("phu-quoc") && p.slug !== "da-nang-vs-phu-quoc",
      )
      .map((p) => p.slug),
  },
];
export default function PhilippinesHub() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "GoVietStay Philippines",
    url: "https://www.govietstay.com/ph",
    inLanguage: "en-PH",
  };
  return (
    <main className={`gvsb ${s.hub} ${styles.market}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          }),
        }}
      />
      <header className="w top">
        <a href="/ph" className="brand">
          <img
            fetchPriority="low"
            src="/b/img/logo.webp"
            width="44"
            height="44"
            alt=""
          />
          <span>
            GoVietStay<small>Philippines · English</small>
          </span>
        </a>
        <nav>
          <a href="#areas">Where to go</a>
          <a href="#tours">Tours</a>
          <a href="#services">Tickets & cars</a>
          <a href="#guides">Guides</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={quote("Vietnam")}>
            WhatsApp
          </a>
        </div>
      </header>
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            Philippines to Vietnam · DIY trips
          </p>
          <h1 className="serif">
            Book the flight and hotel yourself.{" "}
            <i>We handle the complicated part after you land.</i>
          </h1>
          <p className={s.note}>
            Plan a private day with your family or split a ride with your
            barkada. Compare the cost for the whole group before choosing your
            tours.
          </p>
          <div className="hcta2">
            <a className="go" href={quote("a family or small group trip")}>
              Plan a private trip →
            </a>
            <a className="go" href="#tours">
              Compare tours
            </a>
          </div>
          <div className={s.jump}>
            <a href="#cars">Private cars</a>
            <a href="#tickets">Tickets</a>
            <a href="/ph/manila-to-danang">Manila arrivals</a>
            <a href="/ph/vietnam-visa-free-for-filipinos">eTravel &amp; visa</a>
            <a href="#guides">DIY guides</a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="areas">
        <p className="ey">Choose a base</p>
        <h2>One region, a little more time</h2>
        <div className={s.grid}>
          <article id="danang">
            <img
              loading="lazy"
              src="/b/img/r-central.webp"
              alt="Japanese Bridge in Hoi An"
            />
            <h3>Da Nang, Hoi An & Hue</h3>
            <p>
              Keep Da Nang as your base. Give Ba Na Hills its own day and save
              Hoi An for a cooler evening. Add Hue for the imperial city and
              coastal train ride.
            </p>
            <a href="/ph/da-nang-4d3n-itinerary">Four days in Da Nang →</a>
            <a href="#central">See Central Vietnam tours</a>
          </article>
          <article id="phuquoc">
            <img
              loading="lazy"
              src="/b/img/r-pq.webp"
              alt="Islands off Phu Quoc"
            />
            <h3>Phu Quoc</h3>
            <p>
              For a honeymoon, leave a free day between the boat trip and your
              flight. With children, compare time on the water with a land tour
              before choosing.
            </p>
            <a href="#phu-quoc">Compare island trips →</a>
            <a href="/ph/phu-quoc-free-travel">Phu Quoc guide</a>
          </article>
          <article>
            <img
              loading="lazy"
              src="/b/img/r-south.webp"
              alt="Southern Vietnam"
            />
            <h3>Saigon & the coast</h3>
            <p>
              Pair Ho Chi Minh City with one beach stay. Pick Ho Tram for resort
              time or Mui Ne for sand dunes. Check your airport code on your
              ticket. Long Thanh is for planning only.
            </p>
            <div className={s.jump}>
              {["Saigon", "Ho Tram", "Mui Ne", "Long Thanh"].map((n) => (
                <a
                  key={n}
                  href={
                    "https://" +
                    n.toLowerCase().replace(" ", "") +
                    ".govietstay.com/" +
                    (n === "Long Thanh" ? "en" : "")
                  }
                >
                  {n} ↗
                </a>
              ))}
            </div>
          </article>
        </div>
        <aside className="north">
          <div>
            <h3>Hanoi, Ha Long or a cruise call?</h3>
            <p>
              For a Hanoi stay, compare a Ha Long day trip with an overnight
              cruise. Ask us to check the pier, transfer time and sailing date
              before booking. For a shore excursion, share the ship, exact
              terminal and all-aboard time. Phu My and Phuoc An are different
              pickups.
            </p>
            <div className={s.jump}>
              <a href="/en/cruise-port-shore-excursions">
                Chan May, Tien Sa & other ports →
              </a>
              <a href={quote("Hanoi and Ha Long")}>Check northern options</a>
            </div>
          </div>
        </aside>
      </section>
      <section className={s.dining} id="private">
        <img
          loading="lazy"
          src="/b/img/gr-family.webp"
          alt="Travelers on a GoVietStay outing"
        />
        <div>
          <p className="ey">Make the day yours</p>
          <h2>One van, different plans</h2>
          <p>
            Taking your parents and kids to Hoi An? Ask for a short walking
            route, a shaded lunch stop and an easy pickup point. For friends
            joining after lunch, agree on one meeting place and check the extra
            stop with the driver.
          </p>
          <div className={s.jump}>
            <a href="/ph/da-nang-family-travel">Family pace →</a>
            <a href="/ph/da-nang-barkada-trip">Barkada budget →</a>
            <a href="/ph/last-day-hoi-an-airport">Last day with bags →</a>
          </div>
        </div>
      </section>
      <div id="prices">
        <div className="w">
          <p className={s.note}>
            Standard tours below use published VND prices. Selected Philippines
            offers have separate conditions. Ask for the rate for your travel
            date before comparing.
          </p>
          <div className={s.jump}>
            {philippinesSeoPages
              .filter((p) => p.priceKey)
              .map((p) => (
                <a key={p.slug} href={"/ph/" + p.slug + "#price"}>
                  {offerLabels[p.priceKey!]} →
                </a>
              ))}
          </div>
        </div>
        <Tours />
      </div>
      <Services />
      <section className="w sec" id="guides">
        <p className="ey">Build your own itinerary</p>
        <h2>Vietnam guides for Filipino travelers</h2>
        {groups.map((group) => (
          <div key={group.title} className={styles.group}>
            <h3>{group.title}</h3>
            <div className={s.guides}>
              {group.slugs.map((slug) => {
                const guide = philippinesSeoPages.find((p) => p.slug === slug)!;
                return (
                  <a key={slug} href={"/ph/" + slug}>
                    {guide.h1} →
                  </a>
                );
              })}
            </div>
          </div>
        ))}
        <h2>Questions from your group</h2>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div className={s.jump}>
          <a href="/">GoVietStay main</a>
          <a href="/travel">Global English guides</a>
          <a href="/ph/vietnam-visa-free-for-filipinos">
            Passport and entry guide
          </a>
        </div>
      </section>
      <RequestDialog />
    </main>
  );
}
