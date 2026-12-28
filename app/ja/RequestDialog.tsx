"use client";
import { useEffect, useRef, useState } from "react";
import EnTourRequestForm from "../../components/EnTourRequestForm";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import "../../components/b/BTourDialog.css";

// Keep the EN form and hash links. Only the Japanese card presents itinerary and
// rates, so legacy free-text prices in the EN popup cannot override the catalog.
export default function RequestDialog() {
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
      aria-labelledby="ja-request"
      onClose={close}
    >
      <div className="dlg-in">
        <button
          type="button"
          className="dlg-x"
          aria-label="閉じる"
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
        {code && (
          <>
            <h2 id="ja-request" lang="en">
              {EN_TOUR_BY_CODE[code].name}
            </h2>
            <p>
              英語のリクエストフォームです。ここでのお支払いはありません。日本語ガイドをご希望の場合は備考欄にご記入ください。予約金のお支払い前に、空き状況・対応言語・総額をご確認ください。
            </p>
            <div lang="en" id="dlg-form">
              <EnTourRequestForm
                key={code}
                tourCode={code}
                sourcePage={location.pathname + "#tour-" + code}
              />
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
