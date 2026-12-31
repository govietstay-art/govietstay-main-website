import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
const info: Record<string, string[]> = {
  "HN-CITY": [
    "Ханой за один день",
    "Від старого кварталу до пагоди Чан Куок, мавзолею Хо Ши Міна й пагоди на одній колоні. У дні, коли мавзолей зачинено, запитайте про заміну.",
  ],
  "NB-HOALU": [
    "Хоалу і Тамкок",
    "Стародавня столиця й близько півтори години на човні серед карстових скель. До оглядового майданчика Ханг Муа — майже 500 сходинок.",
  ],
  "NB-BAIDINH": [
    "Бай Дінь і Чанган",
    "Електрокаром до пагоди, обід-буфет і близько двох годин на човні печерами. Пам’ятайте про сходи на Ханг Муа.",
  ],
  "HL-DAY": [
    "Одноденний круїз бухтою Халонг",
    "З Ханоя до порту Туанчау і близько шести годин на воді. Візьміть паспорт для квитка в бухту.",
  ],
  "SAPA-2D": [
    "Сапа за два дні",
    "Близько шести кілометрів до села Кат Кат і назад. На другий день після канатної дороги на Фансіпан — ще приблизно 600 сходинок.",
  ],
  "HN-NOIBAI": [
    "Трансфер з аеропорту Нойбай",
    "Надішліть номер рейсу, час прильоту, адресу й кількість валіз. Термінал T1 чи T2 — водій зв’яжеться з вами.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Північний В’єтнам</p>
      <h2>Поїздки з Ханоя</h2>
      <p>
        Це орієнтовні ціни для звичайних днів. У свята ціни вищі або
        розраховуються окремо — завжди запитуйте пропозицію з дитячими
        тарифами й доплатами.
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
                    <strong>Ціна на запит</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "дорослий"
                          : "авто, в один бік"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        Від 120 см — дорослий тариф. На двох дорослих одна
                        дитина платить за зростом. Друга дитина платить{" "}
                        {t.secondChildFull ? "100 %" : "50 %"} дорослого
                        тарифу.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Деталі (англійською) →
                    </a>
                    <a href={"#tour-" + t.code}>Запросити пропозицію (англійською) →</a>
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
