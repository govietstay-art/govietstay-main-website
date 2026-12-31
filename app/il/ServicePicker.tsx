"use client";
import { useEffect, useState } from "react";
import s from "../in/Services.module.css";
import m from "./Market.module.css";
import { isPastDate, priceExpired, vietnamDate } from "./dateGate";

export type Choice = {
  title: string;
  english: string;
  note?: string;
  options: {
    label: string;
    english: string;
    amount: number | null;
    until?: string;
  }[];
};

export default function ServicePicker({
  kind,
  choices,
}: {
  kind: "tickets" | "cars";
  choices: Choice[];
}) {
  const car = kind === "cars";
  const [index, setIndex] = useState(0);
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  useEffect(() => {
    const update = () => setToday(vietnamDate());
    update();
    const timer = setInterval(update, 60000);
    window.addEventListener("focus", update);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", update);
    };
  }, []);
  const choice = choices[index];
  const past = isPastDate(date, today);
  const unit = car ? "לרכב" : "לאדם";
  return (
    <article id={kind}>
      <h3>{car ? "רכב פרטי עם נהג" : "כרטיסים ומופעים"}</h3>
      <p>
        {car
          ? "תעריף 2026 ליציאה מדה נאנג או מהנמל שצוין, כולל נהג וטיפ. לשנת 2027 בקשו הצעת מחיר."
          : "בלי הסעה. ציינו גובה וגיל של הילד כדי לאשר את סוג הכרטיס."}
      </p>
      <label>
        {car ? "מסלול" : "אטרקציה"}
        <select
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        >
          {choices.map((c, i) => (
            <option key={c.title} value={i}>
              {c.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        תאריך הנסיעה
        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      <p>
        <b>{choice.title}</b>
      </p>
      {choice.note && <p>{choice.note}</p>}
      {past ? (
        <p role="alert">בחרו את תאריך היום או תאריך מאוחר יותר.</p>
      ) : (
        <p>בחרו אפשרות ושאלו על זמינות ב-WhatsApp.</p>
      )}
      <ul>
        {choice.options.map(({ label, english, amount, until }) => {
          const expired = priceExpired(until, today, date);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "בקשת הצעת מחיר";
          const message = [
            "שלום GoVietStay, פנייה מ-/il. נא לבדוק זמינות.",
            choice.english,
            english +
              " · " +
              (amount && !expired ? price : "Request quote") +
              (car ? " per vehicle" : " per person"),
            date ? "Travel date " + date : "Travel date undecided",
            car
              ? "Passengers, luggage, pickup time and addresses …"
              : "Adults, children (ages and heights) …",
            "Please confirm the group total, extras and cancellation terms before deposit.",
          ].join("\n");
          return (
            <li key={label}>
              <a
                aria-disabled={past || undefined}
                href={
                  past
                    ? undefined
                    : "https://wa.me/84937762607?text=" +
                      encodeURIComponent(message)
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{label}</span>
                <b>
                  <span className={m.ltr} dir="ltr">
                    {price}
                  </span>{" "}
                  {unit}
                </b>
              </a>
            </li>
          );
        })}
      </ul>
      {car && (
        <>
          <p>
            המזוודות עלולות להגביל את מספר הנוסעים. נסיעות ארוכות מסתיימות לכל
            המאוחר ב־
            <span className={m.ltr} dir="ltr">
              22:00
            </span>
            . שאלו על תוספת המתנה, עצירות וחגים. כרטיסים, סירה, מדריך וארוחות
            בתשלום נפרד.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            מדריך הסעות (באנגלית) ←
          </a>
        </>
      )}
    </article>
  );
}
