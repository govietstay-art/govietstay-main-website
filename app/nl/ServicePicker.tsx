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
  const unit = car ? "/ auto" : "/ persoon";
  return (
    <article id={kind}>
      <h3>{car ? "Auto met chauffeur" : "Entree en shows"}</h3>
      <p>
        {car
          ? "Tarieven voor 2026 inclusief chauffeur en fooi, vanaf Da Nang of de vermelde haven. Vraag voor 2027 een nieuwe prijs aan."
          : "Zonder vervoer. Geef voor kinderen de leeftijd en lengte door."}
      </p>
      <label>
        {car ? "Route" : "Attractie"}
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
        Reisdatum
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
        <p role="alert">Kies vandaag of een latere datum.</p>
      ) : (
        <p>Kies een optie en vraag naar de beschikbaarheid via WhatsApp.</p>
      )}
      <ul>
        {choice.options.map(({ label, english, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "Prijs op aanvraag";
          const message = [
            "Hello from /nl. Please check availability.",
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
            Bagage neemt zitruimte in. Lange ritten eindigen uiterlijk om 22.00
            uur. Vraag naar toeslagen voor wachttijd, extra stops en feestdagen.
            Tickets, boot, gids en maaltijden zijn apart.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Vervoersgids (Engels) →
          </a>
        </>
      )}
    </article>
  );
}
