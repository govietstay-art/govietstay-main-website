import { Header, paper, Entry } from "./HeadPL";
import m from "./Market.module.css";
import s from "../in/Hub.module.css";
import { NORTH_TOURS, holidayNote, holidayDates } from "../../lib/northTours";
import Postcard from "./Postcard";
import Contact from "./Contact";
import Budget from "./Budget";
import Tours, { quote } from "./Tours";
import North from "./North";
import Services from "./Services";
import RequestDialog from "./RequestDialog";
const url = "https://www.govietstay.com/pl";
export const metadata = {
  title:
    "Wietnam na własną rękę – wycieczki prywatne, bilety i transfery | GoVietStay",
  description:
    "Zaplanuj wycieczki z Hanoi, Da Nang lub Phu Quoc. Porównaj ceny w VND, przelicz budżet na złote i zapytaj o prywatny samochód dla rodziny.",
  alternates: { canonical: url, languages: { "pl-PL": url } },
  robots: { index: process.env.VERCEL_ENV !== "preview", follow: true },
};
const faq = [
  [
    "Czy mogę zamówić sam transfer z lotniska z fotelikiem?",
    "Tak, możesz zapytać o sam przejazd. Podaj numer lotu, lotnisko (HAN, DAD, PQC lub SGN), hotel, liczbę pasażerów i bagaży. Podaj też wiek, wzrost i wagę dziecka. Potwierdź dostępność, rozmiar i koszt fotelika przed rezerwacją.",
  ],
  [
    "Czy w Wietnamie zapłacę kartą Revolut?",
    "To zależy od punktu i karty. Miej przy sobie również gotówkę w VND. Przed wypłatą porównaj opłatę bankomatu z warunkami swojego banku i sprawdź koszt przewalutowania. Przelicznik PLN służy do planowania. Sposób zapłaty za usługę potwierdź przy wycenie.",
  ],
  [
    "Czy potrzebuję eSIM w Wietnamie?",
    "Wietnam jest poza unijną strefą roamingu. Porównaj pakiet operatora z lokalną kartą SIM lub eSIM. Przed zakupem sprawdź zgodność telefonu, limit danych i moment aktywacji pakietu.",
  ],
  [
    "Czy mogę zamówić tylko jedną wycieczkę fakultatywną?",
    "Tak. Jeśli masz już lot i hotel, podaj nazwę hotelu i wolny dzień. Sprawdź, czy w pakiecie masz transfer z lotniska, żeby nie płacić za niego drugi raz.",
  ],
  [
    "Kolejka na Hon Thom czy rejs po wyspach?",
    "Jeśli zależy Ci tylko na kolejce, sprawdź zakres biletu i dojazd do stacji. Przy rejsie porównaj miejsca postoju, czas w wodzie oraz to, czy w cenie jest kolejka. Trasa zależy od pogody.",
  ],
  [
    "Jak zaplanować wyjazd z dziećmi lub seniorami?",
    "Podaj wiek i wzrost dzieci, liczbę walizek i potrzebne przerwy. Przy ograniczonej mobilności zapytaj o schody i wsiadanie do łodzi. Zamiast codziennie zmieniać hotel, wybierz jedną bazę na kilka nocy.",
  ],
  [
    "Czy przewodnik mówi po polsku?",
    "Język przewodnika ustal przed wpłatą. Polski nie jest gwarantowany. Formularz wycieczki i gotowa wiadomość WhatsApp są po angielsku.",
  ],
  [
    "Czy przed przylotem trzeba wypełnić formularz wjazdowy?",
    "Dla Hanoi, Ho Chi Minh i Phu Quoc sprawdź aktualne wymagania lotniska i przewoźnika. Jeśli obowiązuje zgłoszenie, wypełnij je w ciągu 3 dni przed przylotem i zachowaj kod QR. Tranzyt bez opuszczania strefy międzynarodowej jest wyłączony.",
  ],
];
const guides = [
  [
    "Phu Quoc na własną rękę",
    "Masz hotel z biura podróży? Wybierz plażę, targ i spokojne popołudnie blisko hotelu.",
    "/pl/phu-quoc-przewodnik",
    "Poznaj wyspę",
  ],
  [
    "Trzy czy cztery wyspy?",
    "Porównaj prywatny rejs z wycieczką grupową. Przy małych dzieciach zostaw więcej czasu na każdy postój.",
    "/pl/phu-quoc-wycieczki-prywatne",
    "Zaplanuj rejs",
  ],
  [
    "Da Nang, Hoi An i Hue",
    "Zostań w Da Nang. Na Hoi An zarezerwuj popołudnie i wieczór, na Hue osobny dzień.",
    "/pl/danang-hoi-an-hue",
    "Zobacz trasy",
  ],
  [
    "Z Warszawy do Hanoi",
    "LOT zapowiedział pierwszy bezpośredni lot na 31 marca 2027 r. Sprawdź rozkład przed zakupem. Po dniu w Hanoi wybierz Ninh Binh albo zatokę Ha Long.",
    "#north",
    "Poznaj północ",
  ],
  [
    "Sajgon i wybrzeże",
    "Wakacje w Mui Ne z wylotem z Katowic? Jeśli na bilecie widnieje Tan Son Nhat (SGN), lądujesz w Ho Chi Minh. Do Mui Ne lub Ho Tram jedziesz dalej drogą lądową. Sprawdź, czy masz już transfer w pakiecie. Long Thanh uwzględniaj dopiero po potwierdzeniu przez linię.",
    quote("a private road transfer from Tan Son Nhat (SGN) to Mui Ne or Ho Tram"),
    "Zapytaj o cenę transferu",
  ],
  [
    "Dzień w porcie",
    "Phu My, Phuoc An czy Chan May? Podaj statek, terminal, godzinę zejścia na ląd i wymaganego powrotu. Potwierdź miejsce odbioru i zapas czasu.",
    "/en/cruise-port-shore-excursions",
    "Wycieczki z portu (EN)",
  ],
];
export default function Page() {
  return (
    <main lang="pl-PL" className={paper} id="start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          }),
        }}
      />
      <Header />
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />Z rodziną lub przyjaciółmi
          </p>
          <h1>
            Wietnam <i>na własną rękę</i>
          </h1>
          <p className={s.note}>
            Masz już lot i hotel? Wybierz dzień na kajaki w zatoce Ha Long,
            spacer wśród lampionów w Hoi An albo rejs z Phu Quoc. Zamów prywatną
            wycieczkę, sam przejazd lub bilety.
          </p>
          <div className="hcta2">
            <a className="go" href="#tours">
              Wybierz wycieczkę
            </a>
            <a className={s.jump} href="#services">
              Bilety i samochody ↓
            </a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="guides">
        <h2>Gdzie zaczynasz podróż?</h2>
        <div className={m.days}>
          {guides.map(([title, body, href, label]) => (
            <article key={href}>
              <h3>{title}</h3>
              <p>{body}</p>
              <a className={s.jump} href={href}>
                {label} →
              </a>
            </article>
          ))}
        </div>
        <a href="https://www.lot.com/vn/en/flights/flights-to-asia/flights-to-vietnam/flights-to-hanoi">
          Sprawdź loty do Hanoi w LOT ↗
        </a>
      </section>
      <Tours />
      <North />
      <Services />
      <div className="w">
        <Budget />
      </div>
      <section className="w sec" id="faq">
        <h2>Przed wyjazdem do Wietnamu</h2>
        <Entry />
        {faq.map(([q, a]) => (
          <details className="border-b py-4" key={q}>
            <summary className="cursor-pointer font-bold">{q}</summary>
            <p className={s.note}>{a}</p>
          </details>
        ))}
        <div className="hcta2">
          {[
            ["/pl/visa", "Pomoc wizowa"],
            ["https://prearrival.immigration.gov.vn/", "Formularz wjazdowy"],
            ["/esim", "eSIM (EN)"],
            ["/social", "Kanały GoVietStay (EN)"],
          ].map(([href, label]) => (
            <a key={href} className={s.jump} href={href}>
              {label} ↗
            </a>
          ))}
        </div>
      </section>
      <Contact wa={quote("a day trip in Vietnam")} />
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
    </main>
  );
}
