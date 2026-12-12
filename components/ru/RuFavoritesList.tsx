"use client";
import Link from "next/link";
import { useState } from "react";
import { useFavorites, type FavoriteKind } from "../../lib/russia/favorites";
import { RU_CONTACT, ruTelegram } from "../../lib/russia/channels";
import ru from "./ru2027.module.css";
import s from "./favorites.module.css";

const KIND: Record<FavoriteKind, string> = { tour: "Экскурсия", place: "Место", guide: "Статья", page: "Страница" };
const ORIGIN = "https://www.govietstay.com";

export default function RuFavoritesList() {
  const fav = useFavorites();
  const [copied, setCopied] = useState(false);
  const text = "Мой список GoVietStay:\n" + fav.list.map((f) => `• ${f.title} — ${ORIGIN}${f.href}`).join("\n");
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* clipboard blocked */ }
  };
  if (!fav.list.length) {
    return (
      <div className={s.empty}>
        <p style={{ margin: 0 }}>Пока ничего не сохранено. Нажмите «Сохранить» на странице экскурсии, места или статьи — она появится здесь.</p>
        <div className={s.tools}>
          <Link className={`${ru.btnGhost}`} href="/ru#catalog">Экскурсии и цены</Link>
          <Link className={`${ru.btnGhost}`} href="/ru/aktualno">Статьи</Link>
        </div>
      </div>
    );
  }
  const wa = `${RU_CONTACT.whatsapp.split("?")[0]}?text=${encodeURIComponent("Здравствуйте! Хочу обсудить сохранённое с сайта GoVietStay.\n" + text.split("\n").slice(1).join("\n"))}`;
  return (
    <>
      <ul className={s.list}>
        {fav.list.map((f) => (
          <li key={f.href} className={s.item}>
            <Link href={f.href}><span className={s.kind}>{KIND[f.kind]}</span>{f.title}</Link>
            <button type="button" className={s.rm} onClick={() => fav.remove(f.href)} aria-label={`Убрать: ${f.title}`}>Убрать</button>
          </li>
        ))}
      </ul>
      <div className={s.tools}>
        <button type="button" className={`${ru.btnGhost}`} onClick={copy}>{copied ? "Скопировано" : "Скопировать список"}</button>
        <a className={`${ru.btnTg}`} href={ruTelegram("favorites_list")} target="_blank" rel="noopener noreferrer">Обсудить в Telegram</a>
        <a className={`${ru.btnWa}`} href={wa} target="_blank" rel="noopener noreferrer">Отправить список в WhatsApp</a>
        <button type="button" className={s.rm} onClick={fav.clear}>Очистить</button>
      </div>
      <p className={s.note}>Список хранится только в этом браузере, на вашем устройстве. Аккаунт не нужен, мы ничего не получаем, пока вы сами не отправите сообщение. В Telegram можно вставить скопированный список.</p>
    </>
  );
}
