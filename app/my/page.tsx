import { italyMarketConfig } from "../../lib/italyMarketConfig";
import { places } from "../in/_seo/venues";
import Budget from "./Budget";
import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import "../../components/b/home/BHome.css";
import s from "../in/Hub.module.css";
import styles from "./Malaysia.module.css";
import Postcard from "./Postcard";
import Tours, { quote } from "./Tours";
import Services from "./Services";
import RequestDialog from "./RequestDialog";

const url = "https://www.govietstay.com/my";
const title =
  "Pakej Percutian Vietnam & Lawatan Persendirian Da Nang | GoVietStay";
const description =
  "Rancang percutian Vietnam dari Malaysia: Da Nang, Hoi An, Ba Na Hills, Hue dan Phu Quoc. Kereta dengan pemandu, pengangkutan lapangan terbang dan bantuan tempatan.";
const whatsapp = (topic = "percutian Vietnam") =>
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    `Hai GoVietStay, saya dari Malaysia dan ingin bertanya tentang ${topic}.\nTarikh perjalanan: …\nBilangan dewasa / kanak-kanak (umur): …\nHotel / destinasi: …\nKeperluan makanan / bahasa pemandu pelancong: …\nSaya jumpa halaman Bahasa Melayu /my.`,
  );

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url, languages: hreflangFor(url, { "ms-MY": url }) },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  openGraph: {
    type: "website",
    url,
    title,
    description,
    locale: "ms_MY",
    siteName: "GoVietStay",
    images: [
      {
        url: "https://www.govietstay.com/og/hoi-an.jpg",
        alt: "Tanglung dan perahu di Hoi An, Vietnam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://www.govietstay.com/og/hoi-an.jpg"],
  },
  other: { "content-language": "ms-MY" },
};

const itinerary = [
  [
    "Hari 1 · Tiba & berehat",
    "Pengangkutan dari lapangan terbang, daftar masuk hotel dan masa santai berhampiran Pantai My Khe. Sesuaikan aktiviti dengan waktu ketibaan.",
  ],
  [
    "Hari 2 · Ba Na Hills",
    "Peruntukkan satu hari untuk Golden Bridge dan kawasan pergunungan. Semak cuaca serta jenis tiket sebelum menetapkan waktu bertolak.",
  ],
  [
    "Hari 3 · Hoi An petang–malam",
    "Pagi bebas. Ke hutan kelapa pada waktu petang, kemudian bandar lama Hoi An untuk menikmati tanglung. Waktu makan dan pulang dipersetujui terlebih dahulu.",
  ],
  [
    "Hari 4 · Ikut masa penerbangan",
    "Berehat, membeli-belah di Han Market atau singgah sebentar jika masa mengizinkan. Hue dan Pulau Cham lebih sesuai apabila ada satu hari tambahan penuh.",
  ],
];
const faqs = [
  [
    "Perlukah saya memohon visa Vietnam dengan pasport Malaysia?",
    "Menurut Kedutaan Malaysia di Hanoi, pemegang pasport Malaysia boleh melawat Vietnam tanpa visa sehingga 30 hari. Untuk tempoh lebih lama atau tujuan selain melancong, semak syarat dengan pihak imigresen sebelum membeli tiket.",
  ],
  [
    "Di mana boleh saya semak borang ketibaan Vietnam?",
    "Gunakan portal rasmi maklumat pra-ketibaan Imigresen Vietnam. Semak arahan semasa untuk pintu masuk dan tarikh anda. Borang ketibaan dan permohonan visa ialah dua urusan berasingan.",
  ],
  [
    "Apa yang termasuk dalam pakej ground Vietnam?",
    "Anda boleh mengatur perkhidmatan di Vietnam selepas menempah penerbangan dan hotel sendiri. Minta senarai bertulis untuk pengangkutan lapangan terbang, lawatan, tiket, makan dan caj menunggu. Beritahu kami jumlah beg besar serta masa ketibaan tempatan.",
  ],

  [
    "Bolehkah saya bayar dengan DuitNow QR atau e-dompet Malaysia?",
    "Semak sokongan bank dan kod QR di premis sebelum membuat bayaran. Jangan bergantung pada satu kaedah sahaja. Sediakan wang tunai VND untuk pembelian kecil dan semak mata wang serta fi dengan penyedia bayaran.",
  ],
  [
    "Adakah lawatan termasuk hentian membeli-belah?",
    "Minta senarai hentian sebelum menempah. Jika anda lebih suka meluangkan masa di tempat tarikan, nyatakan pilihan tanpa hentian membeli-belah apabila meminta sebut harga persendirian.",
  ],
  [
    "Bagaimana hendak menerima OTP bank semasa menggunakan eSIM Vietnam?",
    "Semak sama ada telefon menyokong dua SIM aktif dan talian Malaysia anda boleh menerima SMS di Vietnam. Pilih eSIM Vietnam untuk data dan semak caj perayauan dengan syarikat telekomunikasi anda.",
  ],

  [
    "Ada pemandu pelancong berbahasa Melayu?",
    "Pemandu pelancong berbahasa Melayu perlu diminta dan disahkan mengikut tarikh. Ia tidak termasuk secara automatik. Kami akan menjelaskan bahasa, ketersediaan dan kos sebelum pembayaran.",
  ],
  [
    "Boleh bantu dengan makanan halal?",
    "Maklumkan keperluan halal, alahan dan pilihan makanan sejak awal. Kami akan menyemak restoran serta menu yang tersedia dalam pakej. Makanan tanpa daging babi tidak semestinya bersijil halal; nyatakan jika pensijilan diperlukan.",
  ],
  [
    "Boleh tempah kereta dengan pemandu sahaja?",
    "Boleh. Anda boleh meminta pengangkutan lapangan terbang, kereta dengan pemandu, tiket atau lawatan tertentu sahaja. Hantar tarikh, jumlah penumpang, bagasi dan laluan untuk mendapatkan sebut harga.",
  ],
  [
    "Harga yang dipaparkan untuk lawatan persendirian?",
    "Harga bermula yang dipaparkan adalah bagi produk standard yang dinyatakan, untuk seorang dewasa. Lawatan persendirian dikira berasingan berdasarkan kumpulan, kenderaan, pemandu pelancong, tempoh dan tiket. Kadar akhir serta semua perkara yang termasuk disahkan sebelum pembayaran.",
  ],
  [
    "Perlu beli pakej lengkap dengan hotel?",
    "Tidak. Jika penerbangan dan hotel sudah ditempah, kami boleh mengatur perkhidmatan tempatan yang anda perlukan sahaja. Untuk pakej tersuai, hantar tarikh, destinasi, jumlah tetamu dan anggaran bajet.",
  ],
  [
    "Bagaimana jika cuaca berubah?",
    "Aktiviti laut dan pergunungan bergantung pada keadaan semasa. Kami akan menyemak pilihan yang munasabah; perubahan, pembatalan dan bayaran balik mengikut syarat tempahan yang disahkan.",
  ],
  [
    "Di mana hendak menyemak syarat kemasukan Vietnam?",
    "Rujuk sumber rasmi imigresen Vietnam mengikut pasport, tujuan dan tempoh perjalanan anda. Syarat untuk pemegang pasport negara lain tidak semestinya sama. Hubungi kami jika memerlukan bantuan mencari maklumat rasmi.",
  ],
];

