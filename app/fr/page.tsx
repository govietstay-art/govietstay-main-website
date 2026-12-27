import { hreflangFor } from "../../lib/seo/hreflangClusters";
import { lightPreviewImage } from "../../lib/seo/previewImage";
import type { Metadata } from "next";
import { frenchSeoGuides } from "../../lib/frenchSeoGuides";
import "../../components/b/home/BHome.css";
import BTourDialog from "../../components/b/BTourDialog";
import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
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
          <p className="d">
            Une soirée à Hoi An, une journée à Hué ou trois îles au large de Phu
            Quoc ? Choisissez vos excursions et gardez du temps pour flâner.
          </p>
          <div className="hcta2">
            <a className="cta wa" href="#experiences">
              Voir les excursions et tarifs ↓
            </a>
            <a className="go" href="#etapes">
              Choisir mes étapes
            </a>
          </div>
          <p className={s.note}>
            Guide francophone sur demande, à confirmer pour vos dates avant tout
            acompte.
          </p>
        </div>
        <figure className="postcard">
          <div className="pc-photo">
            <img
              src="/b/img/hero.webp"
              alt="Barques illuminées sur la rivière à Hoi An"
              fetchPriority="high"
            />
          </div>
          <figcaption>
            Hoi An au crépuscule<span className="pm">Vietnam</span>
          </figcaption>
        </figure>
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
          <h3>Vous arrivez en croisière ?</h3>
          <p>
            Phu My et Phuoc An sont deux ports distincts. Pour une escale à
            Saïgon, à Chan May ou en baie d’Ha Long, indiquez le navire, le quai
            et l’heure limite de retour à bord. Excursions sur devis. Aucun
            circuit à Hanoï au catalogue pour le moment.
          </p>
          <a className="go" href="/en/cruise-port-shore-excursions">
            Vérifier mon escale · en anglais
          </a>
        </aside>
      </section>
      <section className="w sec" id="experiences">
        <p className="ey">
          Excursions au départ de Da Nang, Hoi An et Phu Quoc
        </p>
        <h2>Quel budget prévoir ?</h2>
        <p>
          Tarifs indicatifs par adulte en dôngs vietnamiens (VND). Pour les
          enfants, précisez leur âge et leur taille. Prix total, langue du guide
          et disponibilités à confirmer avant tout acompte.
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
              {items.map(([code, title, type = "En groupe"]) => {
                const tour = EN_TOUR_BY_CODE[code];
                const price =
                  tour.mode === "quote"
                    ? "Sur devis"
                    : tour.options
                        .map((o) =>
                          [
                            options[o.id],
                            o.adult.toLocaleString("fr-FR") + " VND / adulte",
                          ]
                            .filter(Boolean)
                            .join(" · "),
                        )
                        .join(" / ");
                const message = `Bonjour, pouvez-vous confirmer cette excursion ? ${title} (${code}) — ${type} — ${price}. Date et nombre de voyageurs : `;
                const href =
                  tour.region === "central"
                    ? "#tour-" + code
                    : "/tours/phu-quoc?tour=" +
                      encodeURIComponent(code.slice(3).replaceAll("-", " ")) +
                      "#book";
                return (
                  <details key={code} data-code={code}>
                    <summary>
                      {title}
                      <small>{type}</small>
                      <strong>{price}</strong>
                    </summary>
                    <a
                      href={
                        "https://wa.me/84937762607?text=" +
                        encodeURIComponent(message)
                      }
                    >
                      Confirmer le tarif sur WhatsApp
                    </a>
                    <a href={href}>Fiche et demande en anglais →</a>
                  </details>
                );
              })}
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
      <div lang="en">
        <BTourDialog />
      </div>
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

const options: Record<string, string> = {
  morning: "Matin",
  afternoon: "Après-midi",
  single: "Solo",
  tandem: "En duo",
};
const catalogue: [string, [string, string, string?][]][] = [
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
