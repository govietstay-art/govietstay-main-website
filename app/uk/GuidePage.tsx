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
  return g.slug ? "/uk/" + g.slug : "/uk";
}
export function meta(g: Guide): Metadata {
  const canonical = "https://www.govietstay.com" + path(g);
  const title =
    g.title +
    (g.title.includes("В’єтнам") ? "" : " · В’єтнам") +
    " | GoVietStay";
  return {
    title: { absolute: title },
    description: g.intro,
    alternates: { canonical, languages: { "uk-UA": canonical } },
    openGraph: {
      title,
      description: g.intro,
      url: canonical,
      locale: "uk_UA",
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
        <a href="/uk" className="brand">
          <img
            loading="lazy"
            src="/b/img/logo.webp"
            width="44"
            height="44"
            alt=""
          />
          <span>
            GoVietStay<small>Путівник українською</small>
          </span>
        </a>
        <nav>
          <a href="/uk/marshrut-po-vietnamu">Маршрут</a>
          <a href="#guides">Путівники</a>
          <a href="/uk/visa">Віза</a>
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
            В’єтнам · {home ? "Плануємо подорож самостійно" : g.name}
          </p>
          <h1>{g.title}</h1>
          <p className={styles.note}>{g.intro}</p>
          <div className="hcta2">
            <a className="go" href={"/uk#" + g.target}>
              {g.target === "services"
                ? "Трансфери й квитки"
                : "Переглянути екскурсії"}
            </a>
            <a href="#plan">Практичні поради ↓</a>
          </div>
        </div>
        <Postcard slides={g.slides.map((i) => Object.keys(photos)[i])} />
      </section>
      <nav className={`w ${styles.jump}`} aria-label="Швидкий перехід">
        <a href="/uk#north">Північ</a>
        <a href="/uk#central">Центральне узбережжя</a>
        <a href="/uk#phu-quoc">Фукуок</a>
        <a href="/uk/pivdennyi-vietnam">Південь</a>
        <a href="/uk#tickets">Квитки</a>
        <a href="/uk#cars">Авто</a>
        <a href="/uk#budget">VND → EUR / UAH</a>
        <a href="/uk/visa">Віза</a>
      </nav>
      <section className="w sec" id="plan">
        <p className="ey">Планування</p>
        <h2>{home ? "З чого почати?" : g.name + ": практичні поради"}</h2>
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
        {g.slug === "koly-yikhaty" && (
          <p>
            Звіряйтеся з канікулами своєї школи в країні, де ви живете.
            Погода щороку трохи різна.
          </p>
        )}
        {(g.slug === "marshrut-po-vietnamu" || g.slug === "pivnichnyi-vietnam") && (
          <a href="https://pressoffice.lot.com/466717-lot-polish-airlines-is-strengthening-its-presence-in-asia-the-national-carrier-is-set-to-launch-a-new-connection-with-hanoi-vietnam">
            Оголошення LOT про рейс Варшава — Ханой (англійською) →
          </a>
        )}
        {g.slug === "transfery-i-kvytky" && (
          <p>
            <a href="/esim">Варіанти eSIM →</a> ·{" "}
            <a href="/uk#budget">Перерахувати поїздку в євро чи гривні →</a>
          </p>
        )}
        {g.slug === "phu-quoc" && (
          <p>
            <a href="/uk/visa">Віза, e-Visa і Фукуок →</a>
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
        <h2>Часті запитання</h2>
        {g.faq.map(([q, a]) => (
          <details className={m.answer} key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <p className={styles.note}>
          Надішліть дату поїздки, місце зустрічі й кількість мандрівників
          (можна англійською). До оплати запитайте повну ціну у VND, доплати й
          умови скасування. У свята ціни вищі або розраховуються окремо.
        </p>
        <a className="go" href={wa}>
          Запросити пропозицію
        </a>
      </section>
      <section className="w sec" id="guides">
        <h2>Читайте також</h2>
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
        <a href="/uk/visa">Віза до В’єтнаму</a> · <a href="/esim">eSIM</a> ·{" "}
        <a href="/social">Офіційні канали</a> · <a href="/">English</a>
      </section>
      <Contact wa={wa} />
    </main>
  );
}
