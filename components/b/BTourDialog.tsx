"use client";
/**
 * Design B homepage: the 15 Central Vietnam tours have no page of their own on the live site
 * (they open as a pop-up on the homepage), so a card link "#tour-CODE" opens the shared
 * EnTourRequestForm (PR #243) in a dialog. No new URL is created; Phu Quoc cards keep linking
 * to /tours/phu-quoc?tour=…#book.
 */
import { useEffect, useRef, useState } from "react";
import EnTourRequestForm from "../EnTourRequestForm";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import "./BTourDialog.css";

const codeFromHash = (h: string) => (h.startsWith("#tour-") ? decodeURIComponent(h.slice(6)) : "");

export default function BTourDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [code, setCode] = useState("");
  useEffect(() => {
    const sync = () => {
      const c = codeFromHash(location.hash);
      if (c && EN_TOUR_BY_CODE[c]) { setCode(c); if (!ref.current?.open) ref.current?.showModal(); }
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  const close = () => {
    ref.current?.close();
    if (location.hash.startsWith("#tour-")) history.replaceState(null, "", location.pathname + location.search + "#experiences");
  };
  const tour = code ? EN_TOUR_BY_CODE[code] : null;
  return (
    <dialog ref={ref} className="gvsb-dlg" aria-labelledby="gvsb-dlg-h" onClose={close} onCancel={close}>
      <div className="dlg-in">
        <button type="button" className="dlg-x" aria-label="Close" onClick={close}>×</button>
        {tour ? <>
          <h2 id="gvsb-dlg-h">{tour.name}</h2>
          <p>Send one request. GoVietStay confirms seats and the final price first; the 30% deposit link comes only after that.</p>
          <EnTourRequestForm key={code} tourCode={code} sourcePage={"/#tour-" + code} />
        </> : null}
      </div>
    </dialog>
  );
}
