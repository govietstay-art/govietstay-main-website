"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import s from "./LocalFood.module.css";
import { useSavedPlaces } from "./savedStore";
import { track } from "./track";
import { AllergyCard, FoodPhilosophy, VietnamRegions } from "./FoodStories";
import {
  CITY_LABEL,
  FOOD_PLACES,
  HALAL_LABEL,
  MICHELIN_LABEL,
  MICHELIN_SOURCE,
  NEEDS,
  PLACE_IDS,
  TELEGRAM_BOT,
  askWhatsAppUrl,
  directionsUrl,
  distanceKm,
  mapsSearchUrl,
  searchPlaces,
  type City,
  type FoodPlace,
  type NeedId,
} from "../../lib/localFood/finder";

const FoodMap = dynamic(() => import("./FoodMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-[28px] bg-[#efe6d4]" />,
});

const PAGE = 10;
const TELEGRAM_FOOD = `${TELEGRAM_BOT}?start=web_local_food`;
const VALID_IDS = new Set(PLACE_IDS);
const CHECKED_LABEL = "22 Dec 2026";

const ROTATING = ["halal", "суши", "清真", "Korean BBQ", "vegan", "pizza", "phở", "плов", "dim sum", "curry", "갈비", "burger", "mì quảng"];
const POPULAR: NeedId[] = ["michelin", "halal", "vegetarian", "seafood", "korean", "indian"];

/** One colour per craving, used on tiles, card strips and stamps. */
const TONE: Record<NeedId, { bg: string; fg: string }> = {
  michelin: { bg: "#c8102e", fg: "#ffffff" },
  halal: { bg: "#2e7d57", fg: "#ffffff" },
  vegetarian: { bg: "#7fae4e", fg: "#ffffff" },
  vietnamese: { bg: "#e9a23b", fg: "#1e2a22" },
  seafood: { bg: "#2b7fa6", fg: "#ffffff" },
  japanese: { bg: "#c6403a", fg: "#ffffff" },
  korean: { bg: "#8a3b5c", fg: "#ffffff" },
  chinese: { bg: "#b3261e", fg: "#ffe7a6" },
  indian: { bg: "#e07a1f", fg: "#ffffff" },
  "middle-eastern": { bg: "#a0682a", fg: "#ffffff" },
  "central-asian": { bg: "#3c5a99", fg: "#ffffff" },
  italian: { bg: "#d9412b", fg: "#ffffff" },
  european: { bg: "#4a4e8c", fg: "#ffffff" },
  american: { bg: "#1e2a22", fg: "#f6d48b" },
  coffee: { bg: "#6b4a34", fg: "#ffffff" },
};

const NEED_COUNT: Record<string, number> = Object.fromEntries(NEEDS.map((n) => [n.id, FOOD_PLACES.filter((p) => p.needs.includes(n.id)).length]));

const img = (n: string) => `/local-food/${n}`;

const JOURNEY = [
  { time: "Morning", icon: "☀️", text: "Start like Da Nang does: a bowl of Mì Quảng or fish-cake noodle soup, then a strong coffee.", photo: img("my-quang.jpg"), places: ["Bún Chả Cá 109", "Bún Chả Cá Hờn", "Mì Quảng 1A", "Salt Coffee"] },
  { time: "Lunch", icon: "🍽", text: "Crispy bánh xèo in an alley, or Hoi An chicken rice and cao lầu by the old town.", photo: img("banh-xeo.jpg"), places: ["Bánh Xèo Bà Dưỡng", "Bún Mắm", "Cơm Gà Hội An", "Cao Lầu Thanh"] },
  { time: "Sunset", icon: "🌅", text: "Pick your seafood from the tank and eat by the sea while the sky turns orange.", photo: img("seafood.jpg"), places: ["Năm Đảnh Seafood", "Mộc Quán Seafood", "My Hanh Seafood", "Lang Chai Seafood"] },
  { time: "Night", icon: "🌙", text: "Sweet chè, coconut ice cream and the night markets of Sơn Trà and An Thượng.", photo: img("dragon-bridge-food.jpg"), places: ["Chè Liên", "Sơn Trà Night Market", "An Thượng Night Market", "Kem Dừa Mã Lai"] },
];

const DISHES = [
  { name: "Mì Quảng", text: "Wide rice noodles with a small amount of rich broth, herbs, peanuts and rice crackers. The signature noodle dish of the Da Nang and Quang Nam area.", q: "mì quảng" },
  { name: "Bún Chả Cá", text: "Rice vermicelli soup with fried or steamed fish cake, a common Da Nang breakfast.", q: "bún chả cá" },
  { name: "Bánh Xèo", text: "A crispy turmeric rice pancake with shrimp and pork, rolled with herbs in rice paper and dipped in a thick sauce.", q: "bánh xèo" },
  { name: "Cao Lầu", text: "Chewy noodles with sliced pork, greens and crunchy croutons, closely tied to Hoi An.", q: "cao lầu" },
  { name: "Cơm Gà Hội An", text: "Hoi An chicken rice: shredded chicken over yellow rice with herbs, onion and chilli sauce.", q: "chicken rice" },
  { name: "White Rose Dumplings", text: "Delicate steamed rice-paper dumplings, a Hoi An speciality usually filled with shrimp.", q: "white rose" },
];

