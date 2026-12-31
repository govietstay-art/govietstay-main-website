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
    `Hello from /uk (Ukrainian page). Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours({ islandFirst }: { islandFirst: boolean }) {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Дананг · Хойан · Хюе · Фукуок</p>
      <h2>Одноденні екскурсії та ціни для вашої компанії</h2>
      <p>
        Приклади розраховано на чотирьох дорослих. Кількість можна змінити у
        формі. Групова ціна не означає, що екскурсія лише для вас — на
        індивідуальну запитуйте окрему пропозицію. У свята ціни вищі або
        розраховуються окремо.
      </p>
      <div className={s.lists}>
        {(islandFirst
          ? (["phu-quoc", "central"] as const)
          : (["central", "phu-quoc"] as const)
        ).map((region) => (
          <div key={region} id={region}>
            <h3>
              {region === "central" ? "Дананг, Хойан і Хюе" : "Фукуок"}
            </h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Індивідуальна екскурсія"
                : t.code === "DN-SUNSET"
                  ? "Прогулянка на човні"
                  : "Групова екскурсія";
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
                        ? "Ціна на запит"
                        : "Від " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " / дорослий"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{tr(o.label)}</b> · Дорослий {money(o.adult)} ·
                          Дитина{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "на запит"}
                          <br />4 дорослих · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>Вкажіть вік і зріст кожної дитини.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Запитати ціну для групи (англійською)"
                        : "Обрати дату й переглянути ціну (англійською)"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      Запитати індивідуальний варіант у WhatsApp →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>Входить</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(tr)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Не входить</b> ·{" "}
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
