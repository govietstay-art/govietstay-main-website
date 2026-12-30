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
  const czk = (n: number) =>
    "CZK " +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>Kolik to vyjde v korunách?</h2>
      <p>
        Cenu auta započítejte jednou. Vstupné a jídla mimo cenu přičtěte za
        každého cestujícího. Použijte aktuální kurz své banky.
      </p>
      <div>
        <label>
          Celkem v dongách (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          Kolik VND za 1 Kč?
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
          Počet osob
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
          ? "Celkem přibližně " +
            czk(total) +
            " · Průměr na osobu " +
            czk(total / +count) +
            ""
          : "Zadejte kladnou částku, kladný kurz a celý počet osob větší než nula."}
      </output>
      <p>
        Přepočet je orientační. Banka může účtovat poplatky. Průměr na osobu
        není dětská sazba.
      </p>
    </section>
  );
}
