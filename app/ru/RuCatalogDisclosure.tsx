"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import styles from "./RussianHome.module.css";

// Keeps the long tour catalogue in the HTML (prices, SEO) but folded by
// default, so a guest reaches trust, payment and contacts without scrolling
// past ~18,000 px of tour cards on a phone. Opens itself when a link points
// to one of its sections (e.g. #nha-trang-packages).

const groups = [
  { id: "signature-packages", t: "Маршруты на 2–4 дня", d: "Дананг, Хойан, Хюэ, Бана Хиллс" },
  { id: "ru-tours", t: "Экскурсии в Дананге", d: "Бана Хиллс, остров Чам, Хойан, Хюэ" },
  { id: "phu-quoc-tours", t: "Фукуок", d: "Острова, рыбалка, закат, север и юг" },
  { id: "nha-trang-packages", t: "Из Нячанга в Дананг", d: "Поездки на 1–3 дня" },
] as const;

const ids: readonly string[] = groups.map((g) => g.id);

// Keep the complete catalogue in the server HTML. Its interactive bundle
// can load independently of the header, contact actions and primary copy.
const Catalog = lazy(() =>
  import("./RussianHomeClient").then(({ RussianTourCatalog }) => ({
    default: RussianTourCatalog,
  })),
);

// Wait for the shared section to be mounted before scrolling. On a cold
// navigation the browser can restore scroll position during hydration.
function CatalogReady({ notify }: { notify: (ready: boolean) => void }) {
  useEffect(() => notify(true), [notify]);
  return null;
}

export default function RuCatalogDisclosure() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    const check = () => {
      let id: string;
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        // A truncated shared URL must not break hydration or later clicks.
        return;
      }
      if (id === "catalog" || ids.includes(id)) {
        setOpen(true);
        setTarget(id);
      }
    };
    // Same-page links (hero, bottom bar, Nha Trang card) may point here even
    // when the hash is already set, so listen to clicks as well as hashchange.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      const id = a?.getAttribute("href")?.slice(1);
      if (id && (id === "catalog" || ids.includes(id))) {
        setOpen(true);
        setTarget(id);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", check);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (!open || !target || !ready) return;
    const id = requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({ block: "start" });
      setTarget(null);
    });
    return () => cancelAnimationFrame(id);
  }, [open, target, ready]);

  return (
    <div id="catalog" className={styles.catalogBox}>
      <div className={styles.catalogTeaser}>
        <p className={styles.catalogLead}>
          <b>Забронировать экскурсию</b>
          Выберите направление — откроются программы, цены и кнопка бронирования. Итоговую сумму подтверждаем письменно до оплаты.
        </p>
        <ul className={styles.catalogGroups}>
          {groups.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
              >
                <b>{g.t}</b>
                <span>{g.d}</span>
                <em>Цены и бронирование →</em>
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className={styles.catalogToggle} aria-expanded={open} aria-controls="ru-catalog-body" onClick={() => setOpen((v) => !v)}>
          {open ? "Свернуть программы" : "Все экскурсии и цены"}
        </button>
      </div>
      <div id="ru-catalog-body" className={styles.catalog} data-open={open ? "true" : "false"}>
        <Suspense fallback={<p role="status">Загружаем экскурсии и цены…</p>}>
          <Catalog />
          <CatalogReady notify={setReady} />
        </Suspense>
      </div>
    </div>
  );
}
