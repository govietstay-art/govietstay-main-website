import { ticketAttractions } from "../../lib/homeTickets";
import carSource from "../../tools/design-b/home_cars_2026.json";
import ServicePicker, { type Choice } from "./ServicePicker";
import s from "../in/Services.module.css";

const notes: Record<string, string> = {
  "Children under 1m are usually free according to operator policy.":
    "Kanak-kanak di bawah 1 m biasanya masuk percuma mengikut syarat pengendali.",
  "Show time is usually 20:00 - 21:00, except selected closing days.":
    "Lazimnya 20:00\u201321:00 kecuali pada hari tutup.",
  "Best on Friday, Saturday and Sunday if guests want Dragon Bridge fire and water show.":
    "Untuk menyaksikan pertunjukan api dan air Jambatan Naga, semak jadual Jumaat hingga Ahad.",
  "Good backup activity when the weather is rainy or too hot.":
    "Pilihan aktiviti dalam bangunan ketika hujan atau cuaca panas.",
  "Prices follow the 2026 Nui Than Tai list on the Da Nang city tourism portal (14/04/2026). 2027 rates are confirmed before you pay.":
    "Rujukan kadar 2026 daripada portal pelancongan Da Nang, 14 April 2026. Sahkan kadar 2027 sebelum membayar.",
};
const terms = {
  "Cham Island boat pier (car only)": "Jeti Pulau Cham (kereta sahaja)",
  return: "pergi balik",
  "one way": "sehala",
  "road tolls included": "termasuk tol",
  "Da Nang airport transfer": "Lapangan Terbang Da Nang",
  "night market or": "pasar malam atau",
  "coconut forest": "hutan kelapa",
  sights: "tempat menarik",
  "port →": "pelabuhan →",
  "Chan May pelabuhan": "Pelabuhan Chan May",
  "hot springs": "kolam air panas",
  "water park": "taman air",
  "Son Tra Peninsula": "Semenanjung Son Tra",
  "Linh Ung Pagoda": "Pagoda Linh Ung",
  " Tickets": "",
  "Local Resident": "Penduduk tempatan",
  "Cable Car": "Kereta kabel",
  "Food Voucher": "Baucar makanan",
  Adult: "Dewasa",
  Child: "Kanak-kanak",
  International: "Antarabangsa",
  Buffet: "Bufet",
  "Memories Land Ticket": "Tiket Memories Land",
  "Show ": "Persembahan ",
  " Seat": "",
  "Entrance Ticket": "Tiket masuk",
  Entrance: "Masuk",
  "Afternoon Ticket": "Tiket petang",
  Senior: "Warga emas",
  "Han River Cruise": "Pelayaran Sungai Han",
  "3D Art Museum": "Muzium Seni 3D",
  "Nui Than Tai Hot Springs": "Kolam air panas Nui Than Tai",
  "Standard Package": "Pakej standard",
  "One Day Tour": "Lawatan sehari",
  " Package": "",
  Lunch: "Makan tengah hari",
};
function ms(name: string) {
  return Object.entries(terms).reduce(
    (v, [en, my]) => v.replaceAll(en, my),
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
      title: ms(/return|one way/.test(name) ? name : name + ", return"),
      options: [4, 7, 16, 29].map((n) => {
        const value = row.split('data-l="' + n + ' seats">')[1]?.split("<")[0];
        return {
          label: n + " tempat duduk",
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
  title: ms(t.title),
  note: notes[t.notes[0]] ?? t.notes[0],
  options: t.packages.map((p) => ({
    label: ms(p.name),
    amount: p.quoteOnly ? null : (p.officialPrice ?? null),
    until: p.validUntil,
  })),
}));
export default function Services() {
  return (
    <section className="w sec" id="services">
      <p className="ey">Rancang sendiri</p>
      <h2>Tempah mengikut keperluan</h2>
      <p>
        Sudah tempah hotel? Bandingkan kos kereta untuk satu kumpulan dengan
        harga tiket seorang. Semak dahulu apa yang termasuk dalam pakej anda.
      </p>
      <div className={s.shortcuts}>
        <a href="#tickets">Tiket</a>
        <a href="#cars">Kereta</a>
        <a href="/esim">eSIM Vietnam</a>
        <a href="/social">Saluran rasmi</a>
      </div>
      <div className={s.grid}>
        <ServicePicker kind="tickets" choices={tickets} />
        <ServicePicker kind="cars" choices={cars} />
      </div>
    </section>
  );
}
