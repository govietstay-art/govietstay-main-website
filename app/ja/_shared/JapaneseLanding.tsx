import styles from "./JapaneseLanding.module.css";
import JapaneseStickyBar from "./JapaneseStickyBar";
import { japan2027AddonsByPath } from "./japan2027Addons";

export type JapaneseLandingConfig = {
  canonicalPath: string;
  eyebrow: string;
  title: string;
  lead: string;
  highlights: string[];
  sections: Array<{
    kicker: string;
    title: string;
    body: string;
    bullets?: string[];
    note?: string;
  }>;
  faqs: Array<{ q: string; a: string }>;
  related: Array<{ href: string; title: string; text: string }>;
  ctaTitle: string;
  ctaText: string;
  whatsappText: string;
};

const WA = "https://wa.me/84937762607";
const LINE_ADD = "https://line.me/ti/p/VWxCn8-3Tz";
const LINE_PHONE = "+84 937 762 607";
const EMAIL = "mailto:govietstay@gmail.com";

const heroByPath: Record<string, { src: string; alt: string; credit?: string }> = {
  "/ja": {
    src: "/og/hoi-an.jpg",
    alt: "夕暮れのホイアン旧市街とトゥボン川に映るランタンの風景",
  },
  "/ja/da-nang": {
    src: "/og/da-nang-dragon-bridge.jpg",
    alt: "夜のダナン・ドラゴンブリッジとハン川沿いの街並み",
    credit: "写真: Daderot (Wikimedia Commons, CC0 1.0)",
  },
  "/ja/hoi-an": {
    src: "/taiwan/hoi-an-lantern-river.webp",
    alt: "夜のトゥボン川に浮かぶホイアンのランタン灯籠流しと小舟",
  },
  "/ja/hue": {
    src: "/og/hue.jpg",
    alt: "古都フエの王宮・午門と静かな夕暮れの歴史建築",
  },
  "/ja/phu-quoc": {
    src: "/og/phu-quoc-islands.jpg",
    alt: "フーコック島南部のエメラルドグリーンの海と島々の風景",
  },
};

