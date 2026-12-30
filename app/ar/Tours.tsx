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
    `Hello from /ar. Please quote a private arrangement for ${topic}. Dates … Hotel … Adults … Children (ages and heights) … Mobility, meals and guide language … Please confirm inclusions, extras, cancellation terms and group total before deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours() {
  return (
    <section className="w sec" id="tours">
      <p className="ey">دا نانغ · هوي آن · هوي · فو كوك</p>
      <h2>جولات يومية وتكلفة المجموعة</h2>
      <p>
        افتحوا الجولة للاطلاع على تفاصيلها ومثال لتكلفة أربعة بالغين. عدّلوا
        العدد في النموذج أو اطلبوا عرضًا خاصًا لعائلتكم أو أصدقائكم.
      </p>
      <div className={s.lists}>
        {(["central", "phu-quoc"] as const).map((region) => (
          <div key={region} id={region}>
            <h3>{region === "central" ? "دا نانغ وهوي آن وهوي" : "فو كوك"}</h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "جولة خاصة"
                : t.code === "DN-SUNSET"
                  ? "رحلة بالقارب"
                  : "جولة جماعية";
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
                        ? "اطلبوا السعر"
                        : "ابتداءً من " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " / بالغ"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{tr(o.label)}</b> · للبالغ {money(o.adult)} · للطفل{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "حسب الطلب"}
                          <br />4 بالغين · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>اذكروا عمر كل طفل وطوله.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "سعر المجموعة (نموذج بالإنجليزية)"
                        : "اختيار التاريخ وحساب التكلفة (بالإنجليزية)"}{" "}
                      ←
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      عرض لجولة خاصة عبر واتساب ←
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>يشمل</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(tr)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>لا يشمل</b> ·{" "}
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
