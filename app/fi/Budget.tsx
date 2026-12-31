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
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>Mitä matka maksaa euroina?</h2>
      <p>
        Laske auto mukaan kerran. Lisää erikseen maksettavat liput ja ateriat
        jokaiselle. Käytä oman pankkisi kurssia.
      </p>
      <div>
        <label>
          Yhteensä dongeina (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          Kuinka monta dongia yhdellä eurolla?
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
          Henkilömäärä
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
          ? "Arvio yhteensä " +
            eur(total) +
            " · Keskihinta henkilöä kohti " +
            eur(total / +count) +
            ""
          : "Anna positiivinen summa ja kurssi sekä henkilömäärä positiivisena kokonaislukuna."}
      </output>
      <p>
        Arvio ei sisällä pankin mahdollisia kuluja. Keskihinta ei ole lasten
        hinta.
      </p>
    </section>
  );
}
