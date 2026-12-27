"use client";
/** A link such as #tour-HT-COAST may point inside the closed "See all" list: open it and scroll there. */
import { useEffect } from "react";

export default function HtOpenLinked() {
  useEffect(() => {
    const open = () => {
      const el = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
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
