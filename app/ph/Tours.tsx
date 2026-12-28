import { EN_TOURS } from "../../lib/enTourCatalog";
import { tours } from "../../lib/homeTours";
import { PHU_QUOC_TOUR_DETAILS } from "../../lib/phuQuocTourDetails";
import photos from "../in/photos.json";
import s from "../in/Hub.module.css";
export const quote = (topic: string) =>
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    `Hello from /ph. Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours() {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Day trips and island escapes</p>
      <h2>What will the whole group pay?</h2>
      <p>
        Open a trip for the itinerary and an example for four adults. Change the
        headcount in the request form. Shared departures may include other
        guests. For a vehicle or guide just for your party, ask for a separate
        quote.
      </p>
      <div className={s.lists}>
        {(["central", "phu-quoc"] as const).map((region) => (
          <div key={region} id={region}>
            <h3>
              {region === "central" ? "Da Nang, Hoi An & Hue" : "Phu Quoc"}
            </h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Private"
                : t.code === "DN-SUNSET"
                  ? "Cruise package"
                  : "Shared";
              const steps = local?.itinerary ?? island.itineraryEn;
              return (
                <details key={t.code} data-code={t.code}>
                  <summary>
                    <img
                      className={s.thumb}
                      loading="lazy"
                      alt=""
                      src={photos[t.code as keyof typeof photos]}
                    />
                    {t.name}
                    <small>
                      {format} · {local?.duration ?? island.time}
                    </small>
                    <strong>
                      {t.mode === "quote"
                        ? "Request quote"
                        : "From " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " per adult"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{o.label}</b> · Adult {money(o.adult)} · Child{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "on request"}
                          <br />4 adults · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>
                      Share each child’s age and height to confirm eligibility.
                    </p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Request a group quote"
                        : "Check dates & group estimate"}{" "}
                      →
                    </a>
                    <a href={quote(t.name)}>
                      Ask for a private quote on WhatsApp →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>Included</b> ·{" "}
                      {(local?.included ?? island.includesEn).join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Excluded</b> · {local.notIncluded.join(" · ")}
                        </p>
                        <p>
                          {local.childPolicy
                            .filter((x) => !x.includes("VND"))
                            .join(" ")}
                        </p>
                      </>
                    ) : (
                      <p>{island.noteEn}</p>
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
