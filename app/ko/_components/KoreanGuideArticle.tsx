import Link from "next/link";
import { KOREA_CONTACT } from "../../../lib/korea/channels";
import { KO_GUIDE_VERIFIED, koGuideMeta } from "../../../lib/korea/guideMeta";
import { SOCIAL_ICON_PATHS } from "../../../lib/socialHubIcons";
import styles from "./KoreanGuideArticle.module.css";

const { kakao: KAKAO, whatsapp: WA, telegram: TG } = KOREA_CONTACT;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const BASE = "https://www.govietstay.com";

export type KoGuide = {
  slug: string;
  h1: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  summary: string;
  quick: string[];
  sections: { title: string; body: string[] }[];
  checklist: string[];
  faqs: { q: string; a: string }[];
  primaryHref: string;
  primaryLabel: string;
  updated: string;
};

type Related = { href: string; metaKey: string; eyebrow: string; h1: string };

type Props = {
  guide: KoGuide;
  /** "danang-free-travel" or "phu-quoc/weather": path after /ko/ */
  path: string;
  related: Related[];
  cluster: "danang" | "phu-quoc";
  datePublished: string;
};

function Icon({ name, size = 18, color }: { name: "kakaotalk" | "whatsapp" | "telegram"; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={color ?? "currentColor"} focusable="false">
      <path d={SOCIAL_ICON_PATHS[name]} />
    </svg>
  );
}

