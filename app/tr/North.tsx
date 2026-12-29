import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
const info: Record<string, string[]> = {
  "HN-CITY": [
    "Hanoi’de bir gün",
    "Eski Mahalle’den hareketle Tran Quoc Tapınağı, Ho Chi Minh Mozolesi çevresi ve Tek Sütunlu Pagoda. Müzelerin kapalı olduğu günlerde alternatifleri sorun.",
  ],
  "NB-HOALU": [
    "Ninh Binh · Hoa Lu ve Tam Coc",
    "Eski başkent ve yaklaşık 1,5 saatlik tekne turu. Mua seyir noktasına çıkışta yaklaşık 500 basamak var.",
  ],
  "NB-BAIDINH": [
    "Bai Dinh Tapınağı ve Trang An",
    "Elektrikli araçla tapınak ziyareti, açık büfe öğle yemeği ve mağaralarda yaklaşık iki saatlik tekne turu. Mua’daki basamakları hesaba katın.",
  ],
  "HL-DAY": [
    "Ha Long Körfezi’nde tekne turu",
    "Sabah Hanoi’den hareket, Tuan Chau’dan tekneye biniş. Denizde yaklaşık altı saat geçirirsiniz. Kano veya bambu tekne seçeneğini sorun.",
  ],
  "SAPA-2D": [
    "Sa Pa · İki gün, bir gece",
    "Cat Cat köyüne gidiş dönüş yaklaşık altı kilometre yürünür. Ertesi gün Fansipan teleferiğinden sonra zirveye doğru yaklaşık 600 basamak var.",
  ],
  "HN-NOIBAI": [
    "Noi Bai Havalimanı transferi",
    "Uçuş numaranızı, iniş saatinizi, adresinizi ve bagaj sayınızı ileterek araç tipini netleştirin.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Kuzey Vietnam</p>
      <h2>Hanoi’den nereye gidilir?</h2>
      <p>
        Aşağıdaki fiyatlar referans içindir. Tatil farkını, çocuk ücretini ve
        grup toplamını seyahat tarihinize göre teyit edin.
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
                    <strong>Teklif alın</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "yetişkin"
                          : "araç başı, tek yön"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        120 cm ve üzeri yetişkin sayılır. İki yetişkin başına
                        bir çocuk için boya göre çocuk tarifesi uygulanır.
                        İkinci çocuk için yetişkin ücretinin{" "}
                        {t.secondChildFull ? "%100’ü" : "%50’si"} alınır.
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Ayrıntılar (İngilizce) →
                    </a>
                    <a href={"#tour-" + t.code}>
                      Teklif isteyin (İngilizce form) →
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
