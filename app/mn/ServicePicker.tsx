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
  const unit = car ? "машин тутамд" : "хүн тутамд";
  return (
    <article id={kind}>
      <h3>{car ? "Жолоочтой хувийн машин" : "Тасалбар, үзүүлбэр"}</h3>
      <p>
        {car
          ? "Дананг эсвэл заасан боомтоос явах 2026 оны үнэд жолооч, гарын мөнгө багтсан. 2027 оны үнийг лавлана уу."
          : "Унаа ороогүй. Хүүхдийн нас, өндрийг хэлж тасалбарын ангиллыг шалгуулна уу."}
      </p>
      <label>
        {car ? "Чиглэл" : "Үзвэр"}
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
        Аялах өдөр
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
        <p role="alert">Өнөөдөр эсвэл дараагийн өдрөөс сонгоно уу.</p>
      ) : (
        <p>Сонголт дээр дарж WhatsApp-аар лавлана уу.</p>
      )}
      <ul>
        {choice.options.map(({ label, english, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "Үнэ лавлах";
          const message = [
            "Hello from /mn. Please check availability.",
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
            Ачаа ихтэй бол суудал цөөрнө. Урт аялал 22:00 гэхэд дуусна. Хүлээлт,
            нэмэлт зогсоол, баярын үнийг лавлаарай. Тасалбар, завь, хөтөч, хоол
            тусдаа.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Унааны заавар (англи) →
          </a>
        </>
      )}
    </article>
  );
}
