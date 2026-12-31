"use client";
import { FormEvent, useState } from "react";
import { sendPublicInquiry } from "../../lib/publicInquiryClient";
import m from "./Market.module.css";

export default function ShortForm({
  preview,
  sourcePage,
}: {
  preview: boolean;
  sourcePage: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [code, setCode] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const fullName = String(data.get("fullName") || "").trim();
    const whatsapp = String(data.get("whatsapp") || "").trim();
    const tourDate = String(data.get("tourDate") || "");
    if (fullName.length < 2 || whatsapp.replace(/[^+0-9]/g, "").length < 6) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      const result = await sendPublicInquiry({
        product_code: "IL-INQUIRY",
        product_name: "Israel market inquiry",
        source_page: sourcePage.slice(0, 250),
        full_name: fullName,
        whatsapp,
        email: String(data.get("email") || ""),
        tour_date: tourDate,
        adults: Number(data.get("adults") || 1),
        children: Number(data.get("children") || 0),
        hotel: String(data.get("hotel") || ""),
        language: "he",
        details: [
          "IL short inquiry. Request only, not a booking.",
          "Flight: " + String(data.get("flight") || ""),
          "Child ages: " + String(data.get("childAges") || ""),
          "Luggage: " + String(data.get("luggage") || ""),
          "Stroller: " + String(data.get("stroller") || ""),
          "Child seat: " + String(data.get("childSeat") || ""),
          "Service: " + String(data.get("service") || ""),
        ].join("\n"),
      });
      setCode(result.inquiry_code);
      setState("done");
    } catch {
      setState("error");
    }
  }
  if (state === "done") {
    return (
      <p role="status">
        {preview || code.startsWith("TEST-")
          ? "תצוגה מקדימה: הפנייה לא נשמרה ולא נשלח תשלום."
          : "הפנייה התקבלה. זה אינו אישור הזמנה ואין תשלום בשלב זה."}{" "}
        קוד:{" "}
        <span className={m.ltr} dir="ltr">
          {code}
        </span>
      </p>
    );
  }
  return (
    <form className={m.form} onSubmit={onSubmit}>
      <p>
        טופס קצר כגיבוי ל-WhatsApp. כל השדות מוצגים. השליחה היא פנייה בלבד.
        {preview
          ? " בתצוגה המקדימה השליחה לבדיקה בלבד: לא נשלחת פנייה, הזמנה או תשלום אמיתיים."
          : " אין אישור זמינות ואין גבייה בשלב זה."}
      </p>
      <label>
        שם מלא
        <input name="fullName" autoComplete="name" required />
      </label>
      <label>
        WhatsApp / טלפון
        <input name="whatsapp" type="tel" inputMode="tel" required />
      </label>
      <label>
        אימייל
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        תאריך
        <input name="tourDate" type="date" />
      </label>
      <label>
        מספר טיסה
        <input name="flight" />
      </label>
      <label>
        מלון
        <input name="hotel" />
      </label>
      <label>
        מבוגרים
        <input name="adults" type="number" min={0} defaultValue={2} />
      </label>
      <label>
        ילדים
        <input name="children" type="number" min={0} defaultValue={0} />
      </label>
      <label>
        גילי ילדים
        <input name="childAges" />
      </label>
      <label>
        מזוודות
        <input name="luggage" />
      </label>
      <label>
        עגלה
        <input name="stroller" />
      </label>
      <label>
        כסא בטיחות
        <input name="childSeat" />
      </label>
      <label>
        השירות המבוקש
        <textarea name="service" rows={3} />
      </label>
      {state === "error" && (
        <p role="alert">בדקו שם ומספר WhatsApp עם קידומת מדינה, ונסו שוב.</p>
      )}
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "שולח…" : "שליחת פנייה"}
      </button>
    </form>
  );
}
