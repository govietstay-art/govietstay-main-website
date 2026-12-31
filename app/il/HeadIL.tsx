import type { ReactNode } from "react";
import "../../components/b/home/BHome.css";
import s from "../in/Hub.module.css";
import m from "./Market.module.css";
import { quote } from "./Tours";

export const paper = `gvsb ${s.hub} ${m.market}`;

export function Header() {
  return (
    <header className="w top">
      <a className="brand" href="/il">
        <img
          src="/b/img/logo.webp"
          width="44"
          height="44"
          loading="lazy"
          alt=""
        />
        <span>
          GoVietStay<small>וייטנאם בעברית</small>
        </span>
      </a>
      <nav>
        <a href="/il#rutas">מסלולים</a>
        <a href="/il#sueltos">שירותים בנפרד</a>
        <a href="/il#tours">סיורים</a>
        <a href="/il#services">כרטיסים והסעות</a>
        <a href="/il#guides">מדריכים</a>
      </nav>
      <div className="rt">
        <a className="hdr-wa" href={quote("וייטנאם")}>
          WhatsApp
        </a>
      </div>
    </header>
  );
}

export function Ltr({ children }: { children: ReactNode }) {
  return (
    <bdi className={m.ltr} dir="ltr">
      {children}
    </bdi>
  );
}
