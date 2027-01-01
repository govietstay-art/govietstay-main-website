import { regionCodes } from "../../visa/visaRegions";
import LocalizedVisa, { localizedVisaMetadata } from "../../visa/LocalizedVisa";
import m from "../Market.module.css";
export const metadata = localizedVisaMetadata("ro");
export default function Page() {
  const display = new Intl.DisplayNames(["ro", "en"], { type: "region" });
  const countries = regionCodes
    .map((code) => ({ code, name: display.of(code) || code }))
    .sort((a, b) => a.name.localeCompare(b.name, "ro"));
  return (
    <div className={m.visa}>
      <div className="mx-auto grid max-w-6xl items-center gap-5 p-5 md:grid-cols-[2fr_1fr]">
        <div>
          <a href="/ro" className="font-bold text-emerald-900">
            ← Ghid de călătorie în Vietnam
          </a>
          <h2 className="my-3 text-2xl font-bold">
            Ai nevoie de viză cu pașaport românesc?
          </h2>
          <p>
            Pentru turism, cetățenii români care îndeplinesc condițiile de
            intrare pot sta până la 45 de zile fără viză, în perioada 15 august
            2025 – 14 august 2028. Verifică pașaportul fiecărui călător,
            inclusiv al copiilor, și valabilitatea de cel puțin șase luni la
            intrare. Contează cetățenia, nu aeroportul de plecare.
          </p>
          <p className="mt-3">
            Dacă te încadrezi în scutire, nu ai nevoie de un serviciu plătit de
            viză. Pentru o ședere mai lungă sau alt scop, verifică{" "}
            <a className="underline" href="https://evisa.gov.vn/">
              portalul oficial e-Visa
            </a>
            . Verifică separat cu transportatorul dacă trebuie completat{" "}
            <a
              className="underline"
              href="https://prearrival.immigration.gov.vn/"
            >
              formularul de sosire
            </a>{" "}
            pentru aeroportul tău.
          </p>
          <a
            className="mt-3 inline-block underline"
            href="https://vanban.chinhphu.vn/?classid=2&amp;docid=214878&amp;pageid=27160"
          >
            Hotărârea Guvernului Vietnamului 229/NQ-CP
          </a>
        </div>
        <img
          src="/b/img/north/hn-ba-dinh-square-guests-640w.webp"
          alt="Piața Ba Dinh din Hanoi"
          width="640"
          height="440"
          fetchPriority="high"
          className="aspect-[5/3] w-full rotate-1 rounded-3xl border-8 border-white object-cover shadow-lg"
        />
      </div>
      <LocalizedVisa lang="ro" countryOptions={countries} />
    </div>
  );
}
