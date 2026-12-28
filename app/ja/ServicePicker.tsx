"use client";
import { useEffect, useState } from "react";
import s from "./Services.module.css";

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
  kind: "billets" | "voiture";
  choices: Choice[];
}) {
  const car = kind === "voiture";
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
  const unit = car ? "1台あたり" : "1名あたり";
  return (
    <article id={kind}>
      <h3>{car ? "運転手付き専用車" : "入場券・ショー"}</h3>
      <p>
        {car
          ? "ダナンまたは記載の港発。運転手・チップ込みの車1台の2026年料金です。2027年以降はお見積もりします。"
          : "1名あたりの料金です。送迎は含みません。お子さまの年齢・身長を添えて営業日と空きをご確認ください。"}
      </p>
      <label>
        {car ? "区間" : "施設・公演"}
        <select
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        >
          {choices.map((c, i) => (
            <option key={c.title} value={i}>
              {c.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        ご利用日（任意）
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
        <p role="alert">本日以降の日付を選ぶか、日付を消してください。</p>
      ) : (
        <p>下の項目を選ぶと、WhatsAppで料金と空きを問い合わせられます。</p>
      )}
      <ul>
        {choice.options.map(({ label, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("ja-JP") + " VND"
              : "要見積もり";
          const message = [
            "以下の内容で空き状況を教えてください。",
            choice.title,
            label + " · " + price + " " + unit,
            date ? "利用日：" + date : "利用日：未定",
            car
              ? "乗車人数：… 荷物：… 出発地・時刻：… 到着地：…"
              : "大人：…名 子ども：…名（年齢・身長：…）",
            "予約金の支払い前に、追加料金を含む総額とキャンセル条件を教えてください。",
          ].join("\n");
          return (
            <li key={label}>
              <a
                aria-disabled={past || undefined}
                href={
                  past
                    ? undefined
                    : "https://wa.me/84937762607?text=" +
                      encodeURIComponent(message)
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{label}</span>
                <b>
                  {price}（{unit}）
                </b>
              </a>
            </li>
          );
        })}
      </ul>
      {car && (
        <>
          <p>
            荷物によって乗車可能人数は変わります。住所と人数をお知らせください。長時間コースは22時まで。待機・立ち寄り・祝日・その他の区間は別途見積もりです。入場料、船代、ガイド、食事は含みません。
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            送迎ガイド（英語） →
          </a>
        </>
      )}
    </article>
  );
}
