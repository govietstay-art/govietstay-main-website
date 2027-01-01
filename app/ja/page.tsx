import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "ベトナム旅行 日本語ガイド｜ダナン・ホイアン・フエ・フーコック | GoVietStay",
  },
  description:
    "日本からベトナム旅行を計画する方向けの現地ガイド。ダナン、ホイアン、フエ、フーコックの移動、天候、旅程、プライベートツアー、空港送迎を現地チームが案内します。",
  alternates: {
    canonical: "https://www.govietstay.com/ja",
    languages: hreflangFor("https://www.govietstay.com/ja"),
  },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "https://www.govietstay.com/ja",
    title: "GoVietStay 日本語｜ベトナム現地旅行サポート",
    description:
      "ダナン・ホイアン・フエ・フーコックを無理なくつなぐ日本語旅行ガイド。",
    siteName: "GoVietStay",
    images: [
      {
        url: "https://www.govietstay.com/brand/govietstay-official-logo.jpg",
        alt: "GoVietStay",
      },
    ],
  },
};

import Services from "./Services";
import Postcard from "./Postcard";
import PrivateTour, { privateQuote } from "./PrivateTour";
import "../../components/b/home/BHome.css";
import RequestDialog from "./RequestDialog";
import { catalogue, Excursion } from "./Excursion";
import s from "./Hub.module.css";

