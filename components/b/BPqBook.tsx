"use client";

import { useEffect, useState } from "react";
import EnTourRequestForm from "../EnTourRequestForm";
import { EN_TOURS } from "../../lib/enTourCatalog";

const PQ = EN_TOURS.filter((t) => t.region === "phu-quoc");
const codeOf = (key: string) => "PQ-" + key.trim().replace(/\s+/g, "-");

// One booking form for the 13 Phu Quoc tours on the design B page. The guest picks a tour here,
// or arrives with ?tour=TRIP 3 (homepage links) or taps "Fill booking form" on a tour card.
export default function BPqBook() {
  const [code, setCode] = useState(PQ[0]?.code ?? "");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("tour");
    const fromUrl = q && PQ.some((t) => t.code === codeOf(q)) ? setTimeout(() => setCode(codeOf(q)), 0) : undefined;
    const pick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLElement>(".pq-cardbtn[data-tour]");
      const k = a?.dataset.tour;
      if (k && PQ.some((t) => t.code === codeOf(k))) setCode(codeOf(k));
    };
    document.addEventListener("click", pick);
    return () => { document.removeEventListener("click", pick); clearTimeout(fromUrl); };
  }, []);
  return (
    <div className="pqb">
      <label className="pqsel">Tour
        <select value={code} onChange={(e) => setCode(e.target.value)}>
          {PQ.map((t) => <option key={t.code} value={t.code}>{t.name}</option>)}
        </select>
      </label>
      <EnTourRequestForm key={code} tourCode={code} sourcePage="/tours/phu-quoc" />
    </div>
  );
}
