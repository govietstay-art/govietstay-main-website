import BCruisePortShoreExcursions from "../../../components/b/pages/BCruisePortShoreExcursions/BCruisePortShoreExcursions";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import {lightPreviewImage} from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import JsonLd from "../../../components/JsonLd";

const BASE_URL = "https://www.govietstay.com";
const canonical = `${BASE_URL}/en/cruise-port-shore-excursions`;
const LAST_CHECKED = "12 September 2026";

// Official Chan May Port vessel plan checked on 12 September 2026.
// These are port ETA/ETD values, NOT the passenger's all-aboard time.
const chanMayCalls: string[][] = [
  ["14 Sep 2026", "Adora Magic City", "08:00", "20:00"],
  ["22 Sep 2026", "Dream", "06:00", "15:00"],
  ["13 Oct 2026", "Royal Princess", "07:00", "17:00"],
  ["16 Oct 2026", "Viking Venus", "06:00", "18:00"],
  ["17 Oct 2026", "Dream", "08:00", "21:00"],
  ["26 Oct 2026", "Navigator of the Seas", "07:00", "19:00"],
  ["03 Nov 2026", "Dream", "08:00", "21:00"],
  ["04 Nov 2026", "Viking Orion", "08:00", "18:30"],
  ["17 Nov 2026", "Celebrity Millennium", "07:00", "18:00"],
  ["18 Nov 2026", "Spectrum of the Seas", "07:00", "19:00"],
  ["25 Nov 2026", "Adora Flora City", "08:00", "20:00"],
  ["05 Dec 2026", "Diamond Princess", "07:00", "17:00"],
  ["07 Dec 2026", "Adora Flora City", "07:00", "20:00"],
  ["16 Dec 2026", "Diamond Princess", "07:00", "17:00"],
  ["21 Dec 2026", "Sapphire Princess", "07:00", "19:00"],
  ["25 Dec 2026", "Nautica", "07:00", "18:00"],
  ["26 Dec 2026", "Silver Muse", "08:00", "23:00"],
  ["27 Dec 2026", "Celebrity Solstice", "07:00", "18:00"],
  ["30 Dec 2026", "Norwegian Jade", "07:00", "15:30"],
];

// Advance Da Nang-region cruise planning reference.
// Final berth (Tien Sa / Chan May / other permitted berth) must be reconfirmed.
const daNangRegionalCalls: string[][] = [
  ["04 Nov 2026", "Azamara Pursuit", "08:00", "20:00"],
  ["17 Nov 2026", "Star Seeker", "06:00", "23:00"],
  ["24 Nov 2026", "Seabourn Encore", "07:00", "17:00"],
  ["25 Nov 2026", "Ritz-Carlton Luminara", "08:00", "20:00"],
  ["27 Nov 2026", "Westerdam", "08:00", "18:00"],
  ["15 Dec 2026", "Westerdam", "07:00", "23:00"],
  ["29 Dec 2026", "Star Seeker", "06:00", "23:00"],
  ["31 Dec 2026", "Seabourn Encore", "08:00", "18:00"],
  ["06 Jan 2027", "Celebrity Solstice", "08:00", "20:00"],
  ["08 Jan 2027", "Seabourn Encore", "08:00", "18:00"],
  ["21 Jan 2027", "Celebrity Solstice", "07:00", "19:00"],
  ["24 Jan 2027", "Norwegian Jade", "07:00", "15:30"],
  ["27 Jan 2027", "Silver Muse", "07:00", "23:00"],
  ["30 Jan 2027", "Celebrity Solstice", "08:00", "20:00"],
];

export const metadata: Metadata = {
  title: "Vietnam Cruise Shore Excursions 2026–2027 | Chan May, Tien Sa, Phu My, Ha Long",
  description:
    "Private Vietnam shore excursions from Chan May, Tien Sa, Phu My and Ha Long ports. Tailored Hue, Da Nang, Hoi An, Ho Chi Minh City and Ha Long programs, with confirmed pickup instructions and ship return planning.",
  keywords: [
    "Chan May Port shore excursion",
    "Tien Sa Port shore excursion",
    "Da Nang cruise port tour",
    "Hue cruise port tour",
    "private shore excursion Vietnam",
    "Chan May to Hue",
    "Tien Sa to Hoi An",
  ],
  alternates: {
    canonical,
    languages: hreflangFor(canonical, {
      en: canonical,
      ru: `${BASE_URL}/ru/cruise-port-shore-excursions`,
    }),
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: canonical,
    siteName: "GoVietStay",
    title: "Private Shore Excursions from Chan May & Tien Sa Ports",
    description:
      "Know exactly what you can realistically visit during your time ashore — with private transport, port pickup coordination and a safe return-to-ship plan.",
    images: [lightPreviewImage(`${BASE_URL}/hero-hoian-new.png`)],
  },
};

