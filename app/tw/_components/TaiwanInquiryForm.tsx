"use client";
import { useState, type FormEvent } from "react";
import { sendPublicInquiry } from "../../../lib/publicInquiryClient";
import { TAIWAN_CONTACT } from "../../../lib/taiwan/channels";
import styles from "./TaiwanInquiryForm.module.css";

const INTERESTS = [
  "峴港・會安・順化",
  "富國島",
  "胡志明市・美奈・何甘",
  "機場接送",
  "私人包車",
  "親子家庭行程",
  "郵輪岸上觀光",
  "還沒決定，想先聊聊",
];

type Props = { sourcePage?: string; productCode?: string; productName?: string };

export default function TaiwanInquiryForm({
  sourcePage = "/tw",
  productCode = "TW-CUSTOM-TRIP",
  productName = "台灣旅客客製化越南行程",
}: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [lineId, setLineId] = useState("");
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
    if (name.trim().length < 2) return setError("請填寫姓名或暱稱。");
    if (digits.length < 6) return setError("請填寫可聯絡的手機號碼（例如 +886 912 345 678）。");
    setSaving(true);
    try {
      const details = [
        "Market: Taiwan (zh-TW)",
        `LINE ID: ${lineId.trim() || "—"}`,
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
        language: "zh-TW",
        website,
      });
      setCode(r.inquiry_code);
    } catch {
      setError("目前無法送出，請改用 LINE 或 WhatsApp 直接聯絡我們。");
    } finally {
      setSaving(false);
    }
  }

  if (code) {
    return (
      <div className={styles.done} role="status">
        <p className={styles.kicker}>已收到你的需求</p>
        <h3>謝謝！我們會盡快用你留下的方式回覆。</h3>
        <p>需求編號：<b>{code}</b>。在確認行程、可預訂狀況與總價之前，不需要付任何費用。</p>
        <a href={TAIWAN_CONTACT.line} target="_blank" rel="noopener noreferrer">也可以在 LINE 傳這個編號給我們 →</a>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.grid}>
        <label>
          <span>姓名／暱稱 *</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
        </label>
        <label>
          <span>手機號碼 *（可用 WhatsApp 或簡訊聯絡）</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="+886 912 345 678" required />
        </label>
        <label>
          <span>LINE ID（選填）</span>
          <input value={lineId} onChange={(e) => setLineId(e.target.value)} />
        </label>
        <label>
          <span>Email（選填）</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </label>
        <label>
          <span>預計出發日期</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <div className={styles.pair}>
          <label>
            <span>成人</span>
            <input type="number" min={1} max={40} value={adults} onChange={(e) => setAdults(e.target.value)} />
          </label>
          <label>
            <span>小孩</span>
            <input type="number" min={0} max={20} value={children} onChange={(e) => setChildren(e.target.value)} />
          </label>
        </div>
      </div>
      <fieldset className={styles.chips}>
        <legend>想了解的內容（可複選）</legend>
        {INTERESTS.map((x) => (
          <button type="button" key={x} aria-pressed={interests.includes(x)} onClick={() => toggle(x)}>
            {x}
          </button>
        ))}
      </fieldset>
      <label className={styles.full}>
        <span>飯店或想住的區域（選填）</span>
        <input value={hotel} onChange={(e) => setHotel(e.target.value)} />
      </label>
      <label className={styles.full}>
        <span>想告訴我們的事（同行長輩、小孩年齡、航班時間⋯⋯）</span>
        <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <input className={styles.hp} tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      <button className={styles.submit} type="submit" disabled={saving}>
        {saving ? "送出中⋯⋯" : "送出需求，免費詢問"}
      </button>
      <p className={styles.small}>送出不代表預訂。我們會先確認行程、可預訂狀況與總價，你同意後才需要付款。不收護照資料。</p>
    </form>
  );
}
