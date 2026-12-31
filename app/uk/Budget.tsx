"use client";
import { useState } from "react";
import styles from "./Market.module.css";
export default function Budget() {
  const [cost, setCost] = useState(""),
    [fx, setFx] = useState(""),
    [cur, setCur] = useState<"EUR" | "UAH">("EUR"),
    [count, setCount] = useState("1");
  const total = Number(cost) / Number(fx);
  const valid =
    Number(cost) > 0 &&
    Number(fx) > 0 &&
    total > 0 &&
    Number.isFinite(total) &&
    Number.isInteger(+count) &&
    +count > 0;
  const fmt = (n: number) =>
    n.toLocaleString("uk-UA", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) +
    " " +
    cur;
  return (
    <section id="budget" className={styles.budget}>
      <h2>Скільки це в євро чи гривнях?</h2>
      <p>
        Авто рахуйте один раз, а окремі квитки й харчування — на кожну людину.
        Курс введіть самі, як у вашому банку.
      </p>
      <div>
        <label>
          Сума у в’єтнамських донгах (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          Валюта
          <select
            value={cur}
            onChange={(e) => setCur(e.target.value as "EUR" | "UAH")}
          >
            <option value="EUR">EUR</option>
            <option value="UAH">UAH</option>
          </select>
        </label>
        <label>
          Скільки VND за 1 {cur}?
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
          Кількість мандрівників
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
          ? "Орієнтовно разом " +
            fmt(total) +
            " · у середньому на людину " +
            fmt(total / +count)
          : "Введіть додатну суму, курс і ціле число мандрівників."}
      </output>
      <p>
        Головною є пропозиція у VND. Банківські комісії тут не враховано.
        Середня сума — не дитячий тариф.
      </p>
    </section>
  );
}
