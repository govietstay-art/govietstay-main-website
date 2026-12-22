import { hreflangFor } from "../../../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import styles from "../../_shared/JapaneseDetail.module.css";
import JapaneseStickyBar from "../../_shared/JapaneseStickyBar";
import JapanesePhuQuocBooking from "../../_shared/JapanesePhuQuocBooking";
import { PHU_QUOC_PUBLISHED_RATES } from "../../../../lib/phuQuocPublishedRates";

const WA = "https://wa.me/84937762607?text=" + encodeURIComponent("こんにちは。フーコック島のツアー（またはプライベートボート）について相談したいです。");
const LINE_ADD = "https://line.me/ti/p/VWxCn8-3Tz";
const EMAIL = "mailto:govietstay@gmail.com";

export const metadata: Metadata = {
  title: { absolute: "フーコック島ツアー一覧・料金比較・予約リクエスト（日本語） | GoVietStay" },
  description: "フーコック南部の島巡り3島・4島ボート、ホントム・ケーブルカー、サンセットBBQの公式公開料金比較と予約リクエスト。宿泊エリア別の移動感覚・船酔い対策まで日本語で整理。",
  alternates: { canonical: "https://www.govietstay.com/ja/tours/phu-quoc", languages: hreflangFor("https://www.govietstay.com/ja/tours/phu-quoc") },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "https://www.govietstay.com/ja/tours/phu-quoc",
    title: "フーコック島ツアー一覧・料金比較（日本語） | GoVietStay",
    description: "John's Tours公式公開料金ベースのフーコック島ツアー5コース比較と日本語予約リクエスト。",
    siteName: "GoVietStay",
    images: [{ url: "https://www.govietstay.com/og/phu-quoc-islands.jpg", alt: "フーコック南部のエメラルド色の海と島々" }],
  },
};

const PQ_PACKAGES = [
  {
    id: "trip-2",
    code: "TRIP 2",
    badge: "TRIP 2 · 南部フィッシング＆シュノーケリング",
    title: "南部フィッシング＆シュノーケリング（ボート）",
    image: "/taiwan/guides/pq-snorkel-boat.webp",
    alt: "透明度の高いフーコック南部の海とシュノーケリングボート",
    summary: "フーコック南部の穏やかな海域で、ローカル式の釣り体験とサンゴ礁シュノーケリング、船上ランチを楽しむ定番ボートコースです。",
    bullets: [
      "料金を抑えつつ南部の海を気軽に体験したい方に最適",
      "釣り道具・シュノーケル器材・船上ランチ・ホテル送迎（対象エリア）込み",
      "混載ツアー（英語ガイド基本）。プライベート船への変更相談も可",
    ],
  },
  {
    id: "trip-3",
    code: "TRIP 3",
    badge: "TRIP 3 · 3島ボート",
    title: "3島ボートツアー（島巡り＋シュノーケリング）",
    image: "/taiwan/guides/pq-island-aerial.webp",
    alt: "エメラルド色の入江が広がるフーコック南部の離島風景",
    summary: "南部の人気3島を巡りながら、シュノーケリングと白砂のビーチ休憩をバランスよく楽しむ王道の1日ボートコースです。",
    bullets: [
      "ケーブルカーは乗らず、海と離島のゆったりした時間を重視したい方向け",
      "3島周遊・シュノーケル器材・昼食・対象ホテル往復送迎込み",
      "お子様連れ・ご年配の方も浜辺で休みながら自分のペースで過ごせます",
    ],
  },
  {
    id: "trip-4",
    code: "TRIP 4",
    badge: "TRIP 4 · 3島＋ケーブルカー",
    title: "3島＋ホントム・ケーブルカー",
    image: "/taiwan/guides/pq-cable-car.webp",
    alt: "海の上を滑るように渡るフーコック・ホントムケーブルカー",
    summary: "南部3島のボート体験に加え、海上を渡る世界有数の長距離ケーブルカー（ホントム島）とアクアトピア周辺を組み込んだ充実コースです。",
    bullets: [
      "海からの島巡りと空からの絶景ケーブルカーを1日で両方満喫",
      "ホントム・ケーブルカー乗車券・昼食・シュノーケル器材込み",
      "移動が長めになるため、翌日はリゾートで休む日程設計がおすすめです",
    ],
  },
  {
    id: "cable-car-trip",
    code: "CABLE CAR TRIP",
    badge: "CABLE CAR TRIP · 4島＋ケーブルカー",
    title: "4島＋ホントム・ケーブルカー（人気の1日コース）",
    image: "/taiwan/guides/pq-speedboat.webp",
    alt: "フーコック南部の透き通った海を走るスピードボート",
    summary: "スピードボートで南部4島を効率よく巡り、ホントム・ケーブルカーまで組み込んだ最も内容の濃い1日アクティブコースです。",
    bullets: [
      "スピードボート移動で島間の所要時間を短縮し、滞在時間を確保",
      "4島巡り・ホントムケーブルカー・昼食・シュノーケル器材込み",
      "波の影響を受けやすい日は事前に海況を確認し、安全優先でご案内します",
    ],
  },
  {
    id: "bbq-trip",
    code: "BBQ TRIP",
    badge: "BBQ TRIP · 2島＋サンセットBBQ",
    title: "2島＋サンセットBBQ（午後〜夜）",
    image: "/taiwan/guides/pq-sunset-town.webp",
    alt: "黄金色の夕日に包まれるフーコック南部の海と街並み",
    summary: "朝はホテルでゆっくり過ごし、午後から2島のシュノーケリングと海に沈む夕日・BBQディナーを楽しむ大人・カップルにも人気のコースです。",
    bullets: [
      "早起き不要で午前中はリゾート滞在を楽しめるゆとり設計",
      "2島巡り・サンセット鑑賞・BBQディナー・対象ホテル往復送迎込み",
      "夕暮れの海を眺めながらゆったり食事を楽しみたい方におすすめです",
    ],
  },
] as const;

