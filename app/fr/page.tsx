import Services from "./Services";
import Postcard from "./Postcard";
import PrivateTour from "./PrivateTour";
import { hreflangFor } from "../../lib/seo/hreflangClusters";
import { lightPreviewImage } from "../../lib/seo/previewImage";
import type { Metadata } from "next";
import { frenchSeoGuides } from "../../lib/frenchSeoGuides";
import "../../components/b/home/BHome.css";
import RequestDialog from "./RequestDialog";
import { catalogue, Excursion } from "./Excursion";
import s from "./Hub.module.css";

const canonical = "https://www.govietstay.com/fr";
const image = "https://www.govietstay.com/hero-hoian-new.png";
const whatsapp =
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    "Bonjour, je prépare un voyage au Vietnam. Mes dates / le nombre de voyageurs / les régions prévues sont :",
  );

export const metadata: Metadata = {
  title: "Voyage Vietnam 2027 | Phu Quoc, Da Nang, Hoi An & Hué",
  description:
    "Guide Vietnam 2027 en français par GoVietStay : Phu Quoc, Da Nang, Hoi An, Hué, voyage en famille, circuit privé, guide francophone sur demande et conseils locaux.",
  keywords: [
    "voyage vietnam",
    "voyage vietnam 2027",
    "voyage vietnam sur mesure",
    "voyage vietnam en famille",
    "guide francophone vietnam",
    "phu quoc que faire",
    "da nang que faire",
    "centre vietnam",
  ],
  alternates: {
    canonical,
    languages: hreflangFor(canonical, {
      "fr-FR": canonical,
      "x-default": "https://www.govietstay.com",
    }),
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: canonical,
    siteName: "GoVietStay",
    title: "Voyage Vietnam 2027 | GoVietStay en français",
    description:
      "Phu Quoc, Da Nang, Hoi An et Hué : des guides pratiques en français pour préparer un voyage plus simple et plus flexible.",
    images: [
      {
        url: lightPreviewImage(image),
        width: 1200,
        height: 630,
        alt: "Voyage au Vietnam 2027 avec GoVietStay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Voyage Vietnam 2027 | GoVietStay",
    description:
      "Guides en français pour Phu Quoc, Da Nang, Hoi An, Hué et les voyages privés au Vietnam.",
    images: [lightPreviewImage(image)],
  },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
    googleBot: {
      index: process.env.VERCEL_ENV !== "preview",
      follow: process.env.VERCEL_ENV !== "preview",
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const faq = [
  {
    q: "Le billet pour Ba Na Hills comprend-il le trajet depuis Da Nang ?",
    a: "Le billet de téléphérique et le transfert depuis votre hôtel sont deux prestations distinctes. Comparez le prix des billets pour chaque voyageur et celui de la voiture pour tout le groupe avec la formule d’excursion accompagnée.",
  },
  {
    q: "Quel véhicule choisir pour une famille à Da Nang ?",
    a: "Les catégories de 4, 7, 16 et 29 places indiquent la taille du véhicule. Précisez le nombre de voyageurs, les valises, la poussette et vos besoins de siège enfant pour faire confirmer la capacité, les équipements et le prix total.",
  },
  {
    q: "À Hué, faut-il réserver un chauffeur ou un guide francophone ?",
    a: "Pour aller d’un tombeau à l’autre, demandez un devis pour la voiture avec chauffeur. Pour comprendre les rites de la cour impériale pendant la visite, demandez aussi un guide francophone. Vérifiez si les billets, le déjeuner et le retour à votre hôtel sont compris dans le total.",
  },
  {
    q: "Que se passe-t-il si la mer est mauvaise à Phu Quoc ?",
    a: "L’ordre des îles ou le parcours peut changer. Avant de verser un acompte, demandez par écrit ce qui est prévu en cas de report ou d’annulation, notamment les frais éventuels et les conditions de remboursement.",
  },
  {
    q: "Par où commencer pour un premier voyage au Vietnam ?",
    a: "Commencez par la durée, puis choisissez deux ou trois régions cohérentes. Ensuite seulement, réservez les transferts et les grandes excursions qui ont besoin d'être confirmés à l'avance.",
  },
  {
    q: "Phu Quoc ou le Centre du Vietnam pour un voyage en hiver ?",
    a: "Phu Quoc est particulièrement adapté au séjour balnéaire pendant sa période plus sèche. Da Nang, Hoi An et Hué apportent davantage de patrimoine et de variété, avec une météo à vérifier selon le mois.",
  },
  {
    q: "Peut-on organiser seulement quelques journées privées ?",
    a: "Oui. Vous pouvez réserver vos vols et hôtels vous-même puis utiliser une voiture, un bateau ou un guide privé uniquement pour les journées où cela apporte un vrai avantage.",
  },
  {
    q: "Un guide francophone est-il garanti ?",
    a: "Non. Il doit être demandé et confirmé pour la date et la destination exactes. GoVietStay vérifie la disponibilité avant confirmation.",
  },
];

export default function FrenchHub() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Voyage Vietnam 2027 en français",
    description:
      "Guides GoVietStay en français pour préparer Phu Quoc, Da Nang, Hoi An, Hué, un voyage en famille ou un circuit privé.",
    url: canonical,
    inLanguage: "fr-FR",
    isPartOf: {
      "@type": "WebSite",
      name: "GoVietStay",
      url: "https://www.govietstay.com",
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: frenchSeoGuides.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: guide.h1,
        url: `${canonical}/${guide.slug}`,
      })),
    },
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
        item: canonical,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <main className={`gvsb ${s.hub}`} lang="fr">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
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
          <img src="/b/img/logo.webp" alt="" width="44" height="44" />
          <span>
            GoVietStay<small>Vietnam en français</small>
          </span>
        </a>
        <nav aria-label="Sommaire">
          <a href="#etapes">Destinations</a>
          <a href="#experiences">Excursions et tarifs</a>
          <a href="#services">Billets et voitures</a>
          <a href="#guides">Guides</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={whatsapp}>
            WhatsApp
          </a>
        </div>
      </header>
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            Équipe locale à Da Nang
          </p>
          <h1 className="serif">
            Le Vietnam
            <br />
            <i>à votre rythme</i>
          </h1>
          <PrivateTour subject="Vietnam · étapes souhaitées : …" />
          <div className="hcta2">
            <a className="go" href="#experiences">
              Excursions et tarifs ↓
            </a>
            <a className="go" href="#services">
              Billets et voitures ↓
            </a>
            <a className="go" href="#etapes">
              Choisir mes étapes
            </a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="etapes">
        <p className="ey">Carnet de route</p>
        <h2>Où poser ses valises ?</h2>
        <div className={s.grid}>
          {regions.map(([image, title, copy, links]) => (
            <article key={image}>
              <img
                alt=""
                loading="lazy"
                width="640"
                height="400"
                src={`/b/img/r-${image}.webp`}
              />
              <h3>{title}</h3>
              <p>{copy}</p>
              {links.map(([label, url]) => (
                <a key={label} href={url}>
                  {label} {url.startsWith("/fr/") ? "→" : "· en anglais"}
                </a>
              ))}
            </article>
          ))}
        </div>
        <aside className="north">
          <h3>Vous arrivez en croisière ?</h3>
          <p>
            Dans le sud, nous accueillons les croisiéristes à Phuoc An. Pour une escale à
            Saïgon, à Chan May ou en baie d’Ha Long, indiquez le navire, le quai
            et l’heure limite de retour à bord. Excursions sur devis. Aucun
            circuit à Hanoï au catalogue pour le moment.
          </p>
          <a className="go" href="/en/cruise-port-shore-excursions">
            Vérifier mon escale · en anglais
          </a>
        </aside>
      </section>
      <Services />
      <section className="w sec" id="experiences">
        <p className="ey">
          Excursions au départ de Da Nang, Hoi An et Phu Quoc
        </p>
        <h2>Quel budget prévoir ?</h2>
        <p>
          Tarifs indicatifs par adulte en dôngs vietnamiens (VND). Le prix en
          groupe ne couvre pas une visite privée en français. Pour les enfants,
          précisez leur âge et leur taille. Prix total, langue du guide et
          disponibilités à confirmer avant tout acompte.
        </p>
        <p className={s.jump}>
          <a href="#centre">Centre du Vietnam ↓</a>
          <a href="#ile">Phu Quoc ↓</a>
          <a href="#guides">Guides ↓</a>
        </p>
        <div className={s.lists}>
          {catalogue.map(([area, items], index) => (
            <div key={area} id={index === 0 ? "centre" : "ile"}>
              <h3>{area}</h3>
              {items.map(([code]) => (
                <Excursion key={code} code={code} />
              ))}
            </div>
          ))}
        </div>
      </section>
      <section className="w sec" id="guides">
        <p className="ey">Guides gratuits en français</p>
        <h2>Avant de partir</h2>
        <div className={s.guides}>
          {frenchSeoGuides.map((g) => (
            <a key={g.slug} href={"/fr/" + g.slug}>
              {g.h1.split(" :")[0]} →
            </a>
          ))}
        </div>
        {faq.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <footer className="w sec">
        <h2>Parlons de votre itinéraire</h2>
        <p>
          Envoyez vos dates, vos étapes et le nombre de voyageurs. Besoin d’un
          transfert privé ? Précisez votre lieu de départ et votre destination.
        </p>
        <div className="hcta2">
          <a href={whatsapp} className="cta wa">
            Écrire sur WhatsApp
          </a>
          <a className="go" href="/social">
            Tous nos contacts · en anglais
          </a>
          <a href="/">English</a>
        </div>
      </footer>
      <RequestDialog />
    </main>
  );
}

