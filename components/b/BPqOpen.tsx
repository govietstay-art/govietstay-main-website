"use client";
/** Phu Quoc tours: "View details" opens the chosen tour's row in "Tour details" (27/12, David's video 19:22).
 *  The cards link to #detail-<slug>; a closed <details> does not open by itself, so open it on click,
 *  on a direct #detail- link and on back/forward. */
import { useEffect } from "react";
export default function BPqOpen() {
  useEffect(() => {
    const open = (id: string) => {
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) { el.open = true; return el; }
      return null;
    };
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id.startsWith("detail-")) return;
      const el = open(id);
      if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#detail-"]');
      if (a) open(decodeURIComponent((a.getAttribute("href") || "").slice(1)));
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    document.addEventListener("click", onClick, true);
    return () => { removeEventListener("hashchange", fromHash); document.removeEventListener("click", onClick, true); };
  }, []);
  return null;
}
