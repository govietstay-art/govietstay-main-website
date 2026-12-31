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
    `Hello from /nl. Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours({ islandFirst }: { islandFirst: boolean }) {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Da Nang · Hoi An · Hue · Phu Quoc</p>
      <h2>Dagtochten en prijzen voor je gezelschap</h2>
      <p>
        De rekenvoorbeelden gelden voor vier volwassenen. Pas de aantallen aan
        in het formulier. Een groepsprijs betekent niet dat je de excursie privé
        hebt. Vraag daarvoor een aparte offerte.
      </p>
      <div className={s.lists}>
        {(islandFirst
          ? (["phu-quoc", "central"] as const)
          : (["central", "phu-quoc"] as const)
        ).map((region) => (
          <div key={region} id={region}>
            <h3>
              {region === "central" ? "Da Nang, Hoi An en Hue" : "Phu Quoc"}
            </h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Privé-excursie"
                : t.code === "DN-SUNSET"
                  ? "Boottocht"
                  : "Groepsexcursie";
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
                        ? "Prijs op aanvraag"
                        : "Vanaf " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " / volwassene"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{tr(o.label)}</b> · Volwassene {money(o.adult)} ·
                          Kind{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "op aanvraag"}
                          <br />4 volwassenen · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>Vermeld de leeftijd en lengte van elk kind.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Vraag de groepsprijs aan (Engels)"
                        : "Kies een datum en bekijk de prijs (Engels)"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      Vraag naar een privévariant via WhatsApp →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>Inbegrepen</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(tr)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Niet inbegrepen</b> ·{" "}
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
