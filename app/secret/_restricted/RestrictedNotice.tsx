import Link from "next/link";
import type { SecretGem } from "../data";

/* Access notice for Son Tra places that are not open to visitors.
   Sources (read 26/12/2026): Son Tra Peninsula and Da Nang Beaches Management
   Board via Da Nang city portal press digest 10/08/2026 (Mui Nghe, Bai Da Den,
   Huc Lo not permitted for sightseeing), Tien Phong 13/08/2026 (Huc Lo is also
   called Ghenh Bang), VietnamPlus 17/08/2026 (three permitted routes, visiting
   hours 07:30-17:30 Oct-Feb, 07:30-18:30 Mar-Sep). Server-rendered only: no map
   link, quests, badges or the old guide image. */
export default function RestrictedNotice({ gem }: { gem: SecretGem }) {
  const place = gem.restricted?.localName ?? gem.title;
  return (
    <main className="min-h-screen bg-[#f7f1df] text-[#06251b]">
      <section className="bg-[#06251b] px-4 py-14 text-white md:px-20 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-yellow-300">
            Son Tra Peninsula · Access notice
          </p>
          <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">{gem.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-white/80">{gem.area}</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div role="note" className="rounded-3xl border-2 border-[#b4502d] bg-white p-6 md:p-8">
          <h2 className="text-2xl font-black text-[#8a3a1f]">Not open to visitors</h2>
          <p className="mt-3 leading-relaxed">
            {place} is not a permitted visiting area on Son Tra Peninsula. The Son Tra Peninsula
            management board has warned against going there on your own, and people have been
            lost or injured there. Please do not try to reach it, and do not join any trek that
            offers to take you there.
          </p>
          <p className="mt-3 leading-relaxed">
            GoVietStay does not organise visits here, and this page gives no route or map to it.
          </p>
        </div>

        <h2 className="mt-10 text-2xl font-black">See Son Tra on a permitted route</h2>
        <p className="mt-3 leading-relaxed text-[#06251b]/75">
          The peninsula is open to visitors from 07:30 to 17:30 (October to February) and from
          07:30 to 18:30 (March to September). Routes can close after storms or in bad weather,
          so we check on the day.
        </p>
        <ul className="mt-5 grid gap-3">
          <li>
            <Link href="/secret/ban-co" className="block rounded-2xl bg-white p-5 font-bold shadow-sm hover:shadow-md">
              Ban Co Peak →
            </Link>
          </li>
          <li>
            <Link href="/secret/cay-da-ngan-nam" className="block rounded-2xl bg-white p-5 font-bold shadow-sm hover:shadow-md">
              The thousand-year banyan tree →
            </Link>
          </li>
          <li>
            <Link href="/secret" className="block rounded-2xl bg-white p-5 font-bold shadow-sm hover:shadow-md">
              All Secret places →
            </Link>
          </li>
        </ul>
        <p className="mt-8">
          <a
            href="https://wa.me/84937762607?text=Hello%20GoVietStay%2C%20I%20would%20like%20to%20visit%20Son%20Tra%20on%20a%20permitted%20route."
            className="inline-block rounded-full bg-[#06251b] px-6 py-4 font-black text-white"
          >
            Ask us about Son Tra
          </a>
        </p>
      </section>
    </main>
  );
}
