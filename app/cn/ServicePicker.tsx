"use client";
import { useEffect, useState } from "react";
import Message from "./Message";
import s from "../in/Services.module.css";

export type Choice = {
  title: string;
  note?: string;
  options: { label: string; amount: number | null; until?: string }[];
};
const vietnamDate = () =>
  new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);

export default function ServicePicker({
  kind,
  choices,
}: {
  kind: "tickets" | "cars";
  choices: Choice[];
}) {
  const car = kind === "cars";
  const [index, setIndex] = useState(0);
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  useEffect(() => {
    const update = () => setToday(vietnamDate());
    update();
    const timer = setInterval(update, 60000);
    window.addEventListener("focus", update);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", update);
    };
  }, []);
  const choice = choices[index];
  const past = Boolean(date && today && date < today);
  const unit = car ? "每车" : "每人";
  const [pick, setPick] = useState<number | null>(null);
  function line(i: number) {
    const { label, amount, until } = choice.options[i];
    const expired = until && (!today || today > until || date > until);
    const price =
      amount && !expired ? amount.toLocaleString("en-US") + " VND" : "需询价";
    return {
      label,
      price,
      message: [
        "您好，我在 GoVietStay /cn 看到",
        choice.title,
        label,
        price,
        unit,
        date || "日期待定",
        car ? "乘客人数、行李件数、上车时间和地点：" : "成人、儿童年龄及身高：",
        "请确认总价、包含项目、附加费和取消条件。",
      ].join(" · "),
    };
  }
  return (
    <article id={kind}>
      <h3>{car ? "带司机包车" : "门票与演出"}</h3>
      <p>
        {car
          ? "岘港或指定港口出发，2026年车价含司机及小费。2027年请询价。"
          : "票价不含接送。请提供儿童年龄和身高。"}
      </p>
      <label>
        {car ? "路线" : "景区"}
        <select
          value={index}
          onChange={(e) => {
            setPick(null);
            setIndex(Number(e.target.value));
          }}
        >
          {choices.map((c, i) => (
            <option key={c.title} value={i}>
              {c.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        出行日期（选填）
        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      <p>
        <b>{choice.title}</b>
      </p>
      {choice.note && <p>{choice.note}</p>}
      {past ? (
        <p role="alert">请选今天或之后的日期。</p>
      ) : (
        <p>点选下方方案，生成微信询价内容。</p>
      )}
      <ul>
        {choice.options.map((_, i) => {
          const { label, price } = line(i);
          return (
            <li key={label}>
              <a
                aria-disabled={past || undefined}
                href={past ? undefined : "#" + kind + "-message"}
                onClick={() => setPick(i)}
              >
                <span>{label}</span>
                <b>
                  {price} {unit}
                </b>
              </a>
            </li>
          );
        })}
      </ul>
      <div id={kind + "-message"}>
        {pick !== null && !past && <Message text={line(pick).message} />}
      </div>
      {car && (
        <>
          <p>
            行李会占用车内空间。长途用车最晚22:00结束，请核对等候、额外停靠和节假日费用。门票、船票、导游和餐食另计。
          </p>
          <a href="/cn/danang-private-car">岘港包车指南 →</a>
        </>
      )}
    </article>
  );
}
