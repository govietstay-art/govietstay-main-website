/**
 * Italian Market Hub adapter (/it). All Italian copy and the mapping of the
 * existing 30 registry landings into the customer journey live here.
 * Data sources (unchanged, no duplication):
 *   - lib/italySeoPages.ts      routes, H1, wiifm, bullets
 *   - lib/italyMarketConfig.ts  verified VND prices, FX label, rules
 *   - lib/italyVisuals.ts       real image assets
 * Facts reused from already-published GoVietStay pages: /it/payment-policy,
 * /it/cancellation-policy, /it/social, /it/free-vietnam-esim, /ru founder block.
 */
import { italySeoPages, type ItalySeoPage } from "../../italySeoPages";
import { italyMarketConfig } from "../../italyMarketConfig";
import { getItalyVisual, italyGuestPhotos } from "../../italyVisuals";
import { buildWhatsappInquiryUrl } from "../../seo/whatsappInquiry";
import type {
  FinderCopy, FinderFacet, FinderItem, FounderStory, HelpTopic, HubLink, JourneyStage, SupportMoment,
} from "../../../components/market-hub/types";

const TELEGRAM = "https://t.me/govietstay_travel_bot";
const page = (slug: string): ItalySeoPage => {
  const p = italySeoPages.find((x) => x.slug === slug);
  if (!p) throw new Error(`Italian hub: unknown registry slug ${slug}`);
  return p;
};
const nf = new Intl.NumberFormat("it-IT");
const eur = (vnd: number) => `circa €${(vnd * italyMarketConfig.fx.eurPerVnd).toFixed(1).replace(".", ",")}`;

export const italyHubWhatsapp = buildWhatsappInquiryUrl(
  "Ciao GoVietStay! Vorrei informazioni per il mio viaggio in Vietnam. Date: ... Persone: ... Destinazioni: ...",
);

/* ---------- 1. Hero ---------- */
export const italyHero = {
  eyebrow: "Viaggiatori italiani · team locale a Da Nang",
  tagline: "Vietnam, a modo tuo. Un team locale al tuo fianco.",
  // H1 wording kept identical to the indexed version.
  title: "Scegli il tuo pacchetto Vietnam.",
  titleSoft: "Organizziamo un viaggio privato su misura, oppure solo i servizi che ti servono.",
  lead: "Per coppie, famiglie e piccoli gruppi che non vogliono un viaggio in pullman: auto privata, guida nella lingua richiesta, orari più umani e supporto locale quando il programma cambia.",
  primary: { href: italyHubWhatsapp, label: "Scrivi al team su WhatsApp", external: true },
  secondary: { href: "#esperienze", label: "Esperienze e prezzi" },
  assurances: [
    "Chiedere informazioni è gratuito e senza impegno",
    "Itinerario e prezzo totale confermati per iscritto prima di pagare",
    "Tour standard allo stesso prezzo pubblico, senza maggiorazioni per lingua",
  ],
  aside: { label: "Preferisci Telegram?", link: { href: TELEGRAM, label: "Apri GoVietStay Assistant", external: true } },
  image: {
    src: "/social/airport-welcome.webp",
    alt: "Il team GoVietStay accoglie un gruppo di ospiti all'aeroporto di Da Nang",
    width: 1280, height: 761,
    caption: "Foto reale · accoglienza GoVietStay all'aeroporto di Da Nang",
  },
};

