import { privateQuote } from "./PrivateTour";
import data from "./tours.ja.json";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import s from "./Hub.module.css";

const descriptions: Record<string, (typeof data)["DN-BANA"]> = data;
const options: Record<string, string> = {
  morning: "午前",
  afternoon: "午後",
  single: "1人乗り",
  tandem: "2人乗り",
};
export const catalogue: [string, [string, string, string?][]][] = [
  [
    "ダナン・ホイアン・フエ",
    [
      ["HA-NIGHT", "夜のホイアン旧市街と灯籠流し"],
      ["HUE-CITY", "古都フエの王宮と世界遺産"],
      ["DN-BANA", "バーナーヒルズとゴールデンブリッジ"],
      ["HUE-TRAIN", "ダナンから鉄道で行くフエ"],
      ["DN-MARBLE", "五行山とモンキーマウンテン"],
      ["HA-BASKET", "ホイアンのかご舟と料理教室"],
      ["HA-CHAM", "高速船で行くチャム島"],
      ["HA-MEMORIES", "ホイアンメモリーズショーと送迎"],
      ["DN-HAIVAN", "バイクで越えるハイヴァン峠", "貸切"],
      ["DN-FOOD", "ダナン食べ歩きとナイトクルーズ"],
      ["DN-THANTAI", "ヌイタンタイ温泉"],
      ["DN-RAFTING", "ホアフータインのラフティング"],
      ["DN-ATV", "森の四輪バギーとバーベキュー", "貸切"],
      ["DN-SUNSET", "アフロディーテ号のディナークルーズ", "クルーズプラン"],
      ["DN-OMAKASE", "ダナンのおまかせ貸切プラン", "貸切"],
    ],
  ],
  [
    "フーコック島",
    [
      ["PQ-TRIP-3", "船で巡る南部3島"],
      ["PQ-TRIP-2", "釣りとシュノーケリング"],
      ["PQ-TRIP-4", "3島巡りとホントム島ロープウェイ"],
      ["PQ-OPTION-2", "夕暮れのイカ釣り"],
      ["PQ-CANO-TRIP", "南部の島々を高速船で巡る旅"],
      ["PQ-CABLE-CAR-TRIP", "4島巡りとホントム島ロープウェイ"],
      ["PQ-BBQ-TRIP", "2島巡りと夕日のバーベキュー"],
      ["PQ-LUXURY-TRIP", "高速船で巡る3島"],
      ["PQ-ISLAND-LIFE", "島の暮らしを訪ねて"],
      ["PQ-CAMPING", "メイルットチョン島で1泊キャンプ"],
      ["PQ-LAND-TOUR-1", "島南部の見どころ8か所"],
      ["PQ-LAND-TOUR-2", "島北部のカヤックと昼食"],
      ["PQ-LAND-TOUR-4", "島南部とロープウェイ"],
    ],
  ],
];

const JapanesePages: Record<string, string> = {
  "DN-BANA": "ba-na-hills",
  "HA-NIGHT": "hoi-an-coconut-forest",
  "HA-BASKET": "hoi-an-coconut-forest#cooking-consult",
  "HA-CHAM": "cham-island",
  "HA-MEMORIES": "hoi-an-memories",
  "HUE-CITY": "hue-day-trip",
  "HUE-TRAIN": "heritage-train-da-nang-hue",
  "DN-MARBLE": "marble-mountains-son-tra",
};
export function Excursion({
  code,
  child = false,
}: {
  code: string;
  child?: boolean;
}) {
  const [, title, type = "混載"] = catalogue
    .flatMap(([, items]) => items)
    .find(([id]) => id === code)!;
  const detail = descriptions[code];
  const tour = EN_TOUR_BY_CODE[code];
  const price =
    tour.mode === "quote"
      ? "要見積もり"
      : tour.options
          .map((o) =>
            [options[o.id], o.adult.toLocaleString("ja-JP") + " VND / 大人1名"]
              .filter(Boolean)
              .join(" · "),
          )
          .join(" / ");
  const message = `以下のツアーの空き状況と総額を教えてください。
${title}（${code}）・${type}・${price}
希望日：… 大人：…名 子ども：…名（年齢・身長：…）
集合場所、ガイドの言語、追加料金、キャンセル条件も確認したいです。`;
  const nativeBooking = [
    "PQ-TRIP-2",
    "PQ-TRIP-3",
    "PQ-TRIP-4",
    "PQ-CABLE-CAR-TRIP",
    "PQ-BBQ-TRIP",
  ].includes(code);
  const page = tour.region === "central" ? JapanesePages[code] : "phu-quoc";
  const href = "#tour-" + code;
  return (
    <details key={code} data-code={code}>
      <summary>
        <img src={detail.image} alt="" loading="lazy" className={s.thumb} />
        {title}
        <small>{type}</small>
        <strong>{price}</strong>
      </summary>
      <div className={s.program}>
        <p>{detail.intro}</p>
        <h4>モデル日程（現地時間）</h4>
        <ol>
          {detail.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>
          <b>料金に含まれるもの</b> · {detail.included}
        </p>
        {detail.extra && (
          <p>
            <b>別料金</b> · {detail.extra}
          </p>
        )}
        {tour.options.map((o) => (
          <p key={o.id}>
            <b>子ども1名 {options[o.id]?.toLowerCase()}</b> ·{" "}
            {o.child == null
              ? "要見積もり"
              : o.child.toLocaleString("ja-JP") + " VND"}
            {o.childByQuote ? "（目安。年齢・身長により要確認）" : ""}
          </p>
        ))}
        <p>{detail.note}</p>
        <p>
          日本語ガイド付きの貸切は別途お見積もりします。予約金のお支払い前に手配の可否をご確認ください。
        </p>
        <a href={privateQuote(title + " (" + code + ")")}>
          日本語ガイド付き貸切の相談 →
        </a>
      </div>
      <a href={"https://wa.me/84937762607?text=" + encodeURIComponent(message)}>
        {type === "混載"
          ? "混載料金をWhatsAppで確認"
          : "WhatsAppで見積もりを依頼"}
      </a>
      {nativeBooking && (
        <a href={"/ja/tours/phu-quoc#" + code.slice(3).toLowerCase()}>
          日本語フォームで料金を確認 →
        </a>
      )}
      {!child && page && !nativeBooking && (
        <a href={"/ja/tours/" + page}>日本語の旅行ガイド →</a>
      )}
      <a href={href}>フォームで問い合わせる（英語） →</a>
    </details>
  );
}
