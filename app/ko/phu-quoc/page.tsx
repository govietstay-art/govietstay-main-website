import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import { koreanPhuQuocGuides } from "../../../lib/koreanPhuQuocGuides";
import Link from "next/link";
import styles from "../_components/KoreanGuideArticle.module.css";
import { KOREA_CONTACT } from "../../../lib/korea/channels";
import { KO_GUIDE_VERIFIED, koGuideMeta } from "../../../lib/korea/guideMeta";
import { SOCIAL_ICON_PATHS } from "../../../lib/socialHubIcons";

const canonical = "https://www.govietstay.com/ko/phu-quoc";
const image = "https://www.govietstay.com/phu-quoc/ru-cluster/hero-islands.png";

export const metadata: Metadata = {
  title: "푸꾸옥 여행 2027 | 자유여행·날씨·숙소·가족여행 가이드",
  description:
    "2027 푸꾸옥 여행을 준비하는 한국인을 위한 GoVietStay 현지 가이드. 자유여행 동선, 날씨, 숙소 위치, 가족여행, 3박4일 일정, 3섬·4섬 투어 비교를 한곳에서 확인하세요.",
  keywords: [
    "푸꾸옥 여행",
    "푸꾸옥 자유여행",
    "푸꾸옥 날씨",
    "푸꾸옥 숙소",
    "푸꾸옥 가족여행",
    "푸꾸옥 3박4일",
    "푸꾸옥 투어",
    "푸꾸옥 3섬 투어",
    "푸꾸옥 4섬 투어",
  ],
  alternates: {
    canonical,
    languages: {
      "ko-KR": canonical,
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: canonical,
    siteName: "GoVietStay",
    title: "푸꾸옥 여행 2027 | GoVietStay 한국어 가이드",
    description:
      "날씨·숙소·동선부터 가족여행과 섬 투어까지. 푸꾸옥을 처음 준비하는 한국 여행객을 위한 정보 허브.",
    images: [
      {
        url: lightPreviewImage(image),
        width: 1200,
        height: 630,
        alt: "푸꾸옥 여행 2027 GoVietStay 한국어 가이드",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "푸꾸옥 여행 2027 | GoVietStay",
    description: "푸꾸옥 자유여행·날씨·숙소·가족여행·섬 투어 한국어 가이드.",
    images: [lightPreviewImage(image)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const { kakao: KAKAO, whatsapp: WA, telegram: TG } = KOREA_CONTACT;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const quickAnswers = [
  { q: "한국인은 푸꾸옥에 비자 없이 갈 수 있나요?", a: "네. 한국 여권 소지자는 베트남 전역에 최대 45일까지 무비자로 입국할 수 있습니다(2028년 3월 14일까지 적용). 여권 유효기간은 입국일 기준 6개월 이상 남아 있어야 합니다.", src: [{ label: "Tuoi Tre News", href: "https://news.tuoitre.vn/vietnam-to-extend-visa-exemption-for-citizens-of-12-countries-until-2028-10385082.htm" }, { label: "베트남 e-Visa 공식", href: "https://evisa.gov.vn/" }] },
  { q: "푸꾸옥 공항으로 바로 입국할 때 따로 할 일이 있나요?", a: "2026년 6월 1일부터 푸꾸옥 국제공항으로 입국하는 외국인은 여권·항공편·숙소 정보를 미리 온라인으로 제출해야 합니다(출발 3일 전부터). 공식 사이트에서 직접 신청하세요.", src: [{ label: "Dan Tri International", href: "https://dtinews.dantri.com.vn/print/20260602133753615.htm" }, { label: "사전 입국 신고 공식 사이트", href: "https://prearrival.immigration.gov.vn/" }] },
  { q: "푸꾸옥은 몇 월이 가장 좋나요?", a: "대체로 10~4월이 건기로 바다 일정에 좋고, 12~2월이 가장 붐빕니다. 5~9월은 우기로 7~8월에 비가 가장 많지만, 짧고 강하게 내리는 경우가 많습니다.", src: [{ label: "Vietnam Airlines 여행 가이드", href: "https://www.vietnamairlines.com/en/useful-information/travel-guide/best-time-to-visit-phu-quoc-vietnam" }] },
  { q: "한국과 시차는 얼마나 되나요?", a: "베트남은 한국보다 2시간 느립니다. 한국 오전 10시는 푸꾸옥 오전 8시입니다." },
];

const faq = [
  {
    q: "푸꾸옥 첫 여행은 며칠이 적당한가요?",
    a: "3박4일이면 북부와 남부 핵심 일정을 볼 수 있고, 리조트 휴식까지 여유 있게 즐기려면 4박5일 이상이 편합니다.",
  },
  {
    q: "푸꾸옥은 어느 지역에 숙소를 잡는 게 좋나요?",
    a: "처음 방문해 여러 지역을 볼 계획이면 롱비치권이 무난합니다. 빈원더스·사파리 중심이면 북부, 혼똔·남부 바다 일정이 핵심이면 남부 숙소가 이동을 줄일 수 있습니다.",
  },
  {
    q: "푸꾸옥 여행은 몇 월이 좋은가요?",
    a: "바다와 야외활동을 중요하게 보는 여행자는 일반적으로 11월~4월 전후를 많이 선택합니다. 실제 해상상태와 단기 예보는 출발이 가까워졌을 때 다시 확인하세요.",
  },
  {
    q: "한국어로 투어와 일정 문의가 가능한가요?",
    a: "네. 여행 날짜, 인원, 호텔과 원하는 체험을 보내면 현재 운영 정보와 포함사항을 한국어 메시지로 확인할 수 있습니다.",
  },
];

function Icon({ name, size = 18, color }: { name: "kakaotalk" | "whatsapp" | "telegram"; size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={color ?? "currentColor"} focusable="false"><path d={SOCIAL_ICON_PATHS[name]} /></svg>;
}

export default function PhuQuocKoreanHub() {
  const hero = koGuideMeta("phu-quoc/free-travel").hero;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#webpage`,
        name: "푸꾸옥 여행 2027 한국어 가이드",
        description: "GoVietStay의 푸꾸옥 자유여행·날씨·숙소·가족여행·일정·섬 투어 한국어 가이드 모음.",
        url: canonical,
        inLanguage: "ko-KR",
        dateModified: KO_GUIDE_VERIFIED,
        isPartOf: { "@id": "https://www.govietstay.com/#website" },
        about: { "@id": "https://www.govietstay.com/#organization" },
        mainEntity: { "@type": "ItemList", itemListElement: koreanPhuQuocGuides.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.h1, url: `${canonical}/${g.slug}` })) },
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoVietStay", item: "https://www.govietstay.com/" },
        { "@type": "ListItem", position: 2, name: "한국어 여행 지원", item: "https://www.govietstay.com/ko" },
        { "@type": "ListItem", position: 3, name: "푸꾸옥 여행 가이드", item: canonical },
      ] },
      { "@type": "FAQPage", mainEntity: [...quickAnswers, ...faq].map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) },
    ],
  };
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
            <a href="#guides">푸꾸옥 가이드</a>
            <a href="#quick-answers">여행 Q&amp;A</a>
            <Link href="/ko#plan">무료 상담</Link>
          </nav>
          <a className={styles.headerKakao} href={KAKAO} {...ext}><Icon name="kakaotalk" />카카오톡</a>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <nav className={styles.crumbs} aria-label="현재 위치"><Link href="/ko">한국어 홈</Link><span aria-hidden="true">/</span>푸꾸옥 여행 가이드</nav>
            <p className={styles.eyebrow}>PHU QUOC · KOREAN TRAVEL HUB · 2027</p>
            <h1>푸꾸옥 여행 2027, 예약보다 먼저 동선부터 정리하세요</h1>
            <p className={styles.lead}>날씨·숙소 위치·북부와 남부 동선·가족여행·3박4일 일정·섬 투어까지. 처음 가는 푸꾸옥을 한국 여행객이 실제로 준비하는 순서대로 정리했습니다.</p>
            <div className={styles.meta}><span>출처 확인 <time dateTime={KO_GUIDE_VERIFIED}>{KO_GUIDE_VERIFIED}</time></span><span>GoVietStay 다낭 현지팀 작성</span><span>한국어 메시지 상담</span></div>
          </div>
          <figure className={styles.heroFig}>
            <img src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} fetchPriority="high" />
            <figcaption>{hero.alt}</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.answerWrap} aria-label="핵심 답변">
        <div className={styles.answer}>
          <p className={styles.kicker}>START HERE</p>
          <p className={styles.answerText}>처음이라면 ① 여행 날짜와 날씨 ② 숙소 지역 ③ 북부·남부 우선순위 ④ 바다 일정 순서로 정하세요. 상품을 먼저 사는 것보다 이 네 가지를 정하면 일정이 훨씬 단순해집니다.</p>
          <ol className={styles.quick}>
            <li><span>01</span>날씨와 여행 시기</li><li><span>02</span>숙소 지역 선택</li><li><span>03</span>북부·남부 동선</li><li><span>04</span>섬 투어 비교</li>
          </ol>
        </div>
      </section>

      <div className={styles.layout}>
        <article>
          <section className={styles.section}>
            <h2>푸꾸옥은 북부·중부·남부로 나누면 이해가 쉽습니다</h2>
            <p>북부는 빈원더스·사파리·그랜드월드, 중부는 즈엉동·야시장·롱비치, 남부는 혼똔·선셋타운·안터이와 섬 투어가 중심입니다. 섬이 길기 때문에 서로 먼 지역을 같은 날 반복해서 오가면 실제 여행시간보다 차 안에 있는 시간이 길어질 수 있습니다.</p>
            <p>그래서 숙소 위치와 꼭 하고 싶은 큰 일정 두 가지를 먼저 정한 뒤 나머지를 채우는 방식이 가장 실용적입니다.</p>
          </section>
          <section className={styles.official} id="quick-answers">
            <p className={styles.kicker}>QUICK ANSWERS</p>
            <h2>출발 전에 많이 묻는 질문, 30초 답변</h2>
            <p>최종 확인일 <time dateTime={KO_GUIDE_VERIFIED}>{KO_GUIDE_VERIFIED}</time> · 규정은 바뀔 수 있으니 출발 전 공식 사이트에서 다시 확인하세요.</p>
          </section>
          {quickAnswers.map((x) => (
            <section key={x.q} className={styles.section}>
              <h2>{x.q}</h2>
              <p>{x.a}</p>
              {x.src ? <p className={styles.small}>출처: {x.src.map((s) => <a key={s.href} href={s.href} {...ext} style={{ marginRight: 12, color: "var(--green2)", fontWeight: 700 }}>{s.label} ↗</a>)}</p> : null}
            </section>
          ))}
          <section className={styles.section}>
            <p className={styles.kicker}>FAQ</p>
            <h2>푸꾸옥 여행 시작 전에 많이 묻는 질문</h2>
            <div className={styles.faq}>{faq.map((f) => <details key={f.q}><summary>{f.q}<span aria-hidden="true">＋</span></summary><p>{f.a}</p></details>)}</div>
          </section>
        </article>
        <aside>
          <div className={styles.sticky}>
            <p className={styles.kicker}>무료 상담</p>
            <h3>날짜 · 인원 · 호텔<br />세 가지만 보내주세요.</h3>
            <ul><li>여행 날짜</li><li>성인·아이 인원</li><li>호텔 또는 숙박 지역</li></ul>
            <a className={styles.kakaoCta} href={KAKAO} {...ext}><Icon name="kakaotalk" />카카오톡으로 문의</a>
            <a className={styles.soft} href={WA} {...ext}><Icon name="whatsapp" color="#25D366" />WhatsApp 1:1 문의</a>
            <a className={styles.soft} href={TG} {...ext}><Icon name="telegram" color="#26A5E4" />Telegram 문의</a>
            <p className={styles.small}>한국어 메시지로 상담합니다. 여권·결제 정보는 채팅방에 올리지 마세요.</p>
          </div>
        </aside>
      </div>

      <section className={styles.related} id="guides">
        <div className={styles.wrap}>
          <p className={styles.kicker}>PHU QUOC GUIDES</p>
          <h2>내 여행에 필요한 가이드부터 고르세요</h2>
          <div className={styles.relatedGrid}>
            {koreanPhuQuocGuides.map((g) => {
              const h = koGuideMeta(`phu-quoc/${g.slug}`).hero;
              return (
                <Link key={g.slug} href={`/ko/phu-quoc/${g.slug}`}>
                  <img src={h.src} alt={h.alt} width={h.w} height={h.h} loading="lazy" />
                  <div><small>{g.eyebrow}</small><strong>{g.h1}</strong><span>가이드 보기 →</span></div>
                </Link>
              );
            })}
          </div>
          <p className={styles.back}><Link href="/ko">다낭·호이안 가이드 보기 →</Link><Link href="/ko/cham-island-tour">참섬 투어 + 한국인 혜택 →</Link></p>
        </div>
      </section>

      <section className={styles.final}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>GOVIETSTAY · TRUSTED LOCAL SUPPORT</p>
          <h2>푸꾸옥을 많이 보는 것보다<br />내 여행에 맞게 보는 것이 중요합니다.</h2>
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
            <Link href="/ko">한국어 홈</Link><Link href="/social">GoVietStay Connect</Link>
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