const portCards = [
  {
    title: "Chan May Port",
    subtitle: "Best for Hue, Lang Co and Hai Van Pass",
    facts: [
      "Lang Co: approx. 20–25 min",
      "Hue: approx. 75–90 min",
      "Da Nang: approx. 75–90 min",
      "Hoi An: approx. 105–120 min",
    ],
  },
  {
    title: "Tien Sa Port",
    subtitle: "Best for Da Nang, Marble Mountains and Hoi An",
    facts: [
      "Da Nang center: approx. 20–30 min",
      "Marble Mountains: approx. 35–45 min",
      "Hoi An: approx. 50–65 min",
      "Ba Na Hills: approx. 60–75 min",
    ],
  },
];

const chanMayPlans = [
  {
    time: "About 5 hours ashore",
    title: "Lang Co + Hai Van Pass",
    plan: "Port → Lang Co viewpoint / lagoon → Hai Van Pass photo stop → return to Chan May Port.",
    note: "Best when the ship has a short call. We do not recommend forcing Hue into a very short window.",
  },
  {
    time: "About 7 hours ashore",
    title: "Hue Highlights",
    plan: "Port → Hue → Imperial City or selected royal tomb → Thien Mu Pagoda → local lunch if time allows → port.",
    note: "A strong first-time option. The exact number of stops depends on ship arrival, port exit time and all-aboard time.",
  },
  {
    time: "About 9 hours ashore",
    title: "Fuller Hue Private Day",
    plan: "Port → Hue → Imperial City → Thien Mu Pagoda → selected royal tomb → local lunch → return to ship.",
    note: "This gives a more complete Hue experience while preserving a return buffer.",
  },
];

const tienSaPlans = [
  {
    time: "About 5 hours ashore",
    title: "Da Nang Essentials",
    plan: "Port → Son Tra / Linh Ung Pagoda → My Khe viewpoint → Marble Mountains if time allows → port.",
    note: "A compact route with minimal road risk and more sightseeing time.",
  },
  {
    time: "About 7 hours ashore",
    title: "Da Nang + Hoi An",
    plan: "Port → Marble Mountains → Hoi An Ancient Town → local lunch or coffee → return to Tien Sa Port.",
    note: "One of the best-balanced cruise routes from Tien Sa.",
  },
  {
    time: "About 9 hours ashore",
    title: "Hoi An + Coconut Forest OR Ba Na Hills",
    plan: "Choose Hoi An + Cam Thanh Coconut Forest, or Ba Na Hills as the main destination. We normally avoid combining too many distant attractions in one port day.",
    note: "Private routing is adjusted to mobility, queue conditions and all-aboard time.",
  },
];

const faq = [
  {
    q: "Can you pick us up directly at the ship?",
    a: "When port access is authorized, we coordinate the required vehicle and passenger information for the permitted pickup area. The exact meeting point can vary by ship, berth and port security rules, so we confirm it before arrival rather than promising a fixed point in advance.",
  },
  {
    q: "How much time do you keep for the return to the ship?",
    a: "We plan backward from the ship's all-aboard time, not only from the published departure time. A practical safety buffer is normally built in and may be increased for traffic, weather, large-ship days or port procedures.",
  },
  {
    q: "Can you customize the itinerary?",
    a: "Yes. Send the ship name, date, docking time, all-aboard time, number of guests, mobility needs and preferred guide language. We will suggest only the stops that are realistic for that call.",
  },
  {
    q: "Do you provide Russian-speaking guides?",
    a: "Yes, Russian-speaking guidance can be requested in advance, subject to availability. English-speaking guides and private driver-only options can also be arranged.",
  },
];

function ScheduleTable({ rows }: { rows: string[][] }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-white/10 text-slate-100">
          <tr>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Ship</th>
            <th className="px-4 py-3">Port ETA</th>
            <th className="px-4 py-3">Port ETD</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.map((row) => (
            <tr key={`${row[0]}-${row[1]}`} className="bg-slate-950/40">
              {row.map((cell, index) => (
                <td key={`${cell}-${index}`} className="whitespace-nowrap px-4 py-3 text-slate-300">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default function Page() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Chan May & Tien Sa Cruise Port Shore Excursions",
        url: canonical,
        provider: { "@id": `${BASE_URL}/#organization` },
        areaServed: ["Hue", "Da Nang", "Hoi An", "Chan May Port", "Tien Sa Port"],
        serviceType: "Private cruise shore excursions and port pickup coordination",
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      {/* Design B; metadata and structured data unchanged. */}
      <BCruisePortShoreExcursions />
    </>
  );
}
