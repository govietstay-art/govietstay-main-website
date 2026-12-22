"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CITY_LABEL,
  HALAL_LABEL,
  NEEDS,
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
  loading: () => <div className="h-full min-h-[300px] w-full rounded-3xl border border-white/10 bg-[#0b1f17]" />,
});

const PAGE = 12;
const TELEGRAM_FOOD = `${TELEGRAM_BOT}?start=web_local_food`;

type Tracker = { event: (name: string, extra: { metadata: Record<string, string> }) => void };

/** Anonymous demand signal: only fixed ids (need, city, place), never the text a guest typed. */
function track(event: string, md: Record<string, string>) {
  try {
    if (navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true) return;
    if (localStorage.getItem("gvs_analytics_optout") === "1") return;
    const t = (window as unknown as { GoVietStayTracking?: Tracker }).GoVietStayTracking;
    t?.event("other", { metadata: { event, event_version: "b1", ...md } });
  } catch {
    /* tracking must never break the page */
  }
}

function sourceDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export default function FoodFinder({ me, onLocate, locating }: { me: { lat: number; lng: number } | null; onLocate: () => void; locating: string }) {
  const [query, setQuery] = useState("");
  const [need, setNeed] = useState<NeedId | null>(null);
  const [city, setCity] = useState<City | "all">("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [mapFailed, setMapFailed] = useState(false);
  const filterKey = `${query}|${need}|${city}`;
  const [paging, setPaging] = useState({ key: filterKey, n: PAGE });
  const shown = paging.key === filterKey ? paging.n : PAGE;
  const setShown = useCallback((f: (n: number) => number) => setPaging({ key: filterKey, n: f(shown) }), [filterKey, shown]);
  const lastTracked = useRef("");
  const listRef = useRef<HTMLOListElement>(null);

  const result = useMemo(() => searchPlaces({ query, needs: need ? [need] : [], city }), [query, need, city]);

  const places = useMemo(() => {
    if (!me) return result.places.map((p) => ({ place: p, km: null as number | null }));
    return result.places
      .map((p) => ({ place: p, km: p.geo ? distanceKm(me, p.geo) : null }))
      .sort((a, b) => (a.km ?? 9999) - (b.km ?? 9999));
  }, [result.places, me]);

  const numbered = useMemo(() => places.map((x, i) => ({ ...x, index: i + 1 })), [places]);
  const pins = useMemo(() => numbered.filter((x) => x.place.geo).map((x) => ({ place: x.place, index: x.index })), [numbered]);
  const onMap = pins.length;

  // Demand signal after the guest stops typing (or picks a chip / city).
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

  const select = useCallback((id: string) => {
    setSelected(id);
    const i = numbered.findIndex((x) => x.place.id === id);
    if (i >= shown) setShown(() => i + 1);
    requestAnimationFrame(() => document.getElementById(`food-${id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }, [numbered, shown, setShown]);

  const activeNeed = need ?? result.matchedNeeds[0] ?? null;
  const needLabel = activeNeed ? NEEDS.find((n) => n.id === activeNeed)?.label : null;
  const askText = query.trim()
    ? `Hi GoVietStay, I'm looking for: ${query.trim()}${city !== "all" ? ` in ${CITY_LABEL[city]}` : ""}. Can you recommend a place?`
    : `Hi GoVietStay, can you recommend ${needLabel ? needLabel.toLowerCase() + " " : ""}food${city !== "all" ? ` in ${CITY_LABEL[city]}` : " in Da Nang or Hoi An"}?`;
  const halalActive = result.matchedNeeds.includes("halal");

  return (
    <section id="food-finder" className="mt-7 scroll-mt-4" aria-labelledby="food-finder-title">
      <p className="text-xs font-black uppercase tracking-[0.3em] text-emerald-300">Food Finder</p>
      <h2 id="food-finder-title" className="mt-2 text-3xl font-black leading-tight md:text-5xl">
        What do you feel like eating?
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75 md:text-base">
        Halal, vegan, sushi, Korean BBQ, dim sum, curry, pizza, burgers or a real bowl of Mì Quảng. Type it in your own
        language and see where to go in Da Nang and Hoi An.
      </p>

      <form
        role="search"
        className="mt-5"
        onSubmit={(e) => {
          e.preventDefault();
          (document.activeElement as HTMLElement | null)?.blur();
          listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      >
        <label htmlFor="food-q" className="sr-only">Search food</label>
        <div className="flex gap-2">
          <input
            id="food-q"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: halal, vegan, sushi, pizza, плов, 清真…"
            className="min-w-0 flex-1 rounded-full border border-white/20 bg-white px-5 py-4 text-base font-bold text-black placeholder:font-normal placeholder:text-black/45 focus:outline-none focus:ring-4 focus:ring-emerald-400/50"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="rounded-full border border-white/20 px-4 text-sm font-bold" aria-label="Clear search">
              ✕
            </button>
          )}
        </div>
      </form>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label="Popular searches">
        {NEEDS.map((n) => {
          const on = need === n.id;
          return (
            <button
              key={n.id}
              type="button"
              aria-pressed={on}
              onClick={() => setNeed(on ? null : n.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${on ? "border-emerald-300 bg-emerald-400 text-black" : "border-white/15 bg-white/[0.07] text-white hover:bg-white/15"}`}
            >
              <span aria-hidden="true">{n.emoji}</span> {n.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="flex rounded-full border border-white/15 bg-white/[0.06] p-1" role="group" aria-label="City">
          {(["all", "da-nang", "hoi-an"] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={city === c}
              onClick={() => setCity(c)}
              className={`rounded-full px-4 py-2 text-sm font-bold ${city === c ? "bg-white text-black" : "text-white/80"}`}
            >
              {c === "all" ? "Both cities" : CITY_LABEL[c]}
            </button>
          ))}
        </div>
        <button type="button" onClick={onLocate} className="rounded-full border border-emerald-300/40 bg-emerald-400/15 px-4 py-2 text-sm font-bold text-emerald-100">
          📍 {me ? "Sorted by distance" : "Near me"}
        </button>
        {locating === "loading" && <span className="text-sm text-white/60">Finding your location…</span>}
        {locating === "denied" && <span className="text-sm text-white/60">Location is off. Send us your hotel name and we will help.</span>}
      </div>

      <p className="mt-4 text-sm text-white/65" aria-live="polite">
        {places.length} {places.length === 1 ? "place" : "places"}
        {needLabel ? ` for ${needLabel.toLowerCase()}` : ""}
        {city !== "all" ? ` in ${CITY_LABEL[city]}` : ""}
        {onMap ? ` · ${onMap} pinned on the map` : ""}
      </p>

      {halalActive && (
        <p className="mt-3 rounded-2xl border border-amber-300/30 bg-amber-300/10 p-4 text-sm leading-6 text-amber-50">
          Halal certificates, menus and opening hours change. Each place shows what its source says. Please confirm with the
          restaurant before you go, or ask us and we will check for you.
        </p>
      )}

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
        {onMap > 0 && !mapFailed ? (
          <div className="order-1 h-[280px] md:h-[360px] lg:sticky lg:top-4 lg:order-2 lg:h-[620px]">
            <FoodMap pins={pins} selectedId={selected} onSelect={select} me={me} onFail={() => setMapFailed(true)} />
          </div>
        ) : (
          <p className="order-1 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-white/70 lg:order-2 lg:self-start">
            {mapFailed
              ? "The map could not load on this connection. Every place still opens in Google Maps."
              : "These places are not pinned on our map yet. Tap “Open in Maps” on any place for directions."}
          </p>
        )}

        <div className="order-2 lg:order-1">
          {places.length === 0 ? (
            <div className="rounded-3xl border border-emerald-300/25 bg-emerald-950/40 p-6">
              <h3 className="text-xl font-black">We have not listed this yet.</h3>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Tell us what you want to eat and where you are staying. The GoVietStay team lives in Da Nang and will find a
                good place for you.
              </p>
              <AskButtons text={askText} need={result.unmatched ? "unmatched" : activeNeed ?? "all"} />
            </div>
          ) : (
            <>
              <ol ref={listRef} className="grid scroll-mt-4 gap-3">
                {numbered.slice(0, shown).map(({ place, km, index }) => (
                  <PlaceCard key={place.id} place={place} index={index} km={km} active={selected === place.id} onFocusMap={() => select(place.id)} />
                ))}
              </ol>
              {shown < numbered.length && (
                <button type="button" onClick={() => setShown((s) => s + PAGE)} className="mt-4 w-full rounded-full border border-white/20 px-5 py-3 font-bold">
                  Show {Math.min(PAGE, numbered.length - shown)} more
                </button>
              )}
              <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.05] p-5">
                <p className="font-black">Still not sure?</p>
                <p className="mt-1 text-sm text-white/70">Send us your hotel and what you feel like. We reply with two or three places near you.</p>
                <AskButtons text={askText} need={activeNeed ?? "all"} />
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function AskButtons({ text, need }: { text: string; need: string }) {
  return (
    <div className="mt-4 flex flex-col gap-2 sm:flex-row">
      <a
        href={askWhatsAppUrl(text)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("food_ask", { need, channel: "whatsapp" })}
        className="rounded-full bg-emerald-400 px-5 py-3 text-center text-sm font-black text-black"
      >
        💬 Ask on WhatsApp
      </a>
      <a
        href={TELEGRAM_FOOD}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("food_ask", { need, channel: "telegram" })}
        className="rounded-full border border-sky-300/40 bg-sky-400/10 px-5 py-3 text-center text-sm font-bold text-sky-100"
      >
        ✈️ Ask on Telegram
      </a>
    </div>
  );
}

function PlaceCard({ place, index, km, active, onFocusMap }: { place: FoodPlace; index: number; km: number | null; active: boolean; onFocusMap: () => void }) {
  return (
    <li
      id={`food-${place.id}`}
      className={`scroll-mt-24 rounded-3xl border p-4 md:p-5 ${active ? "border-amber-300/70 bg-amber-200/[0.08]" : "border-white/10 bg-[#06130e]"}`}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onFocusMap}
          disabled={!place.geo}
          aria-label={place.geo ? `Show ${place.name} on the map` : `${place.name} is not pinned on the map yet`}
          className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-black ${place.geo ? (place.pick ? "bg-emerald-400 text-black" : "bg-white text-black") : "border border-white/25 text-white/60"}`}
        >
          {index}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap gap-1.5">
            {place.pick && <Badge tone="emerald">GoVietStay pick</Badge>}
            {place.popular && <Badge tone="sky">Loved by travelers</Badge>}
            {place.halal && <Badge tone={place.halal === "certified" ? "emerald" : "amber"}>{HALAL_LABEL[place.halal]}</Badge>}
          </div>
          <h3 className="mt-1.5 text-lg font-black leading-snug">{place.name}</h3>
          <p className="text-sm font-bold text-emerald-200">
            {place.cuisine} · {place.area}, {CITY_LABEL[place.city]}
            {km !== null && <span className="text-white/70"> · {km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`}</span>}
          </p>
          <p className="mt-1 text-sm text-white/65">📍 {place.address}</p>
          {place.note && <p className="mt-1 text-sm text-white/65">{place.note}</p>}
          {place.addressCheck && <p className="mt-1 text-sm text-amber-200/90">Sources give different addresses. Check the pin in Maps before you go.</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={directionsUrl(place)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("food_open", { place: place.id, action: "directions" })}
              className="rounded-full bg-white px-4 py-2 text-sm font-black text-black"
            >
              {place.geo ? "Directions" : "Open in Maps"}
            </a>
            {place.geo && (
              <a
                href={mapsSearchUrl(place)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("food_open", { place: place.id, action: "maps" })}
                className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold"
              >
                Reviews & photos
              </a>
            )}
            <a
              href={askWhatsAppUrl(`Hi GoVietStay, is ${place.name} (${CITY_LABEL[place.city]}) a good choice for us? Is it open today?`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("food_open", { place: place.id, action: "ask" })}
              className="rounded-full border border-emerald-300/30 px-4 py-2 text-sm font-bold text-emerald-100"
            >
              Ask us
            </a>
          </div>
          <p className="mt-3 text-xs text-white/45">
            Source:{" "}
            <a href={place.source.url} target="_blank" rel="noopener noreferrer nofollow" className="underline decoration-white/30 underline-offset-2">
              {place.source.label}
            </a>{" "}
            · checked {sourceDate(place.source.checked)}
          </p>
        </div>
      </div>
    </li>
  );
}

function Badge({ tone, children }: { tone: "emerald" | "sky" | "amber"; children: React.ReactNode }) {
  const c =
    tone === "emerald"
      ? "border-emerald-300/40 bg-emerald-400/15 text-emerald-100"
      : tone === "sky"
        ? "border-sky-300/40 bg-sky-400/10 text-sky-100"
        : "border-amber-300/40 bg-amber-300/10 text-amber-100";
  return <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide ${c}`}>{children}</span>;
}
