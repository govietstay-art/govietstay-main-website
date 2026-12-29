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
  const unit = car ? "araç başı" : "kişi başı";
  return (
    <article id={kind}>
      <h3>{car ? "Şoförlü özel araç" : "Bilet ve gösteriler"}</h3>
      <p>
        {car
          ? "Da Nang veya belirtilen liman çıkışlı 2026 tarifesine şoför ve bahşiş dahildir. 2027 için teklif isteyin."
          : "Transfer dahil değildir. Çocukların boyunu ve yaşını bildirerek bilet türünü teyit edin."}
      </p>
      <label>
        {car ? "Güzergâh" : "Gezilecek yer"}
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
        Gezi tarihi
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
        <p role="alert">Bugünü veya ileri bir tarih seçin.</p>
      ) : (
        <p>WhatsApp’tan uygunluk sormak için bir seçenek seçin.</p>
      )}
      <ul>
        {choice.options.map(({ label, english, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "Teklif alın";
          const message = [
            "Hello from /tr. Please check availability.",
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
            Bagaj yolcu kapasitesini azaltabilir. Uzun geziler en geç 22.00’de
            biter. Bekleme, ek durak ve tatil ücretlerini sorun. Bilet, tekne,
            rehber ve yemek ayrıca ücretlendirilir.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Transfer rehberi (İngilizce) →
          </a>
        </>
      )}
    </article>
  );
}
