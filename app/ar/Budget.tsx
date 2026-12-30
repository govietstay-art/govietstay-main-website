"use client";
import { useState } from "react";
import styles from "./Market.module.css";
export default function Budget() {
  const [currency, setCurrency] = useState("SAR");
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
  const converted = (n: number) =>
    currency +
    " " +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>كم تبلغ التكلفة بعملتكم؟</h2>
      <p>
        أضيفوا تكلفة السيارة مرة واحدة ثم التذاكر والوجبات غير المشمولة. أدخلوا
        سعر الصرف من مصرفكم.
      </p>
      <label>
        العملة{" "}
        <select
          value={currency}
          onChange={(e) => {
            setCurrency(e.target.value);
            setFx("");
          }}
        >
          <option value="SAR">ريال سعودي</option>
          <option value="AED">درهم إماراتي</option>
        </select>
      </label>
      <div>
        <label>
          المجموع بالدونغ (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          كم دونغًا لكل {currency}؟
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
          عدد الأشخاص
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
          ? "المجموع التقريبي " +
            converted(total) +
            " · متوسط الفرد " +
            converted(total / +count) +
            ""
          : "أدخلوا مبلغًا وسعر صرف موجبين وعددًا صحيحًا للأشخاص."}
      </output>
      <p>التحويل تقديري وقد تختلف الرسوم. متوسط الفرد لا يمثل تعرفة الطفل.</p>
    </section>
  );
}
