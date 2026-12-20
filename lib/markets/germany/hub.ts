/**
 * German Market Hub adapter (/de). Every new German string lives here.
 *
 * Data sources (reused, never duplicated):
 *   - app/de/seo.ts             the frozen 13-URL registry
 *   - lib/germanMarketConfig.ts verified prices (John's Tours published rates, GoVietStay standard rates)
 *   - lib/germanVisuals.ts      real GoVietStay photos, one hero per URL
 *   - lib/seo/whatsappInquiry   the existing WhatsApp contact flow
 *
 * SEO FREEZE: the indexed title, description, H1, H2, body text, FAQ, links and JSON-LD of the
 * 13 German URLs come from each page's own `config` in app/de/<route>/page.tsx and are not touched here.
 * Everything in this file is additive.
 *
 * Voice (docs/market-hub/native-voice-standard.md): written for German-speaking travellers,
 * consistent "Sie", concrete instead of promotional, no machine translation from /ru or /it,
 * no claim about visas, flights or weather without an official source and a check date,
 * and never a promise of a German-speaking guide that has not been confirmed.
 */
import type { FinderCopy, FinderFacet, FinderItem, FounderStory, HelpTopic, SupportMoment } from "../../../components/market-hub/types";
import { buildWhatsappInquiryUrl } from "../../seo/whatsappInquiry";
import { germanSeoPages } from "../../../app/de/seo";
import { getGermanVisual } from "../../germanVisuals";
import {
  formatEurHint,
  formatVnd,
  germanCentralTours,
  germanGoogleMaps,
  germanPhuQuocTours,
  germanSocialUrl,
  GERMAN_WHATSAPP_NUMBER,
  type GermanPrice,
} from "../../germanMarketConfig";

export const germanWhatsapp = `https://wa.me/${GERMAN_WHATSAPP_NUMBER}`;
export { germanGoogleMaps, germanSocialUrl };

/** Date on which the external official sources linked from /de were last opened and checked. */
export const germanSourcesCheckedOn = "2026-12-20";

export const germanOfficialSources = [
  {
    label: "Auswärtiges Amt — Reise- und Sicherheitshinweise (Land „Vietnam“ im Suchfeld eingeben)",
    href: "https://www.auswaertiges-amt.de/de/reiseundsicherheit/reise-und-sicherheitshinweise",
    audience: "Deutschland",
  },
  {
    label: "EDA — Reisehinweise und Vertretungen für Vietnam",
    href: "https://www.eda.admin.ch/de/land-vietnam",
    audience: "Schweiz",
  },
  {
    label: "BMEIA — Reiseinformation Vietnam",
    href: "https://www.bmeia.gv.at/reise-services/reiseinformation/land/vietnam/",
    audience: "Österreich",
  },
  {
    label: "Vietnam Immigration — offizielles E-Visa-Portal",
    href: "https://evisa.gov.vn",
    audience: "Vietnam",
  },
  {
    label: "Außenministerium Vietnam — Liste der Visumbefreiungen",
    href: "https://mofa.gov.vn/vi/tin-chi-tiet/chi-tiet/danh-muc-mien-thi-thuc-cua-viet-nam-voi-cac-nuoc-57162-172.html",
    audience: "Vietnam",
  },
] as const;

export const germanSourcesNote =
  `Einreise- und Sicherheitsregeln ändern sich und hängen von Pass, Reisezweck und Aufenthaltsdauer ab. Wir nennen deshalb keine Tageszahlen, sondern verlinken die Stellen, die es verbindlich sagen. Links zuletzt geprüft am ${new Date(germanSourcesCheckedOn + "T00:00:00Z").toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" })}.`;

/* ------------------------------------------------------------------ *
 * Per-URL additive layer
 * ------------------------------------------------------------------ */

export type GermanRegion = "zentral" | "phuquoc";
export type GermanFormat = "planung" | "orte" | "touren" | "privat";

export type GermanExtras = {
  /** Short, scannable title for finder cards, the directory and related links. */
  navTitle: string;
  region: GermanRegion;
  format: GermanFormat;
  /** Two sentences for the finder card — new copy, not the indexed description. */
  summary: string;
  /** Two things that actually decide the day. */
  points: string[];
  /** One concrete piece of advice from the local team. Unique per URL. */
  tip: string;
  /** What the guest should have ready. */
  prepare: string[];
  askTitle: string;
  /** Three facts for the sidebar box. */
  essentials: { label: string; value: string }[];
  /** Keys from lib/germanMarketConfig.ts whose verified prices belong on this page. */
  priceKeys?: string[];
  /** Show the existing Phú Quốc booking request (30 % deposit) on this page. */
  booking?: boolean;
  /** Show the official-sources block on this page. */
  sources?: boolean;
};

const ZENTRAL_PACK = [
  "Flugnummer und Ankunftszeit",
  "Hotelname oder zumindest Stadtteil",
  "Alter der Kinder, Mobilität älterer Mitreisender",
];
const INSEL_PACK = [
  "Sonnenschutz, Kopfbedeckung und etwas zum Überziehen fürs Boot",
  "Wechselkleidung und ein Handtuch in einer wasserdichten Tasche",
  "Name und Lage Ihres Hotels auf der Insel",
];
const PLAN_PACK = [
  "An- und Abreisetag mit Uhrzeit",
  "Hotel oder Hotelregion",
  "Zwei bis drei Orte, auf die Sie nicht verzichten wollen",
];

