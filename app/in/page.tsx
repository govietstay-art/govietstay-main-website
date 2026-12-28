import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import { indiaSeoGuides } from "../../lib/indiaSeoGuides";

export const metadata: Metadata = {
  title: "Da Nang Vietnam for Indian Travellers 2026–2027 | GoVietStay",
  description:
    "Plan Da Nang and Central Vietnam from India: visa guide, Ba Na Hills, Hoi An, Cham Island, honeymoon, vegetarian/Jain planning and airport transfers.",
  keywords: [
    "Da Nang from India",
    "Vietnam trip from India",
    "Da Nang tour from India",
    "Vietnam for Indian travellers",
    "Da Nang family tour",
    "Da Nang honeymoon",
    "Vietnam visa for Indians",
    "Indian food in Da Nang",
  ],
  alternates: {
    canonical: "https://www.govietstay.com/in",
    languages: hreflangFor("https://www.govietstay.com/in", {
      "en-IN": "https://www.govietstay.com/in",
    }),
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.govietstay.com/in",
    siteName: "GoVietStay",
    title: "Da Nang Vietnam for Indian Travellers | GoVietStay",
    description:
      "Local Da Nang trip planning for Indian families, couples and groups.",
    images: [
      {
        url: "https://www.govietstay.com/og/tour-cham-island-guest-on-island.jpg",
        width: 1200,
        height: 630,
        alt: "GoVietStay local travel support in Da Nang, Vietnam",
      },
    ],
  },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
    googleBot: {
      index: process.env.VERCEL_ENV !== "preview",
      follow: process.env.VERCEL_ENV !== "preview",
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

import "../../components/b/home/BHome.css";
import s from "./Hub.module.css";
import Postcard from "./Postcard";
import Tours, { quote } from "./Tours";
import RequestDialog from "./RequestDialog";
import Services from "./Services";
const faq = [
  [
    "Can I rely on UPI for everyday payments in Vietnam?",
    "Keep a backup. A local QR code alone does not mean you can pay with your Indian UPI app. Check with your bank and the merchant first. Carry some Vietnamese dong (VND) for small purchases and a card enabled for international use. Ask about fees before paying and record shared expenses in VND so everyone can check their share.",
  ],
  [
    "How should we plan a Diwali break with grandparents and children?",
    "Start with your flight times. Leave arrival day free, choose one longer outing the next day and keep a rest morning before Hoi An. Send your exact holiday dates and room locations together so we can check pickup time, availability and supplements.",
  ],
  [
    "Can friends split a private day between sightseeing and the beach?",
    "Agree on one pickup and a meeting time for the drive back. Ask for a vehicle quote with each stop listed, then divide the confirmed total by the number sharing the car. Add individual tickets only for those going inside.",
  ],
  [
    "Can my parents skip a long walk?",
    "On a private day, ask for a shorter walking route, a seated lunch and a meeting point near the car. Tell us about stairs or wheelchair access before booking. A shared tour follows its own timetable.",
  ],
  [
    "Can we arrange Jain, vegan or vegetarian meals?",
    "If you need a pure-veg kitchen, say so when you enquire. Tell us what each guest avoids, including onion, garlic, root vegetables, egg, dairy or fish sauce. Mention allergies, shared utensils and spice preferences separately. Ask us to check with the kitchen before paying. If the buffet cannot meet your needs, plan a separate meal.",
  ],
  [
    "Should we book a private car or a tour?",
    "A car works well if you want to set your own stops. Add tickets, meals and a guide to the vehicle quote before comparing it with a tour for the same group. Ask about luggage space on airport days.",
  ],
  [
    "Can we request a Hindi-speaking guide?",
    "Yes. Share your dates and preferred language. Wait for written confirmation of availability, any supplement and the final total before a deposit.",
  ],
];
export default function India() {
  return (
    <main className={`gvsb ${s.hub}`}>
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
        <a href="/in" className="brand">
          <img
            fetchPriority="low"
            src="/b/img/logo.webp"
            width="44"
            height="44"
            alt=""
          />
          <span>
            GoVietStay<small>India · English</small>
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
            From India · Local team in Da Nang
          </p>
          <h1 className="serif">
            Vietnam at <br />
            <i>your own pace</i>
          </h1>
          <p className={s.note}>
            A lantern-lit evening in Hoi An, a morning above the clouds at Ba Na
            Hills or a quiet beach day in Phu Quoc. Build a trip around the
            people coming with you.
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
            <a href="/in/danang-indian-food">Halal, Jain & vegetarian food</a>
            <a href="#guides">India guides</a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="areas">
        <p className="ey">Choose a base</p>
        <h2>One region, a little more time</h2>
        <div className={s.grid}>
          <article>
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
            <a href="/in/danang-itinerary-4-days">Four days in Da Nang →</a>
            <a href="#central">See Central Vietnam tours</a>
          </article>
          <article>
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
            <a href="/tours/phu-quoc">Phu Quoc guide</a>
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
              Ask about northern routes by date. For a shore excursion, share
              the ship, exact terminal and all-aboard time. Phu My and Phuoc An
              are different pickups.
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
      <section className={s.dining}>
        <img
          loading="lazy"
          src="/b/img/s-food.webp"
          alt="Travellers sharing a meal in Vietnam"
        />
        <div>
          <p className="ey">Eating together in Da Nang</p>
          <h2>One table, different needs</h2>
          <p>
            Does someone need a halal-certified kitchen, a Jain meal or a
            pure-veg restaurant? Check the menu and preparation before
            committing to a buffet or island lunch. A pork-free dish alone does
            not confirm halal status.
          </p>
          <div className={s.jump}>
            <a href="/in/danang-indian-food">Read the food guide →</a>
            <a href="/in/danang-indian-food#meal-request">
              Plan meals for your group →
            </a>
          </div>
        </div>
      </section>
      <Tours />
      <Services />
      <section className="w sec" id="guides">
        <p className="ey">Before you fly</p>
        <h2>Travel guides for visitors from India</h2>
        <div className={s.guides}>
          {indiaSeoGuides.map((g) => (
            <a key={g.slug} href={"/in/" + g.slug}>
              {g.h1} →
            </a>
          ))}
        </div>
        <h2>Questions from your group</h2>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div className={s.jump}>
          <a href="/">GoVietStay main</a>
          <a href="/ko">한국어</a>
          <a href="/ru">Русский</a>
        </div>
      </section>
      <RequestDialog />
    </main>
  );
}
