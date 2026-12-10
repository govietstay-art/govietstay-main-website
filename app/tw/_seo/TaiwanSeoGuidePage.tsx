import Link from "next/link";
import type { TaiwanSeoGuide } from "../../../lib/taiwanSeoGuides";
import styles from "./TaiwanSeoGuidePage.module.css";
import { TAIWAN_CONTACT } from "../../../lib/taiwan/channels";
import { guideImages } from "../../../lib/taiwan/guideImages";

const { line: LINE, lineCommunity: LINE_GROUP, whatsapp: WA, telegram: TG } = TAIWAN_CONTACT;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const BASE = "https://www.govietstay.com";

export default function TaiwanSeoGuidePage({ guide, related }: { guide: TaiwanSeoGuide; related: TaiwanSeoGuide[] }) {
  const canonical = `${BASE}/tw/${guide.slug}`;
  const imgs = guideImages(guide.slug);
  const articleSchema = {
    "@context":"https://schema.org","@type":"Article",headline:guide.h1,description:guide.description,
    image:`${BASE}${imgs.hero.src}`,
    datePublished:guide.updated > "2026-08-26" && guide.slug.startsWith("phu-quoc-") && guide.slug !== "phu-quoc-free-travel" ? guide.updated : "2026-08-26",dateModified:guide.updated,inLanguage:"zh-TW",mainEntityOfPage:canonical,
    author:{"@type":"Organization",name:"GoVietStay",url:`${BASE}/tw`},
    publisher:{"@type":"Organization",name:"GoVietStay",logo:{"@type":"ImageObject",url:`${BASE}/logo.png`}},
    about:guide.keywords
  };
  const breadcrumbSchema = {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"GoVietStay",item:`${BASE}/`},
    {"@type":"ListItem",position:2,name:"台灣旅客專區",item:`${BASE}/tw`},
    {"@type":"ListItem",position:3,name:guide.h1,item:canonical}
  ]};
  const faqSchema = {"@context":"https://schema.org","@type":"FAQPage",mainEntity:guide.faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))};
  // photo after the 2nd and 4th article sections
  const photoAfter = (i: number) => (i % 2 === 1 ? imgs.inline[(i - 1) / 2] : undefined);

  return <main className={styles.page} lang="zh-Hant-TW">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;700&display=swap" precedence="default" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(articleSchema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>

    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/tw" className={styles.brand}>
          <img src="/taiwan/logo-96.webp" alt="GoVietStay" width={40} height={40} />
          <span><b>GoVietStay</b><small><em>越安心</em><i> · TRUSTED LOCAL SUPPORT</i></small></span>
        </Link>
        <nav aria-label="台灣旅客專區">
          <Link href="/tw">台灣旅客專區</Link>
          <Link href="/tw#community">旅人社群</Link>
          <Link href="/tw#guides">旅遊攻略</Link>
          <Link href="/tw#plan">規劃行程</Link>
        </nav>
      </div>
    </header>

    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroText}>
          <p className={styles.crumbs}><Link href="/tw">台灣旅客專區</Link><span aria-hidden="true">/</span>旅遊攻略</p>
          <p className={styles.eyebrow}>{guide.eyebrow}</p>
          <h1>{guide.h1}</h1>
          <p className={styles.lead}>{guide.description}</p>
          <div className={styles.meta}><span>更新 {guide.updated}</span><span>繁體中文指南</span><span>GoVietStay 在地團隊</span></div>
        </div>
        <figure className={styles.heroFig}>
          <img src={imgs.hero.src} alt={imgs.hero.alt} width={imgs.hero.w} height={imgs.hero.h} fetchPriority="high" />
          <figcaption>{imgs.hero.alt}</figcaption>
        </figure>
      </div>
    </section>

    <section className={styles.answerWrap}>
      <div className={styles.answer}>
        <p className={styles.kicker}>30 秒先看重點</p>
        <p className={styles.answerText}>{guide.summary}</p>
        <ol className={styles.quick}>{guide.quick.map((x,i)=><li key={x}><span>{String(i+1).padStart(2,"0")}</span>{x}</li>)}</ol>
      </div>
    </section>

    <div className={styles.layout}><article>
      <div className={styles.note}><b>在地規劃提醒</b>票價、營運時間、海況與簽證規定都有可能變動；預訂或出發前請再確認最新條件。</div>
      {guide.sections.map((s,i)=>{
        const photo = photoAfter(i);
        return <div key={s.title}>
          <section className={styles.section}><h2>{s.title}</h2>{s.body.map(p=><p key={p}>{p}</p>)}</section>
          {photo ? <figure className={styles.photo}><img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" /><figcaption>{photo.alt}</figcaption></figure> : null}
        </div>;
      })}
      {guide.officialLinks?.length ? <section className={styles.official}><p className={styles.kicker}>官方來源</p><h2>會變動的規定，只看第一手資訊。</h2><div>{guide.officialLinks.map(l=><a key={l.href} href={l.href} {...ext}>{l.label} ↗</a>)}</div></section> : null}
      <section className={styles.check}><p className={styles.kicker}>儲存這份清單</p><h2>預訂前快速檢查</h2><ul>{guide.checklist.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section className={styles.section}><p className={styles.kicker}>FAQ</p><h2>台灣旅客常問</h2><div className={styles.faq}>{guide.faqs.map(f=><details key={f.q}><summary>{f.q}<span aria-hidden="true">＋</span></summary><p>{f.a}</p></details>)}</div></section>
    </article>
    <aside><div className={styles.sticky}>
      <p className={styles.kicker}>GoVietStay 越安心</p>
      <h3>先傳 4 個資訊，<br/>我們幫你看行程。</h3>
      <ul><li>旅遊日期</li><li>成人＋小孩</li><li>飯店</li><li>最想去的地方</li></ul>
      <a className={styles.lineCta} href={LINE} {...ext}>LINE 詢問在地團隊</a>
      <a className={styles.lineSoft} href={LINE_GROUP} {...ext}>加入 LINE 台灣旅人社群</a>
      <p className={styles.alt}><a href={WA} {...ext}>WhatsApp</a><a href={TG} {...ext}>Telegram</a></p>
      <Link className={styles.internal} href={guide.primaryHref}>{guide.primaryLabel} →</Link>
      <p className={styles.small}>可以用繁體中文傳訊息；實際導遊語言與產品包含內容會另外確認。</p>
    </div></aside></div>

    <section className={styles.related}><div className={styles.wrap}>
      <p className={styles.kicker}>下一個旅行決策</p><h2>繼續把行程排順</h2>
      <div className={styles.relatedGrid}>
        {related.map(r=>{ const h = guideImages(r.slug).hero; return <Link key={r.slug} href={`/tw/${r.slug}`}>
          <img src={h.src} alt={h.alt} width={h.w} height={h.h} loading="lazy" />
          <div><small>{r.eyebrow}</small><strong>{r.h1}</strong><span>繼續閱讀 →</span></div>
        </Link>; })}
      </div>
      <p className={styles.back}><Link href="/tw#guides">看全部台灣旅客攻略 →</Link></p>
    </div></section>

    <section className={styles.final}><div className={styles.wrap}>
      <p className={styles.kicker}>GoVietStay Taiwan Community</p>
      <h2>少比較一點通用套裝，<br/>多確認你的實際旅行條件。</h2>
      <div className={styles.finalActions}>
        <a className={styles.lineBtn} href={LINE_GROUP} {...ext}><span className={styles.lineMark} aria-hidden="true">LINE</span>加入台灣旅人社群</a>
        <a className={styles.ghostBtn} href={LINE} {...ext}>LINE 一對一詢問</a>
      </div>
    </div></section>

    <footer className={styles.footer}><div className={styles.wrap}>
      <p className={styles.footerBrand}>GoVietStay 越安心 · Trusted Local Support in Vietnam</p>
      <p className={styles.footerLinks}><Link href="/tw">台灣旅客專區</Link><Link href="/tw/cruise-port-shore-excursions">郵輪岸上觀光</Link><Link href="/">GoVietStay</Link><span>更新 {guide.updated}</span></p>
    </div></footer>

    <div className={styles.mobileBar}>
      <a className={styles.mobileLine} href={LINE_GROUP} {...ext}>LINE 社群</a>
      <a className={styles.mobileLine} href={LINE} {...ext}>LINE 詢問</a>
      <a href={WA} {...ext}>WhatsApp</a>
      <a href={TG} {...ext}>Telegram</a>
    </div>
  </main>;
}
