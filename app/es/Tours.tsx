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
    `Hello from /es. Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours() {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Đà Nẵng · Hội An · Huế · Phú Quốc</p>
      <h2>Excursiones de un día y coste para el grupo</h2>
      <p>
        Abre el programa para ver qué incluye el precio y cuánto pagarían
        cuatro adultos. El número de personas se cambia en el formulario. Si
        prefieres viajar solo con los tuyos, pide presupuesto de una excursión
        privada. El idioma del guía se confirma antes de pagar; el español no
        está garantizado.
      </p>
      <div className={s.lists}>
        {(["central", "phu-quoc"] as const).map((region) => (
          <div key={region} id={region}>
            <h3>
              {region === "central" ? "Đà Nẵng, Hội An y Huế" : "Phú Quốc"}
            </h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Excursión privada"
                : t.code === "DN-SUNSET"
                  ? "Crucero"
                  : "Excursión en grupo";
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
                        ? "Pedir presupuesto"
                        : "Desde " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " / adulto"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{tr(o.label)}</b> · Adulto {money(o.adult)} · Niño{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "a presupuestar"}
                          <br />4 adultos · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>Indica la edad y la altura de cada niño.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Pedir presupuesto para el grupo (formulario en inglés)"
                        : "Elegir fecha y ver el coste (formulario en inglés)"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      Preguntar por la opción privada en WhatsApp →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>Incluye</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(tr)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>No incluye</b> ·{" "}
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