const AREAS = [
  { title: "Near Han Market", text: "Noodle breakfasts, Chợ Cồn market stalls and Italian on Trần Phú.", photo: img("han-market.jpg"), city: "da-nang" as const },
  { title: "Near Dragon Bridge", text: "Alley bánh xèo, riverside steakhouses and the Saturday fire show.", photo: img("dragon-bridge-food.jpg"), city: "da-nang" as const },
  { title: "My Khe & An Thượng", text: "The international strip: halal, Korean BBQ, vegan cafés, burgers and pizza.", photo: img("international-food.jpg"), city: "da-nang" as const },
  { title: "Hoi An Old Town", text: "Cao lầu, chicken rice, bánh mì and vegetarian kitchens in lantern streets.", photo: img("hoi-an-food.jpg"), city: "hoi-an" as const },
];

/** The map library and tiles load only when the map is close to the screen (never while phones show the list). */
function MapWhenVisible({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (show || !ref.current) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setShow(true), { rootMargin: "500px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show]);
  return (
    <div ref={ref} className="h-full w-full">
      {show ? children : <div className="h-full w-full rounded-[28px] bg-[#efe6d4]" />}
    </div>
  );
}

function primaryTone(p: FoodPlace) {
  const n = p.halal ? "halal" : (p.needs.find((x) => x !== "michelin") ?? p.needs[0]);
  return { need: n, ...TONE[n] };
}

export default function LocalFoodExperience() {
  const [query, setQuery] = useState("");
  const [need, setNeed] = useState<NeedId | null>(null);
  const [city, setCity] = useState<City | "all">("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [me, setMe] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState("idle");
  const [mobileView, setMobileView] = useState<"list" | "map">("list");
  const [mapFailed, setMapFailed] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [focused, setFocused] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const lastTracked = useRef("");
  const resultsRef = useRef<HTMLElement>(null);
  const { saved, toggle, clear } = useSavedPlaces(VALID_IDS);

  useEffect(() => {
    if (focused || query) return;
    const id = setInterval(() => setWordIndex((i) => (i + 1) % ROTATING.length), 2200);
    return () => clearInterval(id);
  }, [focused, query]);

  const result = useMemo(() => searchPlaces({ query, needs: need ? [need] : [], city }), [query, need, city]);

  const list = useMemo(() => {
    let places = result.places;
    if (savedOnly) places = FOOD_PLACES.filter((p) => saved.includes(p.id) && (city === "all" || p.city === city));
    const withKm = places.map((p) => ({ place: p, km: me && p.geo ? distanceKm(me, p.geo) : null }));
    if (me) withKm.sort((a, b) => (a.km ?? 9999) - (b.km ?? 9999));
    return withKm.map((x, i) => ({ ...x, index: i + 1 }));
  }, [result.places, savedOnly, saved, city, me]);

  const filterKey = `${query}|${need}|${city}|${savedOnly}`;
  const [paging, setPaging] = useState({ key: filterKey, n: PAGE });
  const shown = paging.key === filterKey ? paging.n : PAGE;

  const pins = useMemo(() => list.filter((x) => x.place.geo).map((x) => ({ place: x.place, index: x.index })), [list]);

  useEffect(() => {
    if (!query && !need) return;
    const id = setTimeout(() => {
      const needId = result.unmatched ? "unmatched" : result.matchedNeeds[0] ?? (result.matchedByName ? "name" : "all");
      const key = `${needId}|${city}`;
      if (key === lastTracked.current) return;
      lastTracked.current = key;
      track("food_search", { need: needId, city });
    }, 1200);
    return () => clearTimeout(id);
  }, [query, need, city, result]);

  const goResults = useCallback(() => {
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, []);

  const pickNeed = useCallback(
    (n: NeedId) => {
      setSavedOnly(false);
      setNeed((cur) => (cur === n ? null : n));
      setQuery("");
      goResults();
    },
    [goResults],
  );

  const locate = useCallback(() => {
    if (!navigator.geolocation) return setLocating("unsupported");
    setLocating("loading");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setMe({ lat: p.coords.latitude, lng: p.coords.longitude });
        setLocating("ready");
        goResults();
      },
      () => setLocating("denied"),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }, [goResults]);

  const select = useCallback(
    (id: string) => {
      setSelected(id);
      const i = list.findIndex((x) => x.place.id === id);
      if (i >= shown) setPaging({ key: filterKey, n: i + 1 });
      setMobileView("list");
      requestAnimationFrame(() => document.getElementById(`food-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
    },
    [list, shown, filterKey],
  );

  const onSave = useCallback(
    (id: string) => {
      const added = toggle(id);
      if (added) track("food_save", { place: id });
    },
    [toggle],
  );

  const activeNeed = savedOnly ? null : need ?? result.matchedNeeds[0] ?? null;
  const needLabel = activeNeed ? NEEDS.find((n) => n.id === activeNeed)?.label : null;
  const askText = query.trim()
    ? `Hi GoVietStay, I'm looking for: ${query.trim()}${city !== "all" ? ` in ${CITY_LABEL[city]}` : ""}. Can you recommend a place?`
    : `Hi GoVietStay, can you recommend ${needLabel ? needLabel.toLowerCase() + " " : ""}food${city !== "all" ? ` in ${CITY_LABEL[city]}` : " in Da Nang or Hoi An"}?`;
  const savedPlaces = FOOD_PLACES.filter((p) => saved.includes(p.id));
  const savedText = `Hi GoVietStay, these are the places I saved on your food guide:\n${savedPlaces.map((p) => `• ${p.name} (${CITY_LABEL[p.city]})`).join("\n")}\nCan you help me plan when and how to go?`;
  const halalActive = !savedOnly && result.matchedNeeds.includes("halal");
  const showMap = pins.length > 0 && !mapFailed;

  return (
    <main className={s.page}>
      {/* ---------- top bar ---------- */}
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-4 pt-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 text-sm font-bold text-[#1e2a22]">
          <Image src="/ar-assets/logo.webp" alt="GoVietStay" width={44} height={44} priority className="h-11 w-11 rounded-full border border-[#e8dcc6] bg-white object-cover" />
          <span>
            GoVietStay <span className="font-normal text-[#5c6b61]">· Local Food</span>
          </span>
        </Link>
        <a
          href={askWhatsAppUrl("Hi GoVietStay, I need local food recommendations in Da Nang or Hoi An.")}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[#1e2a22] px-4 py-2 text-sm font-bold"
        >
          Ask a local
        </a>
      </header>

      {/* ---------- hero ---------- */}
      <section className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 pb-6 pt-8 md:px-8 md:pt-14 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#d9412b]">Da Nang & Hoi An Food Finder</p>
          <h1 className={`${s.serif} mt-4 text-[42px] font-bold leading-[1.02] md:text-[72px]`}>
            Eat like a local
            <br />
            <span className="italic text-[#2e7d57]">in Da Nang & Hoi An.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#5c6b61] md:text-lg">
            Halal, vegan, sushi, Korean BBQ, phở or pizza. Tell us what you crave in your own language, and see where to go,
            with directions and a local team to ask.
          </p>

          <form
            role="search"
            className="mt-7"
            onSubmit={(e) => {
              e.preventDefault();
              (document.activeElement as HTMLElement | null)?.blur();
              goResults();
            }}
          >
            <label htmlFor="food-q" className="sr-only">
              What do you feel like eating?
            </label>
            <div className="relative flex items-center rounded-[22px] border-2 border-[#1e2a22] bg-white p-1.5 shadow-[0_6px_0_#1e2a22]">
              <span aria-hidden="true" className="pl-3 text-xl">🔎</span>
              <div className="relative min-w-0 flex-1">
                <input
                  id="food-q"
                  type="text"
                  inputMode="search"
                  enterKeyHint="search"
                  autoComplete="off"
                  value={query}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setNeed(null);
                    setSavedOnly(false);
                  }}
                  className="w-full bg-transparent px-3 py-3.5 text-lg font-bold text-[#1e2a22] outline-none md:text-xl"
                />
                {!query && !focused && (
                  <span className={`${s.rotator} px-3 text-lg text-[#8a958d] md:text-xl`} aria-hidden="true">
                    I want&nbsp;
                    <span key={wordIndex} className={s.rotatorWord}>
                      {ROTATING[wordIndex]}
                    </span>
                  </span>
                )}
                {!query && focused && (
                  <span className={`${s.rotator} px-3 text-lg text-[#a3ab9f] md:text-xl`} aria-hidden="true">
                    halal, vegan, sushi, плов, 清真…
                  </span>
                )}
              </div>
              {query ? (
                <button type="button" onClick={() => setQuery("")} className="rounded-2xl px-3 py-3 text-sm font-bold text-[#5c6b61]" aria-label="Clear search">
                  ✕
                </button>
              ) : null}
              <button type="submit" className="rounded-2xl bg-[#d9412b] px-5 py-3.5 text-base font-black text-white">
                Find
              </button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-[#5c6b61]">Popular:</span>
            {POPULAR.map((id) => {
              const n = NEEDS.find((x) => x.id === id)!;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => pickNeed(id)}
                  aria-pressed={need === id}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-bold ${need === id ? "border-[#1e2a22] bg-[#1e2a22] text-white" : "border-[#d8cab0] bg-white/70 hover:border-[#1e2a22]"}`}
                >
                  {n.emoji} {n.label.split(" & ")[0]}
                </button>
              );
            })}
          </div>

          <a href="#food-allergies" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#fdecea] px-4 py-2 text-sm font-bold text-[#b2321f] hover:bg-[#fbd9d4]">
            🛡️ Food allergy? Get a card in Vietnamese to show the staff →
          </a>

          <dl className="mt-7 grid max-w-lg grid-cols-3 gap-3 border-t border-[#e8dcc6] pt-5 text-sm">
            <div>
              <dt className="text-[#5c6b61]">Places</dt>
              <dd className={`${s.serif} text-2xl font-bold`}>{FOOD_PLACES.length}</dd>
            </div>
            <div>
              <dt className="text-[#5c6b61]">Cuisines</dt>
              <dd className={`${s.serif} text-2xl font-bold`}>{NEEDS.length}</dd>
            </div>
            <div>
              <dt className="text-[#5c6b61]">MICHELIN 2026</dt>
              <dd className={`${s.serif} text-2xl font-bold`}>{NEED_COUNT.michelin}</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto hidden h-[520px] w-full max-w-[520px] lg:block" aria-hidden="true">
          <figure className={`${s.polaroid} absolute left-4 top-6 w-[300px] -rotate-6`}>
            <Image src={img("my-quang.jpg")} alt="" width={600} height={400} priority className="h-[200px] w-full rounded object-cover" />
            <figcaption className={`${s.serif} mt-2 text-center text-lg italic`}>Mì Quảng, 7 am</figcaption>
          </figure>
          <figure className={`${s.polaroid} absolute right-0 top-28 w-[260px] rotate-[5deg]`}>
            <Image src={img("seafood.jpg")} alt="" width={520} height={416} priority className="h-[190px] w-full rounded object-cover" />
            <figcaption className={`${s.serif} mt-2 text-center text-lg italic`}>Seafood at sunset</figcaption>
          </figure>
          <figure className={`${s.polaroid} absolute bottom-0 left-16 w-[280px] rotate-[-1deg]`}>
            <Image src={img("hoi-an-food.jpg")} alt="" width={560} height={373} className="h-[180px] w-full rounded object-cover" />
            <figcaption className={`${s.serif} mt-2 text-center text-lg italic`}>Hoi An by lantern light</figcaption>
          </figure>
          <span className={`${s.stamp} absolute right-8 top-2 rotate-6 text-[#d9412b]`}>Local team · Da Nang</span>
          <Image src="/ar-assets/logo.webp" alt="" width={96} height={96} className="absolute bottom-10 right-6 h-24 w-24 rotate-[8deg] rounded-full border-4 border-white object-cover shadow-xl" />
        </div>
      </section>

      {/* ---------- mobile photo strip ---------- */}
      <div className={`${s.noScrollbar} flex gap-3 overflow-x-auto px-4 pb-2 lg:hidden`} aria-hidden="true">
        {["my-quang.jpg", "banh-xeo.jpg", "seafood.jpg", "hoi-an-food.jpg"].map((f, i) => (
          <Image key={f} src={img(f)} alt="" width={360} height={240} priority={i < 2} className={`h-28 w-40 shrink-0 rounded-2xl object-cover ${i % 2 ? "rotate-2" : "-rotate-2"}`} />
        ))}
      </div>

      {/* ---------- craving wall ---------- */}
      <section className="mx-auto max-w-[1240px] px-4 pt-10 md:px-8" aria-labelledby="cravings-title">
        <div className="flex items-end justify-between gap-4">
          <h2 id="cravings-title" className={`${s.serif} text-3xl font-bold md:text-4xl`}>
            Browse by craving
          </h2>
          <p className="hidden text-sm text-[#5c6b61] md:block">Tap one to see every place on the map</p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {NEEDS.map((n) => {
            const t = TONE[n.id];
            const on = need === n.id;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => pickNeed(n.id)}
                aria-pressed={on}
                className={`${s.tile} relative flex min-h-[112px] flex-col justify-between overflow-hidden rounded-[20px] p-3.5 text-left ${on ? "ring-4 ring-[#1e2a22] ring-offset-2 ring-offset-[#fbf5ea]" : ""}`}
                style={{ background: t.bg, color: t.fg }}
              >
                <span className="text-3xl" aria-hidden="true">
                  {n.emoji}
                </span>
                <span>
                  <span className="block text-[15px] font-black leading-tight">{n.label}</span>
                  <span className="text-xs font-bold opacity-80">{NEED_COUNT[n.id]} places</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ---------- results ---------- */}
      <section id="food-finder" ref={resultsRef} className="mx-auto max-w-[1240px] scroll-mt-2 px-4 pb-6 pt-12 md:px-8" aria-labelledby="results-title">
        <div className="sticky top-0 z-30 -mx-4 border-b border-[#e8dcc6] bg-[#fbf5ea]/95 px-4 py-3 backdrop-blur md:-mx-8 md:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="results-title" className={`${s.serif} mr-auto text-2xl font-bold md:text-3xl`}>
              {savedOnly ? "Your saved places" : needLabel ? needLabel : query ? `“${query}”` : "Where to eat"}
              <span className="ml-2 align-middle text-base font-normal text-[#5c6b61]">{list.length}</span>
            </h2>
            <div className="flex rounded-full border border-[#d8cab0] bg-white p-1" role="group" aria-label="City">
              {(["all", "da-nang", "hoi-an"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={city === c}
                  onClick={() => setCity(c)}
                  className={`rounded-full px-3 py-1.5 text-sm font-bold ${city === c ? "bg-[#1e2a22] text-white" : "text-[#5c6b61]"}`}
                >
                  {c === "all" ? "Both" : CITY_LABEL[c]}
                </button>
              ))}
            </div>
            <button type="button" onClick={locate} className={`rounded-full border px-3 py-2 text-sm font-bold ${me ? "border-[#2e7d57] bg-[#2e7d57] text-white" : "border-[#d8cab0] bg-white"}`}>
              📍 {me ? "Nearest first" : "Near me"}
            </button>
            {saved.length > 0 && (
              <button
                type="button"
                onClick={() => setSavedOnly((v) => !v)}
                aria-pressed={savedOnly}
                className={`rounded-full border px-3 py-2 text-sm font-bold ${savedOnly ? "border-[#d9412b] bg-[#d9412b] text-white" : "border-[#d8cab0] bg-white text-[#d9412b]"}`}
              >
                ♥ {saved.length}
              </button>
            )}
            {(need || query || savedOnly) && (
              <button
                type="button"
                onClick={() => {
                  setNeed(null);
                  setQuery("");
                  setSavedOnly(false);
                }}
                className="rounded-full px-3 py-2 text-sm font-bold text-[#5c6b61] underline underline-offset-4"
              >
                Show all
              </button>
            )}
          </div>
          {locating === "loading" && <p className="mt-2 text-sm text-[#5c6b61]">Finding where you are…</p>}
          {locating === "denied" && <p className="mt-2 text-sm text-[#5c6b61]">Location is off. Send us your hotel name and we will point you to the closest places.</p>}
          {me && <p className="mt-2 text-xs text-[#5c6b61]">Distances are shown for pinned places. Your location stays on your phone.</p>}
        </div>

        {halalActive && (
          <p className="mt-4 rounded-2xl border border-[#2e7d57]/30 bg-[#2e7d57]/10 p-4 text-sm leading-6">
            <b>Halal note:</b> certificates, menus and hours change. Each place shows what its source says: certified, on a halal
            registry, halal options, or reported by visitors. Please confirm with the restaurant, or ask us and we will check for you.
          </p>
        )}

        <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_520px]">
          {/* list */}
          <div className={mobileView === "map" ? "hidden lg:block" : ""}>
            {list.length === 0 ? (
              <div className="rounded-[28px] border-2 border-dashed border-[#d8cab0] bg-white/60 p-7 text-center">
                <p className="text-4xl" aria-hidden="true">🍲</p>
                <h3 className={`${s.serif} mt-2 text-2xl font-bold`}>{savedOnly ? "No saved places here yet" : "We have not listed this yet"}</h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#5c6b61]">
                  Tell us what you want to eat and where you are staying. The GoVietStay team lives in Da Nang and will find a good
                  place for you.
                </p>
                <AskButtons text={askText} need={result.unmatched ? "unmatched" : activeNeed ?? "all"} center />
              </div>
            ) : (
              <>
                <ol className="grid gap-4">
                  {list.slice(0, shown).map(({ place, km, index }) => (
                    <PlaceCard
                      key={place.id}
                      place={place}
                      index={index}
                      km={km}
                      active={selected === place.id}
                      saved={saved.includes(place.id)}
                      onSave={() => onSave(place.id)}
                      onMap={() => {
                        setSelected(place.id);
                        setMobileView("map");
                      }}
                    />
                  ))}
                </ol>
                {shown < list.length && (
                  <button
                    type="button"
                    onClick={() => setPaging({ key: filterKey, n: shown + PAGE })}
                    className="mt-5 w-full rounded-2xl border-2 border-[#1e2a22] bg-white px-5 py-3.5 font-black shadow-[0_4px_0_#1e2a22]"
                  >
                    Show {Math.min(PAGE, list.length - shown)} more places
                  </button>
                )}
              </>
            )}
          </div>

          {/* map */}
          <div className={`${mobileView === "map" ? "block" : "hidden"} lg:block`}>
            <div className="h-[70vh] lg:sticky lg:top-24 lg:h-[calc(100vh-120px)] lg:max-h-[760px]">
              {showMap ? (
                <MapWhenVisible>
                  <FoodMap pins={pins} selectedId={selected} onSelect={select} me={me} onFail={() => setMapFailed(true)} city={city} saved={saved} onSave={onSave} onFocusPlace={setSelected} />
                </MapWhenVisible>
              ) : (
                <div className="grid h-full place-items-center rounded-[28px] border border-[#e8dcc6] bg-[#f3ead8] p-8 text-center">
                  <div>
                    <p className="text-4xl" aria-hidden="true">🗺️</p>
                    <p className={`${s.serif} mt-2 text-xl font-bold`}>{mapFailed ? "The map could not load here" : "Not pinned on our map yet"}</p>
                    <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#5c6b61]">
                      {mapFailed ? "Every place in the list still opens in Google Maps." : "Tap “Open in Maps” on a place for directions. Our team is adding pins place by place."}
                    </p>
                  </div>
                </div>
              )}
            </div>
            <p className="mt-2 text-xs text-[#5c6b61]">
              {pins.length} of {list.length} places pinned. Green pins are GoVietStay picks.
            </p>
          </div>
        </div>

        {list.length > 0 && (
          <div className="mt-6 flex flex-col items-start gap-4 rounded-[28px] bg-[#1e2a22] p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className={`${s.serif} text-2xl font-bold`}>Still not sure?</p>
              <p className="mt-1 text-sm text-white/75">Send us your hotel and what you feel like. We reply with two or three places near you.</p>
            </div>
            <AskButtons text={askText} need={activeNeed ?? "all"} dark />
          </div>
        )}
      </section>

      <FoodPhilosophy />
      <AllergyCard />
      <VietnamRegions
        onFind={(q) => {
          setNeed(null);
          setSavedOnly(false);
          setQuery(q);
          goResults();
        }}
      />

      {/* ---------- one day of eating ---------- */}
      <section className="mx-auto max-w-[1240px] px-4 pt-14 md:px-8" aria-labelledby="journey-title">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-[#d9412b]">Local Food Journey</p>
        <h2 id="journey-title" className={`${s.serif} mt-2 text-3xl font-bold md:text-5xl`}>
          One day of eating like Da Nang
        </h2>
        <div className={`${s.noScrollbar} -mx-4 mt-6 flex snap-x gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0`}>
          {JOURNEY.map((j, i) => (
            <article key={j.time} className="w-[78%] shrink-0 snap-start overflow-hidden rounded-[24px] border border-[#e8dcc6] bg-[#fffdf8] md:w-auto">
              <div className="relative h-40">
                <Image src={j.photo} alt={`${j.time} food in Da Nang`} fill sizes="(min-width: 768px) 25vw, 78vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-black">
                  {String(i + 1).padStart(2, "0")} · {j.icon} {j.time}
                </span>
              </div>
              <div className="p-4">
                <p className="text-sm leading-6 text-[#5c6b61]">{j.text}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {j.places.map((p) => (
                    <li key={p}>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p + " Đà Nẵng")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-full bg-[#f3ead8] px-2.5 py-1 text-xs font-bold hover:bg-[#e8dcc6]"
                      >
                        📍 {p}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- dishes ---------- */}
      <section className="mx-auto max-w-[1240px] px-4 pt-14 md:px-8" aria-labelledby="dishes-title">
        <h2 id="dishes-title" className={`${s.serif} text-3xl font-bold md:text-5xl`}>
          What to eat in Da Nang and Hoi An
        </h2>
        <p className="mt-2 max-w-2xl text-[#5c6b61]">Six dishes our team would order for you on day one.</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DISHES.map((d, i) => (
            <div key={d.name} className="relative rounded-[24px] border border-[#e8dcc6] bg-[#fffdf8] p-5">
              <span className={`${s.serif} absolute right-5 top-3 text-5xl font-bold text-[#e9a23b]/35`} aria-hidden="true">
                {i + 1}
              </span>
              <dt className={`${s.serif} text-2xl font-bold`}>{d.name}</dt>
              <dd className="mt-2 text-sm leading-6 text-[#5c6b61]">{d.text}</dd>
              <dd className="mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setNeed(null);
                    setSavedOnly(false);
                    setQuery(d.q);
                    goResults();
                  }}
                  className="text-sm font-black text-[#d9412b] underline underline-offset-4"
                >
                  Where to eat it →
                </button>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- areas ---------- */}
      <section id="food-guide" className="mx-auto max-w-[1240px] px-4 pt-14 md:px-8" aria-labelledby="areas-title">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-[#d9412b]">Choose By Location</p>
        <h2 id="areas-title" className={`${s.serif} mt-2 text-3xl font-bold md:text-5xl`}>
          Where to eat in Da Nang and Hoi An, area by area.
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((a) => (
            <button
              key={a.title}
              type="button"
              onClick={() => {
                setNeed(null);
                setQuery("");
                setSavedOnly(false);
                setCity(a.city);
                goResults();
              }}
              className="group relative h-64 overflow-hidden rounded-[24px] text-left text-white"
            >
              <Image src={a.photo} alt={`Food near ${a.title}`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-5">
                <span className={`${s.serif} block text-2xl font-bold`}>{a.title}</span>
                <span className="mt-1 block text-sm leading-5 text-white/85">{a.text}</span>
                <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-black text-[#1e2a22]">See places in {CITY_LABEL[a.city]} →</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- food network ---------- */}
      <section id="food-network" className="mx-auto max-w-[1240px] px-4 pt-14 md:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-[#1e2a22] p-7 text-white md:p-12">
          <span className={`${s.stamp} absolute right-6 top-6 hidden rotate-6 text-[#f6d48b] md:inline-flex`}>10% for our guests</span>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#f6d48b]">For restaurant owners</p>
          <h2 className={`${s.serif} mt-3 max-w-2xl text-3xl font-bold leading-tight md:text-5xl`}>Join the GoVietStay Food Network</h2>
          <ul className="mt-5 grid max-w-3xl gap-3 text-sm leading-6 text-white/85 md:grid-cols-3">
            <li className="rounded-2xl bg-white/[0.07] p-4">🌏 Travelers from Russia, Kazakhstan, Italy, Taiwan, Korea, Germany and more use this guide.</li>
            <li className="rounded-2xl bg-white/[0.07] p-4">🗣️ Guests search in their own language, and we send them to you with directions.</li>
            <li className="rounded-2xl bg-white/[0.07] p-4">🎟️ Network restaurants give GoVietStay guests 10% off.</li>
          </ul>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={askWhatsAppUrl(
                "Xin chào GoVietStay, nhà hàng của tôi muốn tham gia GoVietStay Food Network (giảm 10% cho khách GoVietStay). / Hello GoVietStay, my restaurant would like to join the GoVietStay Food Network (10% off for GoVietStay guests).",
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("food_partner", { channel: "whatsapp" })}
              className="rounded-2xl bg-[#f6d48b] px-6 py-3.5 text-center font-black text-[#1e2a22]"
            >
              Apply on WhatsApp
            </a>
            <Link href="/cooperate" onClick={() => track("food_partner", { channel: "form" })} className="rounded-2xl border border-white/30 px-6 py-3.5 text-center font-bold">
              Partner form
            </Link>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-[1240px] px-4 pb-28 pt-10 text-center text-sm text-[#5c6b61] md:px-8 lg:pb-10">
        <Image src="/ar-assets/logo.webp" alt="GoVietStay" width={64} height={64} className="mx-auto mb-3 h-16 w-16 rounded-full border border-[#e8dcc6] object-cover" />
        GoVietStay.com · Da Nang · Hoi An · Hue · Places checked {CHECKED_LABEL}. Sources are named on every place.
      </footer>

      {/* ---------- floating: saved list + mobile map toggle ---------- */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex flex-col items-center gap-2 px-4">
        {saved.length > 0 && (
          <div className="pointer-events-auto flex w-full max-w-md items-center gap-2 rounded-2xl bg-[#d9412b] p-2 pl-4 text-white shadow-xl">
            <span className="mr-auto text-sm font-black">♥ {saved.length} saved</span>
            <a
              href={askWhatsAppUrl(savedText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("food_list", { channel: "whatsapp" })}
              className="rounded-xl bg-white px-3 py-2 text-sm font-black text-[#d9412b]"
            >
              Send list on WhatsApp
            </a>
            <button type="button" onClick={clear} className="rounded-xl px-2 py-2 text-sm font-bold text-white/85" aria-label="Clear saved places">
              ✕
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            setMobileView((v) => (v === "list" ? "map" : "list"));
            goResults();
          }}
          className="pointer-events-auto rounded-full bg-[#1e2a22] px-5 py-3 text-sm font-black text-white shadow-xl lg:hidden"
        >
          {mobileView === "list" ? "🗺️ Map" : "☰ List"}
        </button>
      </div>
    </main>
  );
}

function AskButtons({ text, need, dark, center }: { text: string; need: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`mt-4 flex flex-col gap-2 sm:flex-row ${center ? "justify-center" : ""}`}>
      <a
        href={askWhatsAppUrl(text)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("food_ask", { need, channel: "whatsapp" })}
        className="rounded-2xl bg-[#25d366] px-5 py-3 text-center text-sm font-black text-[#0b2b17]"
      >
        💬 Ask on WhatsApp
      </a>
      <a
        href={TELEGRAM_FOOD}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("food_ask", { need, channel: "telegram" })}
        className={`rounded-2xl px-5 py-3 text-center text-sm font-black ${dark ? "bg-white text-[#1e2a22]" : "bg-[#229ed9] text-white"}`}
      >
        ✈️ Ask on Telegram
      </a>
    </div>
  );
}

function PlaceCard({
  place,
  index,
  km,
  active,
  saved,
  onSave,
  onMap,
}: {
  place: FoodPlace;
  index: number;
  km: number | null;
  active: boolean;
  saved: boolean;
  onSave: () => void;
  onMap: () => void;
}) {
  const tone = primaryTone(place);
  const emoji = NEEDS.find((n) => n.id === tone.need)?.emoji;
  return (
    <li
      id={`food-${place.id}`}
      className={`scroll-mt-40 overflow-hidden rounded-[24px] border bg-[#fffdf8] transition ${active ? "border-[#1e2a22] shadow-[0_6px_0_#1e2a22]" : "border-[#e8dcc6]"}`}
    >
      <div className="flex">
        <div className="flex w-16 shrink-0 flex-col items-center gap-2 py-4 md:w-20" style={{ background: tone.bg, color: tone.fg }}>
          <span className={`${s.serif} text-xl font-bold`}>{index}</span>
          <span className="text-2xl" aria-hidden="true">
            {emoji}
          </span>
        </div>
        <div className="min-w-0 flex-1 p-4 md:p-5">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap gap-2">
                {place.halal && (
                  <span className={`${s.stamp} ${place.halal === "certified" ? "text-[#2e7d57]" : "text-[#a0682a]"}`}>
                    {place.halal === "certified" ? "✓ " : ""}
                    {HALAL_LABEL[place.halal]}
                  </span>
                )}
                {place.michelin && <span className={`${s.stamp} text-[#c8102e]`}>★ {MICHELIN_LABEL[place.michelin]} 2026</span>}
                {place.pick && <span className={`${s.stamp} text-[#d9412b]`}>GoVietStay pick</span>}
                {place.popular && <span className={`${s.stamp} text-[#4a4e8c]`}>Loved by travelers</span>}
              </div>
              <h3 className={`${s.serif} mt-2 text-xl font-bold leading-snug md:text-2xl`}>{place.name}</h3>
              <p className="mt-0.5 text-sm font-bold text-[#2e7d57]">
                {place.cuisine} · {place.area}, {CITY_LABEL[place.city]}
                {km !== null && <span className="text-[#d9412b]"> · {km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`}</span>}
              </p>
            </div>
            <button
              type="button"
              onClick={onSave}
              aria-pressed={saved}
              aria-label={saved ? `Remove ${place.name} from saved` : `Save ${place.name}`}
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border text-xl ${saved ? "border-[#d9412b] bg-[#d9412b] text-white" : "border-[#e8dcc6] text-[#d9412b]"}`}
            >
              {saved ? "♥" : "♡"}
            </button>
          </div>
          <p className="mt-2 text-sm text-[#5c6b61]">📍 {place.address}</p>
          {place.hours && <p className="mt-1 text-sm text-[#5c6b61]">🕒 {place.hours}</p>}
          {place.note && <p className="mt-1 text-sm text-[#5c6b61]">{place.note}</p>}
          {place.addressCheck && <p className="mt-1 text-sm font-bold text-[#a0682a]">Sources give different addresses. Check the pin in Maps before you go.</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={directionsUrl(place)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("food_open", { place: place.id, action: "directions" })}
              className="rounded-xl bg-[#1e2a22] px-4 py-2.5 text-sm font-black text-white"
            >
              {place.geo ? "Directions" : "Open in Maps"}
            </a>
            {place.geo && (
              <>
                <a
                  href={mapsSearchUrl(place)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("food_open", { place: place.id, action: "maps" })}
                  className="rounded-xl border border-[#d8cab0] bg-white px-4 py-2.5 text-sm font-bold"
                >
                  Reviews & photos
                </a>
                <button type="button" onClick={onMap} className="rounded-xl border border-[#d8cab0] bg-white px-4 py-2.5 text-sm font-bold lg:hidden">
                  Show on map
                </button>
              </>
            )}
            <a
              href={askWhatsAppUrl(`Hi GoVietStay, is ${place.name} (${CITY_LABEL[place.city]}) a good choice for us? Is it open today?`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("food_open", { place: place.id, action: "ask" })}
              className="rounded-xl px-3 py-2.5 text-sm font-bold text-[#2e7d57] underline underline-offset-4"
            >
              Ask us
            </a>
          </div>
          <p className="mt-3 text-[11px] text-[#8a958d]">
            Source:{" "}
            <a href={place.source.url} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2">
              {place.source.label}
            </a>{" "}
            · checked {CHECKED_LABEL}
            {place.michelin && (
              <>
                {" · Distinction: "}
                <a href={MICHELIN_SOURCE.url} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2">
                  {MICHELIN_SOURCE.label}
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </li>
  );
}
