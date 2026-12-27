"use client";
/**
 * A link such as #tour-HT-COAST may point inside the closed "See all" list: open it and scroll there.
 * "See all tours" links (#six-experiences) open the full list too, so guests see every tour, not only the first six.
 */
import { useEffect } from "react";

const ALL = "six-experiences";

export default function HtOpenLinked() {
  useEffect(() => {
    const idOf = (h: string) => {
      let id = h.replace(/^#/, "");
      try { id = decodeURIComponent(id); } catch { /* a cut-off or mistyped link such as #tour-% */ }
      return id;
    };
    const openAll = () => document.querySelectorAll<HTMLDetailsElement>(".htt-all").forEach((d) => { d.open = true; });
    const open = () => {
      const id = idOf(location.hash);
      if (id === ALL) { openAll(); return; }
      const el = id ? document.getElementById(id) : null;
      if (!el || !el.closest(".htt-all")) return;
      for (let d = el.closest("details"); d; d = d.parentElement?.closest("details") ?? null) d.open = true;
      el.scrollIntoView();
    };
    // The same link tapped twice fires no hashchange, so open the list on the tap itself.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (a && idOf(a.getAttribute("href") || "") === ALL && (a.getAttribute("href") || "").startsWith("#")) openAll();
    };
    open();
    addEventListener("hashchange", open);
    document.addEventListener("click", onClick, true);
    return () => { removeEventListener("hashchange", open); document.removeEventListener("click", onClick, true); };
  }, []);
  return null;
}
