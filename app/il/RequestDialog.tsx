"use client";
import { useEffect, useRef, useState } from "react";
import EnTourRequestForm from "../../components/EnTourRequestForm";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import "../../components/b/BTourDialog.css";

export default function RequestDialog({
  north,
  preview,
}: {
  north: Record<
    string,
    {
      kind?: "transfer" | "tour";
      note: string;
      holidayMonthDays: string[];
      childRule?: "height";
    }
  >;
  preview: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [code, setCode] = useState("");
  useEffect(() => {
    function sync() {
      const key = location.hash.startsWith("#tour-")
        ? location.hash.slice(6)
        : "";
      const valid = Boolean(EN_TOUR_BY_CODE[key]?.region);
      setCode(valid ? key : "");
      if (!valid) ref.current?.close();
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (code && !ref.current?.open) ref.current?.showModal();
  }, [code]);
  function close() {
    if (location.hash === "#tour-" + code)
      history.replaceState(null, "", location.pathname + location.search);
    setCode("");
  }
  return (
    <dialog
      ref={ref}
      className="gvsb-dlg"
      aria-labelledby="il-request"
      onClose={close}
    >
      <div className="dlg-in">
        <button
          type="button"
          className="dlg-x"
          aria-label="סגירה"
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
        {code && (
          <>
            <h2 id="il-request" lang="en">
              {EN_TOUR_BY_CODE[code].name}
            </h2>
            <p>
              הטופס באנגלית ומציג את כל השדות. בדקו תאריך ומספר אנשים. בהערות
              ציינו שפה מועדפת, גילי ילדים, מזוודות, עגלה וכסא בטיחות. כסא
              מאושר לכל קטע רק אחרי שהמפעיל מאשר.{" "}
              {preview
                ? "בתצוגה המקדימה השליחה היא לבדיקה: לא נשמרת פנייה אמיתית, לא הזמנה ולא תשלום."
                : "השליחה היא פנייה בלבד, לא הזמנה מאושרת. GoVietStay מאשרת זמינות ומחיר סופי. בשלב זה לא נגבה תשלום."}
            </p>
            <div lang="en" id="dlg-form">
              <EnTourRequestForm
                key={code}
                tourCode={code}
                {...north[code]}
                sourcePage={location.pathname + "#tour-" + code}
              />
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
