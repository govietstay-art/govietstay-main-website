"use client";
import { useState } from "react";
import styles from "./Market.module.css";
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
  const lira = (n: number) =>
    "₺" +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>Toplam bütçeniz kaç TL?</h2>
      <p>
        Araç ücretini bir kez ekleyin. Dahil olmayan bilet ve yemekleri ayrıca
        hesaplayın. Bankanızın güncel kurunu girin.
      </p>
      <div>
        <label>
          Toplam tutar (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          1 TL kaç VND?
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
          Kişi sayısı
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
          ? "Yaklaşık toplam " +
            lira(total) +
            " · Kişi başı " +
            lira(total / +count) +
            ""
          : "Pozitif bir tutar ve kur girin. Kişi sayısı tam sayı olmalıdır."}
      </output>
      <p>
        TRY karşılığı yaklaşık değerdir. Kur ve işlem masrafı değişebilir. Kişi
        başı ortalama, çocuk tarifesi değildir.
      </p>
    </section>
  );
}