/* ---------- 2. Practical questions ---------- */
export const italyHelpTopics: HelpTopic[] = [
  { question: "Serve il visto?", answer: "Con passaporto italiano ordinario la politica attuale consente l'ingresso senza visto fino a 45 giorni. Prima del volo controlla sempre la fonte ufficiale.", href: "/it/vietnam-senza-visto-45-giorni", cta: "Regola e fonte ufficiale" },
  { question: "Come mi connetto appena atterro?", answer: "Al primo viaggio puoi richiedere una eSIM in omaggio. Ti confermiamo traffico, durata e compatibilità del telefono prima dell'arrivo.", href: "/it/free-vietnam-esim", cta: "Richiedi la eSIM" },
  { question: "Chi mi porta dall'aeroporto all'hotel?", answer: "Un'auto privata dall'aeroporto di Da Nang al tuo hotel a Da Nang o Hoi An, prenotata prima della partenza.", href: "/it/transfer-aeroporto-da-nang", cta: "Transfer aeroporto" },
  { question: "C'è una guida che parla italiano?", answer: "Sì, su disponibilità per la data richiesta. Te la confermiamo per iscritto, con il prezzo, prima di qualsiasi pagamento.", href: "/it/guida-in-italiano-vietnam-centrale", cta: "Guida in italiano" },
  { question: "Da Nang o Phu Quoc?", answer: "Due vacanze diverse: cultura, Hoi An e Hue da una parte; mare, isole e resort dall'altra. Capisci quale fa per voi.", href: "/it/da-nang-o-phu-quoc", cta: "Confronta le due mete" },
  { question: "Quando conviene andare?", answer: "Mare, foto o escursioni: il periodo giusto per Da Nang e Hoi An cambia in base a cosa cerchi.", href: "/it/miglior-periodo-da-nang", cta: "Periodo migliore" },
  { question: "Come si paga?", answer: "Per tour e servizi standard: acconto del 30% e saldo del 70%. Paghi solo tramite link personale GoVietStay e vedi ogni commissione prima.", href: "/it/payment-policy", cta: "Condizioni di pagamento" },
  { question: "E se devo cancellare?", answer: "I tour giornalieri si cancellano gratis fino a 24 ore prima della partenza. Hotel, voli e biglietti seguono le condizioni del fornitore.", href: "/it/cancellation-policy", cta: "Condizioni di cancellazione" },
];

/* ---------- 3. Journey: the 30 registry landings, grouped ---------- */
const reg = (slug: string, label: string): HubLink => ({ href: `/it/${slug}`, label, hint: page(slug).wiifm });

