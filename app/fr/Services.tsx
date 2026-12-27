import { ticketAttractions } from "../../lib/homeTickets";
import carSource from "../../tools/design-b/home_cars_2026.json";
import ServicePicker, { type Choice } from "./ServicePicker";
import s from "./Services.module.css";

// Same public table as tools/design-b/build_home.py, never the superseded "old" table.
const routes: Record<string, string> = {
  "Da Nang airport transfer, one way": "Aéroport de Da Nang",
  "Hoi An, return": "Hoi An",
  "Ba Na Hills, return": "Ba Na Hills",
  "Hue, return (road tolls included)": "Hué (péages inclus)",
  "Cham Island boat pier (car only), return":
    "Embarcadère des îles Cham (voiture seule)",
  "VinWonders Nam Hoi An, return": "VinWonders Nam Hoi An",
  "My Son Sanctuary, return": "Sanctuaire de My Son",
  "Marble Mountains, return": "Montagnes de Marbre",
  "Nui Than Tai hot springs, return": "Sources de Nui Than Tai",
  "Linh Ung Pagoda, return": "Pagode Linh Ung",
  "Mikazuki water park, return": "Parc aquatique Mikazuki",
  "Ba Na Hills + night market or Linh Ung Pagoda":
    "Ba Na Hills et marché de nuit ou pagode Linh Ung",
  "Ba Na Hills + Hoi An": "Ba Na Hills et Hoi An",
  "Hoi An + Marble Mountains + coconut forest":
    "Hoi An, montagnes de Marbre et palmeraie",
  "VinWonders + Hoi An sights": "VinWonders et visite de Hoi An",
  "Cham Island boat pier (car only) + Hoi An":
    "Embarcadère des îles Cham et Hoi An",
  "Linh Ung Pagoda + Son Tra Peninsula":
    "Pagode Linh Ung et péninsule de Son Tra",
  "Nui Than Tai + Da Nang sights": "Nui Than Tai et visite de Da Nang",
  "Chan May port → Da Nang": "Port de Chan May – Da Nang",
  "Chan May port → Da Nang + Hoi An": "Port de Chan May – Da Nang et Hoi An",
  "Chan May port → Da Nang + Ba Na Hills":
    "Port de Chan May – Da Nang et Ba Na Hills",
  "Chan May port → Hue": "Port de Chan May – Hué",
};
const rows =
  carSource.new
    .split('class="cars cars-all"')[1]
    ?.split("</tbody>")[0]
    .split("<tr>") ?? [];
const cars: Choice[] = Object.entries(routes).map(([key, name]) => {
  const row = rows.find((r) => r.startsWith("<th>" + key + "</th>")) ?? "";
  return {
    title:
      name + (key.endsWith("one way") ? " · aller simple" : " · aller-retour"),
    options: [4, 7, 16, 29].map((n) => {
      const value = row.split('data-l="' + n + ' seats">')[1]?.split("<")[0];
      return {
        label: n + " places",
        amount:
          value && /^\d{1,3}(,\d{3})+$/.test(value)
            ? Number(value.replaceAll(",", ""))
            : null,
        until: "2026-12-31",
      };
    }),
  };
});

