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
    `Hello from /be. Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours({ islandFirst }: { islandFirst: boolean }) {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Дананг · Хойан · Хюэ · Фукуок</p>
      <h2>Экскурсіі і кошт для кампаніі</h2>
      <p>
        Адкрыйце праграму, каб убачыць склад паслуг і прыклад разліку для
        чатырох дарослых. Колькасць людзей можна змяніць у форме. Для паездкі
        толькі сваёй кампаніяй запытайце асобную прапанову.
      </p>
      <div className={s.lists}>
        {(islandFirst
          ? (["phu-quoc", "central"] as const)
          : (["central", "phu-quoc"] as const)
        ).map((region) => (
          <div key={region} id={region}>
            <h3>{region === "central" ? "Дананг, Хойан і Хюэ" : "Фукуок"}</h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Прыватная экскурсія"
                : t.code === "DN-SUNSET"
                  ? "Круіз"
                  : "Зборная група";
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
                        ? "Удакладніць кошт"
                        : "Ад " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " / дарослы"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{tr(o.label)}</b> · Дарослы {money(o.adult)} ·
                          Дзіця{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "па запыце"}
                          <br />4 дарослыя · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>Пазначце ўзрост і рост кожнага дзіцяці.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Запытаць кошт для групы (па-англійску)"
                        : "Выбраць дату і праверыць цану (па-англійску)"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      Спытаць пра прыватны выезд у WhatsApp →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>У кошт уваходзіць</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(tr)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Аплачваецца асобна</b> ·{" "}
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