const toursByPath: Record<string, Array<{ title: string; meta: string; price: string; href: string }>> = {
  "/ja": [
    { title: "バーナーヒルズ＆ゴールデンブリッジ", meta: "ダナン · 1日", price: "1,550,000 VND〜 / 大人", href: "/ja/tours/ba-na-hills" },
    { title: "ホイアン旧市街＋ココナッツ村", meta: "ホイアン · 午後〜夜", price: "1,250,000 VND〜 / 大人", href: "/ja/tours/hoi-an-coconut-forest" },
    { title: "フエ王宮・歴史ツアー", meta: "フエ · 1日", price: "1,450,000 VND〜 / 大人", href: "/ja/tours/hue-day-trip" },
    { title: "チャム島スピードボート＆シュノーケリング", meta: "ダナン / ホイアン · 海", price: "950,000 VND〜 / 大人", href: "/ja/tours/cham-island" },
    { title: "マーブルマウンテン＆ソンチャ", meta: "ダナン · 半日", price: "850,000 VND〜 / 大人", href: "/ja/tours/marble-mountains-son-tra" },
    { title: "フーコック 3島ボート", meta: "フーコック · 1日", price: "820,000 VND〜 / 大人", href: "/ja/tours/phu-quoc#trip-3" },
  ],
  "/ja/da-nang": [
    { title: "バーナーヒルズ＆ゴールデンブリッジ", meta: "1日", price: "1,550,000 VND〜 / 大人", href: "/ja/tours/ba-na-hills" },
    { title: "マーブルマウンテン＆ソンチャ", meta: "半日", price: "850,000 VND〜 / 大人", href: "/ja/tours/marble-mountains-son-tra" },
    { title: "チャム島スピードボート＆シュノーケリング", meta: "海の1日", price: "950,000 VND〜 / 大人", href: "/ja/tours/cham-island" },
    { title: "ホイアン旧市街＋ココナッツ村", meta: "午後〜夜", price: "1,250,000 VND〜 / 大人", href: "/ja/tours/hoi-an-coconut-forest" },
  ],
  "/ja/hoi-an": [
    { title: "ホイアン旧市街＋ココナッツ村", meta: "午後〜夜", price: "1,250,000 VND〜 / 大人", href: "/ja/tours/hoi-an-coconut-forest" },
    { title: "バスケットボート＋クッキングクラス", meta: "ローカル体験", price: "900,000 VND〜 / 大人", href: "/ja/tours/hoi-an-coconut-forest#cooking-consult" },
    { title: "チャム島スピードボート＆シュノーケリング", meta: "海の1日", price: "950,000 VND〜 / 大人", href: "/ja/tours/cham-island" },
    { title: "ホイアン・メモリーズショー", meta: "夜の文化体験", price: "2,400,000 VND〜 / 大人", href: "/ja/tours/hoi-an-memories" },
  ],
  "/ja/hue": [
    { title: "フエ王宮・歴史ツアー", meta: "車 · 1日", price: "1,450,000 VND〜 / 大人", href: "/ja/tours/hue-day-trip" },
    { title: "フエ王宮＋景観列車", meta: "列車＋観光", price: "1,500,000 VND〜 / 大人", href: "/ja/tours/heritage-train-da-nang-hue" },
  ],
  "/ja/phu-quoc": [
    { title: "南部フィッシング＆シュノーケリング", meta: "ボート", price: "650,000 VND〜 / 大人", href: "/ja/tours/phu-quoc#trip-2" },
    { title: "3島ボート", meta: "島巡り＋シュノーケリング", price: "820,000 VND〜 / 大人", href: "/ja/tours/phu-quoc#trip-3" },
    { title: "3島＋ホントム・ケーブルカー", meta: "島巡り＋ケーブルカー", price: "1,600,000 VND〜 / 大人", href: "/ja/tours/phu-quoc#trip-4" },
    { title: "4島＋ホントム・ケーブルカー", meta: "人気の1日コース", price: "1,700,000 VND〜 / 大人", href: "/ja/tours/phu-quoc#cable-car-trip" },
    { title: "2島＋サンセットBBQ", meta: "午後〜夜", price: "1,550,000 VND〜 / 大人", href: "/ja/tours/phu-quoc#bbq-trip" },
  ],
};

