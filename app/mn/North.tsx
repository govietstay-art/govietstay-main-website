import { mn } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
const info: Record<string, string[]> = {
  "HN-CITY": [
    "Ханой хотын нэг өдөр",
    "Хуучин хорооллоос гарч Чан Куок сүм, Хо Ши Миний бунхны орчим, Нэг баганат сүмээр орно. Музейн амралтын өдрийг шалгаарай.",
  ],
  "NB-HOALU": [
    "Нинь Бинь · Хоа Лы ба Там Кок",
    "Эртний нийслэлээр аялж, завиар 1.5 цаг орчим явна. Муа агуйн харах цэг хүртэл 500 шахам гишгүүртэй.",
  ],
  "NB-BAIDINH": [
    "Бай Динь сүм ба Чан Ан",
    "Сүмийн цахилгаан тэрэг, буфет хоол, агуйн дундуур хоёр цаг орчим завиар аялна. Муа уулын шатыг тооцоорой.",
  ],
  "HL-DAY": [
    "Халонг булангийн усан аялал",
    "Ханойгоос өглөө гарч Туан Чауд хөлөгт сууна. Усанд өнгөрүүлэх хугацаа зургаан цаг орчим. Каяк эсвэл хулсан завийг лавлаарай.",
  ],
  "SAPA-2D": [
    "Сапа · Хоёр өдөр, нэг шөнө",
    "Кат Кат тосгон руу очиж буцахад зургаан км орчим алхана. Маргааш нь Фансипаны дүүжин замаас цааш 600 орчим гишгүүр бий.",
  ],
  "HN-NOIBAI": [
    "Ной Бай нисэх буудлын унаа",
    "Нислэгийн дугаар, буух цаг, хаяг, ачааныхаа тоог явуулж машинаа тохироорой.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Хойд Вьетнам</p>
      <h2>Ханойгоос хаашаа явах вэ?</h2>
      <p>
        Доорх үнэ баримжаа болно. Баярын нэмэгдэл, хүүхдийн үнэ, нийт дүнг
        аяллын өдрөөр баталгаажуулна.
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
                    <strong>Үнэ лавлах</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {mn(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult" ? "том хүн" : "нэг талын машин"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        120 см-ээс эхлэн том хүний үнэ. Хоёр том хүн тутамд нэг
                        хүүхдэд өндрөөр нь тооцно. Хоёр дахь хүүхэд том хүний
                        үнийн {t.secondChildFull ? "100%" : "50%"}-ийг төлнө.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Дэлгэрэнгүй (англи) →
                    </a>
                    <a href={"#tour-" + t.code}>Хүсэлт илгээх (англи) →</a>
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