const EXTRAS: Record<string, GermanExtras> = {
  "": {
    navTitle: "Vietnam auf Deutsch",
    region: "zentral",
    format: "planung",
    summary:
      "Der Einstieg für deutschsprachige Gäste: Zentralvietnam und Phú Quốc im Vergleich, mit allen Guides an einer Stelle.",
    points: ["Erst planen, dann entscheiden", "Lokale Umsetzung erst auf Wunsch"],
    tip: "Legen Sie zuerst fest, wie viele Nächte Sie in Zentralvietnam und wie viele auf Phú Quốc verbringen. Fast alle weiteren Fragen — Hotelregion, Ausflüge, Transferzeiten — beantworten sich danach fast von selbst.",
    prepare: PLAN_PACK,
    askTitle: "Was wir für eine ehrliche Einschätzung brauchen",
    essentials: [
      { label: "Zentralvietnam", value: "Kultur und kurze Wege" },
      { label: "Phú Quốc", value: "Strand und Inseln" },
      { label: "Unser Teil", value: "Hilfe vor Ort" },
    ],
    sources: true,
  },
  "zentralvietnam-private-touren": {
    navTitle: "Zentralvietnam privat verbinden",
    region: "zentral",
    format: "privat",
    summary:
      "Đà Nẵng, Hội An und Huế liegen nah genug beieinander, um sie als eine Route zu denken. Hier steht, wann sich eine private Umsetzung wirklich lohnt — und wann nicht.",
    points: ["Startzeit am eigenen Hotel statt fester Sammelzeit", "Stopps lassen sich kürzen, tauschen oder streichen"],
    tip: "Sagen Sie uns, was Sie NICHT wollen. Die Liste „bitte nicht“ ist für eine private Route oft wertvoller als die Wunschliste — sie nimmt sofort die Hälfte der schlechten Varianten heraus.",
    prepare: PLAN_PACK,
    askTitle: "Diese Angaben entscheiden über die Route",
    essentials: [
      { label: "Rahmen", value: "3–5 Tage für die Kernregion" },
      { label: "Fahrzeug", value: "privat mit Fahrer" },
      { label: "Begleitung", value: "nur nach Bestätigung" },
    ],
  },
  "zentralvietnam-reiseplan": {
    navTitle: "Reiseplan für 3 bis 5 Tage",
    region: "zentral",
    format: "planung",
    summary:
      "Beispielabläufe für drei, vier und fünf Tage — nicht als Programm, sondern als Hilfe, die Höhepunkte sinnvoll auf die Tage zu verteilen.",
    points: ["Ein großer Ausflug pro Tag reicht", "Der Abflugtag ist selten ein ganzer Reisetag"],
    tip: "Planen Sie den zweiten Tag als stärksten Tag, nicht den ersten. Nach einem Langstreckenflug mit Umsteigen ist der Ankunftstag meistens nur noch für Hotel, Spaziergang und frühes Abendessen gut.",
    prepare: PLAN_PACK,
    askTitle: "Damit wir Ihre Tage realistisch verteilen können",
    essentials: [
      { label: "3 Tage", value: "drei klare Schwerpunkte" },
      { label: "4 Tage", value: "mehr Spielraum" },
      { label: "5 Tage", value: "Huế und Bà Nà möglich" },
    ],
  },
  "da-nang": {
    navTitle: "Đà Nẵng als Basis",
    region: "zentral",
    format: "orte",
    summary:
      "Was die Stadt selbst hergibt und warum sie vor allem als Ausgangspunkt stark ist: Flughafen, Strand, Berge, Hội An und Huế in erreichbarer Nähe.",
    points: ["Sơn Trà und Marmorberge ohne Hotelwechsel", "Hội An am besten am späten Nachmittag"],
    tip: "Legen Sie den Besuch in Hội An auf den Nachmittag und bleiben Sie bis nach Einbruch der Dunkelheit. Mittags ist die Altstadt am vollsten und am heißesten — am Abend ist es dieselbe Stadt, nur eine andere Erfahrung.",
    prepare: ZENTRAL_PACK,
    askTitle: "Was wir für Ihre Tage in Đà Nẵng brauchen",
    essentials: [
      { label: "Gut für", value: "zentrale Basis" },
      { label: "Dauer", value: "2–4 Nächte" },
      { label: "Umgebung", value: "Sơn Trà, Hội An, Huế" },
    ],
    priceKeys: ["bana", "cham"],
  },
  "da-nang-regenzeit": {
    navTitle: "Regenzeit realistisch planen",
    region: "zentral",
    format: "planung",
    summary:
      "Von Oktober bis Januar entscheidet nicht das Ziel über den Tag, sondern die Reihenfolge. Was dann funktioniert — und was Sie sich sparen können.",
    points: ["Reihenfolge der Tage flexibel halten", "Nebel auf dem Berg ist kein Regen im Tal"],
    tip: "Buchen Sie in dieser Jahreszeit keinen festen Bergtag weit im Voraus. Wir halten zwei Varianten bereit und entscheiden am Vorabend nach dem aktuellen Bild — das ist der eigentliche Vorteil daran, ein Team vor Ort zu haben.",
    prepare: [
      "Leichte Regenjacke statt Schirm",
      "Schuhe, die nass werden dürfen",
      "Eine Alternative im Kopf: Essen, Museum, Markt, Massage",
    ],
    askTitle: "Damit wir einen Plan B vorbereiten können",
    essentials: [
      { label: "Zeitraum", value: "Oktober bis Januar" },
      { label: "Wichtig", value: "Reihenfolge, nicht Ziel" },
      { label: "Entscheidung", value: "am Vorabend" },
    ],
    sources: true,
  },
  "hoi-an": {
    navTitle: "Hội An in Ruhe",
    region: "zentral",
    format: "orte",
    summary:
      "Altstadt, Umgebung, Essen und die richtige Tageszeit. Hội An belohnt Reisende, die weniger abhaken und länger bleiben.",
    points: ["Altstadt am späten Nachmittag und abends", "Reisfelder und Dörfer liegen gleich daneben"],
    tip: "Nehmen Sie sich für die Altstadt einen zweiten Anlauf vor — morgens früh, wenn die Händler öffnen und die Gassen noch leer sind. Am frühen Morgen erleben Sie die Altstadt aus einer anderen Perspektive.",
    prepare: [
      "Bequeme Schuhe, die Altstadt läuft man ab",
      "Etwas Bargeld für kleine Stände",
      "Mückenschutz für den Abend am Fluss",
    ],
    askTitle: "Was uns hilft, Ihren Tag in Hội An zu planen",
    essentials: [
      { label: "Beste Zeit", value: "später Nachmittag" },
      { label: "Entfernung", value: "rund 30 km ab Đà Nẵng" },
      { label: "Umgebung", value: "Dörfer und Kokoswald" },
    ],
  },
  hue: {
    navTitle: "Huế als eigener Tag",
    region: "zentral",
    format: "orte",
    summary:
      "Kaiserstadt, Königsgräber und der Weg über den Hải-Vân-Pass. Huế ist ein eigener Tag — kein Zwischenstopp auf dem Weg nach Hội An.",
    points: ["Zwei bis drei Schwerpunkte statt der ganzen Liste", "Der Weg über den Pass gehört zum Erlebnis"],
    tip: "Wählen Sie ein Königsgrab bewusst aus, statt drei abzuhaken. Sie sind sehr unterschiedlich, und nach dem zweiten hat man im Hochsommer meistens genug — ein Grab in Ruhe bleibt besser in Erinnerung als drei im Schnelldurchlauf.",
    prepare: [
      "Sonnenschutz: auf dem Gelände der Zitadelle gibt es wenig Schatten",
      "Schultern und Knie bedeckt für Pagoden",
      "Wasser für die Fahrt über den Pass",
    ],
    askTitle: "Was wir vor einem Tag in Huế klären",
    essentials: [
      { label: "Format", value: "ganzer Tag ab Đà Nẵng" },
      { label: "Strecke", value: "rund 100 km je Richtung" },
      { label: "Alternative", value: "Übernachtung in Huế" },
    ],
  },
  "phu-quoc": {
    navTitle: "Phú Quốc verstehen",
    region: "phuquoc",
    format: "orte",
    summary:
      "Vier Inselregionen, vier verschiedene Urlaube. Erst die Insel verstehen, dann Hotel und Ausflüge festlegen — in dieser Reihenfolge.",
    points: ["Die Hotelregion bestimmt jeden Ausflugstag", "Strandtage und Ausflugstage bewusst trennen"],
    tip: "Schicken Sie uns den Hotelnamen, bevor Sie Ausflüge festlegen. Zwischen dem Norden und dem Süden der Insel liegt eine gute Stunde Fahrt — dieselbe Bootstour ist von der einen Seite entspannt und von der anderen ein sehr früher Start.",
    prepare: INSEL_PACK,
    askTitle: "Was wir für Ihre Inseltage brauchen",
    essentials: [
      { label: "Regionen", value: "Nord, Dương Đông, Ông Lang, Süd" },
      { label: "Dauer", value: "4–7 Nächte" },
      { label: "Gut für", value: "Paare und Familien" },
    ],
    priceKeys: ["pq-3-islands", "pq-4-islands", "pq-fishing-snorkeling"],
    booking: true,
  },
  "phu-quoc/beste-reisezeit": {
    navTitle: "Beste Reisezeit für Phú Quốc",
    region: "phuquoc",
    format: "planung",
    summary:
      "Welche Monate als trockenere Saison gelten, was sich in der feuchteren Zeit ändert und warum eine Bootstour nie allein nach dem Kalender gewählt wird.",
    points: ["Seegang entscheidet über Bootstage", "Zentralvietnam und Phú Quốc haben verschiedene Jahreszeiten"],
    tip: "Verlassen Sie sich bei Bootstouren nicht auf Monatsangaben, sondern auf die Lage am Reisetag. Wir fragen den Seegang am Vortag ab und sagen Ihnen offen, wenn ein anderer Tag die bessere Wahl ist — auch wenn das eine Umbuchung bedeutet.",
    prepare: [
      "Ihre genauen Reisedaten",
      "Ob Schnorcheln oder Baden der Schwerpunkt ist",
      "Ob jemand seekrank wird",
    ],
    askTitle: "Damit wir Ihre Tage auf die Saison legen können",
    essentials: [
      { label: "Verbindlich", value: "Wetterlage am Reisetag" },
      { label: "Unterschied", value: "andere Saison als Đà Nẵng" },
      { label: "Bootstage", value: "kurzfristig bestätigt" },
    ],
    sources: true,
  },
  "phu-quoc/3-oder-4-inseln": {
    navTitle: "3 oder 4 Inseln?",
    region: "phuquoc",
    format: "touren",
    summary:
      "Der Unterschied liegt nicht in der Zahl der Stopps, sondern in der Länge des Tages und in der Seilbahn nach Hòn Thơm. Mit verifizierten Tarifen und direkter Anfrage.",
    points: ["Mehr Stopps bedeuten weniger Zeit pro Stopp", "Die Seilbahn macht den Tag länger, nicht nur voller"],
    tip: "Mit jüngeren Kindern ist die kürzere Tour oft die angenehmere Wahl. Die zusätzliche Station und die Seilbahn verlängern den Tag; prüfen Sie den Ablauf vorab.",
    prepare: INSEL_PACK,
    askTitle: "Was wir vor der Bestätigung klären",
    essentials: [
      { label: "Format", value: "Gruppentour mit Boot" },
      { label: "Sprache", value: "Englisch an Bord" },
      { label: "Anzahlung", value: "30 % nach Prüfung" },
    ],
    priceKeys: ["pq-3-islands", "pq-4-islands", "pq-3-islands-cable", "pq-bbq-sunset"],
    booking: true,
  },
  "phu-quoc/mit-kindern": {
    navTitle: "Phú Quốc mit Kindern",
    region: "phuquoc",
    format: "privat",
    summary:
      "Weniger Transfers, mehr echte Pausen. Welche Hotelregion zu kleinen Kindern passt und welche Ausflüge realistisch sind.",
    points: ["Ein Höhepunkt pro Tag genügt", "Abhol- und Rückkehrzeiten vorab prüfen; bei privaten Ausflügen ist mehr Flexibilität möglich"],
    tip: "Nennen Sie uns die übliche Schlafenszeit Ihrer Kinder, nicht nur ihr Alter. So lassen sich Ausflüge besser an den Familienrhythmus anpassen.",
    prepare: [
      "Alter und Tagesrhythmus der Kinder",
      "Schwimmhilfe oder Schwimmweste, falls gewohnt",
      "Lieblingssnack und genug Wasser",
    ],
    askTitle: "Was wir über Ihre Familie wissen sollten",
    essentials: [
      { label: "Prinzip", value: "ein Höhepunkt pro Tag" },
      { label: "Lage", value: "entscheidet über jeden Ausflug" },
      { label: "Boot", value: "nur bei ruhiger See" },
    ],
    priceKeys: ["pq-3-islands", "pq-fishing-snorkeling"],
    booking: true,
  },
  "phu-quoc/individuelle-ausfluege": {
    navTitle: "Individuelle Ausflüge",
    region: "phuquoc",
    format: "privat",
    summary:
      "Ein privater Tag ist kein Standardprogramm mit eigenem Auto. Was wir vorher wissen müssen, damit daraus tatsächlich Ihr Tag wird.",
    points: ["Tempo und Reihenfolge bestimmen Sie", "Angebot wird nach Gruppe und Route gerechnet"],
    tip: "Ein privater Tag wird gut, wenn er höchstens drei feste Punkte hat. Alles darüber hinaus wird wieder zu einem Programm — und genau davor wollten Sie ja weg.",
    prepare: [
      "Gästezahl und wer schlecht laufen kann",
      "Abfahrtszeit, die für alle machbar ist",
      "Was auf keinen Fall vorkommen soll",
    ],
    askTitle: "Damit wir ein ehrliches Angebot rechnen können",
    essentials: [
      { label: "Preis", value: "nach Gruppe und Route" },
      { label: "Fahrzeug", value: "privat mit Fahrer" },
      { label: "Ablauf", value: "Sie geben das Tempo vor" },
    ],
  },
  "phu-quoc/wo-uebernachten": {
    navTitle: "Wo auf Phú Quốc übernachten?",
    region: "phuquoc",
    format: "planung",
    summary:
      "Dương Đông, Ông Lang, Norden oder Süden: Der Vergleich nach Strand, Essen, Ruhe, Familie und Wegen zu den Ausflügen.",
    points: ["Erst Region wählen, dann Hotel", "Jede Region hat einen klaren Nachteil"],
    tip: "Wenn Sie nur vier Nächte haben, wechseln Sie die Region nicht. Ein Hotelwechsel auf Phú Quốc kostet einen halben Urlaubstag — das lohnt sich erst ab etwa einer Woche.",
    prepare: [
      "Ob Sie abends zu Fuß essen gehen möchten",
      "Ob Ruhe oder Auswahl wichtiger ist",
      "Welche Ausflüge Sie auf jeden Fall machen wollen",
    ],
    askTitle: "Was uns bei der Regionenwahl hilft",
    essentials: [
      { label: "Dương Đông", value: "kurze Wege, viel Auswahl" },
      { label: "Ông Lang", value: "ruhiger, für Paare" },
      { label: "Süden", value: "nah an Hòn Thơm" },
    ],
  },
};