const galleryByPath: Record<string, Array<{ src: string; alt: string; caption: string }>> = {
  "/ja": [
    {
      src: "/taiwan/saigon-river-blue-hour.webp",
      alt: "夕暮れのホーチミン・サイゴン川と街並みのブルーアワー",
      caption: "南部ホーチミン・サイゴン川の夕景",
    },
    {
      src: "/taiwan/hue-imperial-city.webp",
      alt: "古都フエ王宮・午門の荘厳な佇まい",
      caption: "世界遺産・古都フエの王宮建築",
    },
    {
      src: "/taiwan/mi-quang.webp",
      alt: "中部ベトナム名物・具だくさんの本場ミークアン",
      caption: "中部ベトナムの郷土料理・ミークアン",
    },
    {
      src: "/hotels-boutique-stay.webp",
      alt: "緑豊かな庭を望む落ち着いたベトナムのブティックホテル客室",
      caption: "落ち着いた滞在空間とゆったりした旅",
    },
  ],
  "/ja/da-nang": [
    {
      src: "/og/ba-na-hills.jpg",
      alt: "青空の下に広がるバーナーヒルズ・ゴールデンブリッジ",
      caption: "バーナーヒルズ・ゴールデンブリッジ",
    },
    {
      src: "/og/da-nang.jpg",
      alt: "穏やかなエメラルド色の海が広がるダナン海岸とソンチャ半島",
      caption: "ダナンの穏やかな海とソンチャ半島",
    },
    {
      src: "/og/marble-mountains.jpg",
      alt: "五行山（マーブルマウンテン）の静謐な洞窟と仏像",
      caption: "五行山（マーブルマウンテン）の洞窟寺院",
    },
    {
      src: "/taiwan/guides/massage.webp",
      alt: "清潔で落ち着いた雰囲気のベトナム現地スパ・マッサージ空間",
      caption: "旅の疲れを癒やす落ち着いたスパ空間",
    },
  ],
  "/ja/hoi-an": [
    {
      src: "/tour/hoi-an-coconut-forest/gallery/hoi-an-ancient-house.webp",
      alt: "歴史ある木造建築が残るホイアン旧市街の伝統的な古民家",
      caption: "旧市街に佇む伝統的な古民家建築",
    },
    {
      src: "/tour/hoianmemories.jpg",
      alt: "ホイアンの歴史を光と水で表現する夜の野外公演ホイアン・メモリーズ",
      caption: "夜の文化公演・ホイアン・メモリーズ",
    },
    {
      src: "/taiwan/guides/coconut.webp",
      alt: "水椰子が生い茂るカムタイン・ココナッツ村（バイマウ）",
      caption: "カムタイン・ココナッツ村の自然体験",
    },
    {
      src: "/taiwan/cham-islands-snorkel.webp",
      alt: "ホイアン沖・チャム島の透明度の高い海と岩場",
      caption: "チャム島の澄んだ海とシュノーケリング",
    },
  ],
  "/ja/hue": [
    {
      src: "/taiwan/hue-train-coast.webp",
      alt: "緑豊かな山間の石橋を渡るダナン〜フエ間の景観列車",
      caption: "山間を抜けるダナン〜フエ景観列車",
    },
    {
      src: "/taiwan/hai-van-pass.webp",
      alt: "深い緑の尾根を縫うように走るハイヴァン峠の絶景ルート",
      caption: "ハイヴァン峠の雄大な山岳ドライブ",
    },
    {
      src: "/taiwan/guides/heritage-train.webp",
      alt: "森に囲まれた橋梁を進む中部ベトナムのヘリテージトレイン",
      caption: "車窓から景色を楽しむヘリテージトレイン",
    },
    {
      src: "/og/heritage-train.jpg",
      alt: "古都フエへと続く人気の鉄道ルートと自然の風景",
      caption: "古都フエへ続くゆったりした鉄道旅",
    },
  ],
  "/ja/phu-quoc": [
    {
      src: "/taiwan/guides/pq-cable-car.webp",
      alt: "エメラルド色の海の上を進むフーコック・ホントムケーブルカー",
      caption: "海上を渡るホントム・ケーブルカー",
    },
    {
      src: "/taiwan/guides/pq-long-beach.webp",
      alt: "ヤシの木と白い砂浜がゆるやかに続くフーコックのロングビーチ",
      caption: "穏やかな波と白砂のロングビーチ",
    },
    {
      src: "/taiwan/guides/pq-snorkel-boat.webp",
      alt: "サンゴ礁が透けて見えるフーコック南部の海とボートツアー",
      caption: "南部離島の透明な海とボート体験",
    },
    {
      src: "/taiwan/guides/pq-sunset-town.webp",
      alt: "黄金色の夕日に包まれるフーコック南部サンセットタウン",
      caption: "夕暮れのサンセットタウンと港の景色",
    },
  ],
};

