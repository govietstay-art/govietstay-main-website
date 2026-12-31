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
    `Hello from Czech guide /cs. Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours({ islandFirst }: { islandFirst: boolean }) {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Da Nang · Hoi An · Hue · Phu Quoc</p>
      <h2>Výlety a cena pro skupinu</h2>
      <p>
        Po rozkliknutí uvidíte program, zahrnuté služby a příklad ceny pro čtyři
        dospělé. Počet cestujících upravíte ve formuláři. Pro výlet jen s
        rodinou nebo přáteli si vyžádejte samostatnou nabídku.
      </p>
      <div className={s.lists}>
        {(islandFirst
          ? (["phu-quoc", "central"] as const)
          : (["central", "phu-quoc"] as const)
        ).map((region) => (
          <div key={region} id={region}>
            <h3>
              {region === "central" ? "Da Nang, Hoi An a Hue" : "Phu Quoc"}
            </h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Soukromý výlet"
                : t.code === "DN-SUNSET"
                  ? "Plavba"
                  : "Skupinový výlet";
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
                        ? "Cena na dotaz"
                        : "Od " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " / dospělý"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{tr(o.label)}</b> · Dospělý {money(o.adult)} · Dítě{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "na dotaz"}
                          <br />4 dospělí · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>Uveďte věk a výšku každého dítěte.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Poptat cenu pro skupinu (formulář v angličtině)"
                        : "Vybrat datum a ověřit cenu (formulář v angličtině)"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      Poptat soukromou variantu přes WhatsApp →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>V ceně</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(tr)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Mimo cenu</b> ·{" "}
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
