import "../../components/b/home/BHome.css";
import m from "./Market.module.css";
import styles from "../in/Hub.module.css";
import { NORTH_TOURS, holidayNote, holidayDates } from "../../lib/northTours";
import Postcard from "./Postcard";
import Contact from "./Contact";
import Tours, { quote } from "./Tours";
import North from "./North";
import Services from "./Services";
import Budget from "./Budget";
import RequestDialog from "./RequestDialog";
import { guides, type Guide } from "./guides";
import type { Metadata } from "next";
export function path(g: Guide) {
  return g.slug ? "/nl/" + g.slug : "/nl";
}
export function meta(g: Guide): Metadata {
  const canonical = "https://www.govietstay.com" + path(g);
  const title =
    g.title +
    (g.title.includes("Vietnam") ? "" : " in Vietnam") +
    " | GoVietStay";
  return {
    title: { absolute: title },
    description: g.intro,
    alternates: { canonical, languages: { "nl-NL": canonical } },
    openGraph: {
      title,
      description: g.intro,
      url: canonical,
      locale: "nl_NL",
      images: ["https://www.govietstay.com" + image(g.slides[0])],
    },
  };
}
import { photos } from "./photos";
function image(index: number) {
  const key = Object.keys(photos)[index];
  return key.startsWith("/") ? key : "/b/img/" + key + ".webp";
}
export default function GuidePage({ g }: { g: Guide }) {
  const home = !g.slug,
    wa = quote(g.name + " (" + path(g) + ")");
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: g.faq.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };
  return (
    <main
      className={`gvsb ${styles.hub} ${m.market}`}
      style={{ paddingBottom: 108 }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <header className="w top">
        <a href="/nl" className="brand">
          <img
            loading="lazy"
            src="/b/img/logo.webp"
            width="44"
            height="44"
            alt=""
          />
          <span>
            GoVietStay<small>Nederlandse reisgids</small>
          </span>
        </a>
        <nav>
          <a href="/nl/rondreis-vietnam">Rondreis</a>
          <a href="#guides">Reisgidsen</a>
          <a href="/nl/visa">Visum</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={wa}>
            WhatsApp
          </a>
        </div>
      </header>
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            Vietnam · {home ? "Zelf je reis plannen" : g.name}
          </p>
          <h1>{g.title}</h1>
          <p className={styles.note}>{g.intro}</p>
          <div className="hcta2">
            <a className="go" href={"/nl#" + g.target}>
              {g.target === "services"
                ? "Vervoer en tickets"
                : "Bekijk excursies"}
            </a>
            <a href="#plan">Praktische tips ↓</a>
          </div>
        </div>
        <Postcard slides={g.slides.map((i) => Object.keys(photos)[i])} />
      </section>
      <nav className={`w ${styles.jump}`} aria-label="Direct naar">
        <a href="/nl#north">Noorden</a>
        <a href="/nl#central">Centrale kust</a>
        <a href="/nl#phu-quoc">Phu Quoc</a>
        <a href="/nl/zuid-vietnam">Zuiden</a>
        <a href="/nl#tickets">Tickets</a>
        <a href="/nl#cars">Auto</a>
        <a href="/nl#budget">VND → EUR</a>
        <a href="/nl/visa">Visum</a>
      </nav>
      <section className="w sec" id="plan">
        <p className="ey">Reisplanning</p>
        <h2>{home ? "Waar begin je?" : g.name + " in de praktijk"}</h2>
        <div className={m.days}>
          {g.cards.map(([name, text, slug]) => {
            const next = guides.find((n) => n.slug === slug)!;
            return (
              <article key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
                <a href={path(next)}>{next.name} →</a>
              </article>
            );
          })}
        </div>
        {g.slug === "beste-reistijd" && (
          <p>
            Controleer je eigen school en de kalenders van de{" "}
            <a href="https://www.rijksoverheid.nl/themas/onderwijs/schoolvakanties/overzicht-schoolvakanties-per-schooljaar/overzicht-schoolvakanties-2026-2027">
              Rijksoverheid
            </a>{" "}
            en de{" "}
            <a href="https://www.vlaanderen.be/onderwijs-en-vorming/wat-mag-en-moet-op-school/schoolvakanties-vrije-dagen-en-afwezigheden/schoolvakanties">
              Vlaamse overheid
            </a>
            . Het weer verschilt per jaar.
          </p>
        )}
        {g.slug === "rondreis-vietnam" && (
          <a href="https://www.vietnamairlines.com/en-nl/flights-from-amsterdam-to-hanoi">
            Controleer je vlucht bij Vietnam Airlines →
          </a>
        )}
        {g.slug === "privevervoer-en-tickets" && (
          <p>
            <a href="/esim">Bekijk eSIM-opties →</a> ·{" "}
            <a href="/nl#budget">Reken je rit om in euro’s →</a>
          </p>
        )}
      </section>
      {home && (
        <>
          <Tours islandFirst={false} />
          <North />
          <Services />
          <div className="w">
            <Budget />
          </div>
          <RequestDialog
            north={Object.fromEntries(
              NORTH_TOURS.map((t) => [
                t.code,
                {
                  kind: t.kind,
                  note: holidayNote(t),
                  holidayMonthDays: holidayDates(t),
                  childRule: t.noChildRule ? undefined : ("height" as const),
                },
              ]),
            )}
          />
        </>
      )}
      <section className="w sec" id="questions">
        <h2>Veelgestelde vragen</h2>
        {g.faq.map(([q, a]) => (
          <details className={m.answer} key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <p className={styles.note}>
          Stuur je reisdatum, vertrekpunt en aantal reizigers in het Engels.
          Vraag naar de totale prijs in VND, toeslagen en annuleringsvoorwaarden
          vóór je betaalt.
        </p>
        <a className="go" href={wa}>
          Vraag een offerte aan
        </a>
      </section>
      <section className="w sec" id="guides">
        <h2>Verder lezen</h2>
        <div className={m.days}>
          {guides
            .filter((x) => x !== g)
            .map((x) => (
              <article key={x.slug}>
                <a href={path(x)}>
                  <img src={image(x.slides[0])} alt="" loading="lazy" />
                  {x.title} →
                </a>
              </article>
            ))}
        </div>
        <a href="/nl/visa">Visum voor Vietnam</a> · <a href="/esim">eSIM</a> ·{" "}
        <a href="/social">Officiële kanalen</a> · <a href="/">English</a>
      </section>
      <Contact wa={wa} />
    </main>
  );
}
