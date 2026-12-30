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
  const unit = car ? "za samochód" : "za osobę";
  return (
    <article id={kind}>
      <h3>{car ? "Prywatny samochód z kierowcą" : "Bilety i spektakle"}</h3>
      <p>
        {car
          ? "Cennik na 2026 r. dla wyjazdów z Da Nang lub wskazanego portu obejmuje kierowcę i napiwek. Na 2027 r. poproś o wycenę."
          : "Bez dojazdu. Podaj wzrost i wiek dziecka, żeby potwierdzić rodzaj biletu."}
      </p>
      <label>
        {car ? "Trasa" : "Atrakcja"}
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
        Data wyjazdu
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
        <p role="alert">Wybierz dzisiejszą lub późniejszą datę.</p>
      ) : (
        <p>Wybierz wariant i zapytaj o dostępność na WhatsAppie.</p>
      )}
      <ul>
        {choice.options.map(({ label, english, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "Zapytaj o cenę";
          const message = [
            "Hello from /pl. Please check availability.",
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
            Bagaż może ograniczyć liczbę pasażerów. Długie przejazdy kończą się
            najpóźniej o 22:00. Zapytaj o dopłaty za czekanie, postoje i święta.
            Bilety, łódź, przewodnik i posiłki są płatne osobno.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Poradnik o transferach (po angielsku) →
          </a>
        </>
      )}
    </article>
  );
}
