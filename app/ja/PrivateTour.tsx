import s from "./Hub.module.css";
export function privateQuote(subject: string) {
  return (
    "https://wa.me/84937762607?text=" +
    encodeURIComponent(
      [
        "自分たちだけで回れる貸切プランを相談したいです。",
        subject,
        "希望日：…　宿泊先：…　希望の帰着時刻：…",
        "大人：…名　子ども：…名（年齢・身長：…）",
        "休憩・歩行距離・食物アレルギーなど：…",
        "日本語ガイドの手配可否、車種、入場料・食事の有無、グループ総額と取消条件を予約金の支払い前に教えてください。",
      ].join("\n"),
    )
  );
}
export default function PrivateTour({ subject }: { subject: string }) {
  return (
    <div className={s.privateTour}>
      <strong>ご家族やご友人だけの貸切ツアー</strong>
      <p>
        午前は街歩き、午後はホテルでひと休み。歩く距離や帰りの時間から、一日の過ごし方を一緒に考えます。日本語ガイドの空きとグループ総額は予約金のお支払い前にご確認ください。
      </p>
      <a className="cta wa" href={privateQuote(subject)}>
        貸切の見積もりをWhatsAppで相談
      </a>
    </div>
  );
}