export function getGermanExtras(path: string): GermanExtras {
  const x = EXTRAS[path];
  if (!x) throw new Error(`German extras missing for path "${path}"`);
  return x;
}

/** Registry paths of the 13 indexed German URLs ("" is the hub). */
export const germanPaths = germanSeoPages.map((p) => p.path as string);
export const germanChildPaths = germanPaths.filter((p) => p !== "");

const PRICE_BY_KEY: Record<string, GermanPrice> = Object.fromEntries(
  [...germanPhuQuocTours, ...germanCentralTours].map((p) => [p.key, p]),
);

export function getGermanPrice(key: string): GermanPrice {
  const p = PRICE_BY_KEY[key];
  if (!p) throw new Error(`German price missing for key "${key}"`);
  return p;
}

export function getGermanPrices(path: string): GermanPrice[] {
  return (getGermanExtras(path).priceKeys ?? []).map(getGermanPrice);
}

/** Price line for a finder card: a verified rate, or honest quote wording. Never an estimate. */
export function germanPriceText(path: string): { text: string; sub: string } {
  const prices = getGermanPrices(path);
  if (!prices.length) {
    return {
      text: "Kostenfreie Reiseinfo",
      sub: "Ein privates Programm rechnen wir einzeln",
    };
  }
  const cheapest = prices.reduce((a, b) => (a.adultVnd <= b.adultVnd ? a : b));
  return {
    text: `ab ${formatVnd(cheapest.adultVnd)} p. P.`,
    sub: `${formatEurHint(cheapest.adultVnd)} · Richtwert · ${cheapest.label}, Erwachsene`,
  };
}

