import Link from "next/link";
import { KOREA_CONTACT } from "../../../lib/korea/channels";
import { KO_GUIDE_VERIFIED } from "../../../lib/korea/guideMeta";
import { SOCIAL_ICON_PATHS } from "../../../lib/socialHubIcons";
import styles from "../KoreaHome.module.css";

const BASE = "https://www.govietstay.com";
const CANONICAL = `${BASE}/ko/cham-island-tour`;
const { kakao: KAKAO, telegram: TG } = KOREA_CONTACT;
const WA = "https://wa.me/84937762607?text=" + encodeURIComponent("안녕하세요. GoVietStay 다낭 참섬 투어와 30분 마사지 혜택을 문의하고 싶어요. 날짜 / 인원 / 다낭 호텔:");
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const faqItems = [
  { q: "참섬 투어는 다낭에서 출발하나요?", a: "네. 다낭 호텔 위치와 예약 조건에 따라 픽업 가능 여부와 시간을 확인해 드립니다. 예약 전에 호텔 이름을 보내 주세요." },
  { q: "마사지 바우처는 어떻게 받나요?", a: "이 한국어 페이지로 참섬 투어 예약이 확정된 고객에게 1인 1장의 30분 마사지 바우처를 드립니다. 발 마사지 또는 바디 마사지 중 선택할 수 있고, 다낭 선짜 야시장 근처에서 이용합니다." },
  { q: "한국어로 문의해도 되나요?", a: "네. 한국어 메시지로 문의하실 수 있습니다. 현지팀이 일정·픽업·날씨·예약 정보를 안내하며, 한국인 전용 가이드가 동행한다는 뜻은 아닙니다." },
  { q: "날씨가 나쁘면 어떻게 되나요?", a: "참섬은 해상 상태와 관계 당국의 운항 승인에 따라 출항이 결정됩니다. 출항이 취소되면 날짜 변경이나 대체 일정을 안내합니다." },
  { q: "예약금과 취소 규정은요?", a: "예약 확정 시 총액의 30%를 예약금으로 받습니다. 출발 24시간 전까지는 무료 취소, 12~24시간 전은 50%, 12시간 이내나 노쇼는 100%가 부과됩니다." },
  { q: "아이와 함께 가도 되나요?", a: "가능합니다. 아이의 나이와 키를 알려주시면 요금과 스노클링 장비, 구명조끼 크기를 미리 확인해 드립니다." },
];

