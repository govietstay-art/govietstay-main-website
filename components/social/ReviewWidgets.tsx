import type { ReactNode } from "react";

export const reviews = [
  {
    name: "Mehak Khanna",
    quote: "10/10 service. David and Terry are very professional and super supportive. Our trip to Ba Na Hills Da Nang was amazing because of GoVietStay.",
    detail: "Private tour · private car service · responsive support throughout the trip",
    image: "/tour/ba-na-hills/reviews/mehak-google.png",
  },
  {
    name: "Ryan",
    quote: "An amazing trip! Our first visit to Da Nang with GoVietStay. Great service and very helpful support. Highly recommended!",
    detail: "Google review with real Ba Na Hills guest photos",
    image: "/tour/ba-na-hills/reviews/ryan-google.png",
  },
  {
    name: "GoVietStay guest",
    quote: "A sincere thank you to the travel company, especially Anna and David, who explained everything very clearly. They gave us their time wholeheartedly, like family.",
    detail: "Translated from the guest’s original Russian-language Google review",
    image: "/tour/ba-na-hills/reviews/russian-family-google.png",
  },
  {
    name: "Dariga Baitleuova",
    quote: "A wonderful, unforgettable holiday. Thank you, Anna and David! The delicious dinner was an unexpected surprise—this was wow! I recommend it to everyone.",
    detail: "Translated from the guest’s original Russian-language Google review",
    image: "/tour/ba-na-hills/reviews/dariga-google.png",
  },
];