const attractions: Record<string, [string, string]> = {
  "Ba Na Hills & Golden Bridge Tickets": [
    "Ba Na Hills et pont d’Or",
    "Tarif enfant de 1 m à moins de 1,40 m. Gratuité habituelle sous 1 m à confirmer. Tarif résident sur justificatif de Da Nang ou Quang Nam.",
  ],
  "Hoi An Memories Show Tickets": [
    "Hoi An Memories",
    "L’entrée au parc et la place de spectacle sont distinctes. Spectacle généralement de 20 h à 21 h, selon les jours d’ouverture.",
  ],
  "VinWonders Nam Hoi An Tickets": [
    "VinWonders Nam Hoi An",
    "Gratuité habituelle sous 1 m à confirmer. Vérifiez les horaires de l’après-midi et les conditions du buffet pour votre date.",
  ],
  "Han River Cruise Tickets": [
    "Croisière sur la rivière Han",
    "Quai, heure d’embarquement et tarif enfant à confirmer. Pour le spectacle du pont du Dragon, vérifiez le programme du week-end.",
  ],
  "3D Art Museum Tickets": [
    "Musée d’art 3D",
    "Une activité en intérieur pour les jours de pluie. Transfert privé sur demande, en supplément.",
  ],
  "Nui Than Tai Hot Springs Tickets": [
    "Sources chaudes de Nui Than Tai",
    "Entrée gratuite sous 1 m. De 1 m à moins de 1,40 m, tarif enfant. Formule Duong Tue Phat Thu après 14 h. Grille 2026 uniquement.",
  ],
};
const packages: Record<string, string> = {
  "Cable Car": "Téléphérique",
  "Cable Car + Buffet": "Téléphérique et déjeuner buffet",
  "Cable Car + Food Voucher": "Téléphérique et bon repas",
  "Local Resident Cable Car": "Téléphérique résident",
  "Memories Land Ticket": "Entrée à Memories Land",
  "Show ECO Seat": "Spectacle ECO",
  "Show HIGH Seat": "Spectacle HIGH",
  "Show VIP Seat": "Spectacle VIP",
  "Entrance Ticket": "Entrée",
  "Entrance + Buffet": "Entrée et buffet",
  "Entrance + Buggy + Buffet": "Entrée, voiturette et buffet",
  "Entrance + Buggy": "Entrée et voiturette",
  "Afternoon Ticket": "Après-midi",
  "Han River Cruise": "Croisière",
  "3D Art Museum": "Entrée",
  "Standard Package": "Formule standard",
  "Tich Loc Package": "Formule Tich Loc",
  "Duong Tue Phat Thu Package": "Formule Duong Tue Phat Thu",
  "Nap Khi Package": "Formule Nap Khi",
  "Nap Khi + Lunch Package": "Nap Khi et déjeuner",
  "One Day Tour Package": "Formule journée",
};
const visitors: Record<string, string> = {
  Adult: "adulte",
  Child: "enfant",
  "Child / Senior": "enfant ou senior",
  "Adult / International": "adulte international",
  "Child / International": "enfant international",
};
// Only verified gate prices cross the server/client boundary.
const tickets: Choice[] = ticketAttractions.map((t) => {
  const [title, note] = attractions[t.title] ?? [
    t.title,
    "Conditions à confirmer.",
  ];
  return {
    title,
    note,
    options: t.packages.map((p) => {
      const [item, visitor] = p.name.split(" - ");
      return {
        label:
          (packages[item] ?? item) + " · " + (visitors[visitor] ?? visitor),
        amount: p.quoteOnly ? null : (p.officialPrice ?? null),
        until: p.validUntil,
      };
    }),
  };
});

export default function Services() {
  return (
    <section id="services" className="w sec">
      <p className="ey">En famille ou en petit groupe</p>
      <h2>Billets et voitures avec chauffeur</h2>
      <p>
        Vous préférez visiter à votre rythme ? Choisissez vos entrées et votre
        trajet séparément. Avec des enfants ou des parents âgés, précisez les
        pauses souhaitées, les besoins de mobilité et les allergies en cas de
        repas.
      </p>
      <div className={s.shortcuts}>
        <a href="#billets">Billets</a>
        <a href="#voiture">Voiture privée</a>
        <a href="#connexion">eSIM</a>
        <a href="#contacts">Social</a>
      </div>
      <div className={s.grid}>
        <ServicePicker kind="billets" choices={tickets} />
        <ServicePicker kind="voiture" choices={cars} />
        <article id="connexion">
          <h3>eSIM Vietnam</h3>
          <p>
            MobiFone, 5 Go par jour pendant 3 à 31 jours selon le forfait.
            Vérifiez la compatibilité eSIM de votre téléphone. Le QR code est
            envoyé manuellement sur WhatsApp après vérification du paiement.
          </p>
          <a className="go" href="/esim">
            Comparer les forfaits · en anglais →
          </a>
        </article>
        <article id="contacts">
          <h3>GoVietStay Connect</h3>
          <p>
            Retrouvez nos comptes officiels, les avis de voyageurs et les
            coordonnées de l’équipe locale pour vérifier à qui vous écrivez
            avant de réserver.
          </p>
          <a className="go" href="https://www.govietstay.com/social">
            Voir les contacts officiels · en anglais →
          </a>
        </article>
      </div>
    </section>
  );
}
