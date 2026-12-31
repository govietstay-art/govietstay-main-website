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
  const ils = (n: number) =>
    n.toLocaleString("he-IL", {
      style: "currency",
      currency: "ILS",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>המחשה בשקלים למטיילים מישראל</h2>
      <p>
        המחיר המדויק הוא בדונג (
        <span className={styles.ltr} dir="ltr">
          VND
        </span>
        ). המחשבון ממיר לשקלים רק כהמחשה: הזינו את שער הבנק שלכם. השקל אינו
        מחיר קבוע.
      </p>
      <div>
        <label>
          סכום בדונג (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          כמה דונג ל־1 ₪?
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
          מספר אנשים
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
          ? "סה״כ משוער " +
            ils(total) +
            " · ממוצע לאדם " +
            ils(total / +count)
          : "הזינו סכום ושער חיוביים, ומספר אנשים שלם."}
      </output>
      <p>
        ההמרה להמחשה בלבד. הבנק עשוי לגבות עמלה. הממוצע לאדם אינו תעריף ילד.
      </p>
    </section>
  );
}
