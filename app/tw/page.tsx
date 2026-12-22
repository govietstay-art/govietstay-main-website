import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { taiwanSeoGuides } from "../../lib/taiwanSeoGuides";
import { TAIWAN_CONTACT, verifiedCommunityChannels } from "../../lib/taiwan/channels";
import TaiwanInquiryForm from "./_components/TaiwanInquiryForm";
import styles from "./TaiwanHome.module.css";

const BASE = "https://www.govietstay.com";
const CANONICAL = `${BASE}/tw`;
const { line: LINE, lineCommunity: LINE_GROUP, whatsapp: WA, telegram: TG } = TAIWAN_CONTACT;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const TITLE = "GoVietStay 台灣旅客專區｜越南在地旅遊支援・私人客製化行程";
const DESCRIPTION =
  "越南在地團隊，用繁體中文協助台灣旅客規劃峴港、會安、順化、富國島與胡志明市行程。私人包車、機場接送、親子與郵輪岸上觀光，先確認行程與總價再預訂。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["越南自由行", "峴港自由行", "富國島自由行", "越南包車", "峴港包車", "越南機場接送", "越南親子旅遊", "越南私人行程", "胡志明市自由行", "美奈"],
  alternates: { canonical: CANONICAL, languages: hreflangFor(CANONICAL, { "zh-TW": CANONICAL }) },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: CANONICAL,
    siteName: "GoVietStay",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: `${BASE}/og/tw-taiwan-hub.jpg`, width: 1200, height: 630, alt: "GoVietStay 台灣旅客專區" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${BASE}/og/tw-taiwan-hub.jpg`] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

const questions = [
  { q: "峴港自由行安全嗎？", href: "/tw/danang-free-travel" },
  { q: "峴港和富國島，第一次去選哪個？", href: "/tw/phu-quoc-free-travel" },
  { q: "越南包車和一日遊差在哪？", href: "/tw/danang-private-car" },
  { q: "電子簽證最常填錯什麼？", href: "/tw/vietnam-evisa-taiwan" },
  { q: "帶長輩和小孩，一天排幾個點？", href: "/tw/danang-family-travel" },
  { q: "深夜抵達峴港，怎麼去飯店？", href: "/tw/danang-airport-transfer" },
];

const destinations = [
  { img: "/taiwan/hue-imperial-city.webp", en: "CENTRAL VIETNAM", name: "峴港・會安・順化", text: "海灘城市、古城燈籠與皇城文化，第一次來越南最容易上手的組合。", href: "/tw/danang-free-travel", cta: "看中越攻略" },
  { img: "/taiwan/phu-quoc-beach.webp", en: "PHU QUOC", name: "富國島", text: "適合放慢步調的海島假期。先選對住宿區域，再決定南北島怎麼走。", href: "/tw/phu-quoc-free-travel", cta: "看富國島攻略" },
  { img: "/taiwan/mui-ne-white-dunes.webp", en: "SOUTHERN VIETNAM", name: "胡志明市・美奈・何甘", text: "城市美食加上沙丘與海岸。從胡志明市出發，私人接送比轉車省力。", href: "#plan", cta: "詢問南越行程" },
];

const experiences = [
  { t: "會安古城的黃昏與燈籠夜", d: "下午出發、避開正午熱氣，傍晚走進古城，回程時間由你決定。", href: "/tw/hoi-an-basket-boat" },
  { t: "巴拿山與黃金佛手橋", d: "需要完整一天。私人接送可以配合你想出發的時間與長輩的步調。", href: "/tw/ba-na-hills-golden-bridge" },
  { t: "順化皇城與在地小吃", d: "從峴港出發的一日文化行程，經過海雲嶺，邊走邊吃順化味道。", href: "#plan" },
  { t: "占婆島海上一日", d: "浮潛與島上時光。是否出海以當天海況和業者安全判斷為準。", href: "/tw/cham-island-snorkeling" },
  { t: "富國島南北島私人路線", d: "海灘、纜車、夕陽，依你住的區域安排順路的動線。", href: "/tw/phu-quoc-5d4n-itinerary" },
  { t: "美奈白沙丘與漁村", d: "清晨看沙丘、早上到漁村，從胡志明市出發可安排兩天一夜。", href: "#plan" },
];

const UPDATED = "2026-12-11";

const quickAnswers = [
  { q: "台灣護照去越南需要簽證嗎？", a: "需要。一般可在越南官方 e-Visa 網站申請電子簽證，效期最長 90 天，單次入境 25 美元、多次入境 50 美元。規定可能變動，申請前請以官方網站為準。", src: { label: "越南政府新聞網", href: "https://en.baochinhphu.vn/understanding-viet-nams-e-visa-111250218154519057.htm" } },
  { q: "只去富國島，也要辦簽證嗎？", a: "富國島有 30 天免簽政策，適用直接抵達富國島，或經越南國際機場轉機前往的外國旅客。行程若包含峴港、胡志明市等其他城市，仍需要簽證。2026 年 6 月 1 日起，經富國國際機場入境的國際旅客需在出發前 3 天內到官方網站線上申報。", src: { label: "VnExpress International", href: "https://e.vnexpress.net/news/travel/places/what-to-know-about-the-30-day-visa-free-entry-for-foreign-tourists-to-asia-s-most-beautiful-island-5060271.html" } },
  { q: "在越南換錢要注意什麼？", a: "外幣兌換應在銀行或合法換匯點進行，不要在路邊或未經授權的店家換錢。出發前可先準備少量越南盾，其餘以合法管道兌換或用卡支付。", src: { label: "TVBS 食尚玩家", href: "https://supertaste.tvbs.com.tw/hot/358283" } },
  { q: "越南和台灣有時差嗎？", a: "有。越南時間（UTC+7）比台灣慢 1 小時。" },
  { q: "GoVietStay 的私人行程適合幾個人？", a: "建議 2 到 6 人的私人小團，例如情侶、家庭或朋友。人數更多也可以詢問，車型與價格會另外報價。" },
  { q: "怎麼辨別真假叫車司機？", a: "以叫車 App 裡顯示的車牌與司機資料為準；上車前就要求先付款，是常見的警訊。深夜抵達建議事先預約接送，並先確認司機姓名與車牌。" },
];

const steps = [
  { t: "傳訊息給我們", d: "用 LINE 或下方表單，告訴我們日期、人數、飯店和想去的地方。" },
  { t: "收到建議與報價", d: "我們回覆行程建議，報價寫清楚包含與不包含的項目，以及總價。" },
  { t: "你確認後才預訂", d: "確認行程、可預訂狀況與總價後才開始預訂。如需訂金，金額與付款方式會寫在確認內容裡，付款連結只由 GoVietStay 官方發出。" },
  { t: "出發前再確認", d: "出發前確認接送時間、地點、司機聯絡方式與當天注意事項。" },
  { t: "旅途中有人可以找", d: "在越南遇到行程變動或臨時問題，可以直接聯絡在地團隊。" },
];

const faqs = [
  { q: "第一次去越南，自由行方便嗎？", a: "主要觀光區可以用叫車軟體移動。建議先依住宿區域、同行成員和天數排好動線，不用每天排滿景點。需要跨區或一整天的行程，可以考慮私人包車。" },
  { q: "峴港和富國島，應該選哪裡？", a: "想看會安古城、巴拿山和中越文化，可以先研究峴港；想安排海島度假、放慢步調，可以考慮富國島。出發月份的天氣也很重要，歡迎把日期傳給我們一起看。" },
  { q: "私人行程和一般一日遊有什麼不同？", a: "一般一日遊是和其他旅客一起，時間和路線固定。私人行程只有你們這一團（建議 2 到 6 人），出發時間、停留長短和路線都可以先討論。價格依人數、車型與內容不同，會先報價再確認。" },
  { q: "可以用中文溝通嗎？", a: "可以用繁體中文在 LINE 或表單留言給我們。實際導遊或司機的語言，會依行程另外確認並寫在報價裡。" },
  { q: "會有強制購物嗎？", a: "不會。GoVietStay 的私人行程不安排強制購物點。" },
  { q: "取消和付款怎麼處理？", a: "取消規定依行程與合作業者不同，會在報價時一起用文字說明，你確認後才預訂。需要付款時，付款連結只會由 GoVietStay 官方發出。" },
  { q: "需要買旅遊保險嗎？", a: "建議出發前在台灣投保旅遊平安險與不便險，特別是安排海上活動、親子或長輩同行的旅程。" },
  { q: "免費諮詢一定要訂行程嗎？", a: "不用。先聊旅行問題和安排方向是免費的；需要我們代訂交通或導覽時，才會報價確認。" },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "zh-TW",
      dateModified: UPDATED,
      isPartOf: { "@id": `${BASE}/#website` },
      about: { "@id": `${BASE}/#organization` },
      breadcrumb: { "@id": `${CANONICAL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoVietStay", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "台灣旅客專區", item: CANONICAL },
      ],
    },
    {
      "@type": "ItemList",
      name: "GoVietStay 台灣旅客服務",
      itemListElement: ["私人包車", "機場接送", "私人家庭行程", "客製化行程規劃", "郵輪岸上觀光"].map((name, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Service", name, areaServed: "Vietnam", provider: { "@id": `${BASE}/#organization` }, availableLanguage: "zh-TW" },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL}#faq`,
      inLanguage: "zh-TW",
      mainEntity: [...quickAnswers, ...faqs].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

function LineButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <a className={`${styles.lineBtn} ${className ?? ""}`} href={LINE} {...ext}>
      <span className={styles.lineMark} aria-hidden="true">LINE</span>
      {children}
    </a>
  );
}