export const italyJourney: JourneyStage[] = [
  {
    id: "prima-di-partire", step: "01", title: "Prima di partire",
    intro: "Documenti, arrivo e le scelte che conviene fare da casa.",
    groups: [
      { title: "Documenti e arrivo", links: [
        reg("vietnam-senza-visto-45-giorni", "Vietnam senza visto: 45 giorni per gli italiani"),
        reg("transfer-aeroporto-da-nang", "Dall'aeroporto di Da Nang all'hotel"),
        { href: "/it/free-vietnam-esim", label: "eSIM in omaggio per il primo viaggio", hint: "Richiesta su WhatsApp, con conferma di compatibilità e condizioni." },
      ] },
      { title: "Quando, quanto, dove", links: [
        reg("miglior-periodo-da-nang", "Quando andare a Da Nang"),
        reg("quanti-giorni-a-da-nang", "Quanti giorni servono a Da Nang"),
        reg("da-nang-o-phu-quoc", "Da Nang o Phu Quoc: quale fa per voi"),
        reg("viaggio-vietnam-fai-da-te", "Vietnam fai da te: cosa prenotare da soli"),
      ] },
    ],
  },
  {
    id: "organizza", step: "02", title: "Organizza il viaggio",
    intro: "Itinerari da adattare al vostro ritmo e consigli per chi viaggia con voi.",
    groups: [
      { title: "Itinerari da adattare", links: [
        reg("itinerario-da-nang-4-giorni", "Da Nang e Hoi An in 4 giorni"),
        reg("itinerario-vietnam-centrale", "Vietnam centrale in 7 giorni"),
        reg("vietnam-centrale-fai-da-te", "Vietnam centrale fai da te"),
        reg("da-nang-fai-da-te", "Da Nang fai da te: mare, città e gite"),
        reg("phu-quoc-fai-da-te", "Phu Quoc fai da te: zone e spostamenti"),
      ] },
      { title: "In coppia o in famiglia", links: [
        reg("vietnam-in-coppia", "Vietnam in coppia"),
        { href: "/it/viaggio-di-nozze-vietnam", label: "Viaggio di nozze in Vietnam", hint: "Un viaggio costruito intorno a voi due, senza corse." },
        reg("vietnam-con-bambini", "Vietnam con bambini"),
        reg("phu-quoc-con-bambini", "Phu Quoc con bambini"),
        { href: "/it/ville-piscina-privata-phu-quoc", label: "Ville con piscina privata a Phu Quoc", hint: "Come scegliere zona e villa per una vacanza tranquilla." },
      ] },
      { title: "Città, cibo e benessere", links: [
        reg("hoi-an-in-un-giorno", "Hoi An in un giorno"),
        reg("my-son-da-hoi-an", "My Son da Hoi An"),
        reg("cosa-mangiare-a-da-nang", "Cosa mangiare a Da Nang"),
        reg("massaggi-spa-da-nang", "Spa e massaggi a Da Nang"),
      ] },
    ],
  },
  {
    id: "esperienze-servizi", step: "03", title: "Esperienze e servizi",
    intro: "Escursioni a prezzo pubblico, privato su misura e auto con autista.",
    groups: [
      { title: "Escursioni a prezzo pubblico", links: [
        reg("ba-na-hills-ponte-dorato", "Bà Nà Hills e Ponte Dorato"),
        reg("foresta-di-cocco-hoi-an", "Foresta di cocco e Hoi An"),
        reg("isole-cham-snorkeling", "Isole Cham e snorkeling"),
        reg("hue-da-da-nang", "Hue in giornata da Da Nang"),
        reg("tour-3-isole-phu-quoc", "Phu Quoc: 3 isole in barca"),
        reg("tour-4-isole-hon-thom", "Phu Quoc: 4 isole e funivia Hon Thom"),
      ] },
      { title: "Privato e su misura", links: [
        reg("tour-privato-da-nang", "Tour privato da Da Nang"),
        reg("tour-privato-hoi-an", "Hoi An in privato"),
        reg("tour-su-misura-vietnam-centrale", "Vietnam centrale su misura"),
        reg("guida-in-italiano-vietnam-centrale", "Guida in italiano nel Vietnam centrale"),
      ] },
      { title: "Auto con autista", links: [
        reg("auto-privata-da-nang-hoi-an", "Auto privata Da Nang–Hoi An"),
        reg("auto-privata-phu-quoc", "Auto privata a Phu Quoc"),
      ] },
      { title: "Prima di pagare", links: [
        { href: "/it/booking-policy", label: "Come funziona la prenotazione" },
        { href: "/it/payment-policy", label: "Acconto, metodi e commissioni" },
        { href: "/it/cancellation-policy", label: "Cancellazione e rimborsi" },
        { href: "/it/privacy-policy", label: "Privacy" },
      ] },
    ],
  },
];

/* ---------- 4. Finder: existing landings with verified price data ---------- */
export const italyRegions: FinderFacet[] = [
  { id: "centrale", label: "Vietnam centrale" },
  { id: "phuquoc", label: "Phu Quoc" },
];
export const italyFormats: FinderFacet[] = [
  { id: "standard", label: "Tour a prezzo pubblico" },
  { id: "privato", label: "Privato e su misura" },
  { id: "auto", label: "Auto e transfer" },
];

