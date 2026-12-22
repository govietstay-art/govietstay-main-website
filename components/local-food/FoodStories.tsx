"use client";
import { useEffect, useRef, useState } from "react";
import s from "./LocalFood.module.css";
import { track } from "./track";
import { askWhatsAppUrl } from "../../lib/localFood/finder";

/* ------------------------------------------------------------------ */
/* Our philosophy                                                      */
/* ------------------------------------------------------------------ */

const WORRIES = [
  {
    q: "Is it really halal?",
    a: "Every place says how sure we are: certified, listed by a halal guide, halal options on the menu, or only reported by travelers.",
  },
  {
    q: "I can't read the menu.",
    a: "Search in your own language, then message us on WhatsApp or Telegram. We speak Vietnamese for you.",
  },
  {
    q: "I have a food allergy.",
    a: "Show the restaurant a card in Vietnamese that explains it, and learn where allergens hide in local food.",
  },
  {
    q: "Is this a tourist trap?",
    a: "We name the source of every place and the date we checked it, so you can see why it is here.",
  },
];

export function FoodPhilosophy() {
  return (
    <section id="our-philosophy" className="mx-auto max-w-[1240px] px-4 pt-14 md:px-8" aria-labelledby="philosophy-title">
      <div className="grid gap-8 rounded-[32px] border border-[#e8dcc6] bg-[#fffdf8] p-6 md:p-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#d9412b]">Our philosophy</p>
          <h2 id="philosophy-title" className={`${s.serif} mt-2 text-3xl font-bold leading-tight md:text-5xl`}>
            Why we made this guide
          </h2>
          <p className={`${s.serif} mt-5 text-xl leading-8 text-[#1e2a22] md:text-2xl md:leading-9`}>
            We spent 15 years in food and beverage at five-star hotels. From the other side of the table, we have seen the small worries that can spoil a meal far from home.
          </p>
          <p className="mt-4 leading-7 text-[#5c6b61]">
            So we built the guide we would want for our own guests: real places, honest labels, and a local team that answers when you are not sure.
          </p>
          <p className={`${s.serif} mt-6 text-lg italic text-[#5c6b61]`}>The GoVietStay team, Da Nang</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {WORRIES.map((w, i) => (
            <li key={w.q} className="relative rounded-[24px] bg-[#f6efe1] p-5">
              <span className={`${s.serif} absolute right-4 top-2 text-4xl font-bold text-[#e9a23b]/40`} aria-hidden="true">
                {i + 1}
              </span>
              <p className={`${s.serif} pr-8 text-xl font-bold italic`}>“{w.q}”</p>
              <p className="mt-2 text-sm leading-6 text-[#5c6b61]">{w.a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Allergy card                                                        */
/* ------------------------------------------------------------------ */

const ALLERGENS = [
  { id: "peanut", emoji: "🥜", en: "Peanuts", vi: "Đậu phộng (lạc), kể cả dầu đậu phộng và nước chấm đậu phộng" },
  { id: "treenut", emoji: "🌰", en: "Tree nuts", vi: "Các loại hạt: hạt điều, óc chó, hạnh nhân, hạt dẻ, hạt mắc ca" },
  { id: "shellfish", emoji: "🦐", en: "Shellfish & squid", vi: "Tôm, cua, ghẹ, sò, ốc, hến, mực và mắm tôm" },
  { id: "fish", emoji: "🐟", en: "Fish & fish sauce", vi: "Cá, nước mắm và mắm nêm" },
  { id: "egg", emoji: "🥚", en: "Egg", vi: "Trứng, kể cả sốt mayonnaise và bơ trứng trong bánh mì" },
  { id: "milk", emoji: "🥛", en: "Milk & dairy", vi: "Sữa và đồ làm từ sữa: bơ, phô mai, kem, sữa đặc" },
  { id: "wheat", emoji: "🌾", en: "Wheat & gluten", vi: "Lúa mì, gluten: bánh mì, mì vàng, nước tương (xì dầu)" },
  { id: "soy", emoji: "🫘", en: "Soy", vi: "Đậu nành, đậu hũ, nước tương (xì dầu)" },
  { id: "sesame", emoji: "⚪", en: "Sesame", vi: "Mè (vừng) và dầu mè" },
  { id: "msg", emoji: "🧂", en: "MSG", vi: "Bột ngọt (mì chính)" },
] as const;

const HIDDEN = [
  { emoji: "🥜", title: "Peanuts", text: "Crushed on top of mì Quảng, bún thịt nướng and many salads, and blended into the dipping sauce for fresh spring rolls." },
  { emoji: "🐟", title: "Fish & shellfish", text: "Fish sauce (nước mắm) goes into most dishes and dips. Mắm nêm and mắm tôm are strong fermented fish and shrimp pastes, often served with rice-paper rolls." },
  { emoji: "🌾", title: "Wheat", text: "Most noodles here are made from rice, like phở, bún and mì Quảng. Yellow egg noodles, bánh mì and soy sauce contain wheat." },
  { emoji: "🥚", title: "Egg & dairy", text: "The creamy spread in bánh mì is usually egg-based, and Vietnamese coffee with milk uses sweetened condensed milk." },
  { emoji: "⚪", title: "Sesame", text: "The toasted rice crackers served with mì Quảng often have sesame seeds." },
  { emoji: "🍳", title: "Shared kitchens", text: "Woks and frying oil are often shared, so small traces can get into any dish." },
];

const VI_SEVERE = "Chỉ một lượng rất nhỏ cũng có thể nguy hiểm đến tính mạng của tôi.";
const VI_ASK =
  "Xin vui lòng không cho những thành phần này vào món ăn của tôi, kể cả trong nước chấm, nước sốt, dầu ăn và đồ trang trí. Xin đừng dùng chung chảo, dầu chiên hay dụng cụ đã nấu các thành phần này.";
const VI_THANKS = "Nếu không chắc chắn, xin hãy cho tôi biết. Cảm ơn bạn rất nhiều!";

export function AllergyCard() {
  const [picked, setPicked] = useState<string[]>([]);
  const [severe, setSevere] = useState(true);
  const [big, setBig] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const items = ALLERGENS.filter((a) => picked.includes(a.id));
  const ready = items.length > 0;

  useEffect(() => {
    if (!big) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setBig(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [big]);

  const toggle = (id: string) => setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const viText = [
    "TÔI BỊ DỊ ỨNG THỰC PHẨM",
    "Tôi bị dị ứng với:",
    ...items.map((a) => `• ${a.vi}`),
    ...(severe ? [VI_SEVERE] : []),
    VI_ASK,
    VI_THANKS,
  ].join("\n");

  const askText = `Hi GoVietStay, I have a food allergy (${items.map((a) => a.en.toLowerCase()).join(", ") || "please ask me"}). Can you help me check a restaurant before I go?`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(viText);
      setCopied(true);
      track("food_allergy", { action: "copy" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard can be blocked; the card is still on screen */
    }
  };

  return (
    <section id="food-allergies" className="mx-auto max-w-[1240px] scroll-mt-4 px-4 pt-14 md:px-8" aria-labelledby="allergy-title">
      <p className="text-xs font-black uppercase tracking-[0.28em] text-[#d9412b]">Food allergies</p>
      <h2 id="allergy-title" className={`${s.serif} mt-2 text-3xl font-bold md:text-5xl`}>
        Travelling with a food allergy?
      </h2>
      <p className="mt-2 max-w-2xl text-[#5c6b61]">
        An allergy is hard to explain at a busy food stall. Pick yours, and show this card to the staff. It is written in Vietnamese.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* picker */}
        <div>
          <p className="text-sm font-black">1. I am allergic to</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {ALLERGENS.map((a) => {
              const on = picked.includes(a.id);
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => toggle(a.id)}
                  aria-pressed={on}
                  className={`rounded-full border px-3.5 py-2 text-sm font-bold ${on ? "border-[#d9412b] bg-[#d9412b] text-white" : "border-[#d8cab0] bg-white/70 hover:border-[#1e2a22]"}`}
                >
                  {a.emoji} {a.en}
                </button>
              );
            })}
          </div>
          <label className="mt-5 flex items-center gap-3 text-sm font-bold">
            <input type="checkbox" checked={severe} onChange={(e) => setSevere(e.target.checked)} className="h-5 w-5 accent-[#d9412b]" />
            2. Even a tiny amount is dangerous for me
          </label>
          <p className="mt-5 text-sm font-black">3. Show it to the staff</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              disabled={!ready}
              onClick={() => {
                setBig(true);
                track("food_allergy", { action: "fullscreen" });
              }}
              className="rounded-2xl bg-[#d9412b] px-5 py-3.5 font-black text-white disabled:opacity-40"
            >
              Show card full screen
            </button>
            <button type="button" disabled={!ready} onClick={copy} className="rounded-2xl border border-[#1e2a22] px-5 py-3.5 font-bold disabled:opacity-40">
              {copied ? "Copied ✓" : "Copy Vietnamese text"}
            </button>
          </div>
          <a
            href={askWhatsAppUrl(askText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("food_allergy", { action: "ask", channel: "whatsapp" })}
            className="mt-3 inline-block text-sm font-black text-[#2e7d57] underline underline-offset-4"
          >
            Not sure about a place? Send us its name and we can ask the restaurant in Vietnamese →
          </a>
        </div>

        {/* card preview */}
        <div className="rounded-[28px] border-2 border-dashed border-[#d9412b] bg-white p-5 shadow-sm md:p-7" aria-live="polite">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-[#d9412b]">Allergy card · Thẻ dị ứng</p>
          {ready ? (
            <div lang="vi">
              <p className={`${s.serif} mt-3 text-2xl font-bold`}>Tôi bị dị ứng thực phẩm</p>
              <p className="mt-2 font-bold">Tôi bị dị ứng với:</p>
              <ul className="mt-2 space-y-1.5">
                {items.map((a) => (
                  <li key={a.id} className="flex gap-2 leading-6">
                    <span aria-hidden="true">{a.emoji}</span>
                    <span>
                      <b>{a.vi}</b>
                      <span className="block text-xs text-[#5c6b61]" lang="en">
                        {a.en}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              {severe && <p className="mt-3 font-bold text-[#d9412b]">{VI_SEVERE}</p>}
              <p className="mt-3 leading-6">{VI_ASK}</p>
              <p className="mt-2 leading-6">{VI_THANKS}</p>
              <p className="mt-4 border-t border-[#e8dcc6] pt-3 text-xs leading-5 text-[#5c6b61]" lang="en">
                {`In English: I am allergic to the foods above.${severe ? " Even a tiny amount can be life-threatening." : ""} Please keep them out of my dish, including sauces, dips, cooking oil and garnishes, and please don't use a pan, frying oil or utensils that touched them. If you are not sure, please tell me. Thank you!`}
              </p>
            </div>
          ) : (
            <p className={`${s.serif} mt-6 text-xl italic text-[#5c6b61]`}>Pick at least one allergy, and your card appears here.</p>
          )}
        </div>
      </div>

      {/* where allergens hide */}
      <h3 className={`${s.serif} mt-10 text-2xl font-bold md:text-3xl`}>Where allergens hide in Vietnamese food</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {HIDDEN.map((h) => (
          <li key={h.title} className="rounded-[20px] border border-[#e8dcc6] bg-[#fffdf8] p-4">
            <p className="font-black">
              <span aria-hidden="true">{h.emoji}</span> {h.title}
            </p>
            <p className="mt-1 text-sm leading-6 text-[#5c6b61]">{h.text}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-4 grid gap-2 text-sm leading-6 text-[#1e2a22] md:grid-cols-3">
        <li className="rounded-2xl bg-[#1e2a22] p-4 text-white">
          🚑 <b>Emergency in Vietnam:</b> call <a href="tel:115" className="font-black text-[#f6d48b] underline">115</a> for an ambulance.
        </li>
        <li className="rounded-2xl bg-[#f6efe1] p-4">💊 Carry your own medicine, and an adrenaline auto-injector if your doctor prescribed one.</li>
        <li className="rounded-2xl bg-[#f6efe1] p-4">🧾 Busy street stalls may not know every ingredient. A restaurant with a printed menu is an easier first try.</li>
      </ul>
      <p className="mt-3 text-xs leading-5 text-[#5c6b61]">This card helps you explain your allergy. It cannot promise that a dish is safe, so always tell the staff when you order.</p>

      {big && ready && (
        <div role="dialog" aria-modal="true" aria-label="Allergy card in Vietnamese" className="fixed inset-0 z-[60] overflow-y-auto bg-white p-6 md:p-12" lang="vi">
          <button
            ref={closeRef}
            type="button"
            onClick={() => setBig(false)}
            className="fixed right-4 top-4 rounded-full bg-[#1e2a22] px-4 py-2 text-sm font-black text-white"
            lang="en"
          >
            ✕ Close
          </button>
          <div className="mx-auto max-w-3xl pt-10">
            <p className="text-3xl font-black uppercase leading-tight text-[#d9412b] md:text-5xl">Tôi bị dị ứng thực phẩm</p>
            <p className="mt-6 text-2xl font-bold md:text-3xl">Tôi bị dị ứng với:</p>
            <ul className="mt-4 space-y-3">
              {items.map((a) => (
                <li key={a.id} className="text-2xl font-black leading-snug md:text-4xl">
                  {a.emoji} {a.vi}
                </li>
              ))}
            </ul>
            {severe && <p className="mt-6 text-2xl font-black text-[#d9412b] md:text-3xl">{VI_SEVERE}</p>}
            <p className="mt-6 text-xl leading-relaxed md:text-2xl">{VI_ASK}</p>
            <p className="mt-4 text-xl leading-relaxed md:text-2xl">{VI_THANKS}</p>
          </div>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Vietnam's three regional kitchens                                   */
/* ------------------------------------------------------------------ */

type Dish = { name: string; note: string; q?: string };
const REGIONS: { id: string; name: string; vi: string; where: string; taste: string; color: string; here?: boolean; dishes: Dish[] }[] = [
  {
    id: "north",
    name: "The North",
    vi: "Miền Bắc",
    where: "Hanoi and the Red River Delta",
    taste: "Gentle and balanced. Clear broths, little sugar and little chilli, so the broth and fresh herbs do the talking.",
    color: "#2e7d57",
    dishes: [
      { name: "Phở Hà Nội", note: "beef noodle soup with a clear broth" },
      { name: "Bún chả", note: "grilled pork with rice noodles and a sweet-sour dip" },
      { name: "Bánh cuốn", note: "soft steamed rice rolls with pork and mushroom" },
      { name: "Chả cá Lã Vọng", note: "turmeric fish fried with dill" },
    ],
  },
  {
    id: "central",
    name: "The Centre",
    vi: "Miền Trung",
    where: "Hue, Da Nang, Hoi An and Quang Nam",
    taste: "The boldest food in Vietnam: more chilli, more salt, fermented fish sauces, and the refined royal cooking of Hue.",
    color: "#d9412b",
    here: true,
    dishes: [
      { name: "Bún bò Huế", note: "spicy beef and lemongrass noodle soup", q: "bún bò huế" },
      { name: "Mì Quảng", note: "wide rice noodles with a little rich broth", q: "mì quảng" },
      { name: "Cao lầu", note: "chewy Hoi An noodles with pork and greens", q: "cao lầu" },
      { name: "Bánh bèo", note: "tiny steamed rice cakes with shrimp", q: "bánh bèo" },
      { name: "Bánh xèo", note: "small, crispy rice pancakes", q: "bánh xèo" },
    ],
  },
  {
    id: "south",
    name: "The South",
    vi: "Miền Nam",
    where: "Saigon and the Mekong Delta",
    taste: "Sweeter and generous: coconut milk, palm sugar, piles of fresh herbs and tropical fruit.",
    color: "#e9a23b",
    dishes: [
      { name: "Cơm tấm", note: "broken rice with grilled pork chop" },
      { name: "Hủ tiếu", note: "clear pork noodle soup" },
      { name: "Bánh xèo miền Tây", note: "big pancakes made with coconut milk" },
      { name: "Cá kho tộ", note: "fish caramelised in a clay pot" },
    ],
  },
];

export function VietnamRegions({ onFind }: { onFind: (q: string) => void }) {
  return (
    <section id="vietnam-regions" className="mx-auto max-w-[1240px] px-4 pt-14 md:px-8" aria-labelledby="regions-title">
      <p className="text-xs font-black uppercase tracking-[0.28em] text-[#d9412b]">Vietnam on one plate</p>
      <h2 id="regions-title" className={`${s.serif} mt-2 text-3xl font-bold md:text-5xl`}>
        Three regions, three ways to cook
      </h2>
      <p className="mt-2 max-w-2xl text-[#5c6b61]">
        Vietnam is long and narrow, and the food changes as you travel from north to south. Da Nang sits in the middle.
      </p>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {REGIONS.map((r) => (
          <article key={r.id} className="relative overflow-hidden rounded-[28px] border border-[#e8dcc6] bg-[#fffdf8]">
            <div className="flex items-end justify-between gap-3 p-5 text-white" style={{ background: r.color }}>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.24em] text-white/80" lang="vi">
                  {r.vi}
                </p>
                <h3 className={`${s.serif} text-3xl font-bold`}>{r.name}</h3>
                <p className="text-sm text-white/85">{r.where}</p>
              </div>
              {r.here && <span className={`${s.stamp} shrink-0 rotate-6 bg-white text-[#d9412b]`}>📍 You are here</span>}
            </div>
            <div className="p-5">
              <p className="leading-7 text-[#1e2a22]">{r.taste}</p>
              <p className="mt-4 text-xs font-black uppercase tracking-[0.2em] text-[#5c6b61]">Taste</p>
              <ul className="mt-2 space-y-2">
                {r.dishes.map((d) => (
                  <li key={d.name} className="text-sm leading-6">
                    {d.q ? (
                      <button type="button" onClick={() => onFind(d.q!)} className="text-left">
                        <b className="text-[#d9412b] underline underline-offset-4">{d.name}</b>
                        <span className="text-[#5c6b61]">: {d.note}</span>
                        <span className="ml-1 whitespace-nowrap text-xs font-black text-[#d9412b]">Where to eat it →</span>
                      </button>
                    ) : (
                      <>
                        <b>{d.name}</b>
                        <span className="text-[#5c6b61]">: {d.note}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
              {!r.here && (
                <a
                  href={askWhatsAppUrl(`Hi GoVietStay, where can I try food from ${r.name.replace("The ", "the ")} of Vietnam in Da Nang or Hoi An?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("food_ask", { need: "vietnamese", channel: "whatsapp" })}
                  className="mt-4 inline-block text-sm font-black text-[#2e7d57] underline underline-offset-4"
                >
                  Ask us where to try it in Da Nang →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
