import programs from "./tours.id.json";
import terms from "./terms.id.json";
const localize = (v: string) => terms[v as keyof typeof terms] ?? v;
import { EN_TOURS } from "../../lib/enTourCatalog";
import { tours } from "../../lib/homeTours";
import { PHU_QUOC_TOUR_DETAILS } from "../../lib/phuQuocTourDetails";
import photos from "../in/photos.json";
import s from "../in/Hub.module.css";
export const quote = (topic: string) =>
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    `Hai, saya dari Indonesia (/id). Berapa biaya tur privat untuk ${topic}? Tanggal … Hotel … Dewasa … Anak (umur dan tinggi) … Kebutuhan mobilitas, makanan dan bahasa … Mohon rincian total biaya rombongan, layanan yang termasuk, biaya tambahan dan ketentuan pembatalan sebelum membayar uang muka.`,
  );
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours() {
  return (
    <section className="w sec" id="tours">
      <p className="ey">Tur sehari dan wisata pulau</p>
      <h2>Berapa biaya tur untuk sekeluarga?</h2>
      <p>
        Pilih tur untuk melihat rencana perjalanan dan contoh total untuk empat
        orang dewasa. Ubah jumlah peserta di formulir berbahasa Inggris. Tur
        gabungan diikuti peserta lain. Minta penawaran terpisah untuk mobil atau
        pemandu khusus keluarga Anda.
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
                ? "Privat"
                : t.code === "DN-SUNSET"
                  ? "Paket pelayaran"
                  : "Tur gabungan";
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
                      {format} · {localize(local?.duration ?? island.time)}
                    </small>
                    <strong>
                      {t.mode === "quote"
                        ? "Minta penawaran"
                        : "Dari " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " per orang dewasa"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{localize(o.label)}</b> · Dewasa {money(o.adult)} ·
                          Anak{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "atas permintaan"}
                          <br />4 dewasa · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>
                      Cantumkan usia dan tinggi setiap anak untuk pengecekan
                      tarif.
                    </p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "Minta harga rombongan"
                        : "Cek tanggal dan biaya rombongan"}{" "}
                      →
                    </a>
                    <a href={quote(t.code + " · " + title)}>
                      Minta harga tur privat melalui WhatsApp →
                    </a>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>Termasuk</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(localize)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>Tidak termasuk</b> ·{" "}
                          {local.notIncluded.map(localize).join(" · ")}
                        </p>
                        <p>
                          Syarat anak ·{" "}
                          {local.childPolicy
                            .filter((x) => !x.includes("VND"))
                            .map(localize)
                            .join(" ")}
                        </p>
                      </>
                    ) : (
                      island.noteEn && <p>{localize(island.noteEn)}</p>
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