type Spec = { slug: string; title: string; region: "centrale" | "phuquoc"; format: "standard" | "privato" | "auto"; note?: string; img?: [string, string] };
const specs: Spec[] = [
  { slug: "ba-na-hills-ponte-dorato", title: "Bà Nà Hills e Ponte Dorato", region: "centrale", format: "standard" },
  { slug: "foresta-di-cocco-hoi-an", title: "Foresta di cocco e Hoi An", region: "centrale", format: "standard" },
  { slug: "isole-cham-snorkeling", title: "Isole Cham: mare e snorkeling", region: "centrale", format: "standard" },
  { slug: "hue-da-da-nang", title: "Hue in giornata da Da Nang", region: "centrale", format: "standard" },
  { slug: "tour-3-isole-phu-quoc", title: "Phu Quoc: 3 isole in barca", region: "phuquoc", format: "standard" },
  { slug: "tour-4-isole-hon-thom", title: "Phu Quoc: 4 isole e funivia Hon Thom", region: "phuquoc", format: "standard" },
  { slug: "tour-privato-da-nang", title: "Tour privato da Da Nang", region: "centrale", format: "privato", img: ["/social/group-old-town.webp", "Un gruppo di ospiti GoVietStay durante un tour privato"] },
  { slug: "tour-privato-hoi-an", title: "Hoi An in privato", region: "centrale", format: "privato", img: ["/tour/hoian.jpg", "La città antica di Hoi An"] },
  { slug: "tour-su-misura-vietnam-centrale", title: "Vietnam centrale su misura", region: "centrale", format: "privato", img: ["/social/cultural-visit.webp", "Ospiti GoVietStay durante una visita culturale con la comunità locale"] },
  { slug: "guida-in-italiano-vietnam-centrale", title: "Guida in italiano", region: "centrale", format: "privato", note: italyMarketConfig.guideRule, img: ["/tour/marble.jpg", "Le Montagne di Marmo vicino a Da Nang"] },
  { slug: "transfer-aeroporto-da-nang", title: "Transfer aeroporto di Da Nang", region: "centrale", format: "auto", img: ["/social/van-ride-2.webp", "Ospiti GoVietStay a bordo di un minivan privato"] },
  { slug: "auto-privata-da-nang-hoi-an", title: "Auto con autista Da Nang–Hoi An", region: "centrale", format: "auto", img: ["/social/private-transfer.webp", "Ospiti GoVietStay accanto al minivan privato prima della partenza"] },
  { slug: "auto-privata-phu-quoc", title: "Auto con autista a Phu Quoc", region: "phuquoc", format: "auto" },
];

export const italyFinderItems: FinderItem[] = specs.map((sp) => {
  const p = page(sp.slug);
  const v = getItalyVisual(p.slug, p.destination);
  const price = p.priceKey ? italyMarketConfig.prices[p.priceKey] : undefined;
  return {
    id: sp.slug,
    href: `/it/${sp.slug}`,
    title: sp.title,
    region: sp.region,
    format: sp.format,
    image: sp.img?.[0] ?? v.hero,
    imageAlt: sp.img?.[1] ?? `${sp.title} — foto GoVietStay`,
    priceText: price ? `da ${nf.format(price.vnd)} VND` : "Preventivo privato",
    priceSub: price ? `${eur(price.vnd)} · indicativo` : "Quotato su persone, veicolo, guida e durata",
    summary: p.wiifm,
    points: p.bullets.slice(0, 2),
    note: sp.note ?? price?.note ?? italyMarketConfig.privateRule,
  };
});

export const italyFinderCopy: FinderCopy = {
  eyebrow: "Esperienze e servizi",
  title: "Trova e confronta, poi decidi con una persona",
  intro: "Filtra per zona e formula, seleziona fino a 3 proposte e confrontale. Il messaggio WhatsApp parte già con la tua scelta: lo rivedi tu prima di inviarlo.",
  regionLabel: "Dove",
  formatLabel: "Formula",
  allLabel: "Tutto",
  resultsOne: "{n} proposta",
  resultsMany: "{n} proposte",
  compareAdd: "Confronta",
  compareRemove: "Selezionato",
  compareLimit: "Puoi confrontare al massimo 3 proposte",
  open: "Dettagli",
  compareTitle: "Il tuo confronto",
  compareEmpty: "Premi “Confronta” su una o più proposte (massimo 3) per vederle affiancate.",
  compareClear: "Svuota",
  rows: { region: "Zona", format: "Formula", price: "Prezzo", summary: "In breve", points: "Da sapere", note: "Condizioni" },
  inquiryIntro: "Ciao GoVietStay! Sto confrontando:",
  inquiryOutro: "Date: ... Persone (adulti/bambini con età): ... Hotel: ... Lingua guida: ...",
  inquiryCta: "Chiedi disponibilità su WhatsApp",
  inquiryHint: "Orari, inclusioni, tariffa bimbi e guida italiana si confermano per la tua data prima di qualsiasi pagamento.",
  emptyResults: "Nessuna proposta con questi filtri. Prova “Tutto”, oppure scrivici: costruiamo il servizio che ti serve.",
};

