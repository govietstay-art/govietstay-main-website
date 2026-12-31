"use client";
import { useEffect, useRef, useState } from "react";
import EnTourRequestForm from "../../components/EnTourRequestForm";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import "../../components/b/BTourDialog.css";

// Keep the EN form and hash links. Only the tour card presents itinerary and
// rates, so legacy free-text prices in the EN popup cannot override the catalog.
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
  /** Set on the server from VERCEL_ENV. The browser must not guess this. */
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
      aria-labelledby="es-request"
      onClose={close}
    >
      <div className="dlg-in">
        <button
          type="button"
          className="dlg-x"
          aria-label="Cerrar"
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
        {code && (
          <>
            <h2 id="es-request" lang="en">
              {EN_TOUR_BY_CODE[code].name}
            </h2>
            <p>
              El formulario está en inglés y muestra todos los campos. Revisa
              la fecha y el número de personas. En las notas indica el idioma
              preferido y las necesidades de comida.{" "}
              {preview
                ? "En esta vista previa el envío es de prueba: no se guarda una solicitud real, ni una reserva, ni un pago."
                : "Al enviar se registra una consulta, no una reserva confirmada. GoVietStay confirma la disponibilidad y el precio final. En este paso no se cobra ningún pago."}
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
