"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isSaveable, useFavorites } from "../../lib/russia/favorites";
import s from "./favorites.module.css";

// Floating "save this page" heart for saveable /ru pages. Device-local only.
export default function RuSavePage() {
  const path = usePathname() || "";
  const fav = useFavorites();
  if (!isSaveable(path)) return null;
  const on = fav.has(path);
  const count = fav.list.length;
  return (
    <div className={s.dock}>
      <button
        type="button"
        className={`${s.heart} ${on ? s.on : ""}`}
        aria-pressed={on}
        aria-label={on ? "Убрать из избранного" : "Сохранить в избранное"}
        onClick={() => fav.toggle({ href: path, title: document.title })}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-4.600-9.300-9.100C1 8.500 3 5 6.400 5c2 0 4.400 1 5.600 3 1.200-2 3.600-3 5.600-3C21 5 23 8.500 21.300 11.900 19 16.400 12 21 12 21z" /></svg>
        <span className={s.label}>{on ? "В избранном" : "Сохранить"}</span>
      </button>
      {count > 0 && <Link href="/ru/favorites" className={s.count}><span className={s.countWord}>Избранное · </span>{count}</Link>}
    </div>
  );
}