const regions: [string, string, string, [string, string][]][] = [
  [
    "central",
    "ダナン・ホイアン・フエ",
    "ダナンを拠点に、ホイアンへは暑さが和らぐ夕方から。帰りの待ち合わせ場所を明るいうちに決めておきましょう。フエには丸一日を取り、海沿いの列車と車を比べてみてください。",
    [
      ["ダナン", "/ja/da-nang"],
      ["ホイアン", "/ja/hoi-an"],
      ["フエ", "/ja/hue"],
    ],
  ],
  [
    "pq",
    "フーコック島",
    "島の南で船に乗る日は、ホテルから港までの移動も含めて計画を。海況による変更に備え、帰国前日までに予備日を設けると安心です。",
    [
      ["滞在エリアと季節", "/ja/phu-quoc"],
      ["島巡りの選び方", "/ja/tours/phu-quoc"],
    ],
  ],
  [
    "south",
    "ホーチミンと南部の海辺",
    "街歩きの後はホーチャムのビーチへ。砂丘が目当てならムイネーでの宿泊もご検討ください。ロンタインは計画用の情報です。送迎は航空券の空港コードと実際の運航状況を確認してからご相談ください。",
    [
      ["ホーチミン", "https://saigon.govietstay.com/ja"],
      ["ホーチャム（英語）", "https://hotram.govietstay.com/"],
      ["ムイネー（英語）", "https://muine.govietstay.com/"],
      ["ロンタイン空港の計画情報", "https://longthanh.govietstay.com/ja"],
    ],
  ],
];
const faq = [
  {
    q: "家族4人なら、混載ツアーと貸切のどちらがお得ですか？",
    a: "混載は大人・子ども別の人数分、専用車は車1台分です。専用車には入場券やガイドが含まれないため、同じ条件で総額を比べましょう。お子さまの身長と年齢、荷物の数、チャイルドシートの要否をお知らせください。",
  },
  {
    q: "空港で迎えの車が見つからないときは？",
    a: "事前に便名、到着ターミナル、集合場所と当日の連絡先をご確認ください。呼び込みには応じず、予約先に連絡して車両情報を照合してからご乗車ください。",
  },
  {
    q: "バーナーヒルズの入場券に送迎は含まれますか？",
    a: "チケット単体には含まれません。ホテルからの移動も必要な場合は、専用車を追加するか、送迎付きツアーの内容をご覧ください。",
  },
  {
    q: "日本語で相談できますか？",
    a: "日本語でご希望をお送りいただけます。日本語ガイドは日程と地域ごとに手配の可否を確認します。運転手とガイドの対応言語は別々にご確認ください。",
  },
  {
    q: "中部とフーコック島を一度に回れますか？",
    a: "ダナンを拠点に中部で3〜5日を目安にし、島への移動日を別に取れるか、便の時刻から逆算しましょう。短い日程なら、一つの地域に絞るとゆっくり過ごせます。",
  },
];
export default function Page() {
  return (
    <main lang="ja" className={`gvsb ${s.hub}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "ベトナムを家族のペースで",
            url: "https://www.govietstay.com/ja",
            inLanguage: "ja-JP",
            isPartOf: {
              "@type": "WebSite",
              name: "GoVietStay",
              url: "https://www.govietstay.com",
            },
            about: {
              "@type": "TravelAgency",
              name: "GoVietStay",
              areaServed: ["Da Nang", "Hoi An", "Hue", "Phu Quoc"],
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "ja",
            mainEntity: faq.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }),
        }}
      />
      <header className="w top">
        <a className="brand" href="/ja">
          <img fetchPriority="low" src="/b/img/logo.webp" width="44" height="44" alt="" />
          <span>
            GoVietStay<small>ベトナム旅行ガイド</small>
          </span>
        </a>
        <nav aria-label="ページ内メニュー">
          <a href="#areas">目的地</a>
          <a href="#tours">ツアー</a>
          <a href="#services">入場券・車</a>
          <a href="#guide">旅の準備</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={privateQuote("ベトナム旅行")}>
            WhatsApp
          </a>
        </div>
      </header>
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            ダナンの現地チームに日本語で相談
          </p>
          <h1 className="serif">
            ベトナムを
            <br />
            <i>家族のペースで</i>
          </h1>
          <PrivateTour subject="ベトナム旅行" />
          <div className="hcta2">
            <a className="go" href="#tours">
              ツアー料金 ↓
            </a>
            <a className="go" href="#services">
              入場券・車 ↓
            </a>
            <a className="go" href="#areas">
              目的地 ↓
            </a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="areas">
        <p className="ey">旅の組み立て方</p>
        <h2>どこを拠点にしますか？</h2>
        <div className={s.grid}>
          {regions.map(([img, title, copy, links]) => (
            <article key={img}>
              <img loading="lazy" alt="" src={`/b/img/r-${img}.webp`} />
              <h3>{title}</h3>
              <p>{copy}</p>
              {links.map(([label, url]) => (
                <a href={url} key={label}>
                  {label} →
                </a>
              ))}
            </article>
          ))}
        </div>
        <aside className="north">
          <h3>クルーズの寄港地で観光したい方へ</h3>
          <p>
            南部ではフオックアン港でお迎えします。乗船券に「フーミー」とある場合も、実際の埠頭をご確認ください。チャンマイ港、ティエンサ港やハロン湾などでの寄港地観光も、船名・岸壁名・下船可能時刻・最終乗船時刻を添えてご相談ください。帰船までの余裕を見て個別にお見積もりします。ハノイ発の定番ツアーは現在掲載していません。
          </p>
          <a className="go" href="/en/cruise-port-shore-excursions">
            寄港地ガイド（英語）
          </a>
          <a
            className="go"
            href={privateQuote(
              "寄港地観光（船名・港・下船時刻・最終乗船時刻：…）",
            )}
          >
            寄港地観光の相談
          </a>
        </aside>
      </section>
      <Services />
      <section className="w sec" id="tours">
        <p className="ey">日程を開いて比較</p>
        <h2>現地ツアーと料金</h2>
        <p>
          表示はベトナムドン（VND）で大人1名あたりの目安です。混載料金に貸切や日本語ガイドは含まれません。お子さまの料金、送迎範囲、追加料金、変更・取消条件はご予約前にご確認ください。
        </p>
        <p className={s.jump}>
          <a href="#central">中部 ↓</a>
          <a href="#island">フーコック島 ↓</a>
          <a href="#guide">旅の準備 ↓</a>
        </p>
        <div className={s.lists}>
          {catalogue.map(([area, items], i) => (
            <div key={area} id={i ? "island" : "central"}>
              <h3>{area}</h3>
              {items.map(([code]) => (
                <Excursion key={code} code={code} />
              ))}
            </div>
          ))}
        </div>
      </section>
      <section className="w sec" id="guide">
        <h2>出発前によくあるご質問</h2>
        {faq.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div className={s.guides}>
          <a href="/ja/da-nang-last-day">
            ダナン最終日、深夜便までの過ごし方 →
          </a>
          <a href="/ja/da-nang-family-itinerary">
            子連れでダナンとホイアン、3泊と4泊を比較 →
          </a>
          <a href="/ja/airport-transfer-charter">空港送迎・専用車の選び方 →</a>
          <a href="/esim">eSIM（英語） →</a>
          <a href="/social">公式窓口（英語） →</a>
          <a href="/">English →</a>
        </div>
      </section>
      <RequestDialog />
    </main>
  );
}
