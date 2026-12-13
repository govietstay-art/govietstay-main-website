import Link from "next/link";

const links = [
  ["Главная на русском", "/ru"],
  ["Экскурсии в Дананге", "/ru/danang"],
  ["Морская рыбалка", "/ru/morskaya-rybalka-danang-phu-quoc"],
  ["Что посмотреть в Хойане", "/ru/hoi-an"],
  ["Экскурсия в Хюэ", "/ru/hue"],
  ["Туры на Фукуоке", "/ru/tours/phu-quoc"],
  ["Гид по Фукуоку", "/ru/phu-quoc"],
  ["Бана Хиллс", "/ru/tours/ba-na-hills"],
  ["Остров Чам", "/ru/tours/cham-island"],
  ["Круизные экскурсии", "/ru/cruise-port-shore-excursions"],
  ["Подбор экскурсии", "/ru/discover"],
  ["Групповые экскурсии", "/ru/group-deals"],
  ["Актуально во Вьетнаме", "/ru/aktualno"],
  ["Помощь на месте", "/ru/local-point"],
  ["Партнёрам", "/ru/partner"],
] as const;

export default function RussianInternalLinks() {
  return (
    <aside className="border-t border-white/10 bg-[#04140f] px-4 py-7 text-white md:px-8" aria-label="Основные разделы GoVietStay на русском">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-yellow-300">
          GoVietStay на русском
        </p>
        <div className="mt-4 flex flex-wrap gap-3" aria-label="Связаться с GoVietStay">
          <a href="https://wa.me/84937762607" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#087843] px-5 py-3 text-sm font-bold text-white hover:bg-[#08673a]">WhatsApp · Личная поддержка</a>
          <a href="https://t.me/govietstay_travel_bot?start=ru_links" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1676A3] px-5 py-3 text-sm font-bold text-white hover:bg-[#115d83]">Telegram · Помощник 24/7</a>
        </div>
        <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-white/70">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-yellow-300">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
