import { ticketAttractions } from "../../lib/homeTickets";
import carSource from "../../tools/design-b/home_cars_2026.json";
import ServicePicker, { type Choice } from "./ServicePicker";
import s from "./Services.module.css";

// Same public table as tools/design-b/build_home.py, never the superseded "old" table.
const routes: Record<string, string> = {
  "Da Nang airport transfer, one way": "ダナン空港送迎",
  "Hoi An, return": "ホイアン",
  "Ba Na Hills, return": "バーナーヒルズ",
  "Hue, return (road tolls included)": "フエ（有料道路代込み）",
  "Cham Island boat pier (car only), return": "チャム諸島行き船着場（車のみ）",
  "VinWonders Nam Hoi An, return": "ヴィンワンダーズ・ナムホイアン",
  "My Son Sanctuary, return": "ミーソン遺跡",
  "Marble Mountains, return": "五行山",
  "Nui Than Tai hot springs, return": "ヌイタンタイ温泉",
  "Linh Ung Pagoda, return": "リンウン寺",
  "Mikazuki water park, return": "三日月ウォーターパーク",
  "Ba Na Hills + night market or Linh Ung Pagoda":
    "バーナーヒルズ＋夜市またはリンウン寺",
  "Ba Na Hills + Hoi An": "バーナーヒルズ＋ホイアン",
  "Hoi An + Marble Mountains + coconut forest":
    "ホイアン＋五行山＋ココナッツの森",
  "VinWonders + Hoi An sights": "ヴィンワンダーズ＋ホイアン観光",
  "Cham Island boat pier (car only) + Hoi An":
    "チャム諸島行き船着場（車のみ）＋ホイアン",
  "Linh Ung Pagoda + Son Tra Peninsula": "リンウン寺＋ソンチャ半島",
  "Nui Than Tai + Da Nang sights": "ヌイタンタイ＋ダナン観光",
  "Chan May port → Da Nang": "チャンマイ港発 ダナン",
  "Chan May port → Da Nang + Hoi An": "チャンマイ港発 ダナン・ホイアン",
  "Chan May port → Da Nang + Ba Na Hills":
    "チャンマイ港発 ダナン・バーナーヒルズ",
  "Chan May port → Hue": "チャンマイ港発 フエ",
};
const rows =
  carSource.new
    .split('class="cars cars-all"')[1]
    ?.split("</tbody>")[0]
    .split("<tr>") ?? [];
const cars: Choice[] = Object.entries(routes).map(([key, name]) => {
  const row = rows.find((r) => r.startsWith("<th>" + key + "</th>")) ?? "";
  return {
    title: name + (key.endsWith("one way") ? "（片道）" : "（往復）"),
    options: [4, 7, 16, 29].map((n) => {
      const value = row.split('data-l="' + n + ' seats">')[1]?.split("<")[0];
      return {
        label: n + "人乗り",
        amount:
          value && /^\d{1,3}(,\d{3})+$/.test(value)
            ? Number(value.replaceAll(",", ""))
            : null,
        until: "2026-12-31",
      };
    }),
  };
});

