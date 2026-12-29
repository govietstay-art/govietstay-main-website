"use client";
import { useState } from "react";
import styles from "./Malaysia.module.css";
export default function Budget() {
  const [cost, setCost] = useState(""),
    [fx, setFx] = useState(""),
    [count, setCount] = useState("1");
  const total = Number(cost) / Number(fx);
  const valid =
    Number(cost) > 0 &&
    Number(fx) > 0 &&
    total > 0 &&
    Number.isFinite(total) &&
    Number.isInteger(+count) &&
    +count > 0;
  const ringgit = (n: number) =>
    "RM" +
    n.toLocaleString("ms-MY", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="bajet" className={styles.budget}>
      <h2>Bajet perjalanan dalam ringgit</h2>
      <p>
        Masukkan jumlah dalam dong untuk seluruh kumpulan. Untuk kereta, kira
        harga satu kenderaan sekali sahaja. Tambah tiket mengikut bilangan
        tetamu jika belum termasuk dalam pakej.
      </p>
      <div>
        <label>
          Jumlah kos (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          VND yang diterima bagi RM1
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
          Bilangan orang berkongsi kos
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
          ? "Anggaran kumpulan: " +
            ringgit(total) +
            " · Bahagian sama rata: " +
            ringgit(total / +count) +
            " seorang"
          : "Masukkan kos dan kadar tukaran positif serta bilangan orang dalam nombor bulat."}
      </output>
      <p>
        Gunakan kadar tukaran selepas fi daripada bank atau pengurup wang anda.
        Pembahagian sama rata ini untuk perancangan sahaja. Kadar kanak-kanak
        bergantung pada pakej.
      </p>
    </section>
  );
}
