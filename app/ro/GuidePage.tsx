import programs from "./programs.json";
import { tr } from "./terms";
import { EN_TOURS } from "../../lib/enTourCatalog";
import "../../components/b/home/BHome.css";
import m from "./Market.module.css";
import styles from "../in/Hub.module.css";
import { NORTH_TOURS, TET_2027, holidayDates } from "../../lib/northTours";
import Postcard from "./Postcard";
import Contact from "./Contact";
import Tours, { quote } from "./Tours";
import North, { info } from "./North";
import Services from "./Services";
import Budget from "./Budget";
import RequestDialog from "./RequestDialog";
import { guides, type Guide } from "./guides";
import type { Metadata } from "next";
export function path(g: Guide) {
  return g.slug ? "/ro/" + g.slug : "/ro";
}
export function meta(g: Guide): Metadata {
  const canonical = "https://www.govietstay.com" + path(g);
  const title = g.title + " | GoVietStay";
  return {
    title: { absolute: title },
    description: g.intro,
    alternates: { canonical, languages: { "ro-RO": canonical } },
    openGraph: {
      title,
      description: g.intro,
      url: canonical,
      locale: "ro_RO",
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
        <a href="/ro" className="brand">
          <img
            loading="lazy"
            src="/b/img/logo.webp"
            width="44"
            height="44"
            alt=""
          />
          <span>
            GoVietStay<small>Ghid în română</small>
          </span>
        </a>
        <nav>
          <a href="/ro/circuit-vietnam">Circuit</a>
          <a href="#guides">Ghiduri</a>
          <a href="/ro/visa">Viză</a>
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
            Vietnam · {home ? "Vacanță pe cont propriu" : g.name}
          </p>
          <h1>{g.title}</h1>
          <p className={styles.note}>{g.intro}</p>
          <div className="hcta2">
            <a className="go" href={"/ro#" + g.target}>
              {g.target === "services"
                ? "Transferuri și bilete"
                : "Vezi excursiile"}
            </a>
            <a href="#plan">Sfaturi practice ↓</a>
          </div>
        </div>
        <Postcard slides={g.slides.map((i) => Object.keys(photos)[i])} />
      </section>
      <nav className={`w ${styles.jump}`} aria-label="Acces rapid">
        <a href="/ro#north">Nord</a>
        <a href="/ro#central">Centru</a>
        <a href="/ro#phu-quoc">Phu Quoc</a>
        <a href="/ro/sudul-vietnamului">Sud</a>
        <a href="/ro#tickets">Bilete</a>
        <a href="/ro#cars">Mașini</a>
        <a href="/ro#budget">VND → RON / EUR</a>
        <a href="/ro/visa">Viză</a>
      </nav>
      <section className="w sec" id="plan">
        <p className="ey">Planificare</p>
        <h2>{home ? "Cu ce începi?" : g.name + " · sfaturi practice"}</h2>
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
        {g.slug === "cand-sa-mergi" && (
          <a href="https://www.edu.ro/press_rel_10_2026">
            Calendarul Ministerului Educației și Cercetării →
          </a>
        )}
        {g.slug === "circuit-vietnam" && (
          <a href="https://pressoffice.lot.com/466717-lot-polish-airlines-is-strengthening-its-presence-in-asia-the-national-carrier-is-set-to-launch-a-new-connection-with-hanoi-vietnam">
            Anunțul LOT despre ruta Varșovia–Hanoi →
          </a>
        )}
        {g.slug === "transfer-si-bilete" && (
          <p>
            <a href="/esim">Vezi opțiunile eSIM</a> ·{" "}
            <a href="/ro#cars">Alege traseul și mașina</a>
          </p>
        )}
        {g.slug === "buget-vietnam" && <Budget />}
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
            titles={Object.fromEntries([
              ...Object.entries(programs).map(([code, item]) => [
                code,
                item.title,
              ]),
              ...Object.entries(info).map(([code, item]) => [code, item[0]]),
            ])}
            optionLabels={Object.fromEntries(
              EN_TOURS.flatMap((t) =>
                t.options.map((o) => [o.label, tr(o.label)]),
              ),
            )}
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
        <h2>Întrebări frecvente</h2>
        {g.faq.map(([q, a]) => (
          <details className={m.answer} key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <p className={styles.note}>
          Scrie-ne în engleză data, locul de plecare și numărul de persoane.
          Cere totalul în VND, suplimentele și condițiile de anulare înainte de
          plată.
        </p>
        <a className="go" href={wa}>
          Cere o ofertă
        </a>
      </section>
      <section className="w sec" id="guides">
        <h2>Alte ghiduri</h2>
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
        <a href="/ro/visa">Viză pentru Vietnam</a> · <a href="/esim">eSIM</a> ·{" "}
        <a href="/social">Canale oficiale</a> · <a href="/">English</a>
      </section>
      <Contact wa={wa} />
    </main>
  );
}

function holidayNote(t: (typeof NORTH_TOURS)[number]) {
  const dates = t.holidays
    ? "24–26 și 31 decembrie, 1 ianuarie, Tet, 30 aprilie, 1 mai și 2 septembrie"
    : "Tet, Anul Nou, 30 aprilie, 1 mai și 2 septembrie";
  const { coach, limo, carPercent } = TET_2027;
  const extra =
    t.tet === "car50"
      ? "supliment de " + carPercent + "% pentru mașină"
      : t.tet === "group17" || t.tet === "coach-limo"
        ? "supliment de " +
          coach.toLocaleString("en-US") +
          " VND de persoană " +
          (t.tet === "group17" ? "în grupul standard" : "cu autocarul") +
          " sau " +
          limo.toLocaleString("en-US") +
          " VND " +
          (t.tet === "group17" ? "în grupul de 17" : "cu microbuzul confort")
        : "";
  return (
    "Tarifele sunt mai mari de sărbători (" +
    dates +
    "). " +
    (extra ? "Pentru Tet, 5–8 februarie 2027, " + extra + ". " : "") +
    "Confirmăm prețul pentru data aleasă înainte de avans."
  );
}
