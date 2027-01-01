import { hreflangFor } from "../../lib/seo/hreflangClusters";
import KoreanSerifFont from "./_components/KoreanSerifFont";
import type { Metadata } from "next";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { koreanSeoGuides } from "../../lib/koreanSeoGuides";
import { koreanPhuQuocGuides } from "../../lib/koreanPhuQuocGuides";
import { KOREA_COMMUNITY, KOREA_CONTACT, koTelegram } from "../../lib/korea/channels";
import { SOCIAL_ICON_PATHS } from "../../lib/socialHubIcons";
import KoreanInquiryForm from "./_components/KoreanInquiryForm";
import styles from "./KoreaHome.module.css";

const BASE = "https://www.govietstay.com";
const CANONICAL = `${BASE}/ko`;
const { kakao: KAKAO, whatsapp: WA } = KOREA_CONTACT;
const TG = koTelegram("home");
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const UPDATED = "2026-12-11";

const TITLE = "다낭·푸꾸옥 자유여행 현지투어 | 한국어 상담 GoVietStay";
const DESCRIPTION =
  "다낭에 있는 GoVietStay 현지팀이 한국어 메시지로 참섬·바나힐·호이안·후에 투어, 공항픽업, 푸꾸옥 일정을 도와드립니다. 일정과 총액을 먼저 확인한 뒤 예약하세요.";
const OG_IMAGE = `${BASE}/og/tour-cham-island-guest-on-island.jpg`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["다낭 자유여행", "다낭 현지투어", "다낭 투어", "푸꾸옥 자유여행", "참섬 투어", "바나힐 투어", "호이안 투어", "다낭 공항픽업", "다낭 가족여행", "베트남 무비자", "다낭 한국어 상담"],
  alternates: { canonical: CANONICAL, languages: hreflangFor(CANONICAL, { "ko-KR": CANONICAL }) },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: CANONICAL,
    siteName: "GoVietStay",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "GoVietStay 다낭 참섬 투어에 참여한 실제 여행객" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

/** Prices match the tour pages in every other language on the site (checked 2026-12-11). */
const tours = [
  { img: "/taiwan/cham-islands-snorkel.webp", w: 950, h: 650, alt: "참섬 앞바다에서 스노클링하는 여행객", tag: "바다가 좋다면", name: "참섬 · 꾸라오참 스노클링", text: "스피드보트로 참섬에 들어가 스노클링과 섬 점심까지 하루에 즐기는 다낭 대표 해양 일정.", price: "950,000 VND부터", priceValue: 950000, note: "해상 상태와 운항 승인에 따라 출항 여부가 결정됩니다.", href: "/ko/cham-island-tour", cta: "참섬 투어 자세히 보기" },
  { img: "/ko/hub/golden-bridge-hands.webp", w: 900, h: 1200, alt: "바나힐 골든브릿지의 거대한 손 앞에 선 여행객", tag: "첫 다낭이라면", name: "바나힐 · 골든브릿지", text: "케이블카, 골든브릿지, 프랑스마을까지 하루 코스. 부모님·아이와 함께라면 출발 시간을 맞춰 단독 차량도 가능합니다.", price: "1,550,000 VND부터", priceValue: 1550000, note: "입장권·뷔페 포함 여부는 패키지별로 예약 전에 안내합니다.", href: "/ko/ba-na-hills-golden-bridge", cta: "바나힐 가이드 보기" },
  { img: "/ko/hub/hoi-an-coconut-boat.webp", w: 900, h: 1200, alt: "호이안 코코넛숲에서 바구니배를 탄 여행객", tag: "저녁 감성이라면", name: "호이안 · 코코넛숲 · 바구니배", text: "오후에 바구니배, 저녁에는 등불이 켜진 호이안 올드타운까지. 더위를 피하는 오후 출발 일정입니다.", price: "1,250,000 VND부터", priceValue: 1250000, note: "픽업·귀환 시간은 호텔 위치와 교통에 따라 확정됩니다.", href: "/ko/hoi-an-basket-boat", cta: "호이안 가이드 보기" },
  { img: "/taiwan/hue-imperial-city.webp", w: 1200, h: 799, alt: "후에 왕궁의 정문 오문", tag: "부모님과 함께라면", name: "후에 왕궁 · 역사투어", text: "응우옌 왕조의 왕궁과 유적을 하루에 둘러보는 문화 일정. 하이반 고개를 지나는 길도 볼거리입니다.", price: "1,450,000 VND부터", priceValue: 1450000, note: "방문지·식사·가이드 구성은 예약 전에 확인합니다.", href: "#plan", cta: "후에 일정 상담하기" },
  { img: "/social/airport-welcome.webp", w: 1280, h: 761, alt: "다낭 공항에서 GoVietStay가 맞이한 여행객 단체", tag: "도착 첫날", name: "다낭 공항픽업 · 단독차량", text: "항공편, 인원, 짐 개수, 호텔만 알려주세요. 늦은 밤 도착도 미리 차량을 준비합니다.", price: "구간·차량별 안내", priceValue: null, note: "예약 전에 구간별 요금을 먼저 안내합니다.", href: "/ko/danang-airport-pickup", cta: "공항픽업 가이드 보기" },
  { img: "/taiwan/guides/pq-island-aerial.webp", w: 1200, h: 896, alt: "푸꾸옥 남부 섬들의 항공 사진", tag: "섬 휴양이라면", name: "푸꾸옥 일정 · 3섬/4섬 투어", text: "숙소 지역에 맞춰 북부·남부 동선을 짜고, 3섬·4섬 투어와 케이블카 일정을 함께 정리합니다.", price: "일정별 견적", priceValue: null, note: "섬 투어는 날씨와 해상 상태에 따라 변경될 수 있습니다.", href: "/ko/phu-quoc", cta: "푸꾸옥 가이드 보기" },
];

