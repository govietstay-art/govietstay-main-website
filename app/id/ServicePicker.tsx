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
  const unit = car ? "per kendaraan" : "per orang";
  return (
    <article id={kind}>
      <h3>{car ? "Sewa mobil dengan sopir" : "Tiket masuk dan pertunjukan"}</h3>
      <p>
        {car
          ? "Tarif 2026 dari Da Nang atau pelabuhan yang tertera termasuk sopir dan tip. Tanyakan tarif untuk 2027."
          : "Harga tiket tidak termasuk transportasi. Berikan umur dan tinggi anak untuk pengecekan."}
      </p>
      <label>
        {car ? "Rute" : "Tempat"}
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
        Tanggal perjalanan (opsional)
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
        <p role="alert">Pilih hari ini atau tanggal mendatang.</p>
      ) : (
        <p>Pilih untuk cek ketersediaan melalui WhatsApp.</p>
      )}
      <ul>
        {choice.options.map(({ label, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("en-US") + " VND"
              : "Minta penawaran";
          const message = [
            "Hai, saya dari Indonesia (/id). Bisa bantu cek ketersediaan?",
            choice.title,
            label + " · " + price + " " + unit,
            date ? "Tanggal perjalanan " + date : "Tanggal belum pasti",
            car
              ? "Jumlah penumpang, bagasi, waktu dan alamat penjemputan serta tujuan …"
              : "Dewasa, anak (umur dan tinggi) …",
            "Mohon rincian total biaya rombongan, layanan yang termasuk, biaya tambahan dan ketentuan pembatalan sebelum membayar uang muka.",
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
            Bagasi mengurangi ruang penumpang. Perjalanan panjang berakhir
            paling lambat pukul 22.00. Cek biaya tunggu, pemberhentian tambahan
            dan tarif hari libur. Tiket, perahu, pemandu wisata dan makanan
            dihitung terpisah.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Panduan transportasi (EN) →
          </a>
        </>
      )}
    </article>
  );
}
