import { tr } from "./terms";
import programs from "./programs.json";
import { EN_TOURS } from "../../lib/enTourCatalog";
import { tours } from "../../lib/homeTours";
import { PHU_QUOC_TOUR_DETAILS } from "../../lib/phuQuocTourDetails";
import photos from "../in/photos.json";
import s from "../in/Hub.module.css";
export const quote = (topic: string) =>
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    `Hello from /fi. Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours({ islandFirst }: { islandFirst: boolean }) {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Da Nang · Hoi An · Hue · Phu Quoc</p>
      <h2>Päiväretket ja seurueen hinta</h2>
      <p>
        Avaa retken ohjelma ja tarkista, mitä hintaan sisältyy. Esimerkkihinta
        koskee neljää aikuista. Muuta osallistujamäärää lomakkeella. Pyydä
        erillinen tarjous oman seurueen yksityisretkestä.
      </p>
      <div className={s.lists}>
        {(islandFirst
          ? (["phu-quoc", "central"] as const)
          : (["central", "phu-quoc"] as const)
        ).map((region) => (
          <div key={region} id={region}>
            <h3>
              {region === "central" ? "Da Nang, Hoi An ja Hue" : "Phu Quoc"}
            </h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Yksityisretki"
                : t.code === "DN-SUNSET"
                  ? "Risteily"
                  : "Ryhmäretki";
              const { title, steps } =
                programs[t.code as keyof typeof programs];
              return (
                <details key={t.code} data-code={t.code}>
                  <summary>
                    <img
                      className={s.thumb}
                      loading="lazy"
                      alt=""
                      src={photos[t.code as keyof typeof photos]}
                    />
                    {title}
                    <small>
                      {format} · {tr(local?.duration ?? island.time)}
                    </small>
                    <strong>
                      {t.mode === "quote"
                        ? "Pyydä tarjous"
                        : "Alkaen " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " / aikuinen"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{tr(o.label)}</b> · Aikuinen {money(o.adult)} ·
                          Lapsi{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "kysy hintaa"}
                          <br />4 aikuista · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>Ilmoita jokaisen lapsen ikä ja pituus.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Pyydä ryhmähinta (englanniksi)"
                        : "Valitse päivä ja tarkista hinta (englanniksi)"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      Kysy yksityisretkestä WhatsAppissa →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>Hintaan sisältyy</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(tr)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Hintaan ei sisälly</b> ·{" "}
                          {local.notIncluded.map(tr).join(" · ")}
                        </p>
                        <p>
                          {local.childPolicy
                            .filter((x) => !x.includes("VND"))
                            .map(tr)
                            .join(" ")}
                        </p>
                      </>
                    ) : (
                      <p>{island.noteEn && tr(island.noteEn)}</p>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