type Source = { label: string; href: string };
const quickAnswers: { q: string; a: string; src?: Source[]; href?: string }[] = [
  {
    q: "베트남 여행에 비자가 필요한가요?",
    a: "한국 여권 소지자는 최대 45일까지 무비자로 입국할 수 있습니다(베트남 정부 결의 제44호, 2025년 3월 15일부터 2028년 3월 14일까지 적용). 45일보다 오래 머문다면 출발 전에 e-Visa(최대 90일)를 받으세요. 여권 유효기간은 입국일 기준 6개월 이상 남아 있어야 합니다. 규정은 바뀔 수 있으니 출발 전 공식 사이트를 확인하세요.",
    src: [{ label: "Tuoi Tre News", href: "https://news.tuoitre.vn/vietnam-to-extend-visa-exemption-for-citizens-of-12-countries-until-2028-10385082.htm" }, { label: "베트남 e-Visa 공식", href: "https://evisa.gov.vn/" }],
    href: "/ko/vietnam-entry-visa",
  },
  {
    q: "푸꾸옥으로 바로 들어가면 따로 준비할 게 있나요?",
    a: "2026년 6월 1일부터 푸꾸옥 국제공항으로 입국하는 외국인 여행객은 여권·항공편·숙소 정보를 미리 온라인으로 제출해야 합니다(출발 3일 전부터). 다낭 등 다른 국제공항에서도 사전 신고가 권장됩니다.",
    src: [{ label: "Dan Tri International", href: "https://dtinews.dantri.com.vn/print/20260602133753615.htm" }, { label: "주베트남 싱가포르대사관", href: "https://hanoi.mfa.gov.sg/mission-updates/pre-arrival-declaration-for-foreign-travellers-entering-vietnam/" }, { label: "사전 신고 공식 사이트", href: "https://prearrival.immigration.gov.vn/" }],
  },
  {
    q: "다낭 여행은 몇 월이 가장 좋나요?",
    a: "다낭은 대체로 1~8월이 건기, 9~12월이 우기입니다. 맑은 바다와 참섬 일정은 5~8월이 가장 안정적이고, 덜 덥고 붐비지 않는 시기를 원하면 2~5월이 무난합니다. 우기에는 비가 잦고 해상 투어가 취소될 수 있습니다.",
    src: [{ label: "Vietnam Airlines 여행 가이드", href: "https://www.vietnamairlines.com/go/en/wcag/useful-information/travel-guide/best-time-to-visit-da-nang-vietnam" }],
    href: "/ko/danang-weather-by-month",
  },
  {
    q: "다낭에서 호이안까지 어떻게 가나요?",
    a: "다낭 시내에서 호이안 올드타운까지는 차로 약 40~50분입니다. 그랩 같은 차량 호출 앱이나 단독 차량을 많이 이용하고, 오후에 출발해 야경까지 보고 돌아오는 일정이 가장 효율적입니다.",
    href: "/ko/danang-to-hoi-an",
  },
  {
    q: "한국과 시차는 얼마나 되나요?",
    a: "베트남(UTC+7)은 한국(UTC+9)보다 2시간 느립니다. 한국 오전 10시는 베트남 오전 8시입니다.",
  },
  {
    q: "베트남에서 무료 eSIM을 받을 수 있나요?",
    a: "베트남을 처음 방문하는 여행객 중 조건에 맞는 분께 eSIM을 무료로 드리는 혜택이 있습니다. 제공 가능 여부와 데이터 용량은 상담 시 먼저 확인해 드립니다. 유료 eSIM은 출국 전에 온라인으로 구매할 수 있습니다.",
    href: "/ko/vietnam-esim",
  },
];

