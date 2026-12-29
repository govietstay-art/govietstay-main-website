import { ticketAttractions } from "../../lib/homeTickets";
import carSource from "../../tools/design-b/home_cars_2026.json";
import ServicePicker, { type Choice } from "./ServicePicker";
import s from "../in/Services.module.css";

const notes: Record<string, string> = {
  "Children under 1m are usually free according to operator policy.":
    "Anak di bawah 1 m biasanya masuk gratis sesuai kebijakan operator.",
  "Show time is usually 20:00 - 21:00, except selected closing days.":
    "Lazimnya 20:00\u201321:00 kecuali pada hari tutup.",
  "Best on Friday, Saturday and Sunday if guests want Dragon Bridge fire and water show.":
    "Untuk menyaksikan pertunjukan api dan air Jembatan Naga, cek jadwal Jumat hingga Minggu.",
  "Good backup activity when the weather is rainy or too hot.":
    "Pilihan kegiatan di dalam ruangan ketika hujan atau cuaca panas.",
  "Prices follow the 2026 Nui Than Tai list on the Da Nang city tourism portal (14/04/2026). 2027 rates are confirmed before you pay.":
    "Referensi tarif 2026 dari portal pariwisata Da Nang, 14 April 2026. Konfirmasikan tarif 2027 sebelum membayar.",
};
const terms = {
  "Cham Island boat pier (car only)": "Dermaga Pulau Cham (mobil saja)",
  return: "pulang pergi",
  "one way": "sekali jalan",
  "road tolls included": "termasuk tol",
  "Da Nang airport transfer": "Bandara Da Nang",
  "night market or": "pasar malam atau",
  "coconut forest": "hutan kelapa",
  sights: "tempat wisata",
  "port →": "pelabuhan →",
  "Chan May pelabuhan": "Pelabuhan Chan May",
  "hot springs": "kolam air panas",
  "water park": "taman air",
  "Son Tra Peninsula": "Semenanjung Son Tra",
  "Linh Ung Pagoda": "Pagoda Linh Ung",
  " Tickets": "",
  "Local Resident": "Penduduk lokal",
  "Cable Car": "Kereta gantung",
  "Food Voucher": "Voucher makanan",
  Adult: "Dewasa",
  Child: "Anak",
  International: "Internasional",
  Buffet: "Prasmanan",
  "Memories Land Ticket": "Tiket Memories Land",
  "Show ": "Pertunjukan ",
  " Seat": "",
  "Entrance Ticket": "Tiket masuk",
  Entrance: "Masuk",
  "Afternoon Ticket": "Tiket sore",
  Senior: "Lansia",
  "Han River Cruise": "Pelayaran Sungai Han",
  "3D Art Museum": "Museum Seni 3D",
  "Nui Than Tai Hot Springs": "Kolam air panas Nui Than Tai",
  "Standard Package": "Paket standar",
  "One Day Tour": "Tur sehari",
  " Package": "",
  Lunch: "Makan siang",
};
function localize(name: string) {
  return Object.entries(terms).reduce(
    (v, [en, id]) => v.replaceAll(en, id),
    name,
  );
}
const rows =
  carSource.new
    .split('class="cars cars-all"')[1]
    ?.split("</tbody>")[0]
    .split("<tr>") ?? [];
const cars: Choice[] = rows
  .filter((row) => row.startsWith("<th>") && row.includes('data-l="4 seats">'))
  .map((row) => {
    const name = row.slice(4).split("</th>")[0];
    return {
      title: localize(/return|one way/.test(name) ? name : name + ", return"),
      options: [4, 7, 16, 29].map((n) => {
        const value = row.split('data-l="' + n + ' seats">')[1]?.split("<")[0];
        return {
          label: n + " kursi",
          amount:
            value && /^\d{1,3}(,\d{3})+$/.test(value)
              ? Number(value.replaceAll(",", ""))
              : null,
          until: "2026-12-31",
        };
      }),
    };
  });

const tickets: Choice[] = ticketAttractions.map((t) => ({
  title: localize(t.title),
  note: notes[t.notes[0]] ?? t.notes[0],
  options: t.packages.map((p) => ({
    label: localize(p.name),
    amount: p.quoteOnly ? null : (p.officialPrice ?? null),
    until: p.validUntil,
  })),
}));
export default function Services() {
  return (
    <section className="w sec" id="services">
      <p className="ey">Atur sendiri</p>
      <h2>Pesan sesuai kebutuhan</h2>
      <p>
        Sudah memesan hotel? Bandingkan tarif mobil per rombongan dengan tiket
        per orang. Cek dulu apa saja yang termasuk dalam paket Anda.
      </p>
      <div className={s.shortcuts}>
        <a href="#tickets">Tiket</a>
        <a href="#cars">Mobil</a>
        <a href="/esim">eSIM Vietnam</a>
        <a href="/social">Kanal resmi</a>
      </div>
      <div className={s.grid}>
        <ServicePicker kind="tickets" choices={tickets} />
        <ServicePicker kind="cars" choices={cars} />
      </div>
    </section>
  );
}
