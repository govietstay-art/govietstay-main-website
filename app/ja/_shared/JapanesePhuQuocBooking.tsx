"use client";

import { attemptDone, attemptIdFor, sendTimeout } from "../../../lib/bookingRequestId";
import { useEffect, useMemo, useState } from "react";
import { PHU_QUOC_PUBLISHED_RATES } from "../../../lib/phuQuocPublishedRates";
import styles from "./JapaneseDetail.module.css";

const BOOKABLE_PQ_CODES = [
  { code: "TRIP 2", label: "南部フィッシング＆シュノーケリング（TRIP 2）" },
  { code: "TRIP 3", label: "3島ボートツアー（TRIP 3）" },
  { code: "TRIP 4", label: "3島＋ホントム・ケーブルカー（TRIP 4）" },
  { code: "CABLE CAR TRIP", label: "4島＋ホントム・ケーブルカー（CABLE CAR TRIP）" },
  { code: "BBQ TRIP", label: "2島＋サンセットBBQ（BBQ TRIP）" },
] as const;

// Package anchor (#trip-2 …) -> official tour code, so landing via a hub link or
// clicking a package card CTA preselects that exact course in the form.
export const PQ_PACKAGE_HASH_TO_CODE: Record<string, string> = {
  "trip-2": "TRIP 2",
  "trip-3": "TRIP 3",
  "trip-4": "TRIP 4",
  "cable-car-trip": "CABLE CAR TRIP",
  "bbq-trip": "BBQ TRIP",
};

function formatVnd(n: number) {
  return `${n.toLocaleString("ja-JP")} VND`;
}

