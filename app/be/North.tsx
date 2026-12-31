import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
export const info: Record<string, string[]> = {
  "HN-CITY": [
    "Дзень у Ханоі",
    "Стары квартал, пагада Чанкуок, маўзалей Хашыміна і пагада на адным слупе. Спытайце пра замены ў дні закрыцця музеяў.",
  ],
  "NB-HOALU": [
    "Ніньбінь, Хоалы і Тамкок",
    "Старая сталіца і каля паўтары гадзіны на лодцы. Да агляднай пляцоўкі Муа каля 500 прыступак.",
  ],
  "NB-BAIDINH": [
    "Пагада Байдзінь і Чанган",
    "Электрамабіль да храма, шведскі стол і каля дзвюх гадзін на лодцы па пячорах. На Муа ёсць прыступкі.",
  ],
  "HL-DAY": [
    "Круіз па бухце Халонг",
    "Раніцай з Ханоя ў порт Туанчау. Каля шасці гадзін на вадзе. Спытайце пра каяк ці бамбукавую лодку.",
  ],
  "SAPA-2D": [
    "Два дні ў Сапе з начлегам",
    "Пешшу да вёскі Каткат і назад каля 6 км. На другі дзень пасля канатнай дарогі да вяршыні Фансіпан застаецца каля 600 прыступак.",
  ],
  "HN-NOIBAI": [
    "Трансфер з аэрапорта Нойбай",
    "Для падбору аўто ўкажыце нумар рэйса, час прылёту, адрас і колькасць сумак.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Поўнач В’етнама</p>
      <h2>Куды паехаць з Ханоя?</h2>
      <p>
        Цэны арыенціровачныя. Да аплаты праверце агульны кошт, дзіцячыя тарыфы і
        даплаты ў святочныя дні.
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
                    <strong>Удакладніць кошт</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "дарослы"
                          : "за аўто ў адзін бок"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        Да 1 м — бясплатна, ад 1 м да 1,2 м — 50 % без уваходных
                        квіткоў. Ад 120 см дзейнічае дарослы тарыф. На дваіх
                        дарослых адно дзіця аплачваецца паводле росту. За другое
                        дзіця бяруць {t.secondChildFull ? "100 %" : "50 %"}{" "}
                        дарослага тарыфу.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Падрабязнасці па-англійску →
                    </a>
                    <a href={"#tour-" + t.code}>Запытаць цану →</a>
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
