import styles from "./JapaneseDetail.module.css";
import JapaneseStickyBar from "./JapaneseStickyBar";
import type { JapaneseProductPage } from "./japan2027Products";

const WA = "https://wa.me/84937762607";
const LINE_ADD = "https://line.me/ti/p/VWxCn8-3Tz";
const EMAIL = "mailto:govietstay@gmail.com";

export default function JapaneseDetailPage({ page }: { page: JapaneseProductPage }) {
  const canonicalUrl = `https://www.govietstay.com${page.canonicalPath}`;
  const wa = `${WA}?text=${encodeURIComponent(page.whatsappText)}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "GoVietStay 日本語ガイド", item: "https://www.govietstay.com/ja" },
      ...(page.parentHref !== "/ja"
        ? [{ "@type": "ListItem", position: 2, name: page.parentLabel, item: `https://www.govietstay.com${page.parentHref}` }]
        : []),
      {
        "@type": "ListItem",
        position: page.parentHref !== "/ja" ? 3 : 2,
        name: page.title,
        item: canonicalUrl,
      },
    ],
  };

  const entitySchema = {
    "@context": "https://schema.org",
    "@type": page.schemaType,
    name: page.title,
    description: page.seoDescription,
    url: canonicalUrl,
    inLanguage: "ja-JP",
    provider: {
      "@type": "TravelAgency",
      name: "GoVietStay",
      url: "https://www.govietstay.com/ja",
    },
    areaServed: page.areaServed,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className={styles.page} lang="ja-JP">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entitySchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className={styles.topbar}>
        <span>GoVietStay · ベトナム現地サポート</span>
        <span>ダナン · ホイアン · フエ · フーコック</span>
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
          <a className={styles.navCta} href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </header>

      <div className={styles.wrap}>
        <nav className={styles.crumb} aria-label="パンくずリスト">
          <ol>
            <li><a href="/ja">日本語トップ（/ja）</a></li>
            {page.parentHref !== "/ja" && (
              <>
                <li aria-hidden="true">/</li>
                <li><a href={page.parentHref}>{page.parentLabel}</a></li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page">{page.title}</li>
          </ol>
        </nav>

        <section className={styles.heroCard}>
          <div className={styles.heroMedia}>
            <img
              src={page.heroImage}
              alt={page.heroAlt}
              width={1200}
              height={630}
              fetchPriority="high"
              decoding="async"
            />
            {page.heroCredit && <span className={styles.heroCredit}>{page.heroCredit}</span>}
          </div>
          <div className={styles.heroBody}>
            <p className={styles.kicker}>{page.eyebrow}</p>
            <h1>{page.title}</h1>
            <p className={styles.lead}>{page.lead}</p>
            <div className={styles.priceBox}>
              <strong>{page.priceDisplay}</strong>
              <span>{page.priceNote}</span>
            </div>
            <div className={styles.heroActions}>
              <a className={styles.btnLine} href={LINE_ADD} target="_blank" rel="noreferrer">LINEで空き・料金を確認</a>
              <a className={styles.btnWa} href={wa} target="_blank" rel="noreferrer">WhatsAppで相談</a>
              <a className={styles.btnGhost} href={EMAIL}>メールで相談</a>
            </div>
          </div>
        </section>

        <section className={styles.facts} aria-label="基本情報">
          {page.facts.map((f) => (
            <div className={styles.factCard} key={f.label}>
              <small>{f.label}</small>
              <p>{f.value}</p>
            </div>
          ))}
        </section>

        <section className={styles.panel}>
          <p className={styles.kicker}>LOCAL SUPPORT FIRST · 現地目線のポイント</p>
          <h2>{page.directAnswer.title}</h2>
          <p>{page.directAnswer.body}</p>
          <ul className={styles.bulletList}>
            {page.directAnswer.points.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        </section>

        <section className={styles.panel}>
          <p className={styles.kicker}>ITINERARY · 行程の目安</p>
          <h2>{page.itineraryTitle}</h2>
          <div className={styles.timeline}>
            {page.itinerary.map((s) => (
              <div className={styles.stepRow} key={s.step}>
                <div className={styles.stepNum}>{s.step}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.twoCol} aria-label="含まれるもの・含まれないもの">
          <div className={styles.box}>
            <h2>料金に含まれるもの</h2>
            <ul>
              {page.included.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className={styles.box}>
            <h2>含まれないもの・事前確認事項</h2>
            <ul>
              {page.excluded.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className={styles.notesGrid} aria-label="実用メモ">
          {page.practicalNotes.map((n) => (
            <article className={styles.noteCard} key={n.title}>
              <span className={styles.badge}>{n.badge}</span>
              <h3>{n.title}</h3>
              <p>{n.body}</p>
              {n.source && (
                <div className={styles.source}>
                  <a href={n.source.href} target="_blank" rel="noopener noreferrer">
                    公式情報: {n.source.label} ↗
                  </a>
                  <span>{n.source.verified}</span>
                </div>
              )}
            </article>
          ))}
        </section>

        {page.anchorSection && (
          <section className={styles.consultBox} id={page.anchorSection.id}>
            <p className={styles.kicker} style={{ color: "#f0dbad" }}>{page.anchorSection.badge}</p>
            <h2>{page.anchorSection.title}</h2>
            <p>{page.anchorSection.body}</p>
            <ul>
              {page.anchorSection.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <div className={styles.heroActions}>
              <a className={styles.btnLine} href={LINE_ADD} target="_blank" rel="noreferrer">LINEで個別相談する</a>
              <a className={styles.btnGhost} href={wa} target="_blank" rel="noreferrer">WhatsAppで日程を伝える</a>
            </div>
          </section>
        )}

        <section className={styles.faq}>
          <p className={styles.kicker}>FAQ · よくある質問</p>
          <h2>出発前に確認しておきたいこと</h2>
          <div className={styles.faqGrid}>
            {page.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.related}>
          <p className={styles.kicker}>NEXT STEP · 関連する日本語ガイド</p>
          <h2>あわせて検討される体験・移動</h2>
          <div className={styles.relatedGrid}>
            {page.related.map((r) => (
              <a className={styles.relCard} href={r.href} key={r.href}>
                <img src={r.image} alt={r.alt} width={800} height={500} loading="lazy" decoding="async" />
                <div className={styles.relBody}>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                  <b>詳しく見る →</b>
                </div>
              </a>
            ))}
          </div>
        </section>

        <nav className={styles.returnBar} aria-label="日本語トップ・エリアガイドへ戻る">
          <span>まずは日程の現実性や移動ペースから一緒に整理します。</span>
          <div className={styles.returnLinks}>
            <a href="/ja">← 日本語トップ（/ja）へ戻る</a>
            {page.parentHref !== "/ja" && <a href={page.parentHref}>← {page.parentLabel}へ戻る</a>}
            {page.secondaryParent && <a href={page.secondaryParent.href}>← {page.secondaryParent.label}へ</a>}
          </div>
        </nav>
      </div>

      <JapaneseStickyBar lineUrl={LINE_ADD} whatsappUrl={wa} emailUrl={EMAIL} />
    </main>
  );
}