const steps = [
  { t: "메시지로 문의", d: "카카오톡, WhatsApp, Telegram 또는 아래 신청서로 날짜·인원·호텔을 알려주세요." },
  { t: "일정과 견적 받기", d: "추천 동선과 함께 포함·불포함 항목, 총액을 글로 정리해 드립니다." },
  { t: "확인 후 예약", d: "예약이 확정되면 보통 총액의 30%를 예약금으로 받고, 결제는 GoVietStay 공식 결제 링크로만 진행합니다." },
  { t: "출발 전 재확인", d: "픽업 시간·장소, 기사 연락처, 당일 준비물을 출발 전에 다시 안내합니다." },
  { t: "여행 중 현지 지원", d: "일정 변경이나 급한 문제가 생기면 현지팀에 바로 연락하실 수 있습니다." },
];

const faqs = [
  { q: "한국어로 문의해도 되나요?", a: "네. 카카오톡이나 신청서에 한국어로 남겨주시면 일정, 픽업, 준비물과 예약 정보를 한국어 메시지로 안내합니다. 현장 가이드나 기사의 사용 언어는 일정별로 미리 확인해 드립니다." },
  { q: "처음 다낭에 가는데 어떤 투어를 많이 고르나요?", a: "처음이라면 바나힐·골든브릿지, 호이안·코코넛숲, 참섬 스노클링을 가장 많이 비교합니다. 여행 날짜와 동행(아이, 부모님)에 맞춰 무리 없는 조합을 추천해 드립니다." },
  { q: "30분 마사지와 한강 크루즈 혜택은 어떻게 받나요?", a: "프로모션 대상 예약이 확정되면 이용 방법을 안내합니다. 바나힐 투어는 한강 크루즈 티켓 증정에서 제외되며, 혜택 조건은 예약 시점의 운영 상황에 따라 최종 확인됩니다." },
  { q: "참섬은 날씨가 나쁘면 어떻게 되나요?", a: "참섬은 해상 상태와 관계 당국의 운항 승인에 따라 출항이 결정됩니다. 출항이 취소되면 날짜 변경이나 대체 일정을 안내합니다." },
  { q: "예약금과 취소 규정은 어떻게 되나요?", a: "일반 투어는 총액의 30%가 예약금입니다. 당일 투어는 출발 24시간 전까지 무료 취소, 12~24시간 전은 50%, 12시간 이내나 노쇼는 100%가 부과됩니다. 호텔·항공·크루즈는 각 공급사 규정을 따르며 예약 전에 안내합니다." },
  { q: "카드나 PayPal로 결제할 수 있나요?", a: "가능한 예약이라면 PayPal·카드 결제를 열어드립니다. 이때 최대 4.4%의 수수료가 붙을 수 있으며, 결제 페이지에서 금액을 먼저 보여드립니다. 계좌이체(VietQR, Wise, Revolut)는 GoVietStay 수수료가 없습니다." },
  { q: "카카오톡 채팅방에 개인정보를 올려도 되나요?", a: "여권 번호, 결제 정보 같은 개인정보는 채팅방에 올리지 마세요. 예약 세부 내용은 WhatsApp·Telegram 1:1 메시지나 상담 신청서로 받습니다." },
  { q: "상담만 받아도 되나요?", a: "네. 여행 질문과 일정 상담은 무료입니다. 차량이나 투어 예약이 필요할 때만 견적을 드리고, 확인하신 뒤에 예약합니다." },
];