const regions: [string, string, string, [string, string][]][] = [
  [
    "central",
    "Da Nang, Hoi An et Hué",
    "Installez-vous à Da Nang pour rejoindre Hoi An en fin d’après-midi. Réservez une journée entière à Hué. Pour le trajet, comparez le train côtier et la route par le col des Nuages.",
    [
      ["Da Nang", "/fr/da-nang-que-faire"],
      ["Hoi An", "/travel/hoi-an-day-trip-from-da-nang"],
      ["Hué en train", "/tours/heritage-train-da-nang-hue"],
    ],
  ],
  [
    "pq",
    "Phu Quoc",
    "Pour les sorties en mer, privilégiez le sud de l’île. Gardez une journée libre pour pouvoir décaler la balade si la mer est agitée.",
    [
      ["Où loger", "/fr/phu-quoc-ou-loger"],
      ["Quand partir", "/fr/phu-quoc-quand-partir"],
      ["Sorties en mer", "/tours/phu-quoc"],
    ],
  ],
  [
    "south",
    "Saïgon et la côte sud",
    "Après Hô Chi Minh-Ville, choisissez entre les plages de Ho Tram et les dunes de Mui Ne. Pour le futur aéroport de Long Thanh, vérifiez le code sur votre billet avant de prévoir un transfert.",
    [
      ["Saïgon", "https://saigon.govietstay.com/"],
      ["Ho Tram", "https://hotram.govietstay.com/"],
      ["Mui Ne", "https://muine.govietstay.com/"],
      ["Projet de Long Thanh", "https://longthanh.govietstay.com/en"],
    ],
  ],
];
