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
  const byn = (n: number) =>
    "BYN " +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="byn" className={styles.budget}>
      <h2>Колькі гэта ў беларускіх рублях?</h2>
      <p>
        Аўто лічыце адзін раз. Дадайце квіткі і харчаванне на кожнага, калі яны
        не ўключаны ў кошт. Увядзіце курс свайго банка.
      </p>
      <div>
        <label>
          Агульны кошт у донгах (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          Колькі VND за 1 BYN?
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
          Колькасць чалавек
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
          ? "Прыкладна разам " +
            byn(total) +
            " · У сярэднім на чалавека " +
            byn(total / +count) +
            ""
          : "Увядзіце суму і курс большыя за нуль і цэлую колькасць людзей ад аднаго."}
      </output>
      <p>
        Разлік даведачны, без камісій банка. Сярэдняя сума не з’яўляецца
        дзіцячым тарыфам.
      </p>
    </section>
  );
}