const PQ_FAQS = [
  {
    q: "表示料金以外に上乗せ手数料はかかりますか？",
    a: "標準混載5コースは John's Tours の公式公開料金をそのまま適用しており、追加上乗せはありません。北部・遠方ホテルの送迎追加が必要な場合のみ予約前に明示します。",
  },
  {
    q: "このページから予約リクエストを送るとすぐ決済されますか？",
    a: "いいえ、フォーム送信時点で決済は一切発生しません。GoVietStay 現地チームが空き状況・ホテル送迎・海況を確認したうえで30%デポジット等の正式案内をお送りします。",
  },
  {
    q: "船酔いが心配な場合や悪天候の日はどうなりますか？",
    a: "船酔いが心配な方は乗船前の酔い止め準備と、スピードボート移動の短いコース選びが安心です。高波・悪天候で出航不可の場合は日程変更や陸上観光への切替をご案内します。",
  },
];

export default function Page() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "GoVietStay 日本語ガイド", item: "https://www.govietstay.com/ja" },
      { "@type": "ListItem", position: 2, name: "フーコック旅行ガイド", item: "https://www.govietstay.com/ja/phu-quoc" },
      { "@type": "ListItem", position: 3, name: "フーコック島ツアー一覧・料金比較", item: "https://www.govietstay.com/ja/tours/phu-quoc" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PQ_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className={styles.page} lang="ja-JP">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className={styles.topbar}>
        <span>GoVietStay · ベトナム現地サポート</span>
        <span>フーコック島 公式公開料金カタログ</span>
      </div>

      <header className={styles.nav}>
        <a href="/ja" className={styles.brand} aria-label="GoVietStay 日本語トップへ">
          <img src="/ar-assets/logo.webp" alt="GoVietStay" width={44} height={44} decoding="async" />
          <span><b>GoVietStay</b><small>日本語トラベルガイド</small></span>
        </a>
        <nav aria-label="日本語エリアナビゲーション">
          <a href="/ja/da-nang">ダナン</a>
          <a href="/ja/hoi-an">ホイアン</a>
          <a href="/ja/hue">フエ</a>
          <a href="/ja/phu-quoc">フーコック</a>
          <a href="/ja/airport-transfer-charter">空港送迎・専用車</a>
          <a className={styles.lineNav} href={LINE_ADD} target="_blank" rel="noreferrer">LINE</a>
          <a className={styles.navCta} href={WA} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </header>

      <div className={styles.wrap}>
        <nav className={styles.crumb} aria-label="パンくずリスト">
          <ol>
            <li><a href="/ja">日本語トップ（/ja）</a></li>
            <li aria-hidden="true">/</li>
            <li><a href="/ja/phu-quoc">フーコック旅行ガイド</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">フーコック島ツアー一覧・料金比較</li>
          </ol>
        </nav>

        <section className={styles.heroCard}>
          <div className={styles.heroMedia}>
            <img
              src="/og/phu-quoc-islands.jpg"
              alt="フーコック南部のエメラルドグリーンの海と島々"
              width={1200}
              height={630}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className={styles.heroBody}>
            <p className={styles.kicker}>PHU QUOC TOURS · 公式公開料金カタログ</p>
            <h1>フーコック島ツアー一覧・料金比較（全5コース）</h1>
            <p className={styles.lead}>
              南部3島・4島ボート、ホントム・ケーブルカー、サンセットBBQを公式公開料金（大人・子ども別）で一覧比較。
              標準混載コースは下のフォームから合計・30%デポジット目安を自動計算してリクエストでき、プライベート船はLINE／WhatsAppで個別にお見積りします。
            </p>
            <div className={styles.heroActions}>
              <a className={styles.btnWa} href="#pq-booking">料金計算・予約リクエストへ</a>
              <a className={styles.btnLine} href={LINE_ADD} target="_blank" rel="noreferrer">LINEでプライベート相談</a>
            </div>
          </div>
        </section>

        <section className={styles.pqGrid} aria-label="フーコック島ツアー5コース比較">
          {PQ_PACKAGES.map((pkg) => {
            const rate = PHU_QUOC_PUBLISHED_RATES[pkg.code];
            return (
              <article className={styles.pqCard} id={pkg.id} key={pkg.id}>
                <img src={pkg.image} alt={pkg.alt} width={800} height={600} loading="lazy" decoding="async" />
                <div className={styles.pqBody}>
                  <span className={styles.badge}>{pkg.badge}</span>
                  <h3>{pkg.title}</h3>
                  <div className={styles.pqPrices}>
                    <span>大人：{rate.adult.toLocaleString("ja-JP")} VND</span>
                    <span>子ども：{rate.child.toLocaleString("ja-JP")} VND</span>
                  </div>
                  <p>{pkg.summary}</p>
                  <ul>
                    {pkg.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <div className={styles.heroActions}>
                    <a className={styles.btnWa} href="#pq-booking" data-pq-code={pkg.code}>このコースをフォームで計算・確認</a>
                    <a className={styles.btnGhost} href={LINE_ADD} target="_blank" rel="noreferrer">LINEで空き確認</a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <JapanesePhuQuocBooking initialCode="TRIP 3" />

        <section className={styles.consultBox}>
          <p className={styles.kicker} style={{ color: "#f0dbad" }}>PRIVATE BOAT &amp; CUSTOM TRIP · 個別手配</p>
          <h2>プライベートボート・ご家族貸切・ホテル送迎のみのご相談</h2>
          <p>
            ご家族やグループでの貸切スピードボート、日本語ガイド確認、フーコック空港送迎・島内専用車チャーターは、宿泊エリア（北部／中心／南部）と人数に合わせて個別にお見積りします。
          </p>
          <div className={styles.heroActions}>
            <a className={styles.btnLine} href={LINE_ADD} target="_blank" rel="noreferrer">LINEで貸切相談</a>
            <a className={styles.btnGhost} href={WA} target="_blank" rel="noreferrer">WhatsAppで相談</a>
            <a className={styles.btnGhost} href={EMAIL}>メールで相談</a>
          </div>
        </section>

        <section className={styles.faq}>
          <p className={styles.kicker}>FAQ · よくある質問</p>
          <h2>フーコック島ツアー予約前の確認事項</h2>
          <div className={styles.faqGrid}>
            {PQ_FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <nav className={styles.returnBar} aria-label="日本語トップ・エリアガイドへ戻る">
          <span>宿泊エリアと滞在日数から無理のないフーコック日程を一緒に組み立てます。</span>
          <div className={styles.returnLinks}>
            <a href="/ja/phu-quoc">← フーコック旅行ガイドへ戻る</a>
            <a href="/ja">← 日本語トップ（/ja）へ戻る</a>
            <a href="/ja/airport-transfer-charter">空港送迎・専用車を見る →</a>
          </div>
        </nav>
      </div>

      <JapaneseStickyBar lineUrl={LINE_ADD} whatsappUrl={WA} emailUrl={EMAIL} />
    </main>
  );
}