export default function JapaneseLanding({ config }: { config: JapaneseLandingConfig }) {
  const url = `https://www.govietstay.com${config.canonicalPath}`;
  const hero = heroByPath[config.canonicalPath] ?? heroByPath["/ja"];
  const tours = toursByPath[config.canonicalPath] ?? toursByPath["/ja"];
  const gallery = galleryByPath[config.canonicalPath] ?? galleryByPath["/ja"];
  const addon = japan2027AddonsByPath[config.canonicalPath] ?? japan2027AddonsByPath["/ja"];
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: config.title,
    url,
    inLanguage: "ja-JP",
    isPartOf: { "@type": "WebSite", name: "GoVietStay", url: "https://www.govietstay.com" },
    about: { "@type": "TravelAgency", name: "GoVietStay", areaServed: ["Da Nang", "Hoi An", "Hue", "Phu Quoc"] },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };
  const wa = `${WA}?text=${encodeURIComponent(config.whatsappText)}`;

  return (
    <main className={styles.page} lang="ja-JP">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className={styles.topbar}>
        <span>GoVietStay · ベトナム現地サポート</span>
        <span>ダナン · ホイアン · フエ · フーコック</span>
      </div>

      <header className={styles.nav}>
        <a href="/ja" className={styles.brand} aria-label="GoVietStay 日本語">
          <img
            src="/ar-assets/logo.webp"
            alt="GoVietStay"
            width={44}
            height={44}
            decoding="async"
          />
          <span><b>GoVietStay</b><small>日本語トラベルガイド</small></span>
        </a>
        <nav aria-label="日本語エリアナビゲーション">
          <a href="/ja/da-nang" aria-current={config.canonicalPath === "/ja/da-nang" ? "page" : undefined}>ダナン</a>
          <a href="/ja/hoi-an" aria-current={config.canonicalPath === "/ja/hoi-an" ? "page" : undefined}>ホイアン</a>
          <a href="/ja/hue" aria-current={config.canonicalPath === "/ja/hue" ? "page" : undefined}>フエ</a>
          <a href="/ja/phu-quoc" aria-current={config.canonicalPath === "/ja/phu-quoc" ? "page" : undefined}>フーコック</a>
          <a href="/ja/airport-transfer-charter">空港送迎・専用車</a>
          <a className={styles.lineNav} href={LINE_ADD} target="_blank" rel="noreferrer">LINE</a>
          <a className={styles.navCta} href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          <img
            src={hero.src}
            alt={hero.alt}
            width={1200}
            height={630}
            fetchPriority="high"
            decoding="async"
          />
          <div className={styles.heroOverlay} />
          {hero.credit && <span className={styles.heroCredit}>{hero.credit}</span>}
        </div>
        <div className={styles.heroCopy}>
          <p>{config.eyebrow}</p>
          <h1>{config.title}</h1>
          <h2>{config.lead}</h2>
          <div className={styles.actions}>
            <a href="#guide">旅のポイントを見る</a>
            <a href={LINE_ADD} target="_blank" rel="noreferrer">LINEで相談</a>
            <a href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <div className={styles.chips}>
            {config.highlights.map((x) => <span key={x}>✓ {x}</span>)}
          </div>
        </div>
      </section>

      <section className={styles.privateGuide}>
        <div>
          <p>PRIVATE TOUR · JAPANESE-SPEAKING GUIDE</p>
          <h2>日本語ガイド付きプライベートツアー</h2>
          <span>ご家族、カップル、小グループ向けに、専用車と日本語ガイドを組み合わせたプライベート旅行を手配できます。ダナン、ホイアン、フエを中心に、日程・人数・訪問先に合わせて調整します。日本語ガイドは事前予約制で、日程と空き状況を確認してから確定します。</span>
        </div>
        <div className={styles.privateGuideActions}>
          <a href={LINE_ADD} target="_blank" rel="noreferrer">LINEで日本語ガイドを確認</a>
          <a href={wa} target="_blank" rel="noreferrer">WhatsAppで相談</a>
        </div>
      </section>

      <section className={styles.contactStrip} aria-label="Contact options">
        <div><b>LINE</b><span>電話番号検索: {LINE_PHONE}</span><a href={LINE_ADD} target="_blank" rel="noreferrer">LINEを開く →</a></div>
        <div><b>WhatsApp</b><span>+84 937 762 607</span><a href={wa} target="_blank" rel="noreferrer">メッセージ →</a></div>
        <div><b>Email</b><span>govietstay@gmail.com</span><a href={EMAIL}>メール →</a></div>
      </section>

      <section className={styles.quick} aria-label="エリア別ガイド">
        <a href="/ja/da-nang"><small>DA NANG</small><b>ダナン</b><span>海・街・中部観光の拠点 →</span></a>
        <a href="/ja/hoi-an"><small>HOI AN</small><b>ホイアン</b><span>旧市街・食・夜の散策 →</span></a>
        <a href="/ja/hue"><small>HUE</small><b>フエ</b><span>王宮・歴史・ハイヴァン峠 →</span></a>
        <a href="/ja/phu-quoc"><small>PHU QUOC</small><b>フーコック</b><span>海・島・リゾート滞在 →</span></a>
      </section>

      <section className={styles.content} id="guide">
        {config.sections.map((s, i) => (
          <article className={styles.section} key={s.title}>
            <div className={styles.num}>{String(i + 1).padStart(2, "0")}</div>
            <div>
              <p className={styles.kicker}>{s.kicker}</p>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
              {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {s.note && <div className={styles.note}>{s.note}</div>}
            </div>
          </article>
        ))}
      </section>

      <section className={styles.practical} aria-label={addon.title}>
        <div className={styles.practicalInner}>
          <div className={styles.practicalHead}>
            <p className={styles.practicalKicker}>{addon.kicker}</p>
            <p className={styles.practicalTitle}>{addon.title}</p>
            <p className={styles.practicalIntro}>{addon.intro}</p>
          </div>
          <div className={styles.practicalGrid}>
            {addon.cards.map((card) => (
              <div className={styles.practicalCard} key={card.title}>
                <span className={styles.practicalBadge}>{card.label}</span>
                <p className={styles.practicalCardTitle}>{card.title}</p>
                <p className={styles.practicalSummary}>{card.summary}</p>
                <ul className={styles.practicalList}>
                  {card.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {card.source && (
                  <div className={styles.practicalSource}>
                    <a href={card.source.href} target="_blank" rel="noopener noreferrer">
                      公式情報: {card.source.label} ↗
                    </a>
                    <span>{card.source.verified}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className={styles.southBridge} aria-label="南部ベトナム日本語ガイド">
            <p className={styles.southBridgeLabel}>SOUTHERN VIETNAM · ホーチミン・ロンタイン方面の日本語ガイド</p>
            <div className={styles.southBridgeGrid}>
              {addon.southLinks.map((item) => (
                <a className={styles.southCard} href={item.href} key={item.href}>
                  <small>{item.badge}</small>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                  <em>ガイドを見る →</em>
                </a>
              ))}
            </div>
          </div>
          <p className={styles.trustLine}>{addon.trustLine}</p>
        </div>
      </section>

      <section className={styles.tours}>
        <div className={styles.heading}>
          <p>TOURS &amp; PRICES</p>
          <h2>人気ツアーと参考料金</h2>
          <div className={styles.guideBadge}>日本語ガイド付きプライベートツアー対応 · 要事前確認</div>
          <span>表示料金は現在の公開「〜」料金です。子ども料金、ホテル送迎、空き状況、祝日追加料金、ガイド言語、含まれるサービスは予約前に確認します。</span>
        </div>
        <div className={styles.tourGrid}>
          {tours.map((tour) => (
            <a className={styles.tourCard} href={tour.href} key={tour.title}>
              <small>{tour.meta}</small>
              <h3>{tour.title}</h3>
              <strong>{tour.price}</strong>
              <span>詳細を見る →</span>
            </a>
          ))}
        </div>
        <div className={styles.priceActions}>
          <a href={LINE_ADD} target="_blank" rel="noreferrer">LINEで料金確認</a>
          <a href={wa} target="_blank" rel="noreferrer">WhatsAppで空き確認</a>
        </div>
      </section>

      <section className={styles.travelers}>
        <div className={styles.heading}>
          <p>HAPPY TRAVELLERS</p>
          <h2>旅先の雰囲気は、実際の写真で見るのがいちばん早い。</h2>
        </div>
        <div className={styles.photoGrid}>
          {gallery.map((item) => (
            <figure className={styles.photoCard} key={item.src}>
              <img
                src={item.src}
                alt={item.alt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.faq}>
        <div className={styles.heading}>
          <p>よくある質問</p>
          <h2>出発前に確認しておきたいこと</h2>
        </div>
        <div className={styles.faqGrid}>
          {config.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </section>

      <section className={styles.related}>
        <div className={styles.heading}><p>次に見る</p><h2>目的地をつなげて考える</h2></div>
        <div className={styles.relatedGrid}>
          {config.related.map((r) => <a href={r.href} key={r.href}><h3>{r.title}</h3><p>{r.text}</p><b>詳しく見る →</b></a>)}
        </div>
      </section>

      <section className={styles.final}>
        <div><h2>{config.ctaTitle}</h2><span>{config.ctaText}</span></div>
        <div className={styles.finalActions}>
          <a href={LINE_ADD} target="_blank" rel="noreferrer">LINEで相談</a>
          <a href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </section>

      <JapaneseStickyBar lineUrl={LINE_ADD} whatsappUrl={wa} emailUrl={EMAIL} />
    </main>
  );
}
