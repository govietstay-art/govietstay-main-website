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
import Tours from "../Tours";
import North from "../North";
import Services from "../Services";
import Budget from "../Budget";
import RequestDialog from "../RequestDialog";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import { lightPreviewImage } from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { finnishGuides, getFinnishGuide } from "../../../lib/finnish-guides";
import FinnishTravelInquiry from "../../../components/FinnishTravelInquiry";
const BASE = "https://www.govietstay.com";
export const dynamicParams = false;
export function generateStaticParams() {
  return finnishGuides.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params,
    p = getFinnishGuide(slug);
  if (!p) return { robots: { index: false } };
  const url = BASE + "/fi/" + slug;
  return {
    title: { absolute: p.meta + " | GoVietStay" },
    description: p.description,
    alternates: {
      canonical: url,
      languages: hreflangFor(url, { "fi-FI": url }),
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      locale: "fi_FI",
      siteName: "GoVietStay",
      url,
      title: p.meta,
      description: p.description,
      images: [{ url: lightPreviewImage(BASE + p.hero) }],
    },
    twitter: {
      card: "summary_large_image",
      images: [lightPreviewImage(BASE + p.hero)],
    },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    p = getFinnishGuide(slug);
  if (!p) notFound();
  const url = BASE + "/fi/" + p.slug,
    wa =
      "https://wa.me/84937762607?text=" +
      encodeURIComponent(
        "Hello GoVietStay, I'm visiting Vietnam and would like help with " +
          p.title,
      );
  const names: Record<string, string> = {
    "vietnam-matkaopas": "Vietnam",
    "da-nang-hoi-an-hue": "Keski-Vietnam",
    "phu-quoc-matkaopas": "Phu Quoc",
  };
  const faq = [
    ...p.faq,
    {
      q: "Mitä sovin etukäteen lentokenttänoudosta?",
      a: "Lähetä lennon numero, saapumispäivä, hotellin osoite sekä matkustajien ja laukkujen määrä englanniksi. Pyydä kirjallinen vahvistus kohtaamispaikasta, odotusajasta ja myöhästymisen vaikutuksesta hintaan. Tarkista ennen maksua kokonaishinta, maksutapa, asiointikieli sekä muutos- ja peruutusehdot.",
    },
    slug === "da-nang-hoi-an-hue"
      ? {
          q: "Mitä tehdä, jos Hai Vanin solassa sataa?",
          a: "Sovi kuljettajan kanssa etukäteen turvallisesta vaihtoehdosta, esimerkiksi tunnelireitistä. Varaa Huen nähtävyyksille riittävästi aikaa ja jätä maisemapysähdykset sään varaan.",
        }
      : slug === "phu-quoc-matkaopas"
        ? {
            q: "Miten valita hotelli Phu Quocissa talvilomalle?",
            a: "Merkitse kartalle ranta, iltaruokapaikat ja tärkein retkikohde. Pohjoisen safarilta on pitkä matka etelän köysiradalle. Kysy noutomaksu hotellin nimellä ja jätä retkien väliin rantapäivä.",
          }
        : {
            q: "Milloin suunnitella talviloma Vietnamiin vuonna 2027?",
            a: "Helsingin koulujen talviloma on viikolla 8 eli 22.–26.2.2027. Tarkista oman kuntasi päivät. Laske mukaan vaihtojen ja aikaeron vaikutus ennen kuin yhdistät Phu Quocin rantaloman ja Keski-Vietnamin kiertomatkan.",
          },
    {
      q: "Miten ilmoitan keliakiasta tai vegaaniruokavaliosta?",
      a: "Kerro tarpeistasi kirjallisesti jo tarjouspyynnössä. Kysy kastikkeiden aineksista, kalakastikkeesta ja yhteisistä paistoöljyistä. Varmista valmistustapa myös ravintolassa. Täysin gluteenitonta valmistusta ei voi olettaa.",
    },
    {
      q: "Kuinka kauan Suomen passilla voi matkustaa ilman viisumia?",
      a: "Suomen kansalainen voi matkustaa Vietnamiin ilman viisumia enintään 45 päiväksi 15.3.2025–14.3.2028, jos maahantuloehdot täyttyvät. Passin on oltava voimassa vähintään kuusi kuukautta maahan saavuttaessa. Tarkista jokaisen matkustajan ehdot erikseen.",
    },
    {
      q: "Tarvitsenko sähköisen saapumiskortin?",
      a: "Suomen ulkoministeriön 10.12.2026 tiedotteen mukaan kokeiluun osallistuminen on vapaaehtoista mutta suositeltavaa. Tarkista oman lentoasemasi ja lentoyhtiösi ohjeet ennen lähtöä. Varmista myös, että matkavakuutuksesi kattaa suunnitellut aktiviteetit.",
    },
    {
      q: "Voiko retken varata vain omalle seurueelle?",
      a: "Pyydä tarjous englanniksi. Kerro hotellin nimi, päivä, aikuisten määrä, lasten iät ja pituudet sekä mahdolliset liikkumisrajoitteet. Varmista opastuskieli ja kokonaishinta kirjallisesti ennen maksua. Suomenkielistä opastusta ei voida luvata.",
    },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GoVietStay", item: BASE },
          { "@type": "ListItem", position: 2, name: p.title, item: url },
        ],
      },
      {
        "@type": "Article",
        headline: p.title,
        description: p.description,
        inLanguage: "fi-FI",
        mainEntityOfPage: url,
        image: BASE + p.hero,
        datePublished: "2026-10-19",
        dateModified: "2026-12-31",
        author: { "@type": "Organization", name: "GoVietStay", url: BASE },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <div lang="fi-FI" className="min-h-screen bg-[#fbf7ed] text-slate-950">
      {" "}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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
                GoVietStay<small>Suomenkieliset oppaat</small>
              </span>
            </a>
            <nav>
              {finnishGuides.map((g) => (
                <a
                  key={g.slug}
                  href={"/fi/" + g.slug}
                  aria-current={g.slug === slug ? "page" : undefined}
                >
                  {names[g.slug]}
                </a>
              ))}
              <a href="#budget">Budjetti</a>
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
                Vietnam perheen tai ystävien kanssa
              </p>
              <h1>
                {p.title.split(" – ")[0]} – <i>{p.title.split(" – ")[1]}</i>
              </h1>
              <p className={styles.note}>{p.intro}</p>
              <div className="hcta2">
                <a className="go" href="#tours">
                  Katso retket
                </a>
                <a href="#opas">Lue opas ↓</a>
              </div>
            </div>
            <Postcard market={slug} />
          </section>
          <nav className={`w ${styles.jump}`} aria-label="Pikavalinnat">
            {finnishGuides.map((g) => (
              <a key={g.slug} href={"/fi/" + g.slug}>
                {names[g.slug]}
              </a>
            ))}
            <a href="#tours">Retket</a>
            <a href="#tickets">Liput</a>
            <a href="#cars">Auto ja kuljettaja</a>
            <a href="#budget">Eurolaskuri</a>
            <a href="#reitti">Matkareitti</a>
            <a href="#kysymykset">Usein kysyttyä</a>
          </nav>
          <section className="w sec" id="guides">
            <h2>
              {slug === "phu-quoc-matkaopas"
                ? "Yksi vapaapäivä Phu Quocissa"
                : slug === "da-nang-hoi-an-hue"
                  ? "Päiväretket Da Nangista"
                  : "Valitse ensin tukikohta"}
            </h2>
            <div className={m.days}>
              {slug === "phu-quoc-matkaopas" ? (
                <>
                  <article>
                    <h3>Pohjoinen lasten kanssa</h3>
                    <p>
                      Valitse safari tai huvipuisto pääkohteeksi. Tarkista
                      lasten pituusrajat ja paluukuljetus ennen lipun ostoa.
                    </p>
                    <a href="#tickets">Vertaa lippuja →</a>
                  </article>
                  <article>
                    <h3>Etelän saarille</h3>
                    <p>
                      Varaa Hon Thomin köysiradalle oma päivä. Jos haluat myös
                      snorklata, tarkista veneen lähtöpaikka ja säävaraus.
                    </p>
                    <a href="#phu-quoc">Katso saarikierrokset →</a>
                  </article>
                </>
              ) : (
                <>
                  <article>
                    <h3>Da Nang ja Hoi An</h3>
                    <p>
                      Aloita rannalta ja suuntaa iltapäivällä Hoi Anin
                      vanhaankaupunkiin. Sovi paluupaikka ennen kävelyä
                      lyhtykaduilla.
                    </p>
                    <a href="#central">Vertaa retkiä →</a>
                  </article>
                  <article>
                    <h3>Hue vai Ba Na Hills?</h3>
                    <p>
                      Valitse Hue, jos haluat tutustua keisarikaupunkiin. Varaa
                      Kultaiselle sillalle eri päivä ja tarkista näkyvyys ennen
                      lähtöä.
                    </p>
                    <a href="/fi/da-nang-hoi-an-hue#reitti">
                      Keski-Vietnamin reitti →
                    </a>
                  </article>
                </>
              )}
              <article>
                <h3>Onko lennot tai hotelli jo varattu?</h3>
                <p>
                  {slug === "phu-quoc-matkaopas"
                    ? "Jos et halua ajaa itse, pyydä autosta kuljettajineen erillinen tarjous pohjoisen tai etelän reitille. Kerro hotelli, pysähdykset ja paluuaika. Da Nangin hinnasto ei koske saarta."
                    : slug === "da-nang-hoi-an-hue"
                      ? "Valitse Da Nang, jos haluat yöpyä lähellä lentoasemaa, tai Hoi An, jos haluat kävellä illalla vanhaankaupunkiin. Varaa Cham-saarille oma säästä riippuva päivä."
                      : "Tarkista pakettiin sisältyvät kyydit. Pyydä erikseen vain puuttuvat kuljetukset, retket tai liput. Kerro jatkolennon aika ja tarkista, pitääkö laukut noutaa vaihdossa."}
                </p>
                <a href="#yhteys">Pyydä oma suunnitelma →</a>
              </article>
            </div>
          </section>
          <section className="w sec">
            <h2>Matkan jatkoyhteydet</h2>
            <div className={m.days}>
              <article>
                <h3>Helsingistä Hanoihin</h3>
                <p>
                  <a
                    className="underline"
                    href="https://www.finnair.com/fi-en/destinations/asia-pacific/vietnam/hanoi"
                  >
                    Finnairin reittikuvauksessa
                  </a>{" "}
                  on yksi vaihto Aasiassa. Tarkista lentosi ja matkatavaroiden
                  siirto. Jätä saapumispäivä kevyeksi ennen Ha Longin risteilyä.
                </p>
                <a href="#north">Hanoi ja pohjoinen →</a>
              </article>
              <article>
                <h3>Saigon, Ho Tram ja Mui Ne</h3>
                <p>
                  Ilmoita noutopaikka Ho Chi Minhin kaupungissa, laukkujen määrä
                  ja määränpää. Käytä Long Thanhia lähtöpaikkana vain, jos
                  lentoyhtiö vahvistaa lentoaseman.
                </p>
                <a href={wa}>Kysy kuljetushintaa →</a>
              </article>
              <article>
                <h3>Phu My, Phuoc An ja Chan May</h3>
                <p>
                  Tarkista laiturin nimi ja aika, jolloin pitää olla takaisin
                  laivalla. Jätä paluumatkalle pelivaraa.
                </p>
                <a href="/en/cruise-port-shore-excursions">
                  Satamaretket englanniksi →
                </a>
              </article>
            </div>
          </section>
          <Tours islandFirst={slug === "phu-quoc-matkaopas"} />
          <North />
          <Services />
          <div className="w">
            <Budget />
          </div>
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
          <section
            aria-label="Pikavinkit"
            className="relative mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {p.facts.map((f) => (
              <div
                key={f.label}
                className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-5"
              >
                <h2 className="font-bold text-emerald-900">{f.label}</h2>
                <p className="mt-2 text-slate-700 leading-7">{f.text}</p>
              </div>
            ))}
          </section>
          <p className="mt-8 rounded-xl bg-amber-50 border border-amber-200 p-5 text-amber-950 leading-7">
            Huomio: maahantuloehdot, sää, retkien hinnat ja aikataulut voivat
            muuttua. Tarkista viranomaisohjeet ja vahvista yksittäiset palvelut
            ennen matkaa. Opas päivitetty 19.10.2026.
          </p>
          <section
            id="opas"
            className="mt-12 grid lg:grid-cols-[230px_1fr] gap-8"
          >
            <aside className="lg:sticky lg:top-6 self-start bg-white rounded-2xl border border-slate-200 p-5">
              <h2 className="font-bold text-lg">Tässä oppaassa</h2>
              <nav className="mt-4 grid gap-3 text-emerald-900 text-sm">
                {p.sections.map((s, i) => (
                  <a href={"#osa-" + i} key={s.title}>
                    {i + 1}. {s.title}
                  </a>
                ))}
                <a href="#reitti">Reittiehdotus</a>
                <a href="#kysymykset">Usein kysyttyä</a>
                <a href="#yhteys">Kysy paikalliselta tiimiltä</a>
              </nav>
            </aside>
            <article className="space-y-7">
              {p.sections.map((s, i) => (
                <section
                  id={"osa-" + i}
                  key={s.title}
                  className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-9"
                >
                  <h2 className="font-extrabold text-2xl sm:text-3xl">
                    {s.title}
                  </h2>
                  {s.paragraphs.map((t) => (
                    <p
                      key={t}
                      className="mt-5 leading-8 text-slate-700 text-lg"
                    >
                      {t}
                    </p>
                  ))}
                  {s.tips && (
                    <ul className="mt-5 list-disc pl-6 text-slate-700 leading-8">
                      {s.tips.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </article>
          </section>
          <section id="reitti" className="mt-14">
            <h2 className="text-3xl font-extrabold">
              Esimerkkireitti – muokkaa omaan tahtiin
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {p.days.map((d) => (
                <div
                  key={d.title}
                  className="rounded-2xl bg-white border border-emerald-100 p-6"
                >
                  <h3 className="font-bold text-lg text-emerald-900">
                    {d.title}
                  </h3>
                  <p className="mt-2 leading-7 text-slate-700">{d.text}</p>
                </div>
              ))}
            </div>
          </section>
          <section
            id="kysymykset"
            className="mt-14 rounded-3xl bg-white p-6 sm:p-9"
          >
            <h2 className="text-3xl font-extrabold">Usein kysyttyä</h2>
            <p className="my-4">
              Tarkistettu 31.12.2026 ·{" "}
              <a
                className="underline"
                href="https://vnembassy-helsinki.mofa.gov.vn/en/tin-chi-tiet/chi-tiet/viet-nam-gia-han-them-3-nam-chinh-sach-mien-thi-thuc-cho-cong-dan-12-nuoc-58764-1298.html"
              >
                Vietnamin suurlähetystö
              </a>{" "}
              ·{" "}
              <a
                className="underline"
                href="https://um.fi/matkustustiedote/-/c/VN"
              >
                Ulkoministeriön matkustustiedote
              </a>
            </p>
            {faq.map((f) => (
              <details key={f.q} className="border-b border-slate-200 py-5">
                <summary className="font-bold cursor-pointer text-lg">
                  {f.q}
                </summary>
                <p className="mt-3 leading-8 text-slate-700">{f.a}</p>
              </details>
            ))}
          </section>
          <section
            id="yhteys"
            className="mt-14 rounded-3xl bg-emerald-950 text-white p-7 sm:p-10"
          >
            <h2 className="text-3xl font-extrabold">
              Suunnitellaan sinulle sopiva Vietnamin-matka
            </h2>
            <p className="mt-4 max-w-3xl leading-8 text-lg">
              Kerro matkustuspäivät, hotellisi ja kiinnostuksenkohteesi. Autamme
              mahdollisuuksien mukaan yksityisissä retkissä, kuljetuksissa ja
              käytännön järjestelyissä. Palvelemme tavallisesti englanniksi tai
              venäjäksi; suomenkielinen opas vain erikseen vahvistettaessa.
            </p>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block bg-white text-emerald-950 font-bold rounded-full px-7 py-3"
            >
              Ota yhteyttä WhatsAppissa →
            </a>
          </section>
          <section className="mt-10 grid lg:grid-cols-2 gap-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-9">
            <div>
              <h2 className="font-extrabold text-2xl">
                Lähetä maksuton matkakysely
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Kerro toiveesi ja saat vastauksen tiimiltämme. Kysely ei ole
                varaus eikä siihen liity maksua. Saatavuus ja hinta vahvistetaan
                erikseen.
              </p>
            </div>
            <FinnishTravelInquiry
              productCode={"FI-" + p.slug.toUpperCase().replaceAll("-", "_")}
              productName={p.title}
              sourcePage={"/fi/" + p.slug}
            />
          </section>
          <section className="mt-14">
            <h2 className="font-extrabold text-2xl">Lue myös</h2>
            <div className="grid md:grid-cols-3 gap-4 mt-5">
              {finnishGuides
                .filter((x) => x.slug !== slug)
                .map((x) => (
                  <a
                    key={x.slug}
                    href={"/fi/" + x.slug}
                    className="border border-emerald-100 rounded-2xl p-5 bg-white font-semibold text-emerald-900"
                  >
                    {x.title} →
                  </a>
                ))}
              <a
                href="/visa"
                className="border border-emerald-100 rounded-2xl p-5 bg-white font-semibold text-emerald-900"
              >
                Vietnam e-viisumi – lisätietoa →
              </a>
            </div>
          </section>
          <footer className="mt-16 border-t border-slate-200 pt-8 text-sm text-slate-600">
            © GoVietStay · Paikallinen matkailutiimi Vietnamissa ·{" "}
            <a className="underline" href="/">
              govietstay.com
            </a>
          </footer>
        </div>
      </main>
    </div>
  );
}
