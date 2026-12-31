"use client";
import { useEffect, useRef, useState } from "react";
import tourLabels from "./tourLabels.json";
import EnTourRequestForm from "../../components/EnTourRequestForm";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import "../../components/b/BTourDialog.css";

// Keep the EN form and hash links. Only the tour card presents itinerary and
// rates, so legacy free-text prices in the EN popup cannot override the catalog.
export default function RequestDialog({
  north,
  titles,
  optionLabels,
}: {
  titles: Record<string, string>;
  optionLabels: Record<string, string>;
  north: Record<
    string,
    {
      kind?: "transfer" | "tour";
      note: string;
      holidayMonthDays: string[];
      childRule?: "height";
    }
  >;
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
      aria-labelledby="be-request"
      onClose={close}
    >
      <div className="dlg-in">
        <button
          type="button"
          className="dlg-x"
          aria-label="Закрыць"
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
        {code && (
          <>
            <h2 id="be-request" lang="be">
              {titles[code] ?? EN_TOUR_BY_CODE[code].name}
            </h2>
            <p>
              Чарнавік у WhatsApp будзе па-англійску. Для адказу па-руску
              выберыце адпаведную мову ў форме. Праверце дату і колькасць
              удзельнікаў. У заўвагах пазначце мову гіда і абмежаванні ў
              харчаванні. Запыт бясплатны.
            </p>
            <div lang="be" id="dlg-form">
              <EnTourRequestForm
                key={code}
                tourCode={code}
                labels={{ ...tourLabels, ...optionLabels }}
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