const GOOGLE_MAPS = "https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic";
type Locale = "en" | "ru" | "it" | "de" | "zh-TW";
const copy = {
  en: { title:"What our travellers say", badge:"Google customer reviews", open:"Read all on Google Maps", original:"View original screenshot", selected:"Selected guest reviews · not a live overall rating", proof:"Verify GoVietStay before booking", proofText:"Read guest feedback at its original source, explore real traveller photos and check our official contacts.", photos:"Real traveller photos", contacts:"Official contacts", policies:"Booking and payment policies", translated:"English translation from Russian", english:"Original English review" },
  ru: { title:"Отзывы наших путешественников", badge:"Отзывы в Google", open:"Все отзывы в Google Картах", original:"Оригинальный скриншот", selected:"Избранные отзывы · не текущий общий рейтинг", proof:"Проверьте GoVietStay до бронирования", proofText:"Читайте отзывы в первоисточнике, смотрите реальные фотографии и проверяйте официальные контакты.", photos:"Фото путешественников", contacts:"Официальные контакты", policies:"Правила бронирования и оплаты", translated:"Перевод с русского на английский", english:"Отзыв на английском" },
  it: { title:"Cosa dicono i nostri viaggiatori", badge:"Recensioni Google", open:"Tutte le recensioni su Google Maps", original:"Screenshot originale", selected:"Recensioni selezionate · non valutazione complessiva in tempo reale", proof:"Verifica GoVietStay prima di prenotare", proofText:"Leggi le recensioni alla fonte, guarda le foto dei viaggiatori e verifica i contatti ufficiali.", photos:"Foto dei viaggiatori", contacts:"Contatti ufficiali", policies:"Condizioni di prenotazione e pagamento", translated:"Traduzione inglese dal russo", english:"Recensione originale in inglese" },
  de: { title:"Das sagen unsere Reisenden", badge:"Google-Bewertungen", open:"Alle Bewertungen auf Google Maps", original:"Original-Screenshot", selected:"Ausgewählte Bewertungen · keine aktuelle Gesamtbewertung", proof:"GoVietStay vor der Buchung prüfen", proofText:"Lesen Sie Bewertungen an der Quelle, sehen Sie echte Reisefotos und prüfen Sie unsere offiziellen Kontakte.", photos:"Echte Reisefotos", contacts:"Offizielle Kontakte", policies:"Buchungs- und Zahlungsbedingungen", translated:"Englische Übersetzung aus dem Russischen", english:"Originalbewertung auf Englisch" },
  "zh-TW": { title:"旅客真實分享", badge:"Google 顧客評論", open:"在 Google 地圖查看所有評論", original:"查看原始截圖", selected:"精選旅客評論・非即時總評分", proof:"預訂前先驗證 GoVietStay", proofText:"查看原始評論、真實旅客照片及官方聯絡方式。", photos:"真實旅客照片", contacts:"官方聯絡方式", policies:"預訂與付款政策", translated:"俄文評論的英文翻譯", english:"英文原始評論" },
} satisfies Record<Locale, Record<string,string>>;
const external = { target:"_blank", rel:"noopener noreferrer" } as const;
function GoogleMark() {
  return <svg aria-hidden="true" viewBox="0 0 48 48" className="h-8 w-8 shrink-0"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.1v5.1h6.7c3.9-3.6 6-8.8 6-14.9Z"/><path fill="#34A853" d="M24 44c5.5 0 10.2-1.8 13.6-4.6l-6.7-5.1c-1.8 1.2-4.2 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.7v5.3A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.8a12 12 0 0 1 0-7.6v-5.3H5.7a20 20 0 0 0 0 18.2l6.9-5.3Z"/><path fill="#EA4335" d="M24 11.8c3 0 5.7 1 7.8 3l5.8-5.8A19.2 19.2 0 0 0 24 4 20 20 0 0 0 5.7 14.9l6.9 5.3A12 12 0 0 1 24 11.8Z"/></svg>;
}
export function CompactBadge({locale="en", rating, count}:{locale?:Locale; rating?:number; count?:number}) {
  const c=copy[locale]; const valid=typeof rating==="number" && Number.isFinite(rating) && rating>=1 && rating<=5 && typeof count==="number" && Number.isInteger(count) && count>0;
  return <a href={GOOGLE_MAPS} {...external} data-track="google_reviews_open" className="inline-flex max-w-full items-center gap-3 rounded-2xl border border-[#d9c7a0] bg-white px-4 py-3 text-[#06251b] shadow-sm hover:border-[#a87c3f]"><GoogleMark/><span className="min-w-0"><strong className="block text-sm">{c.badge}</strong><span className="block text-xs text-[#0b6b4f]">{valid ? `${rating?.toFixed(1)}/5 · ${count?.toLocaleString(locale)}` : c.open} ↗</span></span></a>;
}
export function ReviewCarousel({locale="en"}:{locale?:Locale}) {
  const c=copy[locale];
  return <div className="rounded-[28px] border border-[#d9c7a0] bg-[#fffdf8] p-5 text-[#06251b] shadow-sm md:p-8">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><h3 className="text-2xl font-semibold md:text-3xl">{c.title}</h3><p className="mt-2 text-sm text-[#06251b]/65">{c.selected}</p></div><CompactBadge locale={locale}/></div>
    <div role="region" aria-label={c.title} tabIndex={0} className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-[#0b6b4f]">
      {reviews.map((r,i)=><article key={r.image} className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-[#e6dcc6] bg-white p-5 sm:w-[48%] lg:w-[32%]"><div className="flex items-center justify-between gap-3"><GoogleMark/><span aria-label="5/5" className="text-xl tracking-wider text-[#a66e12]">★★★★★</span></div><blockquote lang="en" className="mt-4 flex-1 text-base leading-relaxed">“{r.quote}”</blockquote><strong className="mt-5 block text-sm">{r.name}</strong><span className="mt-1 text-xs text-[#06251b]/65">{i>=2?c.translated:c.english}</span><a href={r.image} {...external} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#0b6b4f] underline underline-offset-4">{c.original} ↗</a></article>)}
    </div>
  </div>;
}
export function TrustWall({locale="en",children}:{locale?:Locale;children?:ReactNode}) {
  const c=copy[locale];
  return <section id="guest-reviews" aria-labelledby="trust-wall-title" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 md:px-8">
    <p className="text-xs font-bold uppercase tracking-[3px] text-[#a87c3f]">GoVietStay · Trusted Local Support</p><h2 id="trust-wall-title" className="gvs-display mt-3 text-3xl font-semibold md:text-4xl">{c.proof}</h2><p className="mt-3 max-w-3xl text-lg text-[#06251b]/75">{c.proofText}</p>
    <div className="mt-8"><ReviewCarousel locale={locale}/></div>
    <div className="mt-5 grid gap-3 sm:grid-cols-3">{[[ "#travellers",c.photos],["#contact",c.contacts],["#verify",c.policies]].map(([href,label])=><a key={href} href={href} className="rounded-2xl border border-[#d9c7a0] bg-white p-4 text-sm font-semibold text-[#0b6b4f] hover:border-[#a87c3f]">{label} ↗</a>)}</div>{children}
  </section>;
}
