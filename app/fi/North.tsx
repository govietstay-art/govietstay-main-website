import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
const info: Record<string, string[]> = {
  "HN-CITY": [
    "Päivä Hanoissa",
    "Vanhastakaupungista Tran Quocin pagodille, Ho Chi Minhin mausoleumille ja Yhden pilarin pagodille. Kysy vaihtoehdoista museoiden sulkupäivinä.",
  ],
  "NB-HOALU": [
    "Ninh Binh, Hoa Lu ja Tam Coc",
    "Entinen pääkaupunki ja noin puolentoista tunnin veneretki. Muan näköalapaikalle on noin 500 porrasta.",
  ],
  "NB-BAIDINH": [
    "Bai Dinh ja Trang An",
    "Sähköautolla temppelille, buffetlounas ja noin kaksi tuntia veneellä luolissa. Varaudu portaisiin Mualla.",
  ],
  "HL-DAY": [
    "Risteily Ha Longin lahdella",
    "Aamulla Hanoista Tuan Chaun satamaan. Vesillä noin kuusi tuntia. Kysy melonnasta tai bambuveneestä.",
  ],
  "SAPA-2D": [
    "Kaksi päivää ja yö Sa Passa",
    "Kävelyä Cat Catin kylään ja takaisin noin 6 km. Toisena päivänä Fansipanin köysiradan jälkeen huipulle on vielä noin 600 porrasta.",
  ],
  "HN-NOIBAI": [
    "Kuljetus Noi Bain lentoasemalta",
    "Ilmoita lennon numero, saapumisaika, osoite ja laukkujen määrä auton valintaa varten.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Pohjois-Vietnam</p>
      <h2>Minne Hanoista?</h2>
      <p>
        Hinnat ovat suuntaa antavia. Varmista seurueen kokonaishinta, lasten
        hinnat ja mahdolliset pyhälisät ennen maksua.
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
                    <strong>Pyydä tarjous</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "aikuinen"
                          : "auto yhteen suuntaan"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        Vähintään 120 cm pitkiltä peritään aikuisen hinta. Kahta
                        aikuista kohden yksi lapsi saa pituuden mukaisen hinnan.
                        Toisesta lapsesta veloitetaan{" "}
                        {t.secondChildFull ? "100 %" : "50 %"} aikuisen
                        hinnasta.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Lisätiedot englanniksi →
                    </a>
                    <a href={"#tour-" + t.code}>
                      Pyydä tarjous (englanniksi) →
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
