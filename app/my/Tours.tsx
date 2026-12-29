import programs from "./tours.ms.json";
import terms from "./terms.ms.json";
const ms = (v: string) => terms[v as keyof typeof terms] ?? v;
import { EN_TOURS } from "../../lib/enTourCatalog";
import { tours } from "../../lib/homeTours";
import { PHU_QUOC_TOUR_DETAILS } from "../../lib/phuQuocTourDetails";
import photos from "../in/photos.json";
import s from "../in/Hub.module.css";
export const quote = (topic: string) =>
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    `Hai, saya dari Malaysia (/my). Boleh beri sebut harga persendirian untuk ${topic}? Tarikh … Hotel … Dewasa … Kanak-kanak (umur dan tinggi) … Keperluan pergerakan, makanan dan bahasa … Sila sahkan jumlah kumpulan, perkara yang termasuk, caj tambahan dan syarat pembatalan sebelum deposit.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours() {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Lawatan sehari dan percutian pulau</p>
      <h2>Berapakah kos untuk sekeluarga?</h2>
      <p>
        Pilih lawatan untuk melihat jadual dan contoh jumlah bagi empat dewasa.
        Ubah bilangan peserta dalam borang bahasa Inggeris. Lawatan berkumpulan
        boleh disertai tetamu lain. Untuk kereta atau pemandu pelancong khas
        bagi keluarga anda, minta sebut harga berasingan.
      </p>
      <div className={s.lists}>
        {(["central", "phu-quoc"] as const).map((region) => (
          <div key={region} id={region}>
            <h3>
              {region === "central" ? "Da Nang, Hoi An & Hue" : "Phu Quoc"}
            </h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "Persendirian"
                : t.code === "DN-SUNSET"
                  ? "Pakej pelayaran"
                  : "Berkumpulan";
              const { steps, title } =
                programs[t.code as keyof typeof programs];
              return (
                <details key={t.code} data-code={t.code}>
                  <summary>
                    <img
                      className={s.thumb}
                      loading="lazy"
                      alt=""
                      src={photos[t.code as keyof typeof photos]}
                    />
                    {title}
                    <small>
                      {format} · {ms(local?.duration ?? island.time)}
                    </small>
                    <strong>
                      {t.mode === "quote"
                        ? "Minta sebut harga"
                        : "Dari " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " seorang dewasa"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{ms(o.label)}</b> · Dewasa {money(o.adult)} ·
                          Kanak-kanak{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "atas permintaan"}
                          <br />4 dewasa · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>
                      Berikan umur dan ketinggian setiap anak untuk semakan
                      kelayakan.
                    </p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Minta sebut harga kumpulan"
                        : "Semak tarikh dan anggaran kumpulan"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " · " + title)}>
                      Minta harga persendirian melalui WhatsApp →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>Termasuk</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(ms)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Tidak termasuk</b> ·{" "}
                          {local.notIncluded.map(ms).join(" · ")}
                        </p>
                        <p>
                          Syarat kanak-kanak ·{" "}
                          {local.childPolicy
                            .filter((x) => !x.includes("VND"))
                            .map(ms)
                            .join(" ")}
                        </p>
                      </>
                    ) : (
                      island.noteEn && <p>{ms(island.noteEn)}</p>
                    )}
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
