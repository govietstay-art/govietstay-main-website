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
  const tugrik = (n: number) =>
    "₮" +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>Нийт зардлаа төгрөгөөр тооцоорой</h2>
      <p>
        Машины үнийг нэг удаа нэмж, багцад ороогүй тасалбар, хоолоо тусад нь
        тооцно. Банкны тухайн өдрийн ханшийг оруулна уу.
      </p>
      <div>
        <label>
          Нийт дүн (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          1 төгрөг хэдэн донг вэ?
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
          Хүний тоо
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
          ? "Нийт ойролцоогоор " +
            tugrik(total) +
            " · Нэг хүнд " +
            tugrik(total / +count) +
            ""
          : "Эерэг дүн, ханш, хүний тоог бүхлээр оруулна уу."}
      </output>
      <p>
        Зөвхөн баримжаа тооцоо. Ханш, шимтгэл өөрчлөгдөнө. Дундаж дүн нь
        хүүхдийн тасалбарын үнэ биш.
      </p>
    </section>
  );
}