export default function MalaysiaHub() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url,
    inLanguage: "ms-MY",
    isPartOf: { "@id": "https://www.govietstay.com/#website" },
  };
  return (
    <main className={`gvsb ${s.hub} ${styles.market}`} lang="ms-MY">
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
        <a className="brand" href="/my">
          <img
            fetchPriority="low"
            src="/b/img/logo.webp"
            width="44"
            height="44"
            alt=""
          />
          <span>
            GoVietStay<small>Malaysia · Bahasa Melayu</small>
          </span>
        </a>
        <nav>
          <a href="#destinasi">Destinasi</a>
          <a href="#harga">Lawatan</a>
          <a href="#services">Tiket & kereta</a>
          <a href="#keperluan">Makanan</a>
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
            Dari Malaysia ke Vietnam
          </p>
          <h1>
            Percutian Vietnam lebih mudah. <i>Rancang ikut rentak anda.</i>
          </h1>
          <p className={s.note}>
            Sudah tempah penerbangan dan hotel? Pilih lawatan sehari, kereta
            dengan pemandu atau pakej persendirian untuk keluarga. Semak jumlah
            untuk semua sebelum membayar deposit.
          </p>
          <div className="hcta2">
            <a className="go" href={quote("percutian keluarga")}>
              Rancang bersama kami →
            </a>
            <a className="go" href="#harga">
              Banding harga
            </a>
          </div>
          <div className={s.jump}>
            <a href="#jadual">Da Nang 4H3M</a>
            <a href="#phuquoc">Phu Quoc</a>
            <a href="#bajet">Bajet MYR</a>
            <a href="#cars">Kereta</a>
            <a href="#tickets">Tiket</a>
            <a href="#keperluan">Halal & solat</a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="destinasi">
        <p className="ey">Pilih tempat menginap</p>
        <h2>Empat hari di Vietnam, ke mana dulu?</h2>
        <div className={s.grid}>
          <article>
            <img
              loading="lazy"
              src="/b/img/r-central.webp"
              alt="Jambatan Jepun di Hoi An"
            />
            <h3>Da Nang, Hoi An & Hue</h3>
            <p>
              Menginap di Da Nang untuk ke Ba Na Hills dan Hoi An tanpa perlu
              berpindah hotel. Jika ibu bapa sukakan sejarah, pilih Hue untuk
              satu hari penuh.
            </p>
            <a href="#jadual">Lihat jadual 4 hari 3 malam →</a>
            <a
              href={whatsapp(
                "Hoi An dan Hutan Kelapa, perahu bakul dan bandar lama",
              )}
            >
              Hoi An & Hutan Kelapa · Dari{" "}
              {italyMarketConfig.prices.hoian.vnd.toLocaleString("ms-MY")} VND
              seorang dewasa (pakej standard) →
            </a>
            <p>
              Sahkan perahu, tiket bandar lama, makanan dan waktu pulang. Pakej
              ini berbeza daripada kelas memasak di Cam Thanh dan lawatan
              tanglung di Sungai Hoai.
            </p>
            <a href="#central">Lawatan dari Da Nang dan Hoi An</a>
          </article>
          <article id="phuquoc">
            <img
              loading="lazy"
              src="/b/img/r-pq.webp"
              alt="Pemandangan selatan Phu Quoc"
            />
            <h3>Phu Quoc</h3>
            <p>
              Untuk keluarga dengan anak kecil, selang-selikan hari di laut
              dengan masa di pantai. Semak zon jemputan hotel sebelum memilih
              bot atau kereta kabel Hon Thom.
            </p>
            <a href="#phu-quoc">Bandingkan lawatan pulau →</a>
            <a
              href={whatsapp(
                "TRIP 3 atau CABLE CAR TRIP oleh John’s Tours, termasuk zon jemputan",
              )}
            >
              Semak pakej John’s Tours
            </a>
          </article>
          <article>
            <img
              loading="lazy"
              src="/b/img/r-south.webp"
              alt="Pemandangan selatan Vietnam"
            />
            <h3>Ho Chi Minh, Ho Tram & Mui Ne</h3>
            <p>
              Selepas membeli-belah di Saigon, pilih Ho Tram untuk berehat di
              resort atau Mui Ne untuk bukit pasir. Long Thanh untuk perancangan
              sahaja. Ikut kod lapangan terbang pada tiket anda.
            </p>
            <div className={s.jump}>
              {["Saigon", "Ho Tram", "Mui Ne", "Long Thanh"].map((n) => (
                <a
                  key={n}
                  href={
                    "https://" +
                    n.toLowerCase().replace(" ", "") +
                    ".govietstay.com/" +
                    (n === "Long Thanh" ? "en" : "")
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
            <h3>Hanoi, Teluk Ha Long atau persinggahan kapal persiaran?</h3>
            <p>
              Dari Hanoi, bandingkan lawatan sehari dengan bermalam di Teluk Ha
              Long. Semak jeti, waktu bertolak dan perjalanan balik. Untuk
              lawatan dari kapal, hantar nama kapal, terminal dan waktu wajib
              naik semula. Phu My dan Phuoc An ialah lokasi jemputan berbeza.
            </p>
            <div className={s.jump}>
              <a href={whatsapp("Hanoi dan Teluk Ha Long")}>
                Semak pilihan di utara
              </a>
              <a href="/en/cruise-port-shore-excursions">
                Phu My, Phuoc An, Chan May & Tien Sa (EN) →
              </a>
              <a href="https://phumy.govietstay.com/">Panduan Phu My (EN)</a>
            </div>
          </div>
        </aside>
      </section>
      <section className={s.dining} id="persendirian">
        <img
          loading="lazy"
          className={styles.family}
          src="/b/img/guests/golden-bridge-guest-family.webp"
          alt="Kumpulan pelancong bergambar di Golden Bridge, Ba Na Hills"
        />
        <div>
          <p className="ey">Lawatan persendirian</p>
          <h2>Tiga generasi dalam satu van</h2>
          <p>
            Jika datuk dan nenek mahu berehat selepas makan tengah hari, minta
            hentian berhampiran hotel sebelum ke Hoi An. Beritahu kami jika anda
            membawa kerusi roda atau kereta sorong bayi supaya ruang bagasi dan
            jarak berjalan kaki dapat disemak.
          </p>
          <div className={s.jump}>
            <a href={quote("van keluarga dan hentian rehat")}>
              Minta harga satu van →
            </a>
            <a href="#keperluan">Keperluan keluarga</a>
          </div>
        </div>
      </section>
      <section className="w sec" id="jadual">
        <p className="ey">Contoh jadual · 4H3M</p>
        <h2>Empat hari di Da Nang dan Hoi An</h2>
        <div className={styles.days}>
          {itinerary.map(([day, text]) => (
            <article key={day}>
              <h3>{day}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className={s.jump}>
          <a href={quote("Da Nang dan Hoi An 4 hari 3 malam")}>
            Semak kos 4H3M →
          </a>
          <a href="/esim">eSIM Vietnam</a>
        </div>
      </section>
      <section className="w sec" id="keperluan">
        <p className="ey">Sebelum memilih pakej</p>
        <h2>Makanan halal, alahan dan waktu solat</h2>
        <div className={s.grid}>
          <article>
            <h3>Perlu sijil halal?</h3>
            <p>
              “Mesra Muslim” atau “tanpa daging babi” sahaja tidak membuktikan
              pensijilan halal. Minta salinan sijil yang masih sah untuk
              cawangan berkenaan. Semak alamat, skop dan badan pensijilan.
              Jangan anggap bufet atau makanan di atas bot turut diliputi.
            </p>
            <a href="https://www.islam.gov.my/ms/hukum-undang-undang/semakan-status-halal">
              Panduan semakan JAKIM ↗
            </a>
          </article>
          <article>
            <h3>Menu berbeza dalam satu keluarga</h3>
            <p>
              Beritahu keperluan setiap orang. Untuk hidangan vegetarian, tanya
              tentang stok daging dan sos ikan. Jika ada alahan, semak bahan,
              minyak, kuali dan peralatan yang dikongsi. Jika dapur tidak dapat
              mengesahkan, bincangkan pilihan tanpa hidangan sebelum menempah.
            </p>
            <a
              href={whatsapp(
                "menu, alahan dan penggunaan peralatan dapur bersama",
              )}
            >
              Tanya tentang menu →
            </a>
          </article>
          <article>
            <h3>Ruang untuk berhenti</h3>
            <p>
              Jika perlu berhenti solat, nyatakan waktu dan keperluan tempat
              berwuduk. Semak lokasi dan akses sebelum bertolak, terutama
              sebelum menaiki bot atau kereta kabel. Sahkan juga bahasa pemandu
              pelancong dan sebarang caj tambahan secara bertulis.
            </p>
            <a
              href={whatsapp(
                "sijil halal, hentian solat dan bahasa pemandu pelancong",
              )}
            >
              Semak laluan dan waktu →
            </a>
          </article>
        </div>
        <details>
          <summary>
            Di mana boleh saya tanya tentang menu di Da Nang dan Phu Quoc?
          </summary>
          <p>
            Hubungi premis sebelum pergi. Tanya sama ada sijil merangkumi dapur
            dan menu pada tarikh anda, termasuk sarapan jika menginap di hotel.
            Pautan ini untuk pertanyaan sahaja. GoVietStay belum mengesahkan
            sijil premis ini.
          </p>
          <div className={s.jump}>
            {places
              .filter((place) =>
                ["Royale Lounge", "Javaher"].includes(place.name),
              )
              .map((place) => (
                <a
                  key={place.name}
                  href={
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(
                      [place.name, place.address, place.city, "Vietnam"].join(
                        ", ",
                      ),
                    )
                  }
                >
                  Peta {place.city} · {place.name} ({place.address}) ↗
                </a>
              ))}
          </div>
        </details>
      </section>
      <div id="harga">
        <div className="w">
          <Budget />
          <p className={s.note}>
            Harga lawatan standard dikira untuk seorang dewasa. Sahkan
            pengangkutan, tiket dan makanan mengikut tarikh. Lawatan
            persendirian dikira berasingan.
          </p>
        </div>
        <Tours />
      </div>
      <Services />
      <section className="w sec" id="soalan">
        <p className="ey">Sebelum menempah</p>
        <h2>Soalan lazim</h2>
        <p>
          Maklumat kemasukan disemak pada 29 Disember 2026. Semak semula sumber
          rasmi sebelum bertolak.
        </p>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div className={s.jump}>
          <a href="https://www.kln.gov.my/web/vnm_hanoi/requirement_malaysians">
            Kedutaan Malaysia di Hanoi
          </a>
          <a href="https://prearrival.immigration.gov.vn/">
            Maklumat pra-ketibaan Vietnam
          </a>
          <a href="https://evisa.gov.vn">e-Visa rasmi Vietnam</a>
          <a href="/en/travel-kit/arrival">Panduan ketibaan (EN)</a>
          <a href="/travel">Travel guides (EN)</a>
          <a href="/id">Bahasa Indonesia</a>
          <a href="/social">Saluran rasmi</a>
        </div>
      </section>
      <RequestDialog />
    </main>
  );
}
