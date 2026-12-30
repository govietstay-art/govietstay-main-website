import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
const info: Record<string, string[]> = {
  "HN-CITY": [
    "Dzień w Hanoi",
    "Ze Starej Dzielnicy do pagody Tran Quoc, w okolice mauzoleum Ho Chi Minha i do Pagody na Jednej Kolumnie. Zapytaj o plan na dzień zamknięcia muzeów.",
  ],
  "NB-HOALU": [
    "Ninh Binh, Hoa Lu i Tam Coc",
    "Dawna stolica i około 1,5 godziny w łodzi. Na punkt widokowy Mua prowadzi około 500 stopni.",
  ],
  "NB-BAIDINH": [
    "Pagoda Bai Dinh i Trang An",
    "Przejazd pojazdem elektrycznym do świątyni, bufet obiadowy i około dwóch godzin łodzią przez jaskinie. Uwzględnij schody na Mua.",
  ],
  "HL-DAY": [
    "Rejs po zatoce Ha Long",
    "Rano wyjazd z Hanoi, wejście na pokład w Tuan Chau. Na wodzie około sześciu godzin. Zapytaj o kajak lub bambusową łódź.",
  ],
  "SAPA-2D": [
    "Sa Pa w dwa dni z noclegiem",
    "Spacer do wioski Cat Cat i z powrotem to około 6 km. Drugiego dnia po wjeździe kolejką na Fansipan zostaje około 600 stopni w kierunku szczytu.",
  ],
  "HN-NOIBAI": [
    "Transfer z lotniska Noi Bai",
    "Podaj numer lotu, godzinę przylotu, adres i liczbę walizek, by dobrać pojazd.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Północ Wietnamu</p>
      <h2>Dokąd pojechać z Hanoi?</h2>
      <p className={s.note}>
        Po locie z Warszawy zostaw pierwszy dzień na odbiór z lotniska Noi Bai,
        odpoczynek i krótki spacer. Drugiego dnia poznaj Hanoi, a na trzeci
        wybierz łódź w Ninh Binh albo rejs po zatoce Ha Long. Nie planuj lotu
        na ten sam wieczór. Na dalszą część krótszego urlopu wybierz jedną bazę
        – Da Nang lub Ho Chi Minh.
      </p>
      <p>
        Ceny orientacyjne. Przed wpłatą potwierdź koszt dla całej grupy, zniżki
        dla dzieci i ewentualną dopłatę świąteczną.
      </p>
      <div className={s.lists}>
        {[NORTH_TOURS.slice(0, 3), NORTH_TOURS.slice(3)].map((group) => (
          <div key={group[0].code}>
            {group.map((t) => {
              const [title, desc] = info[t.code],
                img = t.cardPhoto || t.heroPhoto || t.photo;
              return (
                <details data-code={t.code} key={t.code}>
                  <summary>
                    {!img.credit && (
                      <img
                        alt=""
                        loading="lazy"
                        className={s.thumb}
                        src={img.src + "-640w.webp"}
                      />
                    )}
                    {title}
                    <strong>Zapytaj o cenę</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "dorosły"
                          : "auto w jedną stronę"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        Od 120 cm obowiązuje cena dla dorosłych. Na dwoje
                        dorosłych jedno dziecko może skorzystać z taryfy
                        zależnej od wzrostu. Drugie dziecko płaci{" "}
                        {t.secondChildFull ? "100%" : "50%"} ceny dla dorosłych.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Szczegóły po angielsku →
                    </a>
                    <a href={"#tour-" + t.code}>
                      Poproś o wycenę (formularz po angielsku) →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>WhatsApp →</a>
                  </div>
                </details>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