/* ------------------------------------------------------------------ *
 * Hub-only blocks
 * ------------------------------------------------------------------ */

export const germanHubWhatsapp = buildWhatsappInquiryUrl(
  "Hallo GoVietStay! Flug und Hotel haben wir schon. Reisedaten: ____. Orte: ____. Hotel: ____. Gäste (Alter der Kinder): ____. Womit können Sie uns vor Ort helfen?",
);

/** Short answers for AI search and for guests who only skim. Each links to the page that owns the topic. */
export const germanQuickAnswers: HelpTopic[] = [
  {
    question: "Zentralvietnam oder Phú Quốc?",
    answer:
      "Zentralvietnam heißt Kultur, Essen und kurze Wege zwischen Đà Nẵng, Hội An und Huế. Phú Quốc heißt Strand, Inseln und ein ruhigeres Tempo. Viele deutschsprachige Gäste verbinden beides — Kultur zuerst, Insel zum Schluss.",
    href: "/de/phu-quoc",
    cta: "Phú Quốc im Überblick",
  },
  {
    question: "Wie viele Tage brauche ich in Zentralvietnam?",
    answer:
      "Drei Tage reichen für Đà Nẵng, Hội An und einen großen Ausflug. Vier bis fünf Tage sind deutlich angenehmer, sobald Huế oder Bà Nà dazukommen. Der Abflugtag zählt selten als voller Reisetag.",
    href: "/de/zentralvietnam-reiseplan",
    cta: "Beispielrouten für 3–5 Tage",
  },
  {
    question: "Was gilt für die Einreise?",
    answer:
      "Die Regeln hängen von Ihrem Pass, dem Reisezweck und der Aufenthaltsdauer ab und ändern sich. Wir nennen deshalb bewusst keine Tageszahlen, sondern verlinken die offiziellen Stellen für Deutschland, Österreich, die Schweiz und Vietnam.",
    href: "#quellen",
    cta: "Offizielle Quellen ansehen",
  },
  {
    question: "Was, wenn es regnet?",
    answer:
      "Von Oktober bis Januar ist das Wetter in Zentralvietnam wechselhaft. Entscheidend ist nicht, ob Sie fahren, sondern in welcher Reihenfolge. Wir halten eine zweite Variante bereit und entscheiden am Vorabend.",
    href: "/de/da-nang-regenzeit",
    cta: "Regenzeit planen",
  },
  {
    question: "Gibt es eine deutschsprachige Begleitung?",
    answer:
      "Standardtouren werden auf Englisch begleitet. Schreiben Sie uns gern auf Deutsch. Ob eine deutschsprachige Reiseleitung für Ihren Termin verfügbar ist, klären wir vor der Buchung — sie wird separat angeboten, nie stillschweigend vorausgesetzt.",
    href: "/de/zentralvietnam-private-touren",
    cta: "So planen wir Ihre private Tour",
  },
  {
    question: "Reisen Sie mit Kindern?",
    answer:
      "Dann zählt der Tagesrhythmus mehr als die Zahl der Sehenswürdigkeiten. Nennen Sie uns Alter und übliche Schlafenszeiten — wir bauen den Tag um die Pausen herum, nicht umgekehrt.",
    href: "/de/phu-quoc/mit-kindern",
    cta: "Mit Kindern auf Phú Quốc",
  },
  {
    question: "Wo sollten wir auf der Insel wohnen?",
    answer:
      "Zwischen Nord und Süd von Phú Quốc liegt eine gute Stunde Fahrt. Die Hotelregion entscheidet über jede Abholzeit, deshalb klären wir sie vor den Ausflügen.",
    href: "/de/phu-quoc/wo-uebernachten",
    cta: "Regionen vergleichen",
  },
  {
    question: "Was kostet eine Standardtour?",
    answer:
      "Für die Phú-Quốc-Bootstouren gelten veröffentlichte Tarife in VND für genau das genannte Paket. Sie wählen die Personenzahl, sehen Gesamtpreis und 30 % Anzahlung und senden eine Anfrage — bezahlt wird erst nach unserer Bestätigung. Eine deutschsprachige Reiseleitung wird separat angeboten.",
    href: "/de/phu-quoc/3-oder-4-inseln",
    cta: "Tarife und Anfrage",
  },
];

