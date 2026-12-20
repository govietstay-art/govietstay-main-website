/**
 * Verified price source for the German market (/de).
 *
 * No price is written in this file by hand. Everything comes from the sources the site
 * already uses:
 *   - lib/tour-landing-data.ts        Bà Nà Hills and Chàm-Inseln standard rates
 *   - lib/phuQuocPublishedRates.ts    John's Tours published selling rates (2026–2027 set)
 *   - lib/italyMarketConfig.ts        the one verified EUR/VND rate of the site (shared, not copied)
 *
 * VND is the booking currency. EUR is shown as an indicative conversion only, with the
 * date on which that rate was last verified in the repository.
 */
import { getTour } from "./tour-landing-data";
import { PHU_QUOC_PUBLISHED_RATES } from "./phuQuocPublishedRates";
import { italyMarketConfig } from "./italyMarketConfig";

const baNa = getTour("ba-na-hills", "en")!;
const cham = getTour("cham-island", "en")!;

/** Shared, already published GoVietStay contact points — no new contact flow for /de. */
export const GERMAN_WHATSAPP_NUMBER = "84937762607";
export const germanGoogleMaps = "https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic";
export const germanSocialUrl = "https://www.govietstay.com/de/social";

/** The site's single verified EUR/VND rate; last checked in the repository on this date. */
export const germanFx = {
  eurPerVnd: italyMarketConfig.fx.eurPerVnd,
  checkedOn: "2026-12-19",
  label:
    "Verbindlich ist der VND-Preis. Der Euro-Betrag ist ein unverbindlicher Richtwert zum hinterlegten Kurs und kann am Reisetag abweichen.",
} as const;

export const formatVnd = (value: number) => `${new Intl.NumberFormat("de-DE").format(value)} VND`;
export const formatEurHint = (value: number) =>
  `ca. ${new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(Math.round(value * germanFx.eurPerVnd))} €`;

export type GermanPrice = {
  /** Stable key used by the page adapter. */
  key: string;
  label: string;
  adultVnd: number;
  childVnd: number;
  /** John's Tours code when the tour can go through the existing Phú Quốc booking request. */
  bookingCode?: string;
  /** What is confirmed and what is not. Never a promise. */
  note: string;
};

/** Phú Quốc standard join-in tours: published selling rates, bookable through the existing flow. */
export const germanPhuQuocTours: GermanPrice[] = [
  {
    key: "pq-3-islands",
    label: "3 Inseln mit dem Boot (TRIP 3)",
    adultVnd: PHU_QUOC_PUBLISHED_RATES["TRIP 3"].adult,
    childVnd: PHU_QUOC_PUBLISHED_RATES["TRIP 3"].child,
    bookingCode: "TRIP 3",
    note:
      "Veröffentlichter Tarif von John's Tours für TRIP 3, Gruppentour mit englischsprachiger Begleitung. Eine deutschsprachige Begleitung ist darin nicht enthalten und wird separat geprüft.",
  },
  {
    key: "pq-4-islands",
    label: "4 Inseln mit Hòn-Thơm-Seilbahn (CABLE CAR TRIP)",
    adultVnd: PHU_QUOC_PUBLISHED_RATES["CABLE CAR TRIP"].adult,
    childVnd: PHU_QUOC_PUBLISHED_RATES["CABLE CAR TRIP"].child,
    bookingCode: "CABLE CAR TRIP",
    note:
      "Veröffentlichter Tarif von John's Tours für CABLE CAR TRIP inklusive Seilbahn gemäß bestätigtem Programm. Kindertarif, Größen- und Altersgrenzen sowie enthaltene Tickets bestätigen wir vor der Zahlung schriftlich.",
  },
  {
    key: "pq-3-islands-cable",
    label: "3 Inseln + Hòn-Thơm-Seilbahn (TRIP 4)",
    adultVnd: PHU_QUOC_PUBLISHED_RATES["TRIP 4"].adult,
    childVnd: PHU_QUOC_PUBLISHED_RATES["TRIP 4"].child,
    bookingCode: "TRIP 4",
    note:
      "Veröffentlichter Tarif von John's Tours für TRIP 4. Die Kombination aus Bootstag und Seilbahn ist ein langer Tag; mit kleinen Kindern lohnt sich vorher ein Gespräch über das Tempo.",
  },
  {
    key: "pq-fishing-snorkeling",
    label: "Südinseln: Angeln & Schnorcheln (TRIP 2)",
    adultVnd: PHU_QUOC_PUBLISHED_RATES["TRIP 2"].adult,
    childVnd: PHU_QUOC_PUBLISHED_RATES["TRIP 2"].child,
    bookingCode: "TRIP 2",
    note:
      "Veröffentlichter Tarif von John's Tours für TRIP 2. Ob gefangen wird, lässt sich nicht versprechen; Seegang und Wetter entscheiden über die Durchführung.",
  },
  {
    key: "pq-bbq-sunset",
    label: "2 Inseln, Schnorcheln und Sunset-BBQ (BBQ TRIP)",
    adultVnd: PHU_QUOC_PUBLISHED_RATES["BBQ TRIP"].adult,
    childVnd: PHU_QUOC_PUBLISHED_RATES["BBQ TRIP"].child,
    bookingCode: "BBQ TRIP",
    note:
      "Veröffentlichter Tarif von John's Tours für BBQ TRIP. Rückkehr am Abend; die genaue Abholzeit hängt von Ihrer Hotelregion ab.",
  },
];

