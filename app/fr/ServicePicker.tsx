"use client";
import { useEffect, useState } from "react";
import s from "./Services.module.css";

export type Choice = {
  title: string;
  note?: string;
  options: { label: string; amount: number | null; until?: string }[];
};
const vietnamDate = () =>
  new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);

export default function ServicePicker({
  kind,
  choices,
}: {
  kind: "billets" | "voiture";
  choices: Choice[];
}) {
  const car = kind === "voiture";
  const [index, setIndex] = useState(0);
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  useEffect(() => {
    const update = () => setToday(vietnamDate());
    update();
    const timer = setInterval(update, 60000);
    window.addEventListener("focus", update);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", update);
    };
  }, []);
  const choice = choices[index];
  const past = Boolean(date && today && date < today);
  const unit = car ? "par véhicule" : "par personne";
  return (
    <article id={kind}>
      <h3>{car ? "Voiture privée" : "Billets d’entrée"}</h3>
      <p>
        {car
          ? "Depuis Da Nang ou le port indiqué. Prix total par véhicule, chauffeur et pourboire compris. Grille 2026, sur devis pour 2027."
          : "Prix publics par personne, sans transfert. Pour les enfants, indiquez l’âge et la taille. Ouverture et disponibilité à confirmer."}
      </p>
      <label>
        {car ? "Trajet" : "Site ou spectacle"}
        <select
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        >
          {choices.map((c, i) => (
            <option key={c.title} value={i}>
              {c.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Date souhaitée (facultative)
        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      <p>
        <b>{choice.title}</b>
      </p>
      {choice.note && <p>{choice.note}</p>}
      {past ? (
        <p role="alert">Choisissez une date à venir ou effacez la date.</p>
      ) : (
        <p>Choisissez une ligne pour demander confirmation sur WhatsApp.</p>
      )}
      <ul>
        {choice.options.map(({ label, amount, until }) => {
          const expired = until && (!today || today > until || date > until);
          const price =
            amount && !expired
              ? amount.toLocaleString("fr-FR") + " VND"
              : "Sur devis";
          const message = [
            "Bonjour, pouvez-vous confirmer cette demande ?",
            choice.title,
            label + " · " + price + " " + unit,
            date ? "Date : " + date.split("-").reverse().join("/") : "Date : …",
            car
              ? "Passagers : … · Bagages : … · Départ et heure : … · Arrivée : …"
              : "Adultes : … · Enfants (âge et taille) : …",
            "Quel est le prix total, suppléments compris, avant tout acompte ?",
          ].join("\n");
          return (
            <li key={label}>
              <a
                aria-disabled={past || undefined}
                href={
                  past
                    ? undefined
                    : "https://wa.me/84937762607?text=" +
                      encodeURIComponent(message)
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{label}</span>
                <b>{price}</b>
              </a>
            </li>
          );
        })}
      </ul>
      {car && (
        <>
          <p>
            La capacité utile dépend des bagages. Confirmez les adresses et le
            nombre de passagers. Longues journées jusqu’à 22 h. Attente, arrêts
            supplémentaires, jours fériés et autres trajets sur devis. Entrées,
            bateaux, guides et repas exclus.
          </p>
          <a href="/travel/da-nang-private-car" className="go">
            Guide des trajets · en anglais →
          </a>
        </>
      )}
    </article>
  );
}
