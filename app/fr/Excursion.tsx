import { privateQuote } from "./PrivateTour";
import data from "./tours.fr.json";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import s from "./Hub.module.css";

const descriptions: Record<string, (typeof data)["DN-BANA"]> = data;
const options: Record<string, string> = {
  morning: "Matin",
  afternoon: "Après-midi",
  single: "Solo",
  tandem: "En duo",
};
export const catalogue: [string, [string, string, string?][]][] = [
  [
    "Centre du Vietnam",
    [
      ["HA-NIGHT", "Hoi An aux lanternes · entrées incluses"],
      ["HUE-CITY", "Cité impériale de Hué · transport et entrées"],
      ["DN-BANA", "Ba Na Hills et pont d’Or · téléphérique aller-retour"],
      ["HUE-TRAIN", "Hué · train depuis Da Nang et voiture sur place"],
      ["DN-MARBLE", "Montagnes de Marbre · transfert et entrées"],
      ["HA-BASKET", "Hoi An · barque ronde et cours de cuisine"],
      ["HA-CHAM", "Îles Cham · aller-retour en bateau rapide"],
      ["HA-MEMORIES", "Spectacle Hoi An Memories et transfert"],
      ["DN-HAIVAN", "Col des Nuages à moto avec guide", "En privé"],
      ["DN-FOOD", "Da Nang · dégustations et croisière"],
      ["DN-THANTAI", "Nui Than Tai · entrée et bains thermaux"],
      ["DN-RAFTING", "Rafting à Hoa Phu Thanh et transfert"],
      ["DN-ATV", "Quad en forêt, casque et barbecue", "En privé"],
      ["DN-SUNSET", "Croisière Aphrodite et dîner", "Forfait croisière"],
      ["DN-OMAKASE", "Omakase à Da Nang · programme personnalisé", "En privé"],
    ],
  ],
  [
    "Phu Quoc",
    [
      ["PQ-TRIP-3", "Trois îles en bateau"],
      ["PQ-TRIP-2", "Pêche et plongée avec masque et tuba"],
      ["PQ-TRIP-4", "Trois îles et téléphérique de Hon Thom"],
      ["PQ-OPTION-2", "Pêche au calamar à la tombée de la nuit"],
      ["PQ-CANO-TRIP", "Îles du sud en bateau rapide"],
      ["PQ-CABLE-CAR-TRIP", "Quatre îles et téléphérique de Hon Thom"],
      ["PQ-BBQ-TRIP", "Deux îles et barbecue au coucher du soleil"],
      ["PQ-LUXURY-TRIP", "Trois îles en bateau rapide"],
      ["PQ-ISLAND-LIFE", "Découverte de la vie insulaire"],
      ["PQ-CAMPING", "May Rut Trong · deux jours et une nuit en camping"],
      ["PQ-LAND-TOUR-1", "Sud de l’île · huit étapes"],
      ["PQ-LAND-TOUR-2", "Nord de l’île · kayak et déjeuner"],
      ["PQ-LAND-TOUR-4", "Sud de l’île et téléphérique"],
    ],
  ],
];

export function Excursion({ code }: { code: string }) {
  const [, title, type = "En groupe"] = catalogue
    .flatMap(([, items]) => items)
    .find(([id]) => id === code)!;
  const detail = descriptions[code];
  const tour = EN_TOUR_BY_CODE[code];
  const price =
    tour.mode === "quote"
      ? "Sur devis"
      : tour.options
          .map((o) =>
            [options[o.id], o.adult.toLocaleString("fr-FR") + " VND / adulte"]
              .filter(Boolean)
              .join(" · "),
          )
          .join(" / ");
  const message = `Bonjour, pouvez-vous confirmer cette excursion ? ${title} (${code}) — ${type} — ${price}. Pouvez-vous préciser le total en VND, le lieu de prise en charge, la langue de la visite et les conditions d’annulation ? Date et nombre de voyageurs : `;
  const href =
    tour.region === "central"
      ? "#tour-" + code
      : "/tours/phu-quoc?tour=" +
        encodeURIComponent(code.slice(3).replaceAll("-", " ")) +
        "#book";
  return (
    <details key={code} data-code={code}>
      <summary>
        <img src={detail.image} alt="" loading="lazy" className={s.thumb} />
        {title}
        <small>{type}</small>
        <strong>{price}</strong>
      </summary>
      <div className={s.program}>
        <p>{detail.intro}</p>
        <h4>Au programme</h4>
        <ol>
          {detail.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>
          <b>Compris dans le prix</b> · {detail.included}
        </p>
        {detail.extra && (
          <p>
            <b>En supplément</b> · {detail.extra}
          </p>
        )}
        {tour.options.map((o) => (
          <p key={o.id}>
            <b>Enfant {options[o.id]?.toLowerCase()}</b> ·{" "}
            {o.child == null
              ? "sur devis"
              : o.child.toLocaleString("fr-FR") + " VND"}
            {o.childByQuote
              ? " à titre indicatif, selon l’âge ou la taille"
              : ""}
          </p>
        ))}
        {detail.children && <p>{detail.children}</p>}
        <p>{detail.note}</p>
        <p>
          Pour une visite privée en français, demandez un devis distinct. Guide
          francophone à confirmer avant tout acompte.
        </p>
        <a href={privateQuote(title + " (" + code + ")")}>
          Demander cette visite en privé avec un guide francophone →
        </a>
      </div>
      <a href={"https://wa.me/84937762607?text=" + encodeURIComponent(message)}>
        {type === "En groupe"
          ? "Vérifier le tarif en groupe sur WhatsApp"
          : "Demander le tarif sur WhatsApp"}
      </a>
      <a href={href}>Formulaire en anglais →</a>
    </details>
  );
}