export const germanDestinations = [
  {
    key: "zentral",
    season: "KULTUR UND KURZE WEGE",
    title: "Đà Nẵng",
    text: "Flughafen, Strand und Berge an einem Ort — und von hier aus erreichen Sie Hội An, Huế und Bà Nà, ohne das Hotel zu wechseln.",
    href: "/de/da-nang",
    cta: "Đà Nẵng als Basis",
  },
  {
    key: "hoianhue",
    season: "ALTSTADT UND GESCHICHTE",
    title: "Hội An und Huế",
    text: "Laternen am Fluss, Dörfer im Umland und die Kaiserstadt im Norden. Zwei Orte, die sich beide einen eigenen Tag verdienen.",
    href: "/de/hoi-an",
    cta: "Hội An in Ruhe",
  },
  {
    key: "phuquoc",
    season: "STRAND UND INSELN",
    title: "Phú Quốc",
    text: "Vier Inselregionen mit sehr unterschiedlichem Charakter. Erst die Region verstehen, dann Hotel und Bootstage festlegen.",
    href: "/de/phu-quoc",
    cta: "Phú Quốc verstehen",
  },
];

export const germanCompare = {
  title: "Zentralvietnam oder Phú Quốc — was passt zu Ihrer Reise?",
  caption: "Orientierung für die Entscheidung. Wetter und Saison prüfen Sie bitte für Ihren Reisezeitraum.",
  head: ["", "Đà Nẵng · Hội An · Huế", "Phú Quốc"],
  rows: [
    ["Charakter", "Kultur, Essen, Geschichte, Stadt und Strand", "Strand, Inseln, Resort und Ruhe"],
    ["Gut für", "Erstbesucher, Paare, neugierige Familien", "Erholung am Ende der Reise, Familien mit kleinen Kindern"],
    ["Typische Dauer", "3 bis 5 Tage", "4 bis 7 Nächte"],
    ["Wege", "kurze Fahrten zwischen den Orten", "eine gute Stunde zwischen Nord und Süd"],
    ["Zuerst klären", "Welche zwei bis drei Orte Priorität haben", "In welcher Inselregion Ihr Hotel liegt"],
    ["Wetter", "wechselhafter von Oktober bis Januar", "eigene Saison, unabhängig von Zentralvietnam"],
  ],
  link: { href: "/de/zentralvietnam-reiseplan", label: "Reiseroute durch Zentralvietnam ansehen →" },
};

