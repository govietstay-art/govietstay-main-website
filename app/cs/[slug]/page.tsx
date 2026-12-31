import "../../../components/b/home/BHome.css";
import m from "../Market.module.css";
import styles from "../../in/Hub.module.css";
import {
  NORTH_TOURS,
  holidayNote,
  holidayDates,
} from "../../../lib/northTours";
import Postcard from "../Postcard";
import Contact from "../Contact";
import Tours, { quote } from "../Tours";
import North from "../North";
import Services from "../Services";
import Budget from "../Budget";
import RequestDialog from "../RequestDialog";
import { plans, extraFaq } from "../plans";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import { lightPreviewImage } from "../../../lib/seo/previewImage";
import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { czechGuides, getCzechGuide } from "../../../lib/czech-guides";
const BASE = "https://www.govietstay.com";
export const dynamicParams = false;
export function generateStaticParams() {
  return czechGuides.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getCzechGuide(slug);
  if (!p) return { robots: { index: false } };
  const url = BASE + "/cs/" + p.slug;
  const imageUrl = p.image.startsWith("https://") ? p.image : BASE + p.image;
  return {
    title: { absolute: p.title + " | GoVietStay" },
    description: p.meta,
    alternates: {
      canonical: url,
      languages: hreflangFor(url, { "cs-CZ": url }),
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      locale: "cs_CZ",
      url,
      title: p.title,
      description: p.meta,
      siteName: "GoVietStay",
      images: [{ url: lightPreviewImage(imageUrl), alt: p.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.meta,
      images: [lightPreviewImage(imageUrl)],
    },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getCzechGuide(slug);
  if (!p) notFound();
  const url = BASE + "/cs/" + p.slug;
  const plan = plans[slug];
  const faq = [...p.faq, ...extraFaq[slug]];
  const wa = quote(plan.topic);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GoVietStay", item: BASE },
          {
            "@type": "ListItem",
            position: 2,
            name: "České průvodce Vietnamem",
            item: BASE + "/cs/stredni-vietnam",
          },
          { "@type": "ListItem", position: 3, name: p.title, item: url },
        ],
      },
      {
        "@type": "TouristDestination",
        name: p.title,
        description: p.meta,
        url,
        inLanguage: "cs-CZ",
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((x) => ({
          "@type": "Question",
          name: x.q,
          acceptedAnswer: { "@type": "Answer", text: x.a },
        })),
      },
    ],
  };
  return (
    <div lang="cs-CZ" className="min-h-screen bg-[#fbf7ed] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <div className={`gvsb ${styles.hub} ${m.market}`}>
          <header className="w top">
            <a className="brand" href="/">
              <img
                src="/b/img/logo.webp"
                width="44"
                height="44"
                loading="lazy"
                alt=""
              />
              <span>
                GoVietStay<small>Vietnam česky</small>
              </span>
            </a>
            <nav>
              {czechGuides.map((g) => (
                <a
                  key={g.slug}
                  href={"/cs/" + g.slug}
                  aria-current={g.slug === slug ? "page" : undefined}
                >
                  {plans[g.slug].name}
                </a>
              ))}
              <a href="#budget">Rozpočet</a>
            </nav>
            <div className="rt">
              <a className="hdr-wa" href={wa}>
                WhatsApp
              </a>
            </div>
          </header>
          <section className="w hero2">
            <div className="htxt">
              <p className="ey2">
                <span className="dot" />
                Vietnam s rodinou a přáteli
              </p>
              <h1>
                {p.title.split(": ")[0]}: <i>{p.title.split(": ")[1]}</i>
              </h1>
              <p className={styles.note}>{plan.lead}</p>
              <div className="hcta2">
                <a className="go" href={plan.target || wa}>
                  {plan.action}
                </a>
                <a href="#pruvodce">Číst průvodce ↓</a>
              </div>
            </div>
            <Postcard market={slug} />
          </section>
          <nav className={`w ${styles.jump}`} aria-label="Rychlá volba">
            {czechGuides.map((g) => (
              <a key={g.slug} href={"/cs/" + g.slug}>
                {plans[g.slug].name}
              </a>
            ))}
            <a href="#tours">Výlety</a>
            <a href="#tickets">Vstupenky</a>
            <a href="#cars">Auto s řidičem</a>
            <a href="#budget">Přepočet na Kč</a>
            <a href="#plan">Plán cesty</a>
            <a href="#faq">Časté otázky</a>
          </nav>
          <section className="w sec" id="guides">
            <h2>{plan.heading}</h2>
            {slug === "phu-quoc" && (
              <p className={styles.note}>
                V <a className="underline" href="https://www.prg.aero/zajezdy">nabídce Letiště Praha</a>{" "}
                najdete i zimní zájezdy s charterovým letem z Prahy na Phu Quoc,
                konkrétní termín si ale ověřte u cestovní kanceláře.
              </p>
            )}
            <div className={m.days}>
              {plan.cards.map(([title, body, href, label]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <a className={styles.jump} href={href || wa}>
                    {label} →
                  </a>
                </article>
              ))}
            </div>
          </section>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-10">
          <p className="mb-7 max-w-4xl text-lg leading-8">{p.intro}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {p.highlights.map((h) => (
              <div
                key={h}
                className="rounded-xl bg-white border border-emerald-100 p-5 font-bold text-emerald-900"
              >
                {h}
              </div>
            ))}
          </div>{" "}
          <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 leading-7">
            <strong>Důležité:</strong> Ceny, otevírací doba, vstupenky a
            dostupnost služeb se mohou změnit. Konkrétní podmínky, jazyk
            průvodce a storno pravidla vždy potvrzujeme před rezervací. Český
            text stránky neznamená automaticky česky mluvícího průvodce.
          </div>
        </div>
        <div className={`gvsb ${styles.hub} ${m.market}`}>
          <Tours islandFirst={slug === "phu-quoc"} />
          <North />
          <Services />
          <div className="w">
            <Budget />
          </div>
          <section className="w sec">
            <h2>Jak navázat na cestu po Vietnamu</h2>
            <div className={m.days}>
              <article>
                <h3>Z Prahy do Hanoje</h3>
                <p>
                  Linka Vietjet z Prahy do Hanoje má technické mezipřistání v
                  Almaty. Ověřte si termín u dopravce. Po příletu si nechte čas
                  na odpočinek. Na další den zvolte Ninh Binh nebo zátoku Ha
                  Long.
                </p>
                <a className={styles.jump} href="#north">
                  Výlety a odvoz z letiště
                </a>
                <a
                  className="underline"
                  href="https://www.prg.aero/en/praha-ziskava-nove-spojeni-s-vietnamem-vietjet-zahajil-pravidelne-lety-do-hanoje"
                >
                  Letiště Praha (EN)
                </a>
              </article>
              <article>
                <h3>Saigon, Ho Tram a Mui Ne</h3>
                <p>
                  Pro odvoz z Ho Či Minova Města pošlete adresu hotelu nebo
                  letiště z letenky, čas a počet kufrů. S Long Thanh počítejte
                  jen po potvrzení letu dopravcem.
                </p>
                <a
                  className={styles.jump}
                  href={quote("Ho Chi Minh City to Ho Tram or Mui Ne")}
                >
                  Poptat přejezd na pobřeží
                </a>
              </article>
              <article>
                <h3>Z přístavu na výlet</h3>
                <p>
                  Phu My, Phuoc An nebo Chan May? Uveďte jméno lodi, terminál,
                  čas vylodění a nejpozdější návrat. Ověříme místo setkání a
                  časovou rezervu.
                </p>
                <a
                  className={styles.jump}
                  href="/en/cruise-port-shore-excursions"
                >
                  Výlety z přístavů (EN)
                </a>
              </article>
            </div>
          </section>
          <RequestDialog
            north={Object.fromEntries(
              NORTH_TOURS.map((t) => [
                t.code,
                {
                  kind: t.kind,
                  note: holidayNote(t),
                  holidayMonthDays: holidayDates(t),
                  childRule: t.noChildRule ? undefined : ("height" as const),
                },
              ]),
            )}
          />
          <Contact wa={wa} />
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-32">
          <div
            id="pruvodce"
            className="mt-12 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]"
          >
            <aside>
              <nav
                aria-label="Obsah průvodce"
                className="lg:sticky lg:top-6 rounded-2xl bg-white p-6 border border-slate-200"
              >
                <h2 className="text-xl font-bold mb-4">Obsah průvodce</h2>
                {p.sections.map((s, i) => (
                  <a
                    className="block py-2 text-emerald-900 underline underline-offset-4"
                    href={"#cast-" + i}
                    key={s.title}
                  >
                    {s.title}
                  </a>
                ))}
                <a href="#plan" className="block py-2 text-emerald-900">
                  Návrh itineráře
                </a>
                <a href="#faq" className="block py-2 text-emerald-900">
                  Časté otázky
                </a>
              </nav>
            </aside>
            <article className="space-y-6">
              {p.sections.map((s, i) => (
                <section
                  id={"cast-" + i}
                  key={s.title}
                  className="scroll-mt-6 rounded-2xl bg-white p-6 sm:p-9 border border-slate-200"
                >
                  <h2 className="text-2xl font-extrabold text-emerald-950">
                    {s.title}
                  </h2>
                  <p className="mt-5 leading-8 text-lg text-slate-700">
                    {s.text}
                  </p>
                </section>
              ))}
              <section
                id="plan"
                className="rounded-2xl bg-white p-6 sm:p-9 border border-slate-200"
              >
                <h2 className="text-2xl font-extrabold text-emerald-950">
                  Orientační plán cesty
                </h2>
                <p className="mt-3 leading-7">
                  Následující návrh není pevně rezervovaný zájezd. Trasu
                  upravíme podle počasí, zájmů a dostupnosti.
                </p>
                <ol className="mt-5 list-decimal pl-6 space-y-3 leading-7">
                  {p.days.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ol>
              </section>
              <section
                id="faq"
                className="rounded-2xl bg-white p-6 sm:p-9 border border-slate-200"
              >
                <h2 className="text-2xl font-extrabold text-emerald-950">
                  Časté otázky
                </h2>
                {faq.map((x) => (
                  <div
                    key={x.q}
                    className="mt-6 border-t border-slate-200 pt-5"
                  >
                    <h3 className="font-bold text-lg">{x.q}</h3>
                    <p className="mt-2 leading-7 text-slate-700">{x.a}</p>
                  </div>
                ))}
              </section>
              <section className="rounded-2xl bg-emerald-950 p-7 sm:p-10 text-white">
                <h2 className="text-2xl font-bold">
                  Naplánujte cestu s místní podporou
                </h2>
                <p className="mt-4 leading-7">
                  Napište nám termín, počet cestujících a požadované zážitky.
                  Připravíme návrh a předem vysvětlíme, co je a není v ceně.
                  Komunikace a potvrzení služeb probíhají podle dostupných
                  jazykových možností.
                </p>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-6 rounded-full bg-white px-6 py-3.5 text-emerald-950 font-bold"
                >
                  Poslat poptávku přes WhatsApp
                </a>
              </section>
            </article>
          </div>
          <section className="mt-14">
            <h2 className="text-2xl font-bold text-emerald-950">
              Další oblasti GoVietStay
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {czechGuides
                .filter((g) => g.slug !== slug)
                .map((g) => (
                  <a
                    key={g.slug}
                    href={"/cs/" + g.slug}
                    className="rounded-2xl border border-emerald-100 bg-white p-6 text-emerald-950 font-semibold underline underline-offset-4"
                  >
                    {g.title}
                  </a>
                ))}
            </div>
          </section>
          <section className="mt-10 rounded-2xl bg-white p-6 leading-7">
            <h2 className="text-xl font-bold">Před odletem z Česka</h2>
            <p>
              Od 15. srpna 2025 do 14. srpna 2028 mohou občané ČR při splnění
              podmínek cestovat do Vietnamu za turistikou až na 45 dní bez víza.
              Pas musí při vstupu platit ještě alespoň šest měsíců. U jiného
              občanství, účelu nebo delší cesty ověřte pravidla zvlášť.
            </p>
            <p>
              MZV ČR doporučuje před cestou vyplnit bezplatný příjezdový
              formulář na oficiálním portálu. Některé aerolinky požadují
              potvrzení už při nástupu do letadla. Ověřte si aktuální postup u
              dopravce a pro své příletové letiště. Zkontrolujte také pojištění
              a limity zavazadel.
            </p>
            <div className="mt-4 flex flex-wrap gap-5 font-semibold text-emerald-900 underline">
              <a href="https://mzv.gov.cz/jnp/cz/encyklopedie_statu/asie/vietnam/cestovani/visa.html">
                Podmínky vstupu podle MZV ČR
              </a>
              <a href="https://prearrival.immigration.gov.vn/">
                Příjezdový formulář
              </a>
              <a href="https://evisa.gov.vn/">Oficiální e-vízum</a>
              <a href="/esim">eSIM (EN)</a>
              <a href="/social">GoVietStay na sítích (EN)</a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