export default function TaiwanHome() {
  const channels = verifiedCommunityChannels();
  return (
    <main className={styles.page} lang="zh-Hant-TW">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;700&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/tw" className={styles.brand}>
            <img src="/taiwan/logo-96.webp" alt="GoVietStay" width={40} height={40} />
            <span><b>GoVietStay</b><small><em>越安心</em><i> · TRUSTED LOCAL SUPPORT</i></small></span>
          </Link>
          <nav aria-label="台灣旅客專區">
            <a href="#community">旅人社群</a>
            <a href="#destinations">目的地</a>
            <a href="#experiences">私人行程</a>
            <a href="#booking">預訂流程</a>
            <a href="#guides">旅遊攻略</a>
          </nav>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <p className={styles.heroEyebrow}>台灣旅客專區 · 繁體中文服務</p>
            <h1>越南在地旅遊支援<br /><span>私人客製化體驗</span></h1>
            <p className={styles.heroLead}>我們是住在越南的在地團隊。從峴港、會安、順化到富國島與胡志明市，用繁體中文陪你把行程排順，2 到 6 人的私人小團也能玩得自在。</p>
            <div className={styles.heroActions}>
              <a className={styles.lineBtn} href={LINE_GROUP} {...ext}><span className={styles.lineMark} aria-hidden="true">LINE</span>加入台灣旅人社群</a>
              <a className={styles.ghostBtn} href={LINE} {...ext}>LINE 一對一詢問</a>
            </div>
            <p className={styles.heroAlt}><a href="#plan">填表規劃行程</a> · <a href={WA} {...ext}>WhatsApp</a> · <a href={TG} {...ext}>Telegram</a></p>
            <ul className={styles.heroTrust}>
              <li>繁體中文溝通</li>
              <li>2–6 人私人小團</li>
              <li>無強迫購物</li>
              <li>先確認行程再付款</li>
            </ul>
          </div>
          <div className={styles.heroVisual}>
            <img className={styles.heroImg} src="/taiwan/phu-quoc-aerial-1200.webp" srcSet="/taiwan/phu-quoc-aerial-720.webp 720w, /taiwan/phu-quoc-aerial-1200.webp 1200w" sizes="(max-width: 1000px) 100vw, 640px" alt="富國島白沙灘與椰子林的空拍景色" width={1200} height={900} fetchPriority="high" />
            <figure className={styles.heroCard}>
              <img src="/taiwan/mi-quang.webp" alt="會安的廣南麵" width={841} height={630} loading="lazy" />
              <figcaption><b>在地美食</b><span>廣南麵 · 會安</span></figcaption>
            </figure>
            <p className={styles.heroTag}>峴港 · 會安 · 順化 · 富國島 · 胡志明市</p>
          </div>
        </div>
      </section>

      <section className={styles.community} id="community" aria-labelledby="community-title">
        <div className={styles.communityHero}>
          <div className={styles.communityText}>
            <p className={styles.eyebrowLight}>GoVietStay Taiwan Community</p>
            <h2 id="community-title">越南旅遊交流<br />台灣旅人的在地資訊社群</h2>
            <p className={styles.communityLead}>正在計畫越南自由行嗎？</p>
            <p>加入 GoVietStay 台灣旅人交流社群，與其他台灣旅人分享真實經驗、交流旅遊資訊、探索越南在地美食與景點。從行前準備到抵達越南，都能找到實用資訊與在地協助。</p>
            <div className={styles.lineDuo}>
              <a className={styles.lineCard} href={LINE_GROUP} {...ext}>
                <span className={styles.lineMark} aria-hidden="true">LINE</span>
                <b>加入 GoVietStay LINE 旅人社群</b>
                <small>和其他台灣旅人交流越南旅行資訊</small>
              </a>
              <a className={styles.lineCardAlt} href={LINE} {...ext}>
                <span className={styles.lineMark} aria-hidden="true">LINE</span>
                <b>LINE 聯絡 GoVietStay 在地團隊</b>
                <small>一對一詢問行程、交通與報價</small>
              </a>
            </div>
            {channels.length ? (
              <div className={styles.channels}>
                {channels.map((c) => (
                  <a key={c.key} href={c.href} {...ext}><b>{c.label}</b><span>{c.note}</span></a>
                ))}
              </div>
            ) : null}
          </div>
          <div className={styles.communityPhoto}>
            <img src="/taiwan/hue-train-coast.webp" alt="沿著中越海岸行駛的火車" width={720} height={480} loading="lazy" />
          </div>
        </div>
        <div className={styles.wrap}>
          <ul className={styles.benefits}>
            <li><b>真實經驗交流</b><span>去過的人分享路線、住宿區域和踩過的雷。</span></li>
            <li><b>行前問題有人回</b><span>簽證、換錢、網路、交通，在地團隊一起回答。</span></li>
            <li><b>在地美食與景點</b><span>不只熱門打卡點，也有在地人常去的地方。</span></li>
            <li><b>抵達後找得到人</b><span>人在越南遇到狀況，可以直接聯絡在地團隊。</span></li>
          </ul>
          <p className={styles.consent}>社群裡的旅人經驗，只有在當事人同意後才會分享到網站上。</p>
          <div className={styles.questions}>
            <p className={styles.questionsTitle}>台灣旅人最常問</p>
            <div>
              {questions.map((x) => <Link key={x.q} href={x.href}>{x.q}<span aria-hidden="true">→</span></Link>)}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="why">
        <div className={styles.wrap}>
          <div className={styles.split}>
            <div>
              <p className={styles.eyebrow}>WHO WE ARE</p>
              <h2>不是賣套裝行程，<br />是你在越南的在地朋友。</h2>
            </div>
            <div className={styles.whyText}>
              <p>GoVietStay 是越南在地的旅遊支援團隊。我們不和線上平台比誰的套裝最便宜，而是幫你把行程排得順、玩得舒服：住哪一區方便、哪天適合出海、長輩走得動多少，都先替你想好。</p>
            </div>
          </div>
          <div className={styles.whyGrid}>
            <article><b>01</b><h3>在地團隊</h3><p>我們在越南生活與工作，看得到當地的天氣、交通和臨時變化。</p></article>
            <article><b>02</b><h3>私人小團</h3><p>只有你們這一團，出發時間與停留長短可以討論，適合 2 到 6 人。</p></article>
            <article><b>03</b><h3>報價寫清楚</h3><p>包含什麼、不包含什麼、總價多少，確認後才預訂。</p></article>
            <article><b>04</b><h3>不強制購物</h3><p>私人行程不安排購物站，時間留給真正想看的地方。</p></article>
          </div>
        </div>
      </section>

      <section className={styles.sectionCream} id="destinations">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>DESTINATIONS</p>
            <h2>你想在越南過哪一種旅行？</h2>
            <p>三個區域，三種節奏。先選喜歡的風格，再決定交通和每天的路線。</p>
          </div>
          <div className={styles.destGrid}>
            {destinations.map((d) => (
              <Link key={d.name} href={d.href} className={styles.dest}>
                <img src={d.img} alt={d.name} width={1200} height={800} loading="lazy" />
                <div><small>{d.en}</small><h3>{d.name}</h3><p>{d.text}</p><b>{d.cta} →</b></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="experiences">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>PRIVATE &amp; CUSTOMIZED</p>
            <h2>私人行程，照你的步調走。</h2>
            <p>同樣的景點，換個時間、換個順序，感受就不一樣。以下是台灣旅客常請我們安排的體驗。</p>
          </div>
          <div className={styles.expGrid}>
            {experiences.map((x, i) => (
              <Link key={x.t} href={x.href} className={styles.exp}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.feature} id="family">
        <img src="/taiwan/phu-quoc-palm-sunset.webp" alt="富國島海灘夕陽與椰子樹" width={1200} height={675} loading="lazy" />
        <div className={styles.featureBody}>
          <p className={styles.eyebrow}>FAMILY TRAVEL</p>
          <h2>帶爸媽、帶小孩，<br />行程要排得剛剛好。</h2>
          <ul>
            <li>一天安排一個主要活動，中間留休息時間。</li>
            <li>車型依人數和行李件數安排；兒童座椅請先詢問。</li>
            <li>飲食需求、步行距離、午睡時間，先告訴我們。</li>
          </ul>
          <Link href="/tw/danang-family-travel">看峴港親子攻略 →</Link>
        </div>
      </section>

      <section className={styles.featureReverse} id="cruise">
        <img src="/taiwan/hue-imperial-city.webp" alt="順化皇城午門" width={1200} height={799} loading="lazy" />
        <div className={styles.featureBody}>
          <p className={styles.eyebrow}>CRUISE PASSENGERS</p>
          <h2>郵輪靠港一天，<br />安心玩、準時回船。</h2>
          <ul>
            <li>依船名、靠港時間與最晚登船時間安排路線。</li>
            <li>私人包車，不必等其他團員。</li>
            <li>回程時間預留緩衝，車程受天氣、交通與港口手續影響。</li>
          </ul>
          <Link href="/tw/cruise-port-shore-excursions">看郵輪岸上觀光 →</Link>
        </div>
      </section>

      <section className={styles.feature} id="transfer">
        <img src="/taiwan/hai-van-pass.webp" alt="中越海雲嶺山路" width={640} height={800} loading="lazy" />
        <div className={styles.featureBody}>
          <p className={styles.eyebrow}>AIRPORT &amp; PRIVATE CAR</p>
          <h2>機場接送與私人包車，<br />落地就有人等你。</h2>
          <ul>
            <li>提供航班、飯店、人數和行李件數，我們確認車型。</li>
            <li>深夜抵達也能事先安排，司機資訊出發前確認。</li>
            <li>一整天跨區跑景點、帶長輩小孩，包車比一直叫車省力。</li>
          </ul>
          <div className={styles.featureLinks}>
            <Link href="/tw/danang-airport-transfer">峴港機場接送 →</Link>
            <Link href="/tw/danang-private-car">峴港包車攻略 →</Link>
          </div>
        </div>
      </section>

      <section className={styles.section} id="quick-answers" aria-labelledby="quick-title">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>QUICK ANSWERS</p>
            <h2 id="quick-title">出發前，30 秒快速回答</h2>
            <p>資料更新：<time dateTime={UPDATED}>{UPDATED}</time>。簽證、免簽與換匯規定可能變動，出發前請再確認官方最新公告。</p>
          </div>
          <dl className={styles.quick}>
            {quickAnswers.map((x) => (
              <div key={x.q}>
                <dt>{x.q}</dt>
                <dd>{x.a}{x.src ? <> <a href={x.src.href} {...ext}>來源：{x.src.label} ↗</a></> : null}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.officialLinks}>官方網站：<a href="https://evisa.gov.vn/" {...ext}>越南 e-Visa ↗</a><a href="https://immigration.gov.vn/" {...ext}>越南移民局 ↗</a></p>
        </div>
      </section>

      <section className={styles.sectionCream} id="booking">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>HOW BOOKING WORKS</p>
            <h2>預訂流程，每一步都先講清楚。</h2>
          </div>
          <ol className={styles.steps}>
            {steps.map((s, i) => <li key={s.t}><b>{i + 1}</b><h3>{s.t}</h3><p>{s.d}</p></li>)}
          </ol>
          <div className={styles.policy}>
            <div><h3>取消規定</h3><p>依行程與合作業者不同，報價時會一起用文字說明，你確認後才預訂。</p></div>
            <div><h3>旅遊保險</h3><p>建議出發前在台灣投保旅遊平安險與不便險，特別是海上活動或長輩同行。</p></div>
            <div><h3>首次來越南</h3><p>符合活動條件的首次來越南旅客，可以詢問 eSIM 贈禮；資格與數量以確認內容為準。</p></div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="video">
        <div className={styles.wrap}>
          <div className={styles.videoGrid}>
            <div>
              <p className={styles.eyebrow}>30 秒看懂我們</p>
              <h2>先看看越南，<br />再慢慢安排你的旅程。</h2>
              <p className={styles.muted}>影片內容為旅遊宣傳素材，部分畫面屬示意；實際贈禮與行程安排以確認條件為準。</p>
            </div>
            <div className={styles.videoFrame}>
              <iframe src="https://drive.google.com/file/d/14l07Edp_sYP9C0f_XtMhs-oLi4P_xgsK/preview" title="GoVietStay 越南自由行繁體中文影片" loading="lazy" allow="autoplay; fullscreen; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionCream} id="faq">
        <div className={styles.wrapNarrow}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>FAQ</p>
            <h2>台灣旅客常見問題</h2>
          </div>
          <div className={styles.faq}>
            {faqs.map((f) => <details key={f.q}><summary>{f.q}<span aria-hidden="true">＋</span></summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className={styles.section} id="guides">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>TRAVEL GUIDES</p>
            <h2>出發前，先讀這幾篇。</h2>
            <p>在地團隊整理的繁體中文攻略：行程、交通、簽證與親子安排。</p>
          </div>
          <h3 className={styles.guideGroup}>富國島攻略</h3>
          <div className={styles.guideGrid}>
            {taiwanSeoGuides.filter((g) => g.slug.startsWith("phu-quoc")).map((g) => (
              <Link key={g.slug} href={`/tw/${g.slug}`}><small>{g.eyebrow}</small><h3>{g.h1}</h3><span>閱讀 →</span></Link>
            ))}
          </div>
          <h3 className={styles.guideGroup}>峴港・會安・中越與簽證</h3>
          <div className={styles.guideGrid}>
            {taiwanSeoGuides.filter((g) => !g.slug.startsWith("phu-quoc")).map((g) => (
              <Link key={g.slug} href={`/tw/${g.slug}`}><small>{g.eyebrow}</small><h3>{g.h1}</h3><span>閱讀 →</span></Link>
            ))}
            <Link href="/tw/cruise-port-shore-excursions"><small>郵輪岸上觀光</small><h3>越南郵輪靠港，私人包車岸上觀光</h3><span>閱讀 →</span></Link>
          </div>
        </div>
      </section>

      <section className={styles.plan} id="plan">
        <div className={styles.wrap}>
          <div className={styles.planGrid}>
            <div className={styles.planSide}>
              <p className={styles.eyebrowLight}>CONTACT</p>
              <h2>告訴我們你的旅行，<br />我們先幫你看看。</h2>
              <p>日期、人數、飯店和最想去的地方，就是最好的開始。還沒訂飯店也沒關係。</p>
              <div className={styles.qr}>
                <QRCodeSVG value={LINE} size={132} includeMargin bgColor="#ffffff" fgColor="#0f3d30" />
                <span><b>掃描 QR Code 加入 LINE</b><small>手機上可以直接點下方按鈕</small></span>
              </div>
              <LineButton>用 LINE 詢問</LineButton>
              <p className={styles.planAlt}><a href={WA} {...ext}>WhatsApp</a><a href={TG} {...ext}>Telegram</a></p>
            </div>
            <div className={styles.planForm}>
              <TaiwanInquiryForm />
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p className={styles.footerBrand}>GoVietStay 越安心 · Trusted Local Support in Vietnam</p>
          <p className={styles.footerLinks}>
            <Link href="/tw">台灣旅客專區</Link><Link href="/tw/cruise-port-shore-excursions">郵輪岸上觀光</Link><Link href="/">GoVietStay</Link>
          </p>
          <p className={styles.footerLang}>其他語言：<Link href="/cn">简体中文</Link><Link href="/">English</Link><Link href="/ja">日本語</Link><Link href="/ko">한국어</Link></p>
        </div>
      </footer>

      <div className={styles.mobileBar}>
        <a className={styles.mobileLine} href={LINE_GROUP} {...ext}>LINE 社群</a>
        <a className={styles.mobileLine} href={LINE} {...ext}>LINE 詢問</a>
        <a href={WA} {...ext}>WhatsApp</a>
        <a href={TG} {...ext}>Telegram</a>
      </div>
    </main>
  );
}
