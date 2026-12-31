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
  const unit = car ? "за аўто" : "за чалавека";
  return (
    <article id={kind}>
      <h3>
        {car ? "Аўто з кіроўцам для вашай групы" : "Квіткі ў паркі і на шоу"}
      </h3>
      <p>
        {car
          ? "У тарыфы 2026 года з Дананга ці пазначанага порта ўключаны паслугі кіроўцы і чаявыя. На 2027 год запытайце разлік."
          : "Без трансферу. Для падбору квітка пазначце ўзрост і рост дзіцяці."}
      </p>
      <label>
        {car ? "Маршрут" : "Куды пайсці"}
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
        Дата паездкі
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
        <p role="alert">Выберыце сённяшнюю або пазнейшую дату.</p>
      ) : (
        <p>Выберыце варыянт і ўдакладніце наяўнасць месцаў у WhatsApp.</p>
      )}
      <ul>
        {choice.options.map(({ label, english, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "Удакладніць кошт";
          const message = [
            "Hello from /be. Please check availability.",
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
            Багаж можа паменшыць колькасць месцаў. Доўгія паездкі заканчваюцца
            не пазней за 22:00. Спытайце пра даплаты за чаканне, прыпынкі і
            святы. Квіткі, лодка, гід і харчаванне аплачваюцца асобна.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Пра транспарт па-англійску →
          </a>
        </>
      )}
    </article>
  );
}