export const germanFormats = {
  title: "Standardtour oder privates Programm?",
  caption: "Für Ihr Datum bestätigen wir Gruppengröße, Fahrzeug und Begleitsprache schriftlich, bevor Sie zahlen.",
  head: ["", "Standardtour", "Privates Programm"],
  rows: [
    ["Preis", "veröffentlichter Tarif pro Person", "nach Gruppe, Fahrzeug, Dauer und Eintritten"],
    ["Ablauf", "festes Programm und feste Abholzeit", "Reihenfolge, Tempo und Stopps nach Ihren Wünschen"],
    ["Begleitsprache", "Englisch an Bord beziehungsweise im Bus", "auf Anfrage geprüft und vorher bestätigt"],
    ["Mit Kindern", "passend, wenn der Rhythmus für Sie stimmt", "um Schlaf- und Essenszeiten herum gebaut"],
    ["Buchung", "Anfrage mit 30 % Anzahlung nach Prüfung", "erst Angebot, dann Entscheidung"],
    ["Sinnvoll wenn", "Sie einen klaren Preis und einen klassischen Ablauf wollen", "ab etwa vier Gästen oder bei besonderen Wünschen"],
  ],
  link: { href: "/de/phu-quoc/individuelle-ausfluege", label: "Wie ein privater Tag entsteht →" },
};

/* ---------- Finder ---------- */

export const germanRegions: FinderFacet[] = [
  { id: "zentral", label: "Đà Nẵng · Hội An · Huế" },
  { id: "phuquoc", label: "Phú Quốc" },
];

export const germanFinderFormats: FinderFacet[] = [
  { id: "planung", label: "Planung & Reisezeit" },
  { id: "orte", label: "Orte & Sehenswürdigkeiten" },
  { id: "touren", label: "Touren & Tarife" },
  { id: "privat", label: "Privat & Familie" },
];