const attractions: Record<string, [string, string]> = {
  "Ba Na Hills & Golden Bridge Tickets": [
    "バーナーヒルズ・神の手橋",
    "子どもは身長100cm以上140cm未満。100cm未満の無料条件は要確認。地元料金にはダナンまたはクアンナムの居住証明が必要です。",
  ],
  "Hoi An Memories Show Tickets": [
    "ホイアンメモリーズ",
    "入園券とショーの座席券は別です。通常20〜21時。公演日はご確認ください。",
  ],
  "VinWonders Nam Hoi An Tickets": [
    "ヴィンワンダーズ・ナムホイアン",
    "身長100cm未満の無料条件、午後券の時間と食事条件は日付ごとにご確認ください。",
  ],
  "Han River Cruise Tickets": [
    "ハン川クルーズ",
    "乗り場・出航時刻・子ども料金は要確認。週末のドラゴン橋のショーは開催予定をご確認ください。",
  ],
  "3D Art Museum Tickets": [
    "3Dアート美術館",
    "雨の日にも楽しめる屋内施設です。送迎は別料金でご相談ください。",
  ],
  "Nui Than Tai Hot Springs Tickets": [
    "ヌイタンタイ温泉",
    "身長100cm未満無料、100cm以上140cm未満は子ども料金。Duong Tue Phat Thuは14時以降。2026年限定料金です。",
  ],
};
const packages: Record<string, string> = {
  "Cable Car": "ロープウェイ",
  "Cable Car + Buffet": "ロープウェイ＋ビュッフェ",
  "Cable Car + Food Voucher": "ロープウェイ＋食事券",
  "Local Resident Cable Car": "地元在住者限定ロープウェイ",
  "Memories Land Ticket": "メモリーズランド入園",
  "Show ECO Seat": "ショー ECO席",
  "Show HIGH Seat": "ショー HIGH席",
  "Show VIP Seat": "ショー VIP席",
  "Entrance Ticket": "入場券",
  "Entrance + Buffet": "入場＋ビュッフェ",
  "Entrance + Buggy + Buffet": "入場＋カート＋ビュッフェ",
  "Entrance + Buggy": "入場＋カート",
  "Afternoon Ticket": "午後券",
  "Han River Cruise": "クルーズ",
  "3D Art Museum": "入場券",
  "Standard Package": "基本プラン",
  "Tich Loc Package": "Tich Loc",
  "Duong Tue Phat Thu Package": "Duong Tue Phat Thu",
  "Nap Khi Package": "Nap Khi",
  "Nap Khi + Lunch Package": "Nap Khi＋昼食",
  "One Day Tour Package": "終日プラン",
};
const visitors: Record<string, string> = {
  Adult: "大人",
  Child: "子ども",
  "Child / Senior": "子ども・シニア",
  "Adult / International": "外国人・大人",
  "Child / International": "外国人・子ども",
};
// Only verified gate prices cross the server/client boundary.
const tickets: Choice[] = ticketAttractions.map((t) => {
  const [title, note] = attractions[t.title] ?? [t.title, "条件は要確認です。"];
  return {
    title,
    note,
    options: t.packages.map((p) => {
      const [item, visitor] = p.name.split(" - ");
      return {
        label:
          (packages[item] ?? item) + " · " + (visitors[visitor] ?? visitor),
        amount: p.quoteOnly ? null : (p.officialPrice ?? null),
        until: p.validUntil,
      };
    }),
  };
});

export default function Services() {
  return (
    <section id="services" className="w sec">
      <p className="ey">ご家族・少人数での自由行動に</p>
      <h2>入場券と専用車を選ぶ</h2>
      <p>
        入場券と車は別々に選べます。歩く距離や休憩のご希望、お食事のアレルギーもお知らせください。
      </p>
      <div className={s.shortcuts}>
        <a href="#billets">入場券</a>
        <a href="#voiture">専用車</a>
        <a href="#connexion">eSIM</a>
        <a href="#contacts">公式SNS</a>
      </div>
      <div className={s.grid}>
        <ServicePicker kind="billets" choices={tickets} />
        <ServicePicker kind="voiture" choices={cars} />
        <article id="connexion">
          <h3>ベトナムのeSIM</h3>
          <p>
            MobiFoneのプランは1日5GB、3〜31日間。端末の対応状況をご確認ください。入金確認後、担当者がWhatsAppでQRコードをお送りします。
          </p>
          <a className="go" href="/esim">
            プランを比較（英語） →
          </a>
        </article>
        <article id="contacts">
          <h3>GoVietStay Connect</h3>
          <p>
            ご予約の前に、現地チームの連絡先や公式アカウント、旅行者の声をご確認いただけます。
          </p>
          <a className="go" href="/social">
            公式窓口を確認（英語） →
          </a>
        </article>
      </div>
    </section>
  );
}
