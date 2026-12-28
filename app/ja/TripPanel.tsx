import { catalogue, Excursion } from "./Excursion";
import PrivateTour from "./PrivateTour";
import RequestDialog from "./RequestDialog";
import Services from "./Services";
import "../../components/b/home/BHome.css";
import s from "./Hub.module.css";

const trips: Record<string, [string, string[]]> = {
  "da-nang": [
    "到着日はホテルの近くで食事を。翌日は山か海のどちらかに絞ると、移動の間に休憩を取りやすくなります。",
    [
      "DN-BANA",
      "DN-MARBLE",
      "DN-FOOD",
      "DN-THANTAI",
      "DN-RAFTING",
      "DN-HAIVAN",
      "DN-ATV",
      "DN-SUNSET",
      "DN-OMAKASE",
    ],
  ],
  "hoi-an": [
    "夕方の旧市街は歩く時間が長くなります。かご舟と料理教室は別の朝に分けるのもおすすめです。",
    ["HA-NIGHT", "HA-BASKET", "HA-MEMORIES", "HA-CHAM"],
  ],
  hue: [
    "帝廟をじっくり見たい方は車、海沿いの景色も楽しみたい方は往路の列車を比べてみましょう。",
    ["HUE-CITY", "HUE-TRAIN"],
  ],
  "phu-quoc": [
    "船の移動時間を短くしたい場合は、ホテルから港までの所要時間も合わせてご確認ください。",
    catalogue[1][1].map(([code]) => code),
  ],
  "ba-na-hills": [
    "ロープウェイ待ちを考慮し、夕方に別の予約を詰め込まないのがおすすめです。",
    ["DN-BANA"],
  ],
  "cham-island": [
    "海況による中止に備え、変更条件と陸上の代替案を先にご相談ください。",
    ["HA-CHAM"],
  ],
  "hoi-an-coconut-forest": [
    "このページの村と旧市街を巡るプランと、下記の夜の旧市街散策、かご舟付き料理教室はそれぞれ別のプランです。両方をご希望の場合は移動を含めてご相談ください。",
    ["HA-NIGHT", "HA-BASKET"],
  ],
  "hue-day-trip": [
    "王宮や帝廟の見学で階段が気になる場合は、訪問先を絞った貸切もご相談ください。",
    ["HUE-CITY"],
  ],
  "heritage-train-da-nang-hue": [
    "列車の空席と出発時刻、駅での合流方法を事前に確認しましょう。",
    ["HUE-TRAIN"],
  ],
  "marble-mountains-son-tra": [
    "下記の午前発は昼食付き、午後発は短縮日程です。足元の滑りにくい靴でお越しください。",
    ["DN-MARBLE"],
  ],
  "hoi-an-memories": [
    "公演日のほか、座席区分と終演後の待ち合わせ場所も確認しましょう。",
    ["HA-MEMORIES"],
  ],
};
export default function TripPanel({ path }: { path: string }) {
  const trip = trips[path.split("/").pop()!];
  return (
    <div className={`gvsb ${s.hub} ${s.panel}`} lang="ja">
      {trip ? (
        <section className="w sec">
          <h2>
            {trip[1].length === 1 ? "料金と当日の流れ" : "日程と料金を比較"}
          </h2>
          <p>{trip[0]}</p>
          <div className={s.lists}>
            {trip[1].map((code) => (
              <Excursion key={code} code={code} child />
            ))}
          </div>
          <PrivateTour
            subject={
              trip[1].length === 1
                ? catalogue
                    .flatMap(([, items]) => items)
                    .find(([id]) => id === trip[1][0])![1]
                : (
                    {
                      "da-nang": "ダナン",
                      "hoi-an": "ホイアン",
                      hue: "フエ",
                      "phu-quoc": "フーコック島",
                    } as Record<string, string>
                  )[path.split("/").pop()!] || "ホイアン"
            }
          />
          <RequestDialog />
        </section>
      ) : (
        <>
          <section className="w sec">
            <h2>空港での待ち合わせ</h2>
            <p>
              便名、ターミナル、荷物の数をお伝えください。日付をまたぐ便は現地到着日を指定し、遅延時の待機料金も事前に確認しましょう。予約先から案内された車両かどうかを乗車前に照合してください。
            </p>
          </section>
          <Services />
        </>
      )}
      <nav className={`w ${s.guides}`} aria-label="旅の手配">
        {[
          "/ja/airport-transfer-charter",
          "/ja/hoi-an",
          "/ja/tours/marble-mountains-son-tra",
        ].includes(path) && (
          <a href="/ja/da-nang-last-day">荷物と空港送迎、帰国日の計画 →</a>
        )}
        {["/ja/da-nang", "/ja/hoi-an", "/ja/tours/ba-na-hills"].includes(
          path,
        ) && (
          <a href="/ja/da-nang-family-itinerary">
            家族で楽しむ3泊・4泊のモデルコース →
          </a>
        )}
        <a href="/ja#tours">全ツアー →</a>
        <a href="/ja#services">入場券と専用車 →</a>
        <a href="/esim">eSIM（英語） →</a>
        <a href="/social">公式窓口（英語） →</a>
      </nav>
    </div>
  );
}
