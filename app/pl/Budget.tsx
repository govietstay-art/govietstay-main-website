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
  const pln = (n: number) =>
    "PLN " +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>Ile to będzie w złotych?</h2>
      <p>
        Wpisz koszt samochodu raz, a niewliczone bilety i posiłki dodaj dla
        każdej osoby. Użyj bieżącego kursu swojego banku.
      </p>
      <div>
        <label>
          Suma w dongach (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          Ile VND za 1 PLN?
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
          Liczba osób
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
          ? "Łącznie około " +
            pln(total) +
            " · Średnio na osobę " +
            pln(total / +count) +
            ""
          : "Podaj dodatnią kwotę i kurs oraz pełną liczbę osób."}
      </output>
      <p>
        Przeliczenie jest orientacyjne. Bank może doliczyć opłatę. Średnia na
        osobę nie jest taryfą dziecięcą.
      </p>
    </section>
  );
}