const steps = [
  { t: "다낭 호텔 픽업", d: "호텔 이름과 인원을 보내주시면 픽업 가능 여부와 시간을 확인합니다." },
  { t: "선착장 · 스피드보트", d: "호이안 인근 선착장에서 스피드보트로 참섬까지 이동합니다." },
  { t: "스노클링 · 섬 체험", d: "맑은 바다에서 스노클링을 즐기고 섬의 해변을 둘러봅니다." },
  { t: "섬에서 점심 · 휴식", d: "식사는 배 위가 아니라 섬에서 합니다. 휴식 후 다낭으로 돌아옵니다." },
  { t: "마사지로 마무리", d: "선짜 야시장 근처에서 30분 발 또는 바디 마사지로 피로를 풀어보세요." },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TouristTrip",
      "@id": `${CANONICAL}#trip`,
      name: "다낭 출발 참섬 스노클링 투어",
      description: "다낭에서 출발하는 참섬 스피드보트 투어. 스노클링, 섬 체험과 점심, 한국어 페이지 예약 고객 30분 마사지 바우처.",
      inLanguage: "ko-KR",
      touristType: ["한국인 여행객", "스노클링 여행객", "다낭 자유여행객"],
      image: `${BASE}/taiwan/cham-islands-snorkel.webp`,
      provider: { "@id": `${BASE}/#organization` },
      offers: { "@type": "Offer", price: 950000, priceCurrency: "VND", description: "성인 1인 기준 시작가", url: CANONICAL },
      itinerary: { "@type": "ItemList", itemListElement: steps.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.t })) },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoVietStay", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "한국어 여행 지원", item: `${BASE}/ko` },
        { "@type": "ListItem", position: 3, name: "다낭 참섬 투어", item: CANONICAL },
      ],
    },
    { "@type": "FAQPage", mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

function Icon({ name, size = 20, color }: { name: "kakaotalk" | "whatsapp" | "telegram"; size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={color ?? "currentColor"} focusable="false"><path d={SOCIAL_ICON_PATHS[name]} /></svg>;
}

export default function KoreanChamIslandLandingPage() {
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
            <a href="#benefit">마사지 혜택</a>
            <a href="#plan-steps">투어 흐름</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className={styles.headerKakao} href={KAKAO} {...ext}><Icon name="kakaotalk" size={18} />카카오톡</a>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <p className={styles.heroEyebrow}>한국 여행객 전용 혜택 · 다낭 출발</p>
            <h1><i>참섬 스노클링</i> <i>투어,</i><br /><span>30분 마사지까지</span></h1>
            <p className={styles.heroLead}>스피드보트로 참섬(꾸라오참)에 들어가 맑은 바다에서 스노클링하고, 섬에서 점심을 먹은 뒤 다낭으로 돌아옵니다. 이 페이지로 예약이 확정되면 1인 1장 30분 마사지 바우처를 드립니다.</p>
            <div className={styles.heroActions}>
              <a className={styles.kakaoBtn} href={KAKAO} {...ext}><Icon name="kakaotalk" size={22} />카카오톡으로 문의하기</a>
              <a className={styles.ghostBtn} href={WA} {...ext}>날짜·인원 보내기</a>
            </div>
            <p className={styles.heroAlt}>1:1 메시지: <a href={WA} {...ext}>WhatsApp</a> · <a href={TG} {...ext}>Telegram</a></p>
            <ul className={styles.heroTrust}>
              <li>성인 950,000 VND부터</li>
              <li>섬에서 점심</li>
              <li>예약 전 총액 안내</li>
              <li>30분 마사지 바우처</li>
            </ul>
          </div>
          <div className={styles.heroVisual}>
            <img className={styles.heroImg} src="/taiwan/cham-islands-snorkel.webp" alt="참섬 앞바다에서 스노클링하는 여행객" width={950} height={650} fetchPriority="high" />
            <figure className={styles.heroCard}>
              <img src="/social/boat-trip.webp" alt="스피드보트에 탄 GoVietStay 여행객" width={1280} height={960} loading="lazy" />
              <figcaption><b>스피드보트</b><span>참섬 이동</span></figcaption>
            </figure>
            <p className={styles.heroTag}>다낭 · 호이안 · 참섬</p>
          </div>
        </div>
      </section>

      <section className={styles.benefitStrip} id="benefit" aria-labelledby="benefit-title">
        <div className={styles.wrap}>
          <div className={styles.benefitInner}>
            <div>
              <p className={styles.eyebrow}>KOREAN TRAVELER BENEFIT</p>
              <h2 id="benefit-title">참섬 투어 예약 → 마사지 바우처 1인 1장</h2>
            </div>
            <ul>
              <li><b>30분 발 또는 바디 마사지</b><span>원하는 옵션 선택 · 선짜 야시장 근처</span></li>
              <li><b>예약 확정 고객 대상</b><span>고객 1인당 바우처 1장</span></li>
            </ul>
            <p className={styles.benefitNote}>혜택은 이 한국어 페이지를 통한 예약에 적용되며, 이용 방법은 예약 확정 후 안내합니다.</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="plan-steps">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>TOUR FLOW</p>
            <h2>참섬 투어, 하루는 이렇게 흘러갑니다</h2>
            <p>오전에 출발해 오후에 다낭으로 돌아오는 일정입니다. 정확한 시간은 호텔 위치와 당일 운항에 따라 확정됩니다.</p>
          </div>
          <ol className={styles.steps}>
            {steps.map((s, i) => <li key={s.t}><b>{i + 1}</b><h3>{s.t}</h3><p>{s.d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className={styles.sectionCream}>
        <div className={styles.wrap}>
          <div className={styles.tourGrid}>
            <article className={styles.tour}>
              <img src="/taiwan/guides/beach.webp" alt="맑은 날의 다낭 해변" width={900} height={1200} loading="lazy" />
              <div>
                <small>요금</small>
                <h3>성인 950,000 VND부터</h3>
                <p>날짜, 인원, 픽업 위치에 따라 정확한 요금을 예약 전에 글로 안내합니다. 아이는 나이와 키를 알려주세요.</p>
                <p className={styles.tourNote}>예약금 30% · 출발 24시간 전까지 무료 취소</p>
                <Link href="/cancellation-policy">취소 규정 (영문) →</Link>
              </div>
            </article>
            <article className={styles.tour}>
              <img src="/social/boat-trip.webp" alt="스피드보트로 이동하는 여행객" width={1280} height={960} loading="lazy" />
              <div>
                <small>포함 사항</small>
                <h3>스피드보트 · 스노클링 · 섬 점심</h3>
                <p>스피드보트 왕복, 스노클링 체험, 섬에서 점심, 현지 운영 지원, 그리고 한국어 페이지 예약 고객 30분 마사지 바우처.</p>
                <p className={styles.tourNote}>호텔 픽업 가능 여부는 위치에 따라 확인합니다.</p>
                <a href={WA} {...ext}>포함 사항 문의하기 →</a>
              </div>
            </article>
            <article className={styles.tour}>
              <img src="/taiwan/guides/massage.webp" alt="다낭 마사지숍의 발마사지 좌석" width={900} height={1200} loading="lazy" />
              <div>
                <small>꼭 확인하세요</small>
                <h3>바다 상태와 운항 승인</h3>
                <p>참섬은 기상과 해상 상태, 관계 당국의 운항 승인에 따라 출항이 결정됩니다. 다낭 우기(대체로 9~12월)에는 취소될 수 있습니다.</p>
                <p className={styles.tourNote}>최종 확인일 {KO_GUIDE_VERIFIED} · <a href="https://www.vietnamairlines.com/go/en/wcag/useful-information/travel-guide/best-time-to-visit-da-nang-vietnam" {...ext}>출처: Vietnam Airlines ↗</a></p>
                <Link href="/ko/cham-island-packing">참섬 준비물 가이드 →</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={styles.wrapNarrow}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>FAQ</p>
            <h2>참섬 투어 자주 묻는 질문</h2>
          </div>
          <div className={styles.faq}>
            {faqItems.map((f) => <details key={f.q}><summary>{f.q}<span aria-hidden="true">＋</span></summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className={styles.sectionCream}>
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>RELATED GUIDES</p>
            <h2>같이 보면 좋은 가이드</h2>
          </div>
          <div className={styles.guideGrid}>
            <Link href="/ko/cham-island-packing"><small>CHAM ISLAND CHECKLIST</small><h3>참섬 투어 준비물, 이것만 챙기면 당일이 훨씬 편합니다</h3><span>읽기 →</span></Link>
            <Link href="/ko/danang-free-travel"><small>DA NANG FREE TRAVEL</small><h3>다낭 자유여행, 처음부터 동선만 잘 잡으면 훨씬 편합니다</h3><span>읽기 →</span></Link>
            <Link href="/ko/danang-massage-guide"><small>DA NANG MASSAGE</small><h3>다낭 마사지, 유명한 곳보다 ‘내 일정에 맞는 곳’을 고르세요</h3><span>읽기 →</span></Link>
          </div>
        </div>
      </section>

      <section className={styles.plan}>
        <div className={styles.wrap}>
          <div className={styles.planSide}>
            <p className={styles.eyebrow}>BOOK WITH LOCAL SUPPORT</p>
            <h2>날짜 · 인원 · 다낭 호텔,<br />세 가지만 보내주세요.</h2>
            <p>예약 가능 여부와 총액을 먼저 안내하고, 확인하신 뒤에 예약합니다. 결제는 GoVietStay 공식 결제 링크로만 진행합니다.</p>
            <div className={styles.heroActions}>
              <a className={styles.kakaoBtn} href={KAKAO} {...ext}><Icon name="kakaotalk" size={22} />카카오톡으로 문의하기</a>
              <a className={styles.ghostBtn} href={WA} {...ext}><Icon name="whatsapp" color="#25D366" />&nbsp;WhatsApp</a>
              <a className={styles.ghostBtn} href={TG} {...ext}><Icon name="telegram" color="#26A5E4" />&nbsp;Telegram</a>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p className={styles.footerBrand}>GoVietStay · Trusted Local Support in Vietnam · 다낭 현지 여행지원팀</p>
          <p className={styles.footerLinks}>
            <Link href="/ko">한국어 홈</Link><Link href="/ko/phu-quoc">푸꾸옥 가이드</Link><Link href="/social">GoVietStay Connect</Link>
            <Link href="/booking-policy">Booking Policy</Link><Link href="/payment-policy">Payment Policy</Link><Link href="/cancellation-policy">Cancellation Policy</Link><Link href="/privacy-policy">Privacy Policy</Link>
          </p>
        </div>
      </footer>

      <div className={styles.mobileBar}>
        <a className={styles.mobileKakao} href={KAKAO} {...ext}><Icon name="kakaotalk" size={18} />카카오톡</a>
        <a href={WA} {...ext}><Icon name="whatsapp" size={18} color="#25D366" />WhatsApp</a>
        <a href={TG} {...ext}><Icon name="telegram" size={18} color="#26A5E4" />Telegram</a>
      </div>
    </main>
  );
}
