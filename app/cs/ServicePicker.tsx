"use client";
import { useEffect, useState } from "react";
import s from "../in/Services.module.css";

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
  const unit = car ? "za auto" : "za osobu";
  return (
    <article id={kind}>
      <h3>{car ? "Soukromé auto s řidičem" : "Vstupenky a představení"}</h3>
      <p>
        {car
          ? "Ceník na rok 2026 pro odjezdy z Da Nangu nebo uvedeného přístavu zahrnuje řidiče a spropitné. Na rok 2027 si vyžádejte nabídku."
          : "Bez dopravy. Pro ověření vstupenky uveďte výšku a věk dítěte."}
      </p>
      <label>
        {car ? "Trasa" : "Atrakce"}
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
        Datum cesty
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
        <p role="alert">Zvolte dnešní nebo pozdější datum.</p>
      ) : (
        <p>Vyberte variantu a ověřte dostupnost přes WhatsApp.</p>
      )}
      <ul>
        {choice.options.map(({ label, english, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "Cena na dotaz";
          const message = [
            "Hello from Czech guide /cs. Please check availability.",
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
            Zavazadla mohou omezit počet cestujících. Delší jízdy končí
            nejpozději ve 22:00. Ověřte příplatky za čekání, zastávky a svátky.
            Vstupné, loď, průvodce a jídlo se platí zvlášť.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Průvodce dopravou (anglicky) →
          </a>
        </>
      )}
    </article>
  );
}
