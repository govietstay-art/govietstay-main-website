"use client";
import { useEffect, useState } from "react";
import s from "../in/Services.module.css";

export type Choice = {
  title: string;
  note?: string;
  options: { label: string; amount: number | null; until?: string }[];
};
const vietnamDate = () =>
  new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);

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
  const past = Boolean(date && today && date < today);
  const unit = car ? "per vehicle" : "per guest";
  return (
    <article id={kind}>
      <h3>{car ? "Private car with driver" : "Tickets & shows"}</h3>
      <p>
        {car
          ? "2026 rates from Da Nang or the named port include driver and tip. For 2027, ask for a quote."
          : "Gate rates exclude transfers. Share children’s heights and ages for eligibility."}
      </p>
      <label>
        {car ? "Route" : "Attraction"}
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
        Travel date (optional)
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
        <p role="alert">Choose today or a later date.</p>
      ) : (
        <p>Select an option to check availability on WhatsApp.</p>
      )}
      <ul>
        {choice.options.map(({ label, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "Request quote";
          const message = [
            "Hello from /ph. Please check availability.",
            choice.title,
            label + " · " + price + " " + unit,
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
                  {price} {unit}
                </b>
              </a>
            </li>
          );
        })}
      </ul>
      {car && (
        <>
          <p>
            Luggage reduces seating capacity. Longer trips finish by 10 pm.
            Confirm waiting, extra stops and holiday rates separately. Tickets,
            boats, guides and meals are extra.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Transfer guide →
          </a>
        </>
      )}
    </article>
  );
}
