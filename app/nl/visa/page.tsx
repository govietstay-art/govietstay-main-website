import { regionCodes } from "../../visa/visaRegions";
import LocalizedVisa, { localizedVisaMetadata } from "../../visa/LocalizedVisa";
import m from "../Market.module.css";
export const metadata = localizedVisaMetadata("nl");
export default function Page() {
  // Use the same region names and ordering with different browser ICU versions.
  const display = new Intl.DisplayNames(["nl", "en"], { type: "region" });
  const countries = regionCodes
    .map((code) => ({ code, name: display.of(code) || code }))
    .sort((a, b) => a.name.localeCompare(b.name, "nl"));
  return (
    <div className={m.visa}>
      <div className="mx-auto grid max-w-6xl items-center gap-5 p-5 md:grid-cols-[2fr_1fr]">
        <div>
          <a className="font-bold text-emerald-900" href="/nl">
            ← Vietnam op eigen tempo
          </a>
          <h2 className="my-3 text-2xl font-bold">
            Reist u als toerist met een Nederlands of Belgisch paspoort?
          </h2>
          <p>
            Als u aan de inreisvoorwaarden voldoet, kunt u tot en met 14
            augustus 2028 maximaal 45 dagen zonder visum naar Vietnam. Uw
            paspoort moet bij aankomst nog minstens zes maanden geldig zijn. Uw
            nationaliteit telt, ook als u in Nederland of België woont.
            Controleer de voorwaarden voor iedere reiziger afzonderlijk.
          </p>
          <p className="mt-3">
            Volgens het{" "}
            <a
              className="underline"
              href="https://www.nederlandwereldwijd.nl/reisadvies/vietnam"
            >
              Nederlandse reisadvies
            </a>{" "}
            moet u ook bij visumvrij reizen het{" "}
            <a
              className="underline"
              href="https://prearrival.immigration.gov.vn/"
            >
              digitale aankomstformulier
            </a>{" "}
            invullen als u Vietnam binnenkomt via Ho Chi Minhstad (SGN), Hanoi
            (HAN), Da Nang (DAD) of Phu Quoc (PQC). Het{" "}
            <a
              className="underline"
              href="https://diplomatie.belgium.be/nl/landen/vietnam/reizen-naar-vietnam-reisadvies/laatste-update-vietnam"
            >
              Belgische reisadvies
            </a>{" "}
            vraagt dit vanaf drie dagen vóór de reis te doen. Controleer voor
            vertrek bij uw luchtvaartmaatschappij welke regels gelden voor uw
            route en bewaar de bevestiging.
          </p>
          <p className="mt-3">
            <a
              className="underline"
              href="https://vanban.chinhphu.vn/?classid=2&amp;docid=214878&amp;pageid=27160"
            >
              Vietnamees besluit 229/NQ-CP over visumvrij reizen
            </a>
          </p>
        </div>
        <img
          src="/b/img/s-airport.webp"
          fetchPriority="high"
          alt="Aankomst op de luchthaven"
          width="640"
          height="440"
          className="aspect-[5/3] w-full rotate-1 rounded-3xl border-8 border-white object-cover shadow-lg"
        />
      </div>
      <LocalizedVisa countryOptions={countries} lang="nl" />
    </div>
  );
}
