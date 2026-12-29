"use client";
import { useState } from "react";
import styles from "./Market.module.css";
export default function Budget() {
  const [cost, setCost] = useState(""),
    [fx, setFx] = useState(""),
    [count, setCount] = useState("1");
  const total = (Number(cost) / 1000) * Number(fx);
  const valid =
    Number(cost) > 0 &&
    Number(fx) > 0 &&
    total > 0 &&
    Number.isFinite(total) &&
    Number.isInteger(+count) &&
    +count > 0;
  const rupiah = (n: number) =>
    "Rp" +
    n.toLocaleString("id-ID", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  return (
    <section id="anggaran" className={styles.budget}>
      <h2>Berapa biaya liburan ke Vietnam dalam rupiah?</h2>
      <p>
        Hitung biaya mobil satu kali per kendaraan. Tambahkan tiket per orang
        jika belum termasuk.
      </p>
      <div>
        <label>
          Total biaya (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          Kurs Anda (IDR per 1.000 VND)
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={fx}
            onChange={(e) => setFx(e.target.value)}
          />
        </label>
        <label>
          Jumlah orang yang berbagi biaya
          <input
            type="number"
            min="1"
            inputMode="numeric"
            value={count}
            onChange={(e) => setCount(e.target.value)}
          />
        </label>
      </div>
      <output aria-live="polite">
        {valid
          ? "Perkiraan total: " +
            rupiah(total) +
            " · Jika dibagi rata: " +
            rupiah(total / +count) +
            " per orang"
          : "Masukkan biaya dan kurs positif serta jumlah orang dalam bilangan bulat."}
      </output>
      <p>
        Gunakan kurs bank setelah biaya. Hasil ini hanya perkiraan anggaran.
        Tarif anak mengikuti ketentuan paket.
      </p>
    </section>
  );
}
