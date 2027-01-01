"use client";
import { useState } from "react";
import styles from "./Market.module.css";
export default function Budget() {
  const [cost, setCost] = useState(""),
    [fx, setFx] = useState(""),
    [count, setCount] = useState("1");
  const [currency, setCurrency] = useState("RON");
  const total = Number(cost) / Number(fx);
  const valid =
    Number(cost) > 0 &&
    Number(fx) > 0 &&
    total > 0 &&
    Number.isFinite(total) &&
    Number.isInteger(+count) &&
    +count > 0;
  const convert = (n: number) =>
    currency +
    " " +
    n.toLocaleString("ro-RO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>Cât costă în lei sau euro?</h2>
      <p>
        Adună transportul o singură dată și biletele pentru fiecare persoană.
        Folosește cursul băncii tale.
      </p>
      <label>
        Monedă{" "}
        <select
          value={currency}
          onChange={(e) => {
            setCurrency(e.target.value);
            setFx("");
          }}
        >
          <option>RON</option>
          <option>EUR</option>
        </select>
      </label>
      <div>
        <label>
          Total în dong vietnamezi (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          Câți VND primești pentru 1 {currency}?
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
          Număr de persoane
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
          ? "Total estimat " +
            convert(total) +
            " · Media de persoană " +
            convert(total / +count) +
            ""
          : "Introdu suma, cursul și un număr întreg de persoane. Toate valorile trebuie să fie pozitive."}
      </output>
      <p>
        Oferta se calculează în VND. Estimarea nu include comisioanele băncii.
        Media nu reprezintă tariful pentru copii.
      </p>
    </section>
  );
}