export default function JapanesePhuQuocBooking({ initialCode = "TRIP 3" }: { initialCode?: string }) {
  const [tourCode, setTourCode] = useState<string>(initialCode);

  useEffect(() => {
    const applyFromHash = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      const code = PQ_PACKAGE_HASH_TO_CODE[id];
      if (!code) return;
      setTourCode(code);
      // Scroll cleanly to the booking form (not the package card) after the course is applied.
      window.requestAnimationFrame(() => {
        document.getElementById("pq-booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    const onClick = (ev: MouseEvent) => {
      const target = ev.target as Element | null;
      const link = target?.closest?.("a[data-pq-code]") as HTMLAnchorElement | null;
      if (!link) return;
      const code = link.getAttribute("data-pq-code") || "";
      if (!BOOKABLE_PQ_CODES.some((c) => c.code === code)) return;
      setTourCode(code);
    };
    applyFromHash();
    window.addEventListener("hashchange", applyFromHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", applyFromHash);
      document.removeEventListener("click", onClick);
    };
  }, []);
  const [tourDate, setTourDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [hotel, setHotel] = useState("");
  const [childDetails, setChildDetails] = useState("");
  const [request, setRequest] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    booking_code: string;
    total_vnd: number;
    deposit_due_vnd: number;
  } | null>(null);

  const rate = PHU_QUOC_PUBLISHED_RATES[tourCode] ?? PHU_QUOC_PUBLISHED_RATES["TRIP 3"];

  const calc = useMemo(() => {
    const gross = rate.adult * adults + rate.child * children;
    const deposit = Math.round(gross * 0.3);
    return { gross, deposit };
  }, [rate, adults, children]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!fullName.trim() || !contact.trim() || !tourDate) {
      setError("お名前・ご連絡先（LINE ID または WhatsApp／電話番号）・ご希望日をご入力ください。");
      return;
    }
    if (adults + children < 1) {
      setError("大人または子どもを1名以上選択してください。");
      return;
    }
    setSubmitting(true);
    try {
      const details = [tourCode, tourDate, adults, children, infants, fullName, contact, email, hotel, childDetails, request];
      const res = await fetch("/api/phu-quoc-booking-request", {
        signal: sendTimeout(),
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourCode,
          tourDate,
          adults,
          children,
          infants,
          fullName: fullName.trim(),
          whatsapp: contact.trim(),
          email: email.trim(),
          hotel: hotel.trim(),
          childDetails: childDetails.trim(),
          request: request.trim(),
          language: "Japanese",
          languageKey: "ja",
          requestId: attemptIdFor(details),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setError("リクエストの送信を確認できませんでした。お手数ですが LINE または WhatsApp より直接ご連絡ください。");
        return;
      }
      attemptDone(details);
      setResult({
        booking_code: data.booking_code,
        total_vnd: data.total_vnd,
        deposit_due_vnd: data.deposit_due_vnd,
      });
    } catch {
      setError("通信エラーが発生しました。LINE または WhatsApp より直接ご相談いただけます。");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={styles.bookingBox} id="pq-booking" aria-label="フーコック標準混載ツアー 予約リクエスト">
      <div className={styles.bookingHead}>
        <p className={styles.kicker}>STANDARD JOIN-IN BOOKING REQUEST · 公式公開料金の自動計算</p>
        <h2>フーコック標準混載ツアー 料金計算・予約リクエスト</h2>
        <p>
          John&apos;s Tours 公式公開料金（追加上乗せなし）をもとに合計金額と30%デポジット目安を自動計算し、GoVietStay 現地管理画面へ直接送信します。
          <strong>この画面では決済は発生しません。</strong>空き状況・ホテル送迎エリア・海況を確認したうえで担当者よりご案内します。
        </p>
      </div>

      {result ? (
        <div className={styles.bookingSuccess} role="status">
          <p className={styles.successTitle}>予約リクエストを受け付けました（確認待ち）</p>
          <p>受付番号：<strong>{result.booking_code}</strong></p>
          <p>参考合計金額：<strong>{formatVnd(result.total_vnd)}</strong>（デポジット30%目安：{formatVnd(result.deposit_due_vnd)}）</p>
          <p className={styles.bookingFootnote}>
            空き状況とホテル送迎条件を確認後、ご入力の連絡先へご連絡いたします。確認前のご送金は不要です。
          </p>
        </div>
      ) : (
        <form className={styles.bookingForm} onSubmit={onSubmit} noValidate>
          <div className={styles.formRow}>
            <label htmlFor="pq-tour">ご希望の標準コース</label>
            <select id="pq-tour" value={tourCode} onChange={(e) => setTourCode(e.target.value)}>
              {BOOKABLE_PQ_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGrid3}>
            <div className={styles.formRow}>
              <label htmlFor="pq-date">ご希望日 *</label>
              <input id="pq-date" type="date" value={tourDate} onChange={(e) => setTourDate(e.target.value)} required />
            </div>
            <div className={styles.formRow}>
              <label htmlFor="pq-adults">大人（{formatVnd(rate.adult)}）</label>
              <input
                id="pq-adults"
                type="number"
                min={1}
                max={40}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Math.min(40, Number(e.target.value) || 1)))}
              />
            </div>
            <div className={styles.formRow}>
              <label htmlFor="pq-children">子ども（{formatVnd(rate.child)}）</label>
              <input
                id="pq-children"
                type="number"
                min={0}
                max={40}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Math.min(40, Number(e.target.value) || 0)))}
              />
            </div>
          </div>

          <div className={styles.calcSummary} aria-live="polite">
            <div>
              <span>合計金額（公式公開料金）</span>
              <strong>{formatVnd(calc.gross)}</strong>
            </div>
            <div>
              <span>デポジット目安（30%・空き確認後）</span>
              <strong>{formatVnd(calc.deposit)}</strong>
            </div>
          </div>

          <div className={styles.formGrid2}>
            <div className={styles.formRow}>
              <label htmlFor="pq-name">お名前 *</label>
              <input
                id="pq-name"
                type="text"
                placeholder="例：山田 太郎"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
            <div className={styles.formRow}>
              <label htmlFor="pq-contact">連絡先（LINE ID または WhatsApp／電話番号） *</label>
              <input
                id="pq-contact"
                type="text"
                placeholder="例：+81 90-xxxx-xxxx / LINE ID"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
              />
            </div>
          </div>

          <div className={styles.formGrid2}>
            <div className={styles.formRow}>
              <label htmlFor="pq-hotel">ご宿泊ホテル名（エリア確認用）</label>
              <input
                id="pq-hotel"
                type="text"
                placeholder="例：インターコンチネンタル・フーコック等"
                value={hotel}
                onChange={(e) => setHotel(e.target.value)}
              />
            </div>
            <div className={styles.formRow}>
              <label htmlFor="pq-email">メールアドレス（任意）</label>
              <input
                id="pq-email"
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.formGrid2}>
            <div className={styles.formRow}>
              <label htmlFor="pq-infants">幼児人数（任意）</label>
              <input
                id="pq-infants"
                type="number"
                min={0}
                max={10}
                value={infants}
                onChange={(e) => setInfants(Math.max(0, Math.min(10, Number(e.target.value) || 0)))}
              />
            </div>
            <div className={styles.formRow}>
              <label htmlFor="pq-child-details">お子様の身長・年齢（該当する場合）</label>
              <input
                id="pq-child-details"
                type="text"
                placeholder="例：7歳 120cm"
                value={childDetails}
                onChange={(e) => setChildDetails(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <label htmlFor="pq-req">ご希望・ご質問（船酔い配慮・プライベート変更希望など）</label>
            <textarea
              id="pq-req"
              rows={3}
              placeholder="プライベートボート希望やアレルギー等があればご記入ください（パスポート番号・カード番号は入力不要です）。"
              value={request}
              onChange={(e) => setRequest(e.target.value)}
            />
          </div>

          {error && <p className={styles.formError} role="alert">{error}</p>}

          <div className={styles.formActions}>
            <button type="submit" disabled={submitting}>
              {submitting ? "送信中..." : "この内容で空き確認・予約リクエストを送る"}
            </button>
            <p className={styles.bookingFootnote}>
              ※混載ツアーは英語ガイドが基本です。プライベートボート・日本語ガイド希望や特注行程は下のLINE／WhatsAppより個別にご相談ください。
            </p>
          </div>
        </form>
      )}
    </section>
  );
}
