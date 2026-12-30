import "../../components/b/home/BHome.css";
import s from "../in/Hub.module.css";
import m from "./Market.module.css";
import { quote } from "./Tours";
export const paper = `gvsb ${s.hub} ${m.market}`;
export function Header() {
  return (
    <header className="w top">
      <a className="brand" href="/pl">
        <img
          src="/b/img/logo.webp"
          width="44"
          height="44"
          loading="lazy"
          alt=""
        />
        <span>
          GoVietStay<small>Wietnam po polsku</small>
        </span>
      </a>
      <nav>
        <a href="/pl#guides">Przewodniki</a>
        <a href="/pl#tours">Wycieczki</a>
        <a href="/pl#services">Bilety i przejazdy</a>
        <a href="/pl#budget">Budżet</a>
      </nav>
      <div className="rt">
        <a className="hdr-wa" href={quote("Vietnam")}>
          WhatsApp
        </a>
      </div>
    </header>
  );
}
export function Entry() {
  return (
    <aside className="mx-auto max-w-6xl p-5 text-base leading-7">
      <strong>Polski paszport i wyjazd turystyczny?</strong> Od 15 sierpnia 2025
      do 14 sierpnia 2028 r. obywatele Polski mogą wjechać bez wizy na
      maksymalnie 45 dni od dnia wjazdu, również indywidualnie. Paszport musi
      być ważny co najmniej 6 miesięcy w dniu wjazdu. Dla bezpieczeństwa zostaw
      6 miesięcy ważności po planowanym wyjeździe. Obowiązują pozostałe warunki
      wjazdu, w tym brak zakazu wjazdu.{" "}
      <a
        className="underline"
        href="https://www.gov.pl/web/wietnam/zwolnienie-z-obowiazku-posiadania-wizy-dla-pobytow-w-celach-turystycznych-nie-dluzszych-niz-45-dni"
      >
        Sprawdź komunikat ambasady
      </a>
      . Przy innym paszporcie, celu lub dłuższym pobycie sprawdź zasady osobno
      na{" "}
      <a className="underline" href="https://evisa.gov.vn/">
        oficjalnym portalu e-wiz
      </a>
      .{" "}
      <a className="underline" href="/pl">
        Wróć do planowania podróży
      </a>
      .
    </aside>
  );
}
