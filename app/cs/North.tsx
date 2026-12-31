import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
const info: Record<string, string[]> = {
  "HN-CITY": [
    "Den v Hanoji",
    "Ze Staré čtvrti k pagodě Tran Quoc, k Ho Či Minovu mauzoleu a k Pagodě na jednom sloupu. Zeptejte se na náhradní plán ve dnech, kdy jsou muzea zavřená.",
  ],
  "NB-HOALU": [
    "Ninh Binh, Hoa Lu a Tam Coc",
    "Bývalé hlavní město a přibližně 1,5 hodiny na lodi. Na vyhlídku Mua vede asi 500 schodů.",
  ],
  "NB-BAIDINH": [
    "Pagoda Bai Dinh a Trang An",
    "Elektrickým vozítkem ke chrámu, oběd formou bufetu a přibližně dvě hodiny lodí jeskyněmi. Počítejte se schody na Mua.",
  ],
  "HL-DAY": [
    "Plavba po zátoce Ha Long",
    "Ráno z Hanoje do přístavu Tuan Chau. Na vodě asi šest hodin. Zeptejte se na kajak nebo bambusovou loďku.",
  ],
  "SAPA-2D": [
    "Dva dny v Sa Pa s noclehem",
    "Procházka do vesnice Cat Cat a zpět měří asi 6 km. Druhý den po výjezdu lanovkou na Fansipan zbývá k vrcholu asi 600 schodů.",
  ],
  "HN-NOIBAI": [
    "Transfer z letiště Noi Bai",
    "Pro výběr auta uveďte číslo letu, přílet, adresu a počet zavazadel.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Sever Vietnamu</p>
      <h2>Kam z Hanoje?</h2>
      <p>
        Ceny jsou orientační. Před platbou ověřte celkovou cenu pro skupinu,
        dětské slevy a případný sváteční příplatek.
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
                    <strong>Cena na dotaz</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "dospělý"
                          : "auto jedním směrem"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        Od 120 cm platí cena pro dospělé. Na dva dospělé může
                        jedno dítě využít sazbu podle výšky. Druhé dítě platí{" "}
                        {t.secondChildFull ? "100 %" : "50 %"} ceny dospělého.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Podrobnosti v angličtině →
                    </a>
                    <a href={"#tour-" + t.code}>
                      Poptat cenu (formulář v angličtině) →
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
