"use client";
import { useState, type FormEvent } from "react";
import { sendPublicInquiry } from "../../../lib/publicInquiryClient";
import { KOREA_CONTACT } from "../../../lib/korea/channels";
import styles from "./KoreanInquiryForm.module.css";

const INTERESTS = [
  "다낭·호이안·후에",
  "푸꾸옥",
  "참섬 스노클링",
  "바나힐·골든브릿지",
  "공항픽업·단독차량",
  "부모님·아이 동반 일정",
  "eSIM·티켓",
  "아직 미정, 먼저 상담",
];

type Props = { sourcePage?: string; productCode?: string; productName?: string };

export default function KoreanInquiryForm({
  sourcePage = "/ko",
  productCode = "KR-CUSTOM-TRIP",
  productName = "한국 여행객 맞춤 베트남 여행 상담",
}: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [kakaoId, setKakaoId] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [interests, setInterests] = useState<string[]>([]);
  const [hotel, setHotel] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [saving, setSaving] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const toggle = (x: string) =>
    setInterests((list) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const digits = phone.replace(/[^+0-9]/g, "");
    if (name.trim().length < 2) return setError("이름 또는 닉네임을 입력해 주세요.");
    if (digits.length < 6) return setError("연락 가능한 휴대폰 번호를 입력해 주세요 (예: +82 10 1234 5678).");
    setSaving(true);
    try {
      const details = [
        "Market: Korea (ko-KR)",
        `KakaoTalk ID: ${kakaoId.trim() || "—"}`,
        `Interests: ${interests.join(", ") || "—"}`,
        `Message: ${message.trim() || "—"}`,
      ].join("\n");
      const r = await sendPublicInquiry({
        product_code: productCode,
        product_name: productName,
        source_page: sourcePage,
        full_name: name.trim(),
        whatsapp: digits,
        email: email.trim() || undefined,
        tour_date: date || undefined,
        adults: Math.max(0, Number(adults) || 0),
        children: Math.max(0, Number(children) || 0),
        hotel: hotel.trim() || undefined,
        details,
        language: "ko",
        website,
      });
      setCode(r.inquiry_code);
    } catch {
      setError("지금은 전송이 되지 않습니다. 카카오톡이나 WhatsApp으로 바로 연락해 주세요.");
    } finally {
      setSaving(false);
    }
  }

  if (code) {
    return (
      <div className={styles.done} role="status">
        <p className={styles.kicker}>상담 신청이 접수되었습니다</p>
        <h3>감사합니다! 남겨주신 연락처로 최대한 빨리 답변드릴게요.</h3>
        <p>접수번호: <b>{code}</b>. 일정·예약 가능 여부·총액을 확인하시기 전에는 어떤 비용도 결제하지 않습니다.</p>
        <a href={KOREA_CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp으로 접수번호 보내기 →</a>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.grid}>
        <label>
          <span>이름 / 닉네임 *</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
        </label>
        <label>
          <span>휴대폰 번호 * (WhatsApp 또는 문자 연락)</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="+82 10 1234 5678" required />
        </label>
        <label>
          <span>카카오톡 ID (선택)</span>
          <input value={kakaoId} onChange={(e) => setKakaoId(e.target.value)} />
        </label>
        <label>
          <span>이메일 (선택)</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </label>
        <label>
          <span>여행 예정일</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <div className={styles.pair}>
          <label>
            <span>성인</span>
            <input type="number" min={1} max={40} value={adults} onChange={(e) => setAdults(e.target.value)} />
          </label>
          <label>
            <span>아이</span>
            <input type="number" min={0} max={20} value={children} onChange={(e) => setChildren(e.target.value)} />
          </label>
        </div>
      </div>
      <fieldset className={styles.chips}>
        <legend>관심 있는 내용 (복수 선택)</legend>
        {INTERESTS.map((x) => (
          <button type="button" key={x} aria-pressed={interests.includes(x)} onClick={() => toggle(x)}>
            {x}
          </button>
        ))}
      </fieldset>
      <label className={styles.full}>
        <span>호텔명 또는 숙박 예정 지역 (선택)</span>
        <input value={hotel} onChange={(e) => setHotel(e.target.value)} />
      </label>
      <label className={styles.full}>
        <span>전달하실 내용 (부모님 동반, 아이 나이, 항공편 시간 등)</span>
        <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <input className={styles.hp} tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      <button className={styles.submit} type="submit" disabled={saving}>
        {saving ? "전송 중…" : "무료 상담 신청하기"}
      </button>
      <p className={styles.small}>신청은 예약이 아닙니다. 일정·예약 가능 여부·총액을 먼저 안내드리고, 동의하신 뒤에만 결제합니다. 여권 정보는 받지 않습니다.</p>
    </form>
  );
}
