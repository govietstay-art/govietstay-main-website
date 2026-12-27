"use client";
/** A link such as #tour-HT-COAST may point inside the closed "See all" list: open it and scroll there. */
import { useEffect } from "react";

export default function HtOpenLinked() {
  useEffect(() => {
    const open = () => {
      let id = location.hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* a cut-off or mistyped link such as #tour-% */ }
      const el = id ? document.getElementById(id) : null;
      if (!el || !el.closest(".htt-all")) return;
      for (let d = el.closest("details"); d; d = d.parentElement?.closest("details") ?? null) d.open = true;
      el.scrollIntoView();
    };
    open();
    addEventListener("hashchange", open);
    return () => removeEventListener("hashchange", open);
  }, []);
  return null;
}
