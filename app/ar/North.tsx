import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
const info: Record<string, string[]> = {
  "HN-CITY": [
    "يوم في هانوي",
    "من الحي القديم إلى معبد تران كوك ومحيط ضريح هو تشي منه ومعبد العمود الواحد. اسألوا عن البدائل في أيام إغلاق المتاحف.",
  ],
  "NB-HOALU": [
    "نينه بينه وهوا لو وتام كوك",
    "العاصمة القديمة ثم نحو ساعة ونصف بالقارب. الصعود إلى مطل موا يتطلب نحو 500 درجة.",
  ],
  "NB-BAIDINH": [
    "معبد باي دينه وترانغ آن",
    "عربة كهربائية لزيارة المعبد وبوفيه غداء ونحو ساعتين بالقارب عبر الكهوف. خذوا درج موا في الحسبان.",
  ],
  "HL-DAY": [
    "رحلة خليج ها لونغ",
    "صباحًا من هانوي ثم الإبحار من توان تشاو لنحو ست ساعات. اسألوا عن الكاياك أو قارب الخيزران.",
  ],
  "SAPA-2D": [
    "سابا في يومين وليلة",
    "نحو ستة كيلومترات مشيًا ذهابًا وعودة إلى قرية كات كات. في اليوم التالي نحو 600 درجة بعد تلفريك فانسيبان باتجاه القمة.",
  ],
  "HN-NOIBAI": [
    "النقل من مطار نوي باي",
    "أرسلوا رقم الرحلة وموعد الوصول والعنوان وعدد الحقائب لاختيار السيارة.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">شمال فيتنام</p>
      <h2>إلى أين تنطلقون من هانوي؟</h2>
      <p>
        الأسعار استرشادية. أكّدوا سعر الأطفال وإجمالي المجموعة وأي فرق في العطلات
        لتاريخكم.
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
                    <strong>اطلبوا السعر</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "بالغ"
                          : "للسيارة في اتجاه واحد"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        يُحسب من يبلغ طوله 120 سم فأكثر كبالغ. لكل بالغين طفل
                        واحد بتعرفة الأطفال حسب الطول. يُحسب الطفل الثاني بنسبة{" "}
                        {t.secondChildFull ? "100%" : "50%"} من سعر البالغ.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      التفاصيل بالإنجليزية ←
                    </a>
                    <a href={"#tour-" + t.code}>طلب عرض سعر (بالإنجليزية) ←</a>
                    <a href={quote(t.code + " " + t.name)}>WhatsApp ←</a>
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
