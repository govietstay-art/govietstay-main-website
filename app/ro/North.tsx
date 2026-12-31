import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
export const info: Record<string, string[]> = {
  "HN-CITY": [
    "Hanoi într-o zi",
    "Din cartierul vechi la pagoda Tran Quoc, mausoleul lui Ho Chi Minh și Pagoda pe un Singur Stâlp. Verifică alternativele în zilele când muzeele sunt închise.",
  ],
  "NB-HOALU": [
    "Hoa Lu și Tam Coc",
    "Fosta capitală și o plimbare cu barca de aproximativ o oră și jumătate. La punctul panoramic Mua sunt circa 500 de trepte.",
  ],
  "NB-BAIDINH": [
    "Bai Dinh și Trang An",
    "Cu mașinuța electrică la templu, prânz tip bufet și aproximativ două ore cu barca prin peșteri. Ia în calcul treptele de la Mua.",
  ],
  "HL-DAY": [
    "Croazieră de o zi în golful Ha Long",
    "Din Hanoi la Tuan Chau, apoi în jur de șase ore pe apă. Întreabă despre caiac sau barca de bambus.",
  ],
  "SAPA-2D": [
    "Două zile în Sa Pa",
    "Circa șase kilometri pe jos până la Cat Cat și înapoi. A doua zi, după telecabina spre Fansipan, mai sunt circa 600 de trepte.",
  ],
  "HN-NOIBAI": [
    "Transfer de la aeroportul Noi Bai",
    "Trimite numărul zborului, ora sosirii, adresa și numărul bagajelor.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Nordul Vietnamului</p>
      <h2>Excursii și transferuri din Hanoi</h2>
      <p>
        Tarife orientative. Cere o ofertă pentru tot grupul, inclusiv copii și
        eventuale suplimente de sărbători.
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
                    <strong>Preț la cerere</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "adult"
                          : "mașină, un singur sens"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        De la 120 cm se achită prețul unui adult. La doi adulți,
                        un copil beneficiază de tarif în funcție de înălțime.
                        Pentru al doilea copil se achită{" "}
                        {t.secondChildFull ? "100%" : "50%"} din tariful de
                        adult.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Detalii în engleză →
                    </a>
                    <a href={"#tour-" + t.code}>Cere ofertă →</a>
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
