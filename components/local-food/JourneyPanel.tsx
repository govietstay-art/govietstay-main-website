"use client";
import { Pause, Play, RotateCcw, SkipBack, SkipForward, X } from "lucide-react";
import { CITY_LABEL, MICHELIN_LABEL, directionsUrl, type FoodPlace } from "../../lib/localFood/finder";
import type { JourneyState, Trail } from "./foodJourney";
import { track } from "./track";
import s from "./FoodJourney.module.css";
import page from "./LocalFood.module.css";

const km = (m: number) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`);

function wholeTrailUrl(stops: FoodPlace[]) {
  const at = (p: FoodPlace) => `${p.geo!.lat},${p.geo!.lng}`;
  const q = new URLSearchParams({ api: "1", origin: at(stops[0]), destination: at(stops[stops.length - 1]), travelmode: "walking", waypoints: stops.slice(1, -1).map(at).join("|") });
  return `https://www.google.com/maps/dir/?${q}`;
}

export default function JourneyPanel({
  trail,
  stops,
  state,
  saved,
  barRef,
  onPlay,
  onPause,
  onPrev,
  onNext,
  onGo,
  onSave,
  onClose,
}: {
  trail: Trail;
  stops: FoodPlace[];
  state: JourneyState;
  saved: string[];
  barRef: (i: number, el: HTMLSpanElement | null) => void;
  onPlay: () => void;
  onPause: () => void;
  onPrev: () => void;
  onNext: () => void;
  onGo: (i: number) => void;
  onSave: (id: string) => void;
  onClose: () => void;
}) {
  const walking = state.phase === "walk";
  const place = stops[walking ? state.stop + 1 : state.stop];
  const leg = trail.legs[state.stop];
  const total = trail.legs.reduce((a, l) => a + l.m, 0);
  const isSaved = saved.includes(place.id);
  const round = "grid h-11 w-11 shrink-0 place-items-center rounded-full text-base font-black disabled:opacity-35";
  return (
    <section aria-label={`${CITY_LABEL[place.city]} food trail`} className={`${s.panel} rounded-[22px] border border-[#e8dcc6] bg-[#fffdf8]/95 p-3.5 text-[#1e2a22] shadow-[0_18px_40px_-18px_rgba(30,42,34,.6)] backdrop-blur`}>
      <div className="flex items-start gap-3">
        <div key={`${state.phase === "walk"}-${place.id}`} className={`${s.swap} min-w-0 flex-1`} aria-live="polite">
          <p className="truncate text-[11px] font-black uppercase tracking-[0.05em] text-[#d9412b]">
            {state.phase === "intro" ? `${CITY_LABEL[place.city]} food trail · ${km(total)}` : walking ? `On the way to stop ${state.stop + 2} · ${km(leg.m)}` : `Stop ${state.stop + 1} of ${stops.length}${place.michelin ? ` · ★ ${MICHELIN_LABEL[place.michelin]}` : ""}`}
          </p>
          <h3 className={`${page.serif} truncate text-lg font-bold leading-snug`}>{place.name}</h3>
          <p className="truncate text-[13px] font-bold text-[#2e7d57]">{place.cuisine}</p>
          <p className="truncate text-[13px] text-[#5c6b61]">
            {walking && leg.via.length ? `🚶 via ${leg.via.join(", ")}` : `📍 ${place.address}`}
            {!walking && place.hours ? ` · 🕒 ${place.hours}` : ""}
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close the food trail" className="-mr-1 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg text-[#5c6b61]">
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-2.5 flex items-center" role="group" aria-label="Stops">
        {stops.map((p, i) => {
          const here = !walking && i === state.stop;
          const past = i < state.stop || (walking && i === state.stop);
          return (
            <span key={p.id} className={`flex items-center ${i ? "flex-1" : ""}`}>
              {i > 0 && (
                <span className="h-1 min-w-2 flex-1 overflow-hidden bg-[#e8dcc6]">
                  <span ref={(el) => barRef(i - 1, el)} className="block h-full origin-left bg-[#d9412b]" style={{ transform: "scaleX(0)" }} />
                </span>
              )}
              <button
                type="button"
                onClick={() => onGo(i)}
                aria-label={`Go to stop ${i + 1}: ${p.name}`}
                aria-current={here ? "step" : undefined}
                className="grid h-11 w-9 place-items-center"
              >
                <span className={`grid h-7 w-7 place-items-center rounded-full border-2 text-xs font-black ${here ? "border-[#d9412b] bg-[#d9412b] text-white" : past ? "border-[#2e7d57] bg-[#2e7d57] text-white" : "border-[#d8cab0] bg-white"}`}>{i + 1}</span>
              </button>
            </span>
          );
        })}
      </div>

      <div className="mt-1.5 flex items-center gap-1.5">
        <button type="button" onClick={onPrev} disabled={!walking && state.stop === 0} aria-label="Previous stop" className={`${round} border max-[359px]:hidden border-[#d8cab0] bg-white`}>
          <SkipBack size={17} fill="currentColor" aria-hidden="true" />
        </button>
        <button type="button" onClick={state.playing ? onPause : onPlay} aria-label={state.playing ? "Pause" : state.phase === "done" ? "Play again" : "Play"} className={`${round} bg-[#d9412b] text-white`}>
          {state.playing ? <Pause size={18} fill="currentColor" aria-hidden="true" /> : state.phase === "done" ? <RotateCcw size={18} aria-hidden="true" /> : <Play size={18} fill="currentColor" aria-hidden="true" />}
        </button>
        <button type="button" onClick={onNext} disabled={state.phase === "done"} aria-label="Next stop" className={`${round} border border-[#d8cab0] bg-white`}>
          <SkipForward size={17} fill="currentColor" aria-hidden="true" />
        </button>
        <a
          href={directionsUrl(place)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("food_open", { place: place.id, action: "directions" })}
          className="ml-auto grid h-11 min-w-0 place-items-center rounded-xl bg-[#1e2a22] px-4 text-sm max-[359px]:px-2 max-[359px]:text-[13px] font-black text-white"
        >
          Directions
        </a>
        <button
          type="button"
          onClick={() => onSave(place.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${place.name} from saved` : `Save ${place.name}`}
          className={`${round} border text-xl ${isSaved ? "border-[#d9412b] bg-[#d9412b] text-white" : "border-[#e8dcc6] text-[#d9412b]"}`}
        >
          {isSaved ? "♥" : "♡"}
        </button>
      </div>
      <p className="mt-2 text-[11px] leading-4 text-[#5c6b61]">
        ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          OpenStreetMap contributors
        </a>
        {" · "}Check opening hours first {" · "}
        <a href={wholeTrailUrl(stops)} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2">
          Whole trail in Google Maps
        </a>
      </p>
    </section>
  );
}
