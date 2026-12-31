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
  const eur = (n: number) =>
    "EUR " +
    n.toLocaleString("nl-NL", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>Wat kost het in euro’s?</h2>
      <p>
        Tel de auto één keer mee en losse tickets en maaltijden per persoon. Vul
        zelf de koers van je bank in.
      </p>
      <div>
        <label>
          Totaal in Vietnamese dong (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          Hoeveel VND krijg je voor één euro?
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
          Aantal reizigers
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
          ? "Geschat totaal " +
            eur(total) +
            " · Gemiddeld per persoon " +
            eur(total / +count) +
            ""
          : "Vul een positief bedrag, een wisselkoers en een heel aantal reizigers in."}
      </output>
      <p>
        De offerte in VND is leidend. Bankkosten zijn niet meegerekend. Het
        gemiddelde is geen kindertarief.
      </p>
    </section>
  );
}
