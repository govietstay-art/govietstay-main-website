import { italyMarketConfig } from "../../lib/italyMarketConfig";

import Budget from "./Budget";
import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import "../../components/b/home/BHome.css";
import s from "../in/Hub.module.css";
import styles from "./Market.module.css";
import Postcard from "./Postcard";
import Tours, { quote } from "./Tours";
import Services from "./Services";
import RequestDialog from "./RequestDialog";

const url = "https://www.govietstay.com/id";
const title = "Paket Wisata Vietnam & Tur Privat Da Nang | GoVietStay";
const description =
  "Rencanakan liburan Vietnam dari Indonesia: Da Nang, Hoi An, Ba Na Hills, Hue dan Phu Quoc. Tur privat, antar-jemput bandara, kebutuhan makanan dan bantuan lokal.";
const whatsapp = (topic = "liburan Vietnam") =>
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    `Halo GoVietStay, saya ingin bertanya tentang ${topic}. Tanggal perjalanan: …\nDewasa / anak (usia): …\nHotel / tujuan: …\nKebutuhan makanan / bahasa pemandu: …\nSaya menemukan halaman Indonesia /id.`,
  );

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url, languages: hreflangFor(url, { "id-ID": url }) },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  openGraph: {
    type: "website",
    url,
    title,
    description,
    locale: "id_ID",
    siteName: "GoVietStay",
    images: [
      {
        url: "https://www.govietstay.com/og/hoi-an.jpg",
        alt: "Suasana malam di Hoi An, Vietnam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://www.govietstay.com/og/hoi-an.jpg"],
  },
  other: { "content-language": "id-ID" },
};

const price = (key: string) =>
  new Intl.NumberFormat("id-ID").format(italyMarketConfig.prices[key].vnd) +
  " VND";
const itinerary = [
  [
    "Hari 1 · Tiba & bersantai",
    "Antar-jemput bandara, check-in dan waktu santai di sekitar hotel atau Pantai My Khe. Sesuaikan dengan jam penerbangan.",
  ],
  [
    "Hari 2 · Ba Na Hills",
    "Luangkan satu hari untuk Golden Bridge dan area pegunungan. Cek cuaca serta paket tiket sebelum menentukan jam berangkat.",
  ],
  [
    "Hari 3 · Hoi An sore–malam",
    "Pagi bebas. Sore ke Coconut Forest, lalu kota tua Hoi An untuk menikmati lampion. Waktu makan dan pulang disepakati sebelumnya.",
  ],
  [
    "Hari 4 · Pilih sesuai energi",
    "Bersantai, belanja di Han Market atau kunjungan singkat jika waktu cukup. Hue atau Cham Island lebih cocok saat tersedia satu hari tambahan penuh.",
  ],
];
const faqs = [
  [
    "Apakah WNI perlu visa ke Vietnam?",
    "Sejak 15 Juli 2026, pemegang paspor biasa Indonesia dengan masa berlaku minimal enam bulan dapat berkunjung tanpa visa hingga 14 hari untuk wisata atau kunjungan keluarga. Untuk tujuan lain atau masa tinggal lebih lama, cek persyaratan visa sebelum berangkat.",
  ],
  [
    "Apakah perlu mengisi Pre-Arrival Information?",
    "Cek ketentuan bandara kedatangan dan maskapai untuk penerbangan Anda. Jika diminta, gunakan portal resmi imigrasi Vietnam. Periksa juga batas bagasi kabin dan bagasi tercatat pada setiap tiket.",
  ],
  [
    "Bisa bayar dengan QRIS di Vietnam?",
    "Jangan mengandalkan QRIS. Kami belum mengonfirmasi penerimaan QRIS. Siapkan dong Vietnam (VND) dan cek metode pembayaran serta biaya dengan bank dan penyedia layanan. Kalkulator rupiah di atas hanya untuk menyusun anggaran.",
  ],
  [
    "Apakah ada pemandu berbahasa Indonesia?",
    "Pemandu berbahasa Indonesia harus diminta dan dikonfirmasi untuk tanggal perjalanan. Jangan menganggapnya sudah termasuk. Bahasa pemandu dan biaya akan dijelaskan sebelum pembayaran.",
  ],
  [
    "Bisakah mengatur kebutuhan makanan halal?",
    "Sampaikan kebutuhan halal, alergi dan preferensi makanan saat bertanya. Kami akan mengecek pilihan tempat makan dan ketentuan paket. Menu tanpa babi tidak otomatis berarti bersertifikat halal; tanyakan sertifikasi jika itu penting bagi Anda.",
  ],
  [
    "Apakah harus membeli paket lengkap?",
    "Tidak. Anda bisa memesan antar-jemput bandara, mobil dengan sopir, tiket atau tur tertentu saja. Jika penerbangan dan hotel sudah dipesan, kirim detailnya agar rute menyesuaikan.",
  ],
  [
    "Apakah harga yang ditampilkan untuk tur privat?",
    "Harga mulai yang ditampilkan adalah untuk produk standar yang disebutkan, per orang dewasa. Tur privat dihitung terpisah berdasarkan jumlah tamu, mobil, pemandu, durasi dan tiket. Harga akhir, biaya anak dan layanan yang termasuk dikonfirmasi sebelum pembayaran.",
  ],
  [
    "Bagaimana jika cuaca berubah?",
    "Sampaikan tanggal dan prioritas perjalanan. Kegiatan laut mengikuti kondisi operasional; kegiatan gunung juga perlu mempertimbangkan cuaca. Pilihan perubahan, pembatalan dan pengembalian dana mengikuti ketentuan pemesanan yang dikonfirmasi.",
  ],
  [
    "Di mana mengecek informasi masuk Vietnam?",
    "Periksa informasi terbaru melalui sumber resmi imigrasi Vietnam sesuai paspor, durasi tinggal dan tujuan perjalanan Anda. Jangan menggunakan aturan untuk negara lain; hubungi kami jika perlu bantuan menemukan informasi resmi.",
  ],
];