export const germanFinderItems: FinderItem[] = germanChildPaths.map((path) => {
  const x = getGermanExtras(path);
  const v = getGermanVisual(path);
  const price = germanPriceText(path);
  const prices = getGermanPrices(path);
  return {
    id: path,
    href: `/de/${path}`,
    title: x.navTitle,
    region: x.region,
    format: x.format,
    image: v.hero,
    imageAlt: v.alt,
    priceText: price.text,
    priceSub: price.sub,
    summary: x.summary,
    points: x.points,
    note: prices.length
      ? prices[0].note
      : "Wir rechnen ein privates Programm erst, wenn wir Datum, Gästezahl und Wünsche kennen — und bestätigen es schriftlich vor der Zahlung.",
  };
});

export const germanFinderCopy: FinderCopy = {
  eyebrow: "AUSWÄHLEN UND VERGLEICHEN",
  title: "Finden Sie das Thema, das Ihre Reise gerade betrifft",
  intro:
    "Filtern Sie nach Region und Thema, merken Sie sich bis zu drei Seiten und vergleichen Sie sie nebeneinander. Die WhatsApp-Nachricht enthält Ihre Auswahl bereits — Sie können sie vor dem Senden ändern.",
  regionLabel: "Region",
  formatLabel: "Thema",
  allLabel: "Alle",
  resultsOne: "{n} Seite",
  resultsMany: "{n} Seiten",
  compareAdd: "Vergleichen",
  compareRemove: "Gemerkt",
  compareLimit: "Es lassen sich höchstens drei Seiten vergleichen",
  open: "Guide öffnen",
  compareTitle: "Ihr Vergleich",
  compareEmpty: "Tippen Sie bei zwei oder drei Seiten auf „Vergleichen“, um sie nebeneinander zu sehen.",
  compareClear: "Zurücksetzen",
  rows: {
    region: "Region",
    format: "Thema",
    price: "Preis",
    summary: "Worum es geht",
    points: "Gut zu wissen",
    note: "Bedingungen",
  },
  inquiryIntro: "Hallo GoVietStay! Wir vergleichen gerade:",
  inquiryOutro:
    "Reisedaten: ____. Hotel: ____. Gäste (Alter der Kinder): ____. Können Sie uns dazu beraten?",
  inquiryCta: "Auswahl per WhatsApp besprechen",
  inquiryHint:
    "Programm, Abholzeit, Kindertarif und Begleitsprache bestätigen wir für Ihr Datum schriftlich, bevor Sie etwas bezahlen.",
  emptyResults:
    "Für diese Auswahl wurden keine passenden Reiseinfos gefunden. Tippen Sie auf „Alle“ oder schreiben Sie uns — wir antworten auch zu Themen, die hier nicht stehen.",
};

/* ---------- Support, founder, directory ---------- */

export const germanSupport: { title: string; moments: SupportMoment[] } = {
  title: "Gebraucht werden wir meistens dann, wenn sich etwas ändert",
  moments: [
    {
      when: "Vor der Reise",
      title: "Erst die ehrliche Einschätzung",
      text: "Nennen Sie uns Ihre Reisedaten, Ihr Hotel und die Anzahl der Mitreisenden. Wenn eine Route nicht aufgeht, sagen wir das — auch wenn dabei eine Tour weniger herauskommt.",
    },
    {
      when: "Am Ankunftstag",
      title: "Jemand, der schon da ist",
      text: "Flugnummer und Hotelname genügen, damit ein privater Transfer zur tatsächlichen Landezeit bereitsteht. Den ersten Abend lassen wir frei.",
    },
    {
      when: "Während der Reise",
      title: "Eine Nummer statt einer Hotline",
      text: "Regen, verspäteter Flug, müde Kinder: Sie schreiben in denselben Chat, und wir schlagen eine Alternative für den Tag vor.",
    },
    {
      when: "Danach",
      title: "Auch Kritik kommt bei uns an",
      text: "Wenn etwas nicht gestimmt hat, schreiben Sie es uns direkt. Und wenn es gepasst hat, hilft eine Bewertung bei Google Maps den nächsten Gästen bei der Entscheidung.",
    },
  ],
};

export const germanFounder: FounderStory = {
  image: { src: "/social/founder.webp", alt: "David Tran, Gründer von GoVietStay", width: 520, height: 960 },
  name: "David Tran (Trần Trọng Thắng)",
  role: "Gründer von GoVietStay · Đà Nẵng",
  eyebrow: "WER HINTER GOVIETSTAY STEHT",
  title: "Hinter der Seite stehen Menschen, die Sie in Đà Nẵng treffen können",
  paragraphs: [
    "Mein Name ist David. Seit über 15 Jahren arbeite ich in Vietnam in Hotellerie und Tourismus, unter anderem bei MGM Grand, Nikko, InterContinental und Novaland. 2024 habe ich GoVietStay gegründet, weil ich immer wieder gesehen habe, woran Reisen scheitern: an der Sprache, an der Bezahlung, am Weg vom Flughafen und an kurzfristigen Änderungen.",
    "Unser Grundsatz ist einfach: zuerst der Mensch, dann das Geschäft. Wir antworten ehrlich, helfen weiter und organisieren erst dann etwas, wenn es für Sie wirklich sinnvoll ist. Und wenn unterwegs etwas schiefgeht, wissen Sie, wem Sie schreiben können.",
  ],
  facts: [
    { value: "15+", label: "Jahre in der Hotellerie" },
    { value: "2024", label: "GoVietStay gegründet" },
    { value: "Đà Nẵng", label: "unser Standort" },
  ],
  links: [
    { href: germanSocialUrl, label: "Offizielle Kanäle und echte Gäste" },
    { href: germanGoogleMaps, label: "GoVietStay bei Google Maps", external: true },
  ],
};

