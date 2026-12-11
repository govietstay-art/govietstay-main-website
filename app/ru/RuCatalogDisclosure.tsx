"use client";

import { useEffect, useState } from "react";
import styles from "./RussianHome.module.css";

// Keeps the long tour catalogue in the HTML (prices, SEO) but folded by
// default, so a guest reaches trust, payment and contacts without scrolling
// past ~18,000 px of tour cards on a phone. Opens itself when a link points
// to one of its sections (e.g. #nha-trang-packages).

const groups = [
  { id: "signature-packages", t: "Маршруты на 2–4 дня", d: "Дананг, Хойан, Хюэ, Ba Na Hills" },
  { id: "ru-tours", t: "Экскурсии в Дананге", d: "Ba Na Hills, остров Чам, Хойан, Хюэ" },
  { id: "phu-quoc-tours", t: "Фукуок", d: "Острова, рыбалка, закат, север и юг" },
  { id: "nha-trang-packages", t: "Из Нячанга в Дананг", d: "Поездки на 1–3 дня" },
] as const;

const ids: readonly string[] = groups.map((g) => g.id);

export default function RuCatalogDisclosure({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    const check = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id === "catalog" || ids.includes(id)) {
        setOpen(true);
        setTarget(id);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  useEffect(() => {
    if (!open || !target) return;
    const el = document.getElementById(target);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
    setTarget(null);
  }, [open, target]);

  return (
    <div id="catalog" className={styles.catalogBox}>
      <div className={styles.catalogTeaser}>
        <p className={styles.catalogLead}>
          <b>Готовые программы с ценами</b>
          Цена указана заранее, программу и итоговую сумму подтверждаем письменно до оплаты.
        </p>
        <ul className={styles.catalogGroups}>
          {groups.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                onClick={() => {
                  setOpen(true);
                  setTarget(g.id);
                }}
              >
                <b>{g.t}</b>
                <span>{g.d}</span>
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className={styles.catalogToggle} aria-expanded={open} aria-controls="ru-catalog-body" onClick={() => setOpen((v) => !v)}>
          {open ? "Свернуть программы" : "Показать все программы и цены"}
        </button>
      </div>
      <div id="ru-catalog-body" className={styles.catalog} data-open={open ? "true" : "false"}>
        {children}
      </div>
    </div>
  );
}