const gallery = [
  { img: "/ko/hub/korea-guests-sup-720.webp", w: 720, h: 960, alt: "만타이 해변에서 SUP 패들보드를 든 한국 여행객", cap: "만타이 해변 · 일출 SUP" },
  { img: "/ko/hub/hoi-an-coconut-boat.webp", w: 900, h: 1200, alt: "호이안 코코넛숲 바구니배 위의 여행객", cap: "호이안 코코넛숲 · 바구니배" },
  { img: "/ko/hub/golden-bridge-hands.webp", w: 900, h: 1200, alt: "바나힐 골든브릿지의 손 조형물 앞 여행객", cap: "바나힐 · 골든브릿지" },
  { img: "/ko/hub/hoi-an-yellow-alley.webp", w: 960, h: 1200, alt: "호이안 노란 골목에서 사진을 찍는 여행객", cap: "호이안 올드타운 · 노란 골목" },
  { img: "/ko/hub/da-nang-street.webp", w: 1170, h: 1170, alt: "다낭 거리에서 셀카를 찍는 여행객", cap: "다낭 시내 · 거리 산책" },
  { img: "/ko/hub/vietnamese-food.webp", w: 1170, h: 1170, alt: "쌀국수와 반쎄오 등 베트남 현지 음식", cap: "현지 음식 · 쌀국수와 반쎄오" },
];

