import s from "./Hub.module.css";

export function privateQuote(subject: string) {
  const lines = [
    "Bonjour, serait-il possible d’organiser une excursion privée avec un guide francophone pour notre groupe ?",
    "Projet : " + subject,
    "Date souhaitée : …",
    "Lieu de départ : …",
    "Adultes : … · Enfants (âge et taille) : …",
    "Pouvez-vous confirmer la disponibilité du guide, le prix total pour notre groupe en VND, les prestations incluses, les éventuels suppléments et les conditions de modification ou d’annulation ?",
  ];
  return (
    "https://wa.me/84937762607?text=" + encodeURIComponent(lines.join("\n"))
  );
}

export default function PrivateTour({ subject }: { subject: string }) {
  return (
    <div className={s.privateTour}>
      <strong>Excursions privées en français sur demande</strong>
      <p>
        Un guide francophone pour votre seul groupe, sous réserve de
        disponibilité. Devis et langue de la visite à confirmer avant tout
        acompte.
      </p>
      <a className="cta wa" href={privateQuote(subject)}>
        Demander un devis sur WhatsApp
      </a>
    </div>
  );
}