/* ---------- 5. Support before / during / after ---------- */
export const italySupport: { title: string; moments: SupportMoment[]; image: { src: string; alt: string; width: number; height: number } } = {
  title: "Il valore di un team locale si vede quando il programma cambia",
  moments: [
    { when: "Prima", title: "Un preventivo scritto, non una promessa", text: "Itinerario, disponibilità e prezzo totale confermati per iscritto prima di prenotare o pagare." },
    { when: "All'arrivo", title: "Connessione e auto pronte", text: "eSIM per il primo viaggio, transfer dall'aeroporto e le prime informazioni pratiche." },
    { when: "Durante", title: "Una persona, non un catalogo", text: "Meteo, mare, volo in ritardo o un bambino stanco: scrivi al team locale su WhatsApp o Telegram e cerchiamo un'alternativa." },
    { when: "Dopo", title: "Condizioni chiare anche dopo", text: "Cancellazioni e rimborsi seguono condizioni pubblicate. La tua opinione su Google Maps aiuta il prossimo viaggiatore." },
  ],
  image: { src: "/social/beach-family.webp", alt: "Una famiglia di ospiti GoVietStay in spiaggia", width: 1400, height: 1050 },
};

/* ---------- 6. Founder and real guests ---------- */
export const italyFounder: FounderStory = {
  image: { src: "/social/founder.webp", alt: "David Tran, fondatore di GoVietStay, a Hoi An", width: 520, height: 960 },
  name: "David Tran (Trần Trọng Thắng)",
  role: "Fondatore di GoVietStay · Da Nang",
  eyebrow: "Chi c'è dietro GoVietStay",
  title: "Dietro il sito c'è una persona, non una piattaforma anonima",
  paragraphs: [
    "Mi chiamo David. Da oltre 15 anni lavoro nell'ospitalità e nel turismo in Vietnam, anche per MGM Grand, Nikko, InterContinental e Novaland. Nel 2024 ho fondato GoVietStay perché vedevo quanto spesso i viaggiatori stranieri si trovano in difficoltà con lingua, pagamenti, trasporti e imprevisti.",
    "Il nostro principio è semplice: prima la persona. Rispondiamo con onestà, aiutiamo, e solo se serve organizziamo il viaggio. Se qualcosa non va, sai a chi scrivere.",
  ],
  facts: [
    { value: "15+", label: "anni nell'ospitalità" },
    { value: "2024", label: "nasce GoVietStay" },
    { value: "Da Nang", label: "la nostra base" },
  ],
  links: [
    { href: "/it/social", label: "Canali ufficiali e viaggiatori veri" },
    { href: italyMarketConfig.googleMaps, label: "GoVietStay su Google Maps", external: true },
  ],
};

export const italyGuestGallery = [
  ...italyGuestPhotos.slice(0, 4).map((src, i) => ({ src, alt: `Ospiti GoVietStay in viaggio ${i + 1}` })),
  { src: "/social/group-old-town.webp", alt: "Un gruppo di ospiti GoVietStay in una strada della città vecchia" },
  { src: "/social/local-food.webp", alt: "Ospiti GoVietStay a cena con piatti vietnamiti" },
];

/** Every registry slug must appear exactly once in the journey (tested). */
export function journeyRegistryCoverage() {
  const hrefs = italyJourney.flatMap((s) => s.groups.flatMap((g) => g.links.map((l) => l.href)));
  return italySeoPages.map((p) => ({ slug: p.slug, count: hrefs.filter((h) => h === `/it/${p.slug}`).length }));
}