const breadcrumb = { "@id": `${CANONICAL}#breadcrumb` };
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${CANONICAL}#webpage`, url: CANONICAL, name: TITLE, description: DESCRIPTION, inLanguage: "ko-KR", dateModified: UPDATED, isPartOf: { "@id": `${BASE}/#website` }, about: { "@id": `${BASE}/#organization` }, breadcrumb },
    { "@type": "BreadcrumbList", ...breadcrumb, itemListElement: [{ "@type": "ListItem", position: 1, name: "GoVietStay", item: `${BASE}/` }, { "@type": "ListItem", position: 2, name: "한국어 여행 지원", item: CANONICAL }] },
    {
      "@type": "ItemList",
      name: "GoVietStay 한국 여행객 서비스",
      itemListElement: tours.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: t.name,
          description: t.text,
          areaServed: t.href.includes("phu-quoc") ? "Phu Quoc" : "Da Nang",
          provider: { "@id": `${BASE}/#organization` },
          availableLanguage: "ko",
          ...(t.priceValue ? { offers: { "@type": "Offer", price: t.priceValue, priceCurrency: "VND", description: "1인 기준 시작가" } } : {}),
        },
      })),
    },
    { "@type": "FAQPage", "@id": `${CANONICAL}#faq`, inLanguage: "ko-KR", mainEntity: [...quickAnswers, ...faqs].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

function Icon({ name, size = 20, color }: { name: "kakaotalk" | "whatsapp" | "telegram" | "naver" | "instagram" | "threads"; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={color ?? "currentColor"} focusable="false">
      <path d={SOCIAL_ICON_PATHS[name]} />
    </svg>
  );
}

export default function KoreanHome() {
  const pqGuides = koreanPhuQuocGuides;
  return (
    <main className={styles.page} lang="ko">
      <KoreanSerifFont />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/ko" className={styles.brand}>
            <img src="/taiwan/logo-96.webp" alt="GoVietStay" width={40} height={40} />
            <span><b>GoVietStay</b><small>TRUSTED LOCAL SUPPORT · 다낭 현지팀</small></span>
          </Link>
          <nav aria-label="한국어 메뉴">
            <a href="#tours">인기 투어</a>
            <a href="#quick-answers">여행 Q&amp;A</a>
            <a href="#booking">예약 방법</a>
            <a href="#guides">여행 가이드</a>
            <a href="#plan">무료 상담</a>
          </nav>
          <a className={styles.headerKakao} href={KAKAO} {...ext}><Icon name="kakaotalk" size={18} />카카오톡</a>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <p className={styles.heroEyebrow}>한국 여행자 전용 · 한국어 메시지 상담</p>
            <h1><i>다낭·푸꾸옥</i> <i>자유여행,</i><br /><span>현지에서 믿고 묻는 곳</span></h1>
            <p className={styles.heroLead}>GoVietStay는 베트남 다낭에 있는 현지 여행지원팀입니다. 날짜·인원·호텔만 알려주시면 참섬·바나힐·호이안·후에부터 푸꾸옥까지 동선과 총액을 먼저 정리해 드리고, 확인하신 뒤에 예약합니다.</p>
            <div className={styles.heroActions}>
              <a className={styles.kakaoBtn} href={KAKAO} {...ext}><Icon name="kakaotalk" size={22} />카카오톡으로 문의하기</a>
              <a className={styles.ghostBtn} href="#plan">무료 상담 신청서</a>
            </div>
            <p className={styles.heroAlt}>1:1 메시지: <a href={WA} {...ext}>WhatsApp</a> · <a href={TG} {...ext}>Telegram</a></p>
            <ul className={styles.heroTrust}>
              <li>한국어 메시지 상담</li>
              <li>예약 전 총액 안내</li>
              <li>여행 중 현지 지원</li>
              <li>상담은 무료</li>
            </ul>
          </div>
          <div className={styles.heroVisual}>
            <img className={styles.heroImg} src="/ko/hub/hoi-an-japanese-bridge-group.webp" srcSet="/ko/hub/hoi-an-japanese-bridge-group-720.webp 720w, /ko/hub/hoi-an-japanese-bridge-group.webp 1053w" sizes="(max-width: 1000px) 100vw, 560px" alt="호이안 내원교(일본교) 앞에서 GoVietStay와 함께한 여행객 단체" width={1053} height={592} fetchPriority="high" />
            <figure className={styles.heroCard}>
              <img src="/ko/hub/hoi-an-lanterns.webp" alt="호이안 등불 가게 앞의 여행객" width={960} height={1200} loading="lazy" />
              <figcaption><b>호이안 등불 거리</b><span>올드타운</span></figcaption>
            </figure>
            <p className={styles.heroTag}>다낭 · 호이안 · 후에 · 푸꾸옥</p>
          </div>
        </div>
      </section>

      <section className={styles.benefitStrip} id="benefits" aria-labelledby="benefit-title">
        <div className={styles.wrap}>
          <div className={styles.benefitInner}>
            <div>
              <p className={styles.eyebrow}>KOREAN TRAVELER BENEFITS</p>
              <h2 id="benefit-title">한국 여행객 예약 혜택</h2>
            </div>
            <ul>
              <li><b>30분 마사지</b><span>프로모션 적용 예약 고객 대상</span></li>
              <li><b>다낭 한강 크루즈 티켓</b><span>대상 투어 예약 시 1인 1매</span></li>
            </ul>
            <p className={styles.benefitNote}>바나힐 투어는 한강 크루즈 증정 제외. 혜택 적용 여부는 예약 조건과 운영 상황에 따라 예약 전에 최종 안내합니다.</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="tours">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>POPULAR EXPERIENCES</p>
            <h2>한국 여행객이 많이 찾는 일정</h2>
            <p>가격만 나열하기보다 누구에게 맞는 일정인지 먼저 보여드립니다. 표시 가격은 1인 기준 시작가이며, 최종 금액과 픽업은 예약 전에 확인합니다. 표시 가격은 일반 날짜 기준이며, 설(뗏)·공휴일에는 요금이 오르거나 별도로 책정됩니다.</p>
          </div>
          <div className={styles.tourGrid}>
            {tours.map((t) => (
              <article key={t.name} className={styles.tour}>
                <img src={t.img} alt={t.alt} width={t.w} height={t.h} loading="lazy" />
                <div>
                  <small>{t.tag}</small>
                  <h3>{t.name}</h3>
                  <p>{t.text}</p>
                  <p className={styles.price}>{t.price}</p>
                  <p className={styles.tourNote}>{t.note}</p>
                  <Link href={t.href}>{t.cta} →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionCream} id="destinations">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>DESTINATIONS</p>
            <h2>어떤 베트남 여행을 원하세요?</h2>
            <p>도시와 문화를 함께 보고 싶다면 다낭, 바다에서 천천히 쉬고 싶다면 푸꾸옥. 여행 스타일을 먼저 정하면 숙소와 동선이 쉬워집니다.</p>
          </div>
          <div className={styles.destGrid}>
            <Link href="/ko/danang-free-travel" className={styles.dest}>
              <img src="/taiwan/hoi-an-lantern-river.webp" alt="호이안 투본강의 등불 보트" width={1068} height={736} loading="lazy" />
              <div><small>DA NANG · HOI AN · HUE</small><h3>다낭 · 호이안 · 후에</h3><p>해변 도시, 등불이 켜지는 올드타운, 왕조의 역사까지. 처음 가는 베트남으로 가장 무난한 조합입니다.</p><b>다낭 자유여행 가이드 →</b></div>
            </Link>
            <Link href="/ko/phu-quoc" className={styles.dest}>
              <img src="/taiwan/phu-quoc-beach.webp" alt="푸꾸옥의 하얀 모래 해변" width={1200} height={675} loading="lazy" />
              <div><small>PHU QUOC</small><h3>푸꾸옥</h3><p>천천히 쉬는 섬 휴양. 북부·남부 중 숙소 지역을 먼저 고르고, 섬 투어와 케이블카 동선을 맞추세요.</p><b>푸꾸옥 여행 가이드 →</b></div>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} id="quick-answers" aria-labelledby="quick-title">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>QUICK ANSWERS</p>
            <h2 id="quick-title">출발 전에 많이 묻는 질문, 30초 답변</h2>
            <p>최종 확인일: <time dateTime={UPDATED}>2026년 12월 11일</time> · GoVietStay 다낭 현지팀. 비자·입국 규정은 바뀔 수 있으니 출발 전 공식 사이트에서 다시 확인하세요.</p>
          </div>
          <dl className={styles.quick}>
            {quickAnswers.map((x) => (
              <div key={x.q}>
                <dt>{x.q}</dt>
                <dd>
                  {x.a}
                  {x.src ? <span className={styles.sources}>출처: {x.src.map((s) => <a key={s.href} href={s.href} {...ext}>{s.label} ↗</a>)}</span> : null}
                  {x.href ? <span className={styles.sources}><Link href={x.href}>자세히 보기 →</Link></span> : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.trust} id="about">
        <div className={styles.wrap}>
          <div className={styles.trustGrid}>
            <figure className={styles.founder}>
              <img src="/social/founder.webp" alt="GoVietStay 창립자 David Tran" width={520} height={960} loading="lazy" />
              <figcaption><b>David Tran</b><span>GoVietStay 창립자 · 호텔·관광업 15년 이상</span></figcaption>
            </figure>
            <div>
              <p className={styles.eyebrow}>WHO WE ARE</p>
              <h2>패키지를 파는 회사가 아니라,<br />베트남에 있는 현지 친구입니다.</h2>
              <p>GoVietStay는 2024년 다낭에서 시작한 현지 여행지원팀입니다. 창립자 David Tran은 MGM Grand, Nikko, InterContinental 등 호텔·관광업에서 15년 넘게 일했습니다. 가장 싼 상품을 경쟁하기보다, 어느 지역에 묵어야 편한지, 언제 바다에 나가야 하는지, 부모님이 얼마나 걸을 수 있는지를 먼저 생각합니다.</p>
              <ul className={styles.whyList}>
                <li><b>현지에 있는 팀</b><span>날씨, 교통, 당일 변수를 현장에서 바로 확인합니다.</span></li>
                <li><b>글로 남기는 견적</b><span>포함·불포함 항목과 총액을 확인하신 뒤에 예약합니다.</span></li>
                <li><b>공식 결제 링크만</b><span>결제는 GoVietStay가 직접 보낸 링크로만 진행합니다.</span></li>
                <li><b>여행 중에도 연락</b><span>도착 후 문제가 생기면 현지팀에 바로 메시지하세요.</span></li>
              </ul>
              <Link className={styles.textLink} href="/social">GoVietStay 공식 채널과 신뢰 정보 보기 (GoVietStay Connect) →</Link>
            </div>
          </div>
          <div className={styles.gallery}>
            {gallery.map((g) => (
              <figure key={g.img}>
                <img src={g.img} alt={g.alt} width={g.w} height={g.h} loading="lazy" />
                <figcaption>{g.cap}</figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.consent}>사진은 GoVietStay와 함께 여행한 실제 여행객과 현지팀의 모습입니다.</p>
        </div>
      </section>

      <section className={styles.sectionCream} id="booking">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>HOW BOOKING WORKS</p>
            <h2>예약은 이렇게 진행됩니다</h2>
            <p>모든 단계에서 무엇을 결제하는지 먼저 말씀드립니다.</p>
          </div>
          <ol className={styles.steps}>
            {steps.map((s, i) => <li key={s.t}><b>{i + 1}</b><h3>{s.t}</h3><p>{s.d}</p></li>)}
          </ol>
          <div className={styles.policy}>
            <div><h3>예약금</h3><p>일반 투어는 총액의 30%, 잔금 70%. 호텔·항공·크루즈 등은 조건이 다를 수 있으며 예약 전에 안내합니다.</p><Link href="/ko/payment-policy">결제 규정 →</Link></div>
            <div><h3>취소</h3><p>당일 투어는 출발 24시간 전까지 무료 취소, 12~24시간 전 50%, 12시간 이내 100%.</p><Link href="/ko/cancellation-policy">취소 규정 →</Link></div>
            <div><h3>결제 방법</h3><p>VietQR·Wise·Revolut 계좌이체, 가능한 예약은 PayPal·카드(수수료 최대 4.4%, 결제 전 표시).</p><Link href="/ko/booking-policy">예약 규정 →</Link></div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={styles.wrapNarrow}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>FAQ</p>
            <h2>한국 여행객이 자주 묻는 질문</h2>
          </div>
          <div className={styles.faq}>
            {faqs.map((f) => <details key={f.q}><summary>{f.q}<span aria-hidden="true">＋</span></summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className={styles.sectionCream} id="guides">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.eyebrow}>TRAVEL GUIDES</p>
            <h2>출발 전에 읽어보세요</h2>
            <p>GoVietStay 현지팀이 정리한 한국어 여행 가이드입니다. 동선, 교통, 가족여행과 섬 투어를 다룹니다.</p>
          </div>
          <h3 className={styles.guideGroup}>푸꾸옥 가이드</h3>
          <div className={styles.guideGrid}>
            <Link href="/ko/phu-quoc"><small>PHU QUOC GUIDE</small><h3>푸꾸옥 여행 2027 한눈에 보기</h3><span>읽기 →</span></Link>
            {pqGuides.map((g) => (
              <Link key={g.slug} href={`/ko/phu-quoc/${g.slug}`}><small>{g.eyebrow}</small><h3>{g.h1}</h3><span>읽기 →</span></Link>
            ))}
          </div>
          <h3 className={styles.guideGroup}>다낭 · 호이안 · 참섬 가이드</h3>
          <div className={styles.guideGrid}>
            <Link href="/ko/cham-island-tour"><small>CHAM ISLAND TOUR</small><h3>다낭 참섬 투어 + 30분 마사지 혜택</h3><span>읽기 →</span></Link>
            {koreanSeoGuides.map((g) => (
              <Link key={g.slug} href={`/ko/${g.slug}`}><small>{g.eyebrow}</small><h3>{g.h1}</h3><span>읽기 →</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.community} aria-labelledby="community-title">
        <div className={styles.wrap}>
          <div className={styles.communityInner}>
            <div>
              <p className={styles.eyebrow}>OFFICIAL CHANNELS</p>
              <h2 id="community-title">GoVietStay 공식 채널</h2>
              <p>현지 소식과 여행 팁은 네이버 블로그와 SNS에서, 상담은 카카오톡·WhatsApp·Telegram에서 받습니다.</p>
            </div>
            <div className={styles.channelGrid}>
              <a href={KAKAO} {...ext} className={styles.channelKakao}><Icon name="kakaotalk" size={26} /><span><b>카카오톡 상담방</b><small>여행 질문은 한국어로 편하게</small></span></a>
              <a href={WA} {...ext}><Icon name="whatsapp" size={26} color="#25D366" /><span><b>WhatsApp 1:1</b><small>예약 세부 내용 상담</small></span></a>
              <a href={TG} {...ext}><Icon name="telegram" size={26} color="#26A5E4" /><span><b>Telegram 봇</b><small>@govietstay_travel_bot</small></span></a>
              {KOREA_COMMUNITY.map((c) => (
                <a key={c.key} href={c.href} {...ext}><Icon name={c.key} size={26} color={c.key === "naver" ? "#03C75A" : "#000000"} /><span><b>{c.label}</b><small>{c.note}</small></span></a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.plan} id="plan">
        <div className={styles.wrap}>
          <div className={styles.planGrid}>
            <div className={styles.planSide}>
              <p className={styles.eyebrow}>FREE CONSULTATION</p>
              <h2>여행 계획을 알려주세요.<br />먼저 함께 살펴볼게요.</h2>
              <p>날짜, 인원, 호텔, 가고 싶은 곳이면 충분합니다. 아직 호텔을 정하지 않으셨어도 괜찮아요.</p>
              <div className={styles.qr}>
                <QRCodeSVG value={KAKAO} size={132} includeMargin bgColor="#ffffff" fgColor="#3c1e1e" />
                <span><b>QR 코드로 카카오톡 연결</b><small>휴대폰에서는 아래 버튼을 누르세요</small></span>
              </div>
              <a className={styles.kakaoBtn} href={KAKAO} {...ext}><Icon name="kakaotalk" size={22} />카카오톡으로 문의하기</a>
              <p className={styles.planAlt}><a href={WA} {...ext}>WhatsApp</a><a href={TG} {...ext}>Telegram</a></p>
            </div>
            <div className={styles.planForm}>
              <KoreanInquiryForm />
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p className={styles.footerBrand}>GoVietStay · Trusted Local Support in Vietnam · 다낭 현지 여행지원팀</p>
          <p className={styles.footerLinks}>
            <Link href="/ko">한국어 홈</Link><Link href="/ko/phu-quoc">푸꾸옥 가이드</Link><Link href="/ko/cham-island-tour">참섬 투어</Link><Link href="/social">GoVietStay Connect</Link>
          </p>
          <p className={styles.footerLinks}>
            <Link href="/ko/booking-policy">예약 규정</Link><Link href="/ko/payment-policy">결제 규정</Link><Link href="/ko/cancellation-policy">취소·환불</Link><Link href="/ko/privacy-policy">개인정보</Link>
          </p>
          <p className={styles.footerLang}>다른 언어: <Link href="/">English</Link><Link href="/ru">Русский</Link><Link href="/ja">日本語</Link><Link href="/tw">繁體中文</Link></p>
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
