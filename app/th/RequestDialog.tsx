"use client";
import { useEffect, useRef, useState } from "react";
import EnTourRequestForm from "../../components/EnTourRequestForm";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import "../../components/b/BTourDialog.css";

export default function RequestDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [code, setCode] = useState("");
  useEffect(() => {
    function sync() {
      const key = location.hash.startsWith("#tour-") ? location.hash.slice(6) : "";
      const valid = EN_TOUR_BY_CODE[key]?.region === "central";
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
    <dialog ref={ref} className="gvsb-dlg" aria-labelledby="th-request" onClose={close}>
      <div className="dlg-in">
        <button type="button" className="dlg-x" aria-label="ปิด" onClick={() => ref.current?.close()}>
          ×
        </button>
        {code && (
          <>
            <h2 id="th-request" lang="en">{EN_TOUR_BY_CODE[code].name}</h2>
            <p>แบบฟอร์มนี้เป็นภาษาอังกฤษ ยังไม่ต้องชำระเงิน เรายืนยันที่ว่างและราคาก่อนวางมัดจำ หากต้องการไกด์ภาษาไทย โปรดระบุในข้อความ</p>
            <div lang="en" id="dlg-form">
              <EnTourRequestForm key={code} tourCode={code} sourcePage={location.pathname + "#tour-" + code} />
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
