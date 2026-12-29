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
  const unit = car ? "setiap kenderaan" : "seorang";
  return (
    <article id={kind}>
      <h3>{car ? "Kereta dengan pemandu" : "Tiket masuk dan persembahan"}</h3>
      <p>
        {car
          ? "Kadar 2026 dari Da Nang atau pelabuhan yang dinyatakan termasuk pemandu dan tip. Minta sebut harga untuk 2027."
          : "Harga tiket tidak termasuk pengangkutan. Berikan umur dan ketinggian kanak-kanak untuk semakan."}
      </p>
      <label>
        {car ? "Laluan" : "Tempat"}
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
        Tarikh lawatan (pilihan)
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
        <p role="alert">Pilih hari ini atau tarikh akan datang.</p>
      ) : (
        <p>Pilih untuk semak ketersediaan melalui WhatsApp.</p>
      )}
      <ul>
        {choice.options.map(({ label, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "Minta sebut harga";
          const message = [
            "Hai, saya dari Malaysia (/my). Boleh semak ketersediaan?",
            choice.title,
            label + " · " + price + " " + unit,
            date ? "Tarikh lawatan " + date : "Tarikh belum pasti",
            car
              ? "Jumlah penumpang, bagasi, waktu dan alamat jemputan serta destinasi …"
              : "Dewasa, kanak-kanak (umur dan tinggi) …",
            "Sila sahkan jumlah kumpulan, caj tambahan dan syarat pembatalan sebelum deposit.",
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
            Bagasi mengurangkan ruang penumpang. Perjalanan panjang tamat
            selewat-lewatnya 10 malam. Sahkan caj menunggu, persinggahan dan
            cuti umum. Tiket, bot, khidmat pemandu pelancong dan makanan dikira
            berasingan.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Panduan pengangkutan (EN) →
          </a>
        </>
      )}
    </article>
  );
}
