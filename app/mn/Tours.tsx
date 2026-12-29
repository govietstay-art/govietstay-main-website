import { mn } from "./terms";
import programs from "./programs.json";
import { EN_TOURS } from "../../lib/enTourCatalog";
import { tours } from "../../lib/homeTours";
import { PHU_QUOC_TOUR_DETAILS } from "../../lib/phuQuocTourDetails";
import photos from "../in/photos.json";
import s from "../in/Hub.module.css";
export const quote = (topic: string) =>
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    `Hello from /mn. Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours() {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Дананг · Хой Ан · Хюэ · Фукуок</p>
      <h2>Аяллын хөтөлбөр ба нийт үнэ</h2>
      <p>
        Аяллын нэр дээр дарж хөтөлбөр болон дөрвөн том хүний жишиг үнийг
        үзээрэй. Хүсэлтийн маягтад хүний тоог өөрчилж болно. Зөвхөн өөрийн гэр
        бүл, найзуудтайгаа явах бол тусдаа үнэ лавлаарай.
      </p>
      <div className={s.lists}>
        {(["central", "phu-quoc"] as const).map((region) => (
          <div key={region} id={region}>
            <h3>{region === "central" ? "Дананг, Хой Ан, Хюэ" : "Фукуок"}</h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Хувийн"
                : t.code === "DN-SUNSET"
                  ? "Усан аялал"
                  : "Бусадтай хамт";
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
                      {format} · {mn(local?.duration ?? island.time)}
                    </small>
                    <strong>
                      {t.mode === "quote"
                        ? "Үнэ лавлах"
                        : "Эхлэх үнэ " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " / том хүн"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{mn(o.label)}</b> · Том хүн {money(o.adult)} ·
                          Хүүхэд{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "лавлана"}
                          <br />4 том хүн · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>Хүүхэд бүрийн нас, өндрийг хэлээрэй.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Нийт үнэ лавлах (англи)"
                        : "Огноо, үнэ шалгах (англи)"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      Хувийн аяллын үнэ WhatsApp-аар авах →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>Багтсан зүйлс</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(mn)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Багтаагүй зүйлс</b> ·{" "}
                          {local.notIncluded.map(mn).join(" · ")}
                        </p>
                        <p>
                          {local.childPolicy
                            .filter((x) => !x.includes("VND"))
                            .map(mn)
                            .join(" ")}
                        </p>
                      </>
                    ) : (
                      <p>{island.noteEn && mn(island.noteEn)}</p>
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