export const germanDirectory: { title: string; paths: string[] }[] = [
  { title: "Reise planen", paths: ["zentralvietnam-reiseplan", "da-nang-regenzeit", "phu-quoc/beste-reisezeit"] },
  { title: "Zentralvietnam entdecken", paths: ["da-nang", "hoi-an", "hue"] },
  { title: "Phú Quốc entdecken", paths: ["phu-quoc", "phu-quoc/wo-uebernachten", "phu-quoc/3-oder-4-inseln"] },
  { title: "Privat und mit Familie", paths: ["zentralvietnam-private-touren", "phu-quoc/individuelle-ausfluege", "phu-quoc/mit-kindern"] },
];

/* ---------- Booking (reuses the existing Phú Quốc request flow) ---------- */

export const germanBookingCopy = {
  eyebrow: "PREIS BERECHNEN UND ANFRAGEN",
  title: "Standardtouren auf Phú Quốc: Preis berechnen und Anfrage senden",
  intro:
    "Wählen Sie Tour und Personenzahl. Gesamtpreis und 30 % Anzahlung werden aus dem veröffentlichten Tarif berechnet und direkt an das GoVietStay-Team in Vietnam gesendet.",
  noPayment: "Auf dieser Seite wird nichts abgebucht und keine Zahlungsdaten abgefragt.",
  tourLabel: "Tour",
  dateLabel: "Wunschtermin",
  adultsLabel: "Erwachsene",
  childrenLabel: "Kinder",
  infantsLabel: "Kleinkinder (Anzahl)",
  nameLabel: "Name",
  contactLabel: "WhatsApp oder Telefon",
  emailLabel: "E-Mail (optional)",
  hotelLabel: "Hotel auf Phú Quốc (für den Abholbereich)",
  childDetailsLabel: "Alter und Größe der Kinder",
  requestLabel: "Wünsche oder Fragen",
  requestPlaceholder:
    "Zum Beispiel Seekrankheit, Allergien oder der Wunsch nach einem privaten Boot. Bitte keine Pass- oder Kartennummern eintragen.",
  totalLabel: "Gesamtpreis (veröffentlichter Tarif)",
  depositLabel: "Anzahlung 30 % (nach Verfügbarkeitsprüfung)",
  submit: "Verfügbarkeit prüfen und Anfrage senden",
  submitting: "Wird gesendet …",
  footnote:
    "Standardtouren werden auf Englisch begleitet. Für ein privates Boot, eine deutschsprachige Reiseleitung oder einen eigenen Ablauf schreiben Sie uns bitte direkt — das wird separat angeboten und gerechnet. Alters-, Größen- und Sitzplatzregeln für Kinder und Kleinkinder bestätigt der Veranstalter für Ihr Datum; Plätze und Sicherheitsvorgaben sind nicht optional.",
  successTitle: "Anfrage eingegangen — sie wird jetzt geprüft",
  successCode: "Vorgangsnummer",
  successTotal: "Richtwert Gesamtpreis",
  successDeposit: "Anzahlung 30 %",
  successNote:
    "Wir prüfen Verfügbarkeit, Abholbereich und Seegang und melden uns über den angegebenen Kontakt. Bitte überweisen Sie nichts, bevor Sie unsere Bestätigung haben.",
  errorRequired: "Bitte Name, Kontakt und Wunschtermin angeben.",
  errorGuests: "Bitte mindestens eine erwachsene Person oder ein Kind angeben.",
  errorSend:
    "Wir konnten die Anfrage nicht bestätigen. Bitte schreiben Sie uns direkt über WhatsApp. Wir helfen Ihnen dann gern weiter.",
  errorNetwork: "Die Verbindung hat nicht geklappt. Bitte schreiben Sie uns über WhatsApp.",
  quoteTitle: "Privat, besonders oder außerhalb des Standardprogramms?",
  quoteText:
    "Private Boote, eigene Routen, Hochzeitstage, größere Gruppen und alles, was nicht in ein festes Programm passt, rechnen wir einzeln. Schreiben Sie uns Datum, Gästezahl und Wunsch — Sie bekommen ein Angebot, keine automatische Buchung.",
  quoteCta: "Angebot anfragen",
};

/** Prefilled WhatsApp text per page, used by the contact bar and the sidebar. */
export function germanPageWhatsapp(path: string, fallback?: string): string {
  if (fallback) return fallback;
  const x = getGermanExtras(path);
  return buildWhatsappInquiryUrl(
    `Hallo GoVietStay! Wir interessieren uns für: ${x.navTitle}. Reisedaten: ____. Hotel: ____. Gäste (Alter der Kinder): ____.`,
  );
}
