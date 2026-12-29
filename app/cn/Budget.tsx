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
  const yuan = (n: number) =>
    "¥" +
    n.toLocaleString("zh-CN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>换算成人民币，一家人要花多少？</h2>
      <p>
        包车按每辆车算一次，另加未包含的门票和餐费。从银行或换汇单查看每元人民币可兑换的越南盾金额。
      </p>
      <div>
        <label>
          全团总价（VND）
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          1 元人民币可换多少越南盾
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
          均摊人数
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
          ? "合计约 " +
            yuan(total) +
            " · 平均每人约 " +
            yuan(total / +count) +
            " 元"
          : "请输入正数金额和汇率，人数请填正整数。"}
      </output>
      <p>
        仅供预算参考。实际汇率和手续费以支付时为准，均摊金额不代表儿童票价。
      </p>
    </section>
  );
}
