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
    `Hello from /pl. Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours() {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Da Nang · Hoi An · Hue · Phu Quoc</p>
      <h2>Wycieczki jednodniowe i koszt dla grupy</h2>
      <p>
        Rozwiń program, żeby zobaczyć, co obejmuje cena i ile zapłacą cztery
        osoby dorosłe. Liczbę osób zmienisz w formularzu. Jeśli chcesz jechać
        tylko z bliskimi, poproś o osobną wycenę prywatnej wycieczki.
      </p>
      <div className={s.lists}>
        {(["central", "phu-quoc"] as const).map((region) => (
          <div key={region} id={region}>
            <h3>
              {region === "central" ? "Da Nang, Hoi An i Hue" : "Phu Quoc"}
            </h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Wycieczka prywatna"
                : t.code === "DN-SUNSET"
                  ? "Rejs"
                  : "Wycieczka grupowa";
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
                        ? "Zapytaj o cenę"
                        : "Od " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " / dorosły"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{tr(o.label)}</b> · Dorosły {money(o.adult)} ·
                          Dziecko{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "do wyceny"}
                          <br />4 dorosłych · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>Podaj wiek i wzrost każdego dziecka.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Zapytaj o cenę dla grupy (formularz po angielsku)"
                        : "Wybierz datę i sprawdź koszt (formularz po angielsku)"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      Zapytaj o prywatny wariant na WhatsAppie →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>W cenie</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(tr)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Poza ceną</b> ·{" "}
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
