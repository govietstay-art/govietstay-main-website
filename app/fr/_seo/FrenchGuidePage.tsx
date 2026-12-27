import Postcard from "../Postcard";
import PrivateTour from "../PrivateTour";
import type { FrenchSeoGuide } from "../../../lib/frenchSeoGuides";
import "../../../components/b/home/BHome.css";
import RequestDialog from "../RequestDialog";
import { Excursion } from "../Excursion";
import s from "../Hub.module.css";

export default function FrenchGuidePage({
  guide,
  related,
}: {
  guide: FrenchSeoGuide;
  related: FrenchSeoGuide[];
}) {
  const [image, caption, advice, codes] = editorial[guide.slug];
  const [heading, subtitle] = guide.h1.split(" : ");
  const canonical = `https://www.govietstay.com/fr/${guide.slug}`;
  const whatsapp =
    "https://wa.me/84937762607?text=" +
    encodeURIComponent(
      `Bonjour, je prépare un voyage au Vietnam et je consulte votre page « ${guide.h1} ». Mes dates / le nombre de voyageurs / mon hôtel sont :`,
    );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    image: [`https://www.govietstay.com${guide.image}`],
    datePublished: "2026-09-15",
    dateModified: guide.updated,
    inLanguage: "fr-FR",
    mainEntityOfPage: canonical,
    author: {
      "@type": "Organization",
      name: "GoVietStay",
      url: "https://www.govietstay.com/fr",
    },
    publisher: {
      "@type": "Organization",
      name: "GoVietStay",
      logo: {
        "@type": "ImageObject",
        url: "https://www.govietstay.com/logo.png",
      },
    },
    about: guide.keywords,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "GoVietStay",
        item: "https://www.govietstay.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Voyage Vietnam en français",
        item: "https://www.govietstay.com/fr",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.h1,
        item: canonical,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <main className={`gvsb ${s.hub}`} lang="fr">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="w top">
        <a className="brand" href="/fr">
          <img src="/b/img/logo.webp" width="44" height="44" alt="" />
          <span>
            GoVietStay<small>Vietnam en français</small>
          </span>
        </a>
        <nav aria-label="Guides">
          <a href="/fr">Accueil</a>
          <a href="/fr/phu-quoc-que-faire">Phu Quoc</a>
          <a href="/fr/centre-vietnam-da-nang-hoi-an-hue">Centre du Vietnam</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={whatsapp}>
            WhatsApp
          </a>
        </div>
      </header>
      <section className={`w hero2 ${s.cover}`}>
        <div className="htxt">
          <a className="go" href="/fr#guides">
            ← Guides en français
          </a>
          <h1 className="serif">
            {heading}
            {subtitle && (
              <>
                {" "}
                : <i>{subtitle}</i>
              </>
            )}
          </h1>
          <PrivateTour subject={heading} />
          <div className="hcta2">
            <a href="#tarifs" className="go">
              Excursions et tarifs ↓
            </a>
            <a className="go" href="#sommaire">
              Sommaire
            </a>
          </div>
        </div>
        <Postcard
          first={image}
          caption={caption}
          region={
            guide.slug.startsWith("phu-quoc")
              ? "island"
              : [
                    "da-nang-que-faire",
                    "centre-vietnam-da-nang-hoi-an-hue",
                    "guide-francophone-vietnam",
                  ].includes(guide.slug)
                ? "centre"
                : "vietnam"
          }
        />
      </section>
      <div className={`w sec ${s.reading}`}>
        <aside id="sommaire" className={s.panel}>
          <h2>Dans ce guide</h2>
          {guide.sections.map((section, i) => (
            <a key={section.title} href={"#partie-" + i}>
              {section.title}
            </a>
          ))}
          <a href="#avant">À vérifier avant de réserver</a>
          <a href="#questions">Questions fréquentes</a>
        </aside>
        <article className={s.prose}>
          <p className="ey">À retenir</p>
          <p>
            <strong>{advice}</strong>
          </p>
          <p>{guide.summary}</p>
          <ul>
            {guide.quick.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {guide.sections.map((section, i) => (
            <section key={section.title} id={"partie-" + i}>
              <h2>{section.title}</h2>
              {section.body.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </section>
          ))}
          <section id="avant">
            <h2>À vérifier avant de réserver</h2>
            <ul>
              {[
                "guide-francophone-vietnam",
                "da-nang-que-faire",
                "centre-vietnam-da-nang-hoi-an-hue",
              ].includes(guide.slug) && (
                <li>
                  Pour les temples et les pagodes, prévoyez une tenue qui couvre
                  les épaules et les jambes. Pensez à retirer votre chapeau en
                  entrant.
                </li>
              )}
              {guide.checklist.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
          <section id="questions">
            <h2>Questions fréquentes</h2>
            {guide.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>
        </article>
      </div>
      <section id="tarifs" className="w sec">
        <p className="ey">Repères de prix</p>
        <h2>Deux idées d’excursion</h2>
        <p>
          Tarifs indicatifs par personne. Ouvrez chaque fiche pour voir les
          étapes, les repas et les frais à prévoir. Les prestations privées font
          l’objet d’un devis distinct.
        </p>
        <div className={s.lists}>
          {codes.map((code) => (
            <Excursion key={code} code={code} />
          ))}
        </div>
        <a className="go" href="/fr#experiences">
          Toutes les excursions et leurs tarifs →
        </a>
      </section>
      <section className="w sec">
        <h2>Préparer la suite</h2>
        <div className={s.guides}>
          {related.map((item) => (
            <a key={item.slug} href={"/fr/" + item.slug}>
              {item.h1.split(" :")[0]} →
            </a>
          ))}
          <a href={guide.primaryHref}>{guide.primaryLabel} →</a>
        </div>
      </section>
      <footer className="w sec">
        <h2>Une question sur votre séjour ?</h2>
        <p>
          Indiquez vos dates, le nombre de voyageurs et votre hôtel. Un guide
          francophone doit être demandé et confirmé avant tout acompte.
        </p>
        <div className="hcta2">
          <a className="cta wa" href={whatsapp}>
            Écrire sur WhatsApp
          </a>
          <a href="/social">Tous nos contacts · en anglais</a>
        </div>
        <p className={s.note}>
          Guide mis à jour le{" "}
          {new Date(guide.updated).toLocaleDateString("fr-FR", {
            timeZone: "UTC",
          })}
        </p>
      </footer>
      <RequestDialog />
    </main>
  );
}

const editorial: Record<string, [string, string, string, [string, string]]> = {
  "voyage-vietnam-sur-mesure": [
    "hero",
    "Hoi An à la tombée du jour",
    "Commencez par une étape qui vous tient à cœur. Réservez ensuite les trajets qui la rendent possible et gardez une demi-journée libre à chaque changement de région.",
    ["DN-OMAKASE", "HUE-TRAIN"],
  ],
  "vietnam-en-famille": [
    "pc-4",
    "En barque ronde à Cam Thanh",
    "Pour une première sortie avec les enfants, essayez le marché et l’atelier de cuisine à Hoi An le matin. Gardez l’après-midi pour la piscine ou la sieste.",
    ["HA-BASKET", "DN-THANTAI"],
  ],
  "guide-francophone-vietnam": [
    "pc-5",
    "La Cité impériale de Hué",
    "Si vous ne retenez qu’une visite guidée, pensez à la citadelle de Hué. Demandez une confirmation écrite de la langue et du supplément éventuel avant l’acompte.",
    ["HUE-CITY", "HA-NIGHT"],
  ],
  "phu-quoc-que-faire": [
    "x-4islands",
    "Le téléphérique de Hon Thom",
    "Pour une journée dans le sud, choisissez entre une longue pause sur la plage et une traversée en téléphérique avec arrêt au parc aquatique.",
    ["PQ-TRIP-3", "PQ-CABLE-CAR-TRIP"],
  ],
  "phu-quoc-quand-partir": [
    "r-pq",
    "Les îles au sud de Phu Quoc",
    "Pour une sortie sur les récifs, vérifiez l’état de la mer la veille. Si la traversée est reportée, les poivrières et la pagode Ho Quoc offrent une autre façon de découvrir le sud.",
    ["PQ-TRIP-2", "PQ-LAND-TOUR-1"],
  ],
  "phu-quoc-ou-loger": [
    "x-4islands",
    "Au-dessus des îles du sud",
    "Repérez votre hôtel par rapport au port d’An Thoi et à la rivière Cua Can. Avant de réserver, vérifiez si le transfert est compris depuis votre quartier.",
    ["PQ-LAND-TOUR-2", "PQ-LAND-TOUR-4"],
  ],
  "phu-quoc-excursions-privees": [
    "pc-6",
    "Départ en bateau rapide",
    "Une place en petit groupe ne vous réserve pas le bateau. Comparez les deux sorties collectives ci-dessous avec un devis pour le bateau entier, équipage et repas compris ou détaillés à part.",
    ["PQ-LUXURY-TRIP", "PQ-ISLAND-LIFE"],
  ],
  "da-nang-que-faire": [
    "pc-2",
    "Le pont d’Or à Ba Na Hills",
    "Gardez une journée pour Ba Na Hills. Pour une sortie plus courte, explorez les montagnes de Marbre puis rejoignez le littoral de Son Tra.",
    ["DN-BANA", "DN-MARBLE"],
  ],
  "centre-vietnam-da-nang-hoi-an-hue": [
    "r-central",
    "Le pont japonais de Hoi An",
    "Depuis Da Nang, consacrez une soirée aux lanternes de Hoi An et une autre journée à Hué. Le train du matin longe la côte avant la visite de la citadelle.",
    ["HA-NIGHT", "HUE-TRAIN"],
  ],
};
