import Image from "next/image";
import { Entry } from "../HeadPL";
import m from "../Market.module.css";
import V, { localizedVisaMetadata as M } from "../../visa/LocalizedVisa";
export const metadata = M("pl");
export default function Page() {
  return (
    <div className={m.visa}>
      <div className="mx-auto grid max-w-6xl items-center gap-5 p-5 md:grid-cols-[2fr_1fr]">
        <div>
          <a className="px-5 font-bold text-emerald-900" href="/pl">
            ← GoVietStay · Wietnam po polsku
          </a>
          <Entry />
          <p className="px-5">
            Stan na 30 grudnia 2026 r. Przed przylotem do Hanoi, Ho Chi Minh lub
            na Phu Quoc sprawdź{" "}
            <a
              className="underline"
              href="https://prearrival.immigration.gov.vn/"
            >
              formularz wjazdowy
            </a>
            . Jeśli jest wymagany, wypełnij go w ciągu 3 dni przed przylotem i
            zachowaj kod QR. Zwolnienie z wizy nie zastępuje zgłoszenia.
          </p>
        </div>
        <Image
          src="/b/img/north/hn-ba-dinh-square-guests-640w.webp"
          priority
          alt="Plac Ba Dinh w Hanoi"
          width={640}
          height={440}
          className="aspect-[5/3] w-full rotate-1 rounded-3xl border-8 border-white object-cover shadow-lg"
        />
      </div>
      <V lang="pl" />
    </div>
  );
}
