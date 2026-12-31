import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
const info: Record<string, string[]> = {
  "HN-CITY": [
    "Hanoi in één dag",
    "Van de oude wijk naar de Tran Quoc-pagode, het mausoleum van Ho Chi Minh en de Eenpilaarpagode. Vraag naar alternatieven op sluitingsdagen.",
  ],
  "NB-HOALU": [
    "Hoa Lu en Tam Coc",
    "Bezoek de vroegere hoofdstad en vaar circa anderhalf uur door het karstlandschap. Naar het uitzichtpunt van Mua zijn het zo’n 500 treden.",
  ],
  "NB-BAIDINH": [
    "Bai Dinh en Trang An",
    "Met een elektrisch wagentje naar de tempel, lunchbuffet en circa twee uur varen langs grotten. Houd rekening met de trappen bij Mua.",
  ],
  "HL-DAY": [
    "Dagcruise in de Ha Longbaai",
    "Van Hanoi naar Tuan Chau en ongeveer zes uur op het water. Vraag of je kunt kajakken of mee kunt in een bamboeboot.",
  ],
  "SAPA-2D": [
    "Sa Pa in twee dagen",
    "Circa zes kilometer heen en terug naar Cat Cat. Op dag twee volgen na de kabelbaan naar Fansipan nog ongeveer 600 treden.",
  ],
  "HN-NOIBAI": [
    "Transfer vanaf Noi Bai",
    "Geef vluchtnummer, aankomsttijd, adres en aantal koffers door.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Noord-Vietnam</p>
      <h2>Op pad vanuit Hanoi</h2>
      <p>
        Dit zijn richtprijzen. Vraag altijd een offerte inclusief kindertarieven
        en eventuele feestdagentoeslagen.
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
                    <strong>Prijs op aanvraag</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "volwassene"
                          : "auto, enkele rit"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        Vanaf 120 cm geldt het volwassenentarief. Per twee
                        volwassenen geldt voor één kind de prijs op basis van
                        lengte. Een tweede kind betaalt{" "}
                        {t.secondChildFull ? "100 %" : "50 %"} van het
                        volwassenentarief.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Details (Engels) →
                    </a>
                    <a href={"#tour-" + t.code}>Offerte aanvragen (Engels) →</a>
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
