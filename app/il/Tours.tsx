import { tr } from "./terms";
import programs from "./programs.json";
import { EN_TOURS } from "../../lib/enTourCatalog";
import { tours } from "../../lib/homeTours";
import { PHU_QUOC_TOUR_DETAILS } from "../../lib/phuQuocTourDetails";
import photos from "../in/photos.json";
import s from "../in/Hub.module.css";
import m from "./Market.module.css";

export const quote = (topic: string) =>
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    `שלום GoVietStay, פנייה מ-/il.\nתאריכים: …\nטיסה: …\nמלון: …\nמבוגרים: …\nגילי ילדים: …\nמזוודות: …\nשירות מבוקש: ${topic}\nנא לאשר מה כלול, מה לא כלול, תנאי שינוי ומחיר לקבוצה לפני מקדמה.`,
  );

const money = (n: number) => n.toLocaleString("en-US") + " VND";

export default function Tours() {
  return (
    <section className="w sec" id="tours">
      <p className="ey">דה נאנג · הוי אן · הואה · פו קווק</p>
      <h2>סיורי יום ומחיר לקבוצה</h2>
      <p>
        פתחו תוכנית כדי לראות מה כלול במחיר וכמה ישלמו ארבעה מבוגרים. מספר
        האנשים משתנה בטופס. אם אתם מעדיפים לנסוע רק עם הקבוצה שלכם, בקשו הצעה
        לסיור פרטי. שפת המדריך מאושרת לפני תשלום; עברית אינה מובטחת.
      </p>
      <div className={s.lists}>
        {(["central", "phu-quoc"] as const).map((region) => (
          <div key={region} id={region}>
            <h3>
              {region === "central" ? "דה נאנג, הוי אן והואה" : "פו קווק"}
            </h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "סיור פרטי"
                : t.code === "DN-SUNSET"
                  ? "שייט"
                  : "סיור קבוצתי";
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
                      {format} ·{" "}
                      <span className={m.ltr} dir="ltr">
                        {tr(local?.duration ?? island.time)}
                      </span>
                    </small>
                    <strong>
                      {t.mode === "quote" ? (
                        "בקשת הצעת מחיר"
                      ) : (
                        <>
                          החל מ־
                          <span className={m.ltr} dir="ltr">
                            {money(
                              Math.min(...t.options.map((o) => o.adult)),
                            )}
                          </span>{" "}
                          למבוגר
                        </>
                      )}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{tr(o.label)}</b> · מבוגר{" "}
                          <span className={m.ltr} dir="ltr">
                            {money(o.adult)}
                          </span>{" "}
                          · ילד{" "}
                          {o.child && !o.childByQuote ? (
                            <span className={m.ltr} dir="ltr">
                              {money(o.child)}
                            </span>
                          ) : (
                            "לפי הצעה"
                          )}
                          <br />4 מבוגרים ·{" "}
                          <span className={m.ltr} dir="ltr">
                            {money(4 * o.adult)}
                          </span>
                        </p>
                      ))}
                    <p>ציינו גיל וגובה של כל ילד.</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "בקשת הצעה לקבוצה (הטופס באנגלית)"
                        : "בחירת תאריך ומחיר (הטופס באנגלית)"}{" "}
                      ←
                    </a>
                    <a href={quote(t.code + " " + t.name)}>
                      שאלה על אפשרות פרטית ב-WhatsApp ←
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>כלול</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(tr)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>לא כלול</b> ·{" "}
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