export default function IndonesiaHub() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url,
    inLanguage: "id-ID",
    isPartOf: { "@id": "https://www.govietstay.com/#website" },
  };
  return (
    <main className={`gvsb ${s.hub} ${styles.market}`} lang="id-ID">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          }),
        }}
      />
      <header className="w top">
        <a className="brand" href="/id">
          <img
            fetchPriority="low"
            src="/b/img/logo.webp"
            width="44"
            height="44"
            alt=""
          />
          <span>
            GoVietStay<small>Bahasa Indonesia</small>
          </span>
        </a>
        <nav>
          <a href="#wisata">Destinasi</a>
          <a href="#tours">Tur</a>
          <a href="#services">Mobil & tiket</a>
          <a href="#kebutuhan">Makanan</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={whatsapp()}>
            WhatsApp
          </a>
        </div>
      </header>
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            Paket wisata Vietnam dari Indonesia
          </p>
          <h1>
            Vietnam, tanpa ribet. <i>Rencana perjalanan sesuai Anda.</i>
          </h1>
          <p className={s.note}>
            Sudah pesan tiket pesawat dan hotel? Pilih tur sehari, tiket wisata
            atau mobil dengan sopir. Untuk liburan keluarga, kirim jam tiba dan
            lokasi hotel agar kami bisa menyusun rute privat dan menghitung
            biaya seluruh rombongan.
          </p>
          <div className="hcta2">
            <a className="go" href={quote("liburan keluarga")}>
              Tanya biaya tur privat →
            </a>
            <a className="go" href="#tours">
              Lihat 28 tur
            </a>
          </div>
          <div className={s.jump}>
            <a href="#itinerary">Da Nang 4 hari</a>
            <a href="#phuquoc">Phu Quoc</a>
            <a href="#harga">VND ke IDR</a>
            <a href="#kebutuhan">Halal & salat</a>
            <a href="#pertanyaan">Visa WNI</a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="wisata">
        <p className="ey">Pilih tempat menginap</p>
        <h2>Liburan pertama ke Vietnam, mulai dari mana?</h2>
        <div className={s.grid}>
          <article>
            <img
              loading="lazy"
              src="/b/img/r-central.webp"
              alt="Jembatan Jepang di Hoi An"
            />
            <h3>Da Nang, Hoi An & Hue</h3>
            <p>
              Menginap di Da Nang (Danang) memudahkan Anda ke Ba Na Hills dan
              Hoi An tanpa pindah hotel. Sisihkan satu hari penuh untuk melihat
              istana dan makam kekaisaran di Hue.
            </p>
            <a href="#itinerary">Itinerary Da Nang 4 hari 3 malam →</a>
            <a href="#central">Tur dari Da Nang dan Hoi An</a>
          </article>
          <article id="phuquoc">
            <img
              loading="lazy"
              src="/b/img/r-pq.webp"
              alt="Pemandangan selatan Phu Quoc"
            />
            <h3>Phu Quoc</h3>
            <p>
              Selang-selingkan wisata pulau dengan hari santai di pantai. Cek
              area penjemputan hotel dan kondisi laut. TRIP 3 dan CABLE CAR TRIP
              dari John’s Tours adalah paket standar. Untuk menyewa kapal
              privat, minta harga terpisah.
            </p>
            <a href="#phu-quoc">Bandingkan tur pulau dan Hon Thom →</a>
            <a
              href={whatsapp(
                "TRIP 3 atau CABLE CAR TRIP dari John’s Tours dan area penjemputan",
              )}
            >
              Cek penjemputan
            </a>
          </article>
          <article>
            <img
              loading="lazy"
              src="/b/img/r-south.webp"
              alt="Vietnam bagian selatan"
            />
            <h3>Ho Chi Minh City, Ho Tram & Mui Ne</h3>
            <p>
              Setelah belanja di Saigon, pilih Ho Tram untuk bersantai di resor
              atau Mui Ne untuk bukit pasir. Long Thanh hanya untuk perencanaan.
              Ikuti kode bandara pada tiket pesawat Anda.
            </p>
            <div className={s.jump}>
              {["Saigon", "Ho Tram", "Mui Ne", "Long Thanh"].map((n) => (
                <a
                  key={n}
                  href={
                    "https://" +
                    n.toLowerCase().replace(" ", "") +
                    ".govietstay.com/" +
                    (n === "Ho Tram" ? "" : "en")
                  }
                >
                  {n} (EN) ↗
                </a>
              ))}
            </div>
          </article>
        </div>
        <aside className="north">
          <div>
            <h3>Hanoi, Teluk Ha Long atau singgah dengan kapal pesiar?</h3>
            <p>
              Dari Hanoi, bandingkan perjalanan sehari dan menginap di Teluk Ha
              Long (Halong Bay). Tanyakan jadwal kapal dan waktu kembali. Untuk
              penjemputan di pelabuhan, kirim nama kapal, terminal dan batas
              waktu naik kembali. Phu My dan Phuoc An berbeda lokasi.
            </p>
            <div className={s.jump}>
              <a href={whatsapp("rute Hanoi dan Teluk Ha Long")}>
                Tanya pilihan di Vietnam utara
              </a>
              <a href="/en/cruise-port-shore-excursions">
                Phu My, Phuoc An, Chan May & Tien Sa (EN) →
              </a>
              <a href="https://phumy.govietstay.com/en">Panduan Phu My (EN)</a>
            </div>
          </div>
        </aside>
      </section>
      <section className={s.dining} id="privat">
        <img
          className={styles.family}
          loading="lazy"
          src="/b/img/guests/golden-bridge-guest-family.webp"
          alt="Keluarga di Golden Bridge, Ba Na Hills"
        />
        <div>
          <p className="ey">Liburan ke Vietnam bersama anak</p>
          <h2>Tiga generasi, satu mobil</h2>
          <p>
            Kalau orang tua ingin beristirahat setelah makan siang, jadwalkan
            Hoi An menjelang sore. Kirim usia dan tinggi anak, jumlah koper
            serta kebutuhan kursi roda. Tanyakan jarak berjalan kaki dan akses
            tangga sebelum memilih rute.
          </p>
          <div className={s.jump}>
            <a href={quote("tur privat untuk tiga generasi")}>
              Susun tur privat
            </a>
            <a href="#cars">Sewa mobil dengan sopir</a>
            <a href="/travel/da-nang-family-travel">Panduan keluarga (EN)</a>
          </div>
        </div>
      </section>
      <section className="w sec" id="itinerary">
        <p className="ey">Contoh perjalanan mandiri</p>
        <h2>Itinerary Da Nang dan Hoi An 4 hari 3 malam (4D3N)</h2>
        <div className={styles.days}>
          {itinerary.map(([day, plan]) => (
            <article key={day}>
              <h3>{day}</h3>
              <p>{plan}</p>
            </article>
          ))}
        </div>
        <p>
          Hoi An & Coconut Forest mulai {price("hoian")} per orang dewasa untuk
          paket standar. Konfirmasikan perahu keranjang, tiket kota tua, makan
          dan jam pulang. Jika punya 5 hari 4 malam, tambahkan Hue atau
          snorkeling di Pulau Cham sebelum hari kepulangan.
        </p>
        <div className={s.jump}>
          <a href={whatsapp("Hoi An & Coconut Forest dan rincian paket")}>
            Cek paket Hoi An
          </a>
          <a href="#tickets">Tiket Ba Na Hills & Golden Bridge</a>
          <a href="#cars">Harga antar-jemput</a>
        </div>
        <aside className="north">
          <div>
            <h3>Liburan ke Vietnam saat Lebaran 2027?</h3>
            <p>
              Cocokkan jadwal cuti bersama bulan Maret dengan izin cuti
              keluarga. Tanggal Idulfitri masih menunggu hasil sidang isbat.
              Siapkan dua pilihan tanggal dan sisakan satu pagi tanpa agenda
              untuk anak atau orang tua.
            </p>
            <p>
              Sudah punya tiket pesawat dan hotel? Bandingkan biaya sewa mobil
              per kendaraan ditambah tiket masuk tiap peserta dengan harga tur
              yang sudah mencakup keduanya. Saat musim liburan, cek ketersediaan
              dan kemungkinan biaya tambahan untuk kedua tanggal sebelum
              memesan.
            </p>
            <div className={s.jump}>
              <a href="https://kemenag.go.id/nasional/terbit-skb-3-menteri-berikut-daftar-libur-nasional-dan-cuti-bersama-2027-xjNBM">
                Kalender cuti bersama 2027 (Kemenag RI)
              </a>
              <a href="#anggaran">Hitung biaya dalam rupiah</a>
              <a
                href={whatsapp(
                  "liburan Lebaran 2027. Pilihan tanggal A: … dan B: … Mohon bandingkan biaya mobil dan tiket dengan paket tur untuk rombongan kami",
                )}
              >
                Bandingkan dua tanggal via WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </section>
      <section className="w sec" id="kebutuhan">
        <p className="ey">Sebelum memesan</p>
        <h2>Makanan halal, vegetarian dan waktu salat</h2>
        <div className={s.grid}>
          <article>
            <h3>Perlu sertifikat halal?</h3>
            <p>
              Menu tanpa daging babi atau label ramah Muslim belum tentu berarti
              bersertifikat halal. Minta nama cabang, penerbit dan masa berlaku
              sertifikat. Tanyakan juga tentang kaldu, lemak babi, alkohol dan
              peralatan masak bersama.
            </p>
          </article>
          <article>
            <h3>Vegetarian atau alergi?</h3>
            <p>
              Sebutkan kebutuhan tiap orang. Untuk makanan vegetarian, cek kecap
              ikan, terasi, kaldu, telur dan susu. Jika ada alergi, tanyakan
              risiko kontak silang. Cek pilihan pengganti sebelum mengambil
              paket prasmanan.
            </p>
          </article>
          <article>
            <h3>Kapan bisa berhenti untuk salat?</h3>
            <p>
              Kirim perkiraan waktu salat dan kebutuhan tempat wudu. Minta
              konfirmasi lokasi dan durasi berhenti sebelum membayar. Tur
              gabungan dan kapal punya jadwal yang lebih ketat.
            </p>
          </article>
        </div>
        <a
          className="go"
          href={whatsapp(
            "pilihan makanan per orang, sertifikasi halal dan waktu salat selama tur",
          )}
        >
          Tanyakan kebutuhan selama tur →
        </a>
      </section>
      <div id="harga">
        <div className="w">
          <Budget />
          <p className={s.note}>
            Harga tur standar dihitung per orang. Cek tiket, makanan dan
            transportasi untuk tanggal Anda. Harga tur privat dihitung terpisah.
          </p>
        </div>
        <Tours />
      </div>
      <Services />
      <section className="w sec" id="pertanyaan">
        <p className="ey">Persiapan ke Vietnam</p>
        <h2>Pertanyaan wisatawan Indonesia</h2>
        <p>
          Informasi masuk diperiksa 29 Desember 2026. Cek kembali aturan resmi
          menjelang keberangkatan.
        </p>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div className={s.jump}>
          <a href="https://kemlu.go.id/id/hanoi/berita/berita/travel-advice-bagi-wni-di-viet-nam?type=publication">
            KBRI Hanoi
          </a>
          <a href="https://vnembassy-jakarta.mofa.gov.vn/vi/web/guest/tin-chi-tiet/chi-tiet/danh-muc-mien-thi-thuc-cua-viet-nam-voi-cac-nuoc-cap-nhat-den-thang-112026--63578-596.html">
            Kedutaan Vietnam (VI)
          </a>
          <a href="https://prearrival.immigration.gov.vn/">
            Pre-Arrival Information
          </a>
          <a href="https://evisa.gov.vn">e-Visa Vietnam</a>
          <a href="/travel">Panduan perjalanan (EN)</a>
          <a href="/social">Kanal resmi</a>
        </div>
      </section>
      <RequestDialog />
    </main>
  );
}