/** Zentralvietnam standard tours: published GoVietStay rates. Not part of the Phú Quốc booking flow. */
export const germanCentralTours: GermanPrice[] = [
  {
    key: "bana",
    label: "Bà Nà Hills und Goldene Brücke",
    adultVnd: baNa.adultPrice,
    childVnd: baNa.childPrice,
    note:
      "Öffentlicher Standardtarif von GoVietStay, für alle Sprachen gleich. Vormittags- oder Nachmittagsvariante, Buffet und aktuelle Parkregeln bestimmen den Endpreis; wir bestätigen ihn vor der Zahlung.",
  },
  {
    key: "cham",
    label: "Chàm-Inseln mit Schnellboot und Schnorcheln",
    adultVnd: cham.adultPrice,
    childVnd: cham.childPrice,
    note:
      "Öffentlicher Standardtarif von GoVietStay für die Gruppentour. Die Ausfahrt hängt von der behördlichen Freigabe für Seegang und Wetter ab; Abholbereich und Kinderregelung bestätigen wir vorab.",
  },
];

export const germanPriceIntro =
  "Die hier genannten Beträge sind die veröffentlichten Tarife pro Person für genau das jeweils genannte Paket. Eine deutschsprachige Reiseleitung ist darin nicht enthalten und wird, sofern für Ihren Termin verfügbar, separat angeboten und gerechnet.";

export const germanPriceDisclaimer =
  "Private Programme werden nach Gruppengröße, Fahrzeug, Dauer, Eintritten und Wünschen gerechnet und deshalb einzeln angeboten. Endpreis, Kindertarif, Verfügbarkeit und Leistungen bestätigen wir schriftlich, bevor Sie etwas bezahlen.";

export const germanGuideRule =
  "Schreiben Sie uns gern auf Deutsch. Ob eine deutschsprachige Reiseleitung für Ihren Termin verfügbar ist, klären wir vor der Buchung — und wenn sie es nicht ist, dann sagen wir auch das.";

export const germanDepositRule =
  "Für Standardtouren mit veröffentlichtem Tarif rechnen wir mit 30 % Anzahlung nach Verfügbarkeitsprüfung. Über diese Seite wird nichts abgebucht: Sie senden eine Anfrage, wir antworten mit der Bestätigung.";
