import { regionCodes } from "../../visa/visaRegions";
import LocalizedVisa, {localizedVisaMetadata} from "../../visa/LocalizedVisa";
export const metadata = localizedVisaMetadata("uk");
export default function Page(){
  // Same country names and order on server and browser (avoids a hydration mismatch in the passport picker).
  const display = new Intl.DisplayNames(["uk", "en"], { type: "region" });
  const countries = regionCodes
    .map((code) => ({ code, name: display.of(code) || code }))
    .sort((a, b) => a.name.localeCompare(b.name, "uk"));
  return <LocalizedVisa countryOptions={countries} lang="uk" />;
}