export default function KoreanGuideArticle({ guide, path, related, cluster, datePublished }: Props) {
  const canonical = `${BASE}/ko/${path}`;
  const meta = koGuideMeta(path);
  const isPq = cluster === "phu-quoc";
  const parent = isPq ? { href: "/ko/phu-quoc", name: "푸꾸옥 여행 가이드" } : { href: "/ko#guides", name: "다낭 여행 가이드" };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        headline: guide.h1,
        description: guide.description,
        image: `${BASE}${meta.hero.src}`,
        datePublished,
        dateModified: guide.updated > KO_GUIDE_VERIFIED ? guide.updated : KO_GUIDE_VERIFIED,
        inLanguage: "ko-KR",
        mainEntityOfPage: canonical,
        author: { "@type": "Organization", name: "GoVietStay 다낭 현지팀", url: `${BASE}/ko` },
        publisher: { "@id": `${BASE}/#organization` },
        about: guide.keywords,
        ...(meta.sources?.length ? { citation: meta.sources.map((s) => s.href) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GoVietStay", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: "한국어 여행 지원", item: `${BASE}/ko` },
          ...(isPq ? [{ "@type": "ListItem", position: 3, name: "푸꾸옥 여행 가이드", item: `${BASE}/ko/phu-quoc` }] : []),
          { "@type": "ListItem", position: isPq ? 4 : 3, name: guide.h1, item: canonical },
        ],
      },
      { "@type": "FAQPage", mainEntity: guide.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  // a photo after the 2nd and 4th article sections
  const photoAfter = (i: number) => (i % 2 === 1 ? meta.inline[(i - 1) / 2] : undefined);

  return (
    <main className={styles.page} lang="ko">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600;700&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/ko" className={styles.brand}>
            <img src="/taiwan/logo-96.webp" alt="GoVietStay" width={40} height={40} />
            <span><b>GoVietStay</b><small>TRUSTED LOCAL SUPPORT · 다낭 현지팀</small></span>
          </Link>
          <nav aria-label="한국어 메뉴">
            <Link href="/ko">한국어 홈</Link>
            <Link href="/ko/phu-quoc">푸꾸옥</Link>
            <Link href="/ko#guides">여행 가이드</Link>
            <Link href="/ko#plan">무료 상담</Link>
          </nav>
          <a className={styles.headerKakao} href={KAKAO} {...ext}><Icon name="kakaotalk" />카카오톡</a>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <nav className={styles.crumbs} aria-label="현재 위치">
              <Link href="/ko">한국어 홈</Link><span aria-hidden="true">/</span>
              <Link href={parent.href}>{parent.name}</Link>
            </nav>
            <p className={styles.eyebrow}>{guide.eyebrow}</p>
            <h1>{guide.h1}</h1>
            <p className={styles.lead}>{guide.description}</p>
            <div className={styles.meta}>
              <span>업데이트 <time dateTime={guide.updated}>{guide.updated}</time></span>
              {meta.sources?.length ? <span>출처 확인 <time dateTime={KO_GUIDE_VERIFIED}>{KO_GUIDE_VERIFIED}</time></span> : null}
              <span>GoVietStay 다낭 현지팀 작성</span>
            </div>
          </div>
          <figure className={styles.heroFig}>
            <img src={meta.hero.src} alt={meta.hero.alt} width={meta.hero.w} height={meta.hero.h} fetchPriority="high" />
            <figcaption>{meta.hero.alt}</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.answerWrap} aria-label="핵심 답변">
        <div className={styles.answer}>
          <p className={styles.kicker}>30초 핵심 답변</p>
          <p className={styles.answerText}>{guide.summary}</p>
          <ol className={styles.quick}>{guide.quick.map((x, i) => <li key={x}><span>{String(i + 1).padStart(2, "0")}</span>{x}</li>)}</ol>
        </div>
      </section>

      <div className={styles.layout}>
        <article>
          <div className={styles.note}><b>현지팀 안내</b>가격·운영시간·해상 상태·입국 규정은 바뀔 수 있습니다. 예약하거나 출발하기 전에 최신 조건을 다시 확인하세요.</div>
          {guide.sections.map((s, i) => {
            const photo = photoAfter(i);
            return (
              <div key={s.title}>
                <section className={styles.section}><h2>{s.title}</h2>{s.body.map((p) => <p key={p}>{p}</p>)}</section>
                {photo ? <figure className={styles.photo}><img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" /><figcaption>{photo.alt}</figcaption></figure> : null}
              </div>
            );
          })}
          {meta.sources?.length ? (
            <section className={styles.official}>
              <p className={styles.kicker}>공식 정보 · 출처</p>
              <h2>바뀔 수 있는 정보는 원문에서 확인하세요</h2>
              <p>최종 확인일 <time dateTime={KO_GUIDE_VERIFIED}>{KO_GUIDE_VERIFIED}</time> · GoVietStay 다낭 현지팀</p>
              <div>{meta.sources.map((l) => <a key={l.href} href={l.href} {...ext}>{l.label} ↗</a>)}</div>
            </section>
          ) : null}
          <section className={styles.check}>
            <p className={styles.kicker}>저장해 두세요</p>
            <h2>출발 전에 확인할 체크리스트</h2>
            <ul>{guide.checklist.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
          <section className={styles.section}>
            <p className={styles.kicker}>FAQ</p>
            <h2>한국 여행객이 많이 묻는 질문</h2>
            <div className={styles.faq}>{guide.faqs.map((f) => <details key={f.q}><summary>{f.q}<span aria-hidden="true">＋</span></summary><p>{f.a}</p></details>)}</div>
          </section>
        </article>
        <aside>
          <div className={styles.sticky}>
            <p className={styles.kicker}>무료 상담</p>
            <h3>네 가지만 보내주시면<br />일정을 같이 봐드려요.</h3>
            <ul><li>여행 날짜</li><li>성인·아이 인원</li><li>호텔 또는 숙박 지역</li><li>가고 싶은 곳</li></ul>
            <a className={styles.kakaoCta} href={KAKAO} {...ext}><Icon name="kakaotalk" />카카오톡으로 문의</a>
            <a className={styles.soft} href={WA} {...ext}><Icon name="whatsapp" color="#25D366" />WhatsApp 1:1 문의</a>
            <a className={styles.soft} href={TG} {...ext}><Icon name="telegram" color="#26A5E4" />Telegram 문의</a>
            <Link className={styles.internal} href={guide.primaryHref}>{guide.primaryLabel} →</Link>
            <p className={styles.small}>한국어 메시지로 상담합니다. 여권·결제 정보는 채팅방에 올리지 마세요.</p>
          </div>
        </aside>
      </div>

      <section className={styles.related}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>다음에 읽을 가이드</p>
          <h2>같이 읽으면 일정이 더 쉬워집니다</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => {
              const h = koGuideMeta(r.metaKey).hero;
              return (
                <Link key={r.href} href={r.href}>
                  <img src={h.src} alt={h.alt} width={h.w} height={h.h} loading="lazy" />
                  <div><small>{r.eyebrow}</small><strong>{r.h1}</strong><span>계속 읽기 →</span></div>
                </Link>
              );
            })}
          </div>
          <p className={styles.back}>
            <Link href="/ko#guides">한국어 가이드 전체 보기 →</Link>
            <Link href={isPq ? "/ko" : "/ko/phu-quoc"}>{isPq ? "다낭·호이안 가이드 보기 →" : "푸꾸옥 가이드 보기 →"}</Link>
            <Link href="/ko/cham-island-tour">참섬 투어 + 한국인 혜택 →</Link>
          </p>
        </div>
      </section>

      <section className={styles.final}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>GOVIETSTAY · TRUSTED LOCAL SUPPORT</p>
          <h2>검색은 여기까지.<br />이제 내 일정에 맞는 답만 확인하세요.</h2>
          <div className={styles.finalActions}>
            <a className={styles.kakaoBtn} href={KAKAO} {...ext}><Icon name="kakaotalk" size={22} />카카오톡으로 문의하기</a>
            <a className={styles.ghostBtn} href={WA} {...ext}><Icon name="whatsapp" size={20} color="#25D366" />WhatsApp</a>
            <a className={styles.ghostBtn} href={TG} {...ext}><Icon name="telegram" size={20} color="#26A5E4" />Telegram</a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p className={styles.footerBrand}>GoVietStay · Trusted Local Support in Vietnam · 다낭 현지 여행지원팀</p>
          <p className={styles.footerLinks}>
            <Link href="/ko">한국어 홈</Link><Link href="/ko/phu-quoc">푸꾸옥 가이드</Link><Link href="/social">GoVietStay Connect</Link>
            <Link href="/booking-policy">Booking Policy</Link><Link href="/cancellation-policy">Cancellation Policy</Link><Link href="/privacy-policy">Privacy Policy</Link>
          </p>
        </div>
      </footer>

      <div className={styles.mobileBar}>
        <a className={styles.mobileKakao} href={KAKAO} {...ext}><Icon name="kakaotalk" />카카오톡</a>
        <a href={WA} {...ext}><Icon name="whatsapp" color="#25D366" />WhatsApp</a>
        <a href={TG} {...ext}><Icon name="telegram" color="#26A5E4" />Telegram</a>
      </div>
    </main>
  );
}
