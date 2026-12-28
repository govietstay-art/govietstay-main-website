"use client";
import { useState } from "react";
import { places } from "./venues";
import d from "./Dining.module.css";
const cities = [...new Set(places.map((p) => p.city)), "Ho Tram"];
const routes = [
  [
    "pc-2",
    "Ba Na Hills",
    "Check the buffet outlet and the cost of replacing an included meal.",
    "/in/ba-na-hills-golden-bridge",
  ],
  [
    "x-cham",
    "Cham Island",
    "Confirm a separate lunch before the boat leaves. Ask if packed food is permitted.",
    "/in/cham-island-tour",
  ],
  [
    "pc-4",
    "Hoi An cooking class",
    "Check the stock, dipping sauce and shared pans before choosing the class.",
    "/in/hoi-an-basket-boat",
  ],
  [
    "r-pq",
    "Phu Quoc boat trips",
    "Ask about the onboard kitchen, then allow time for dinner after the pier transfer.",
    "/in#phu-quoc",
  ],
];
const phrases = [
  [
    "May I see this branch’s current halal certificate?",
    "Cho tôi xem chứng nhận Halal còn hiệu lực của chi nhánh này được không?",
  ],
  [
    "Does this contain pork, lard or pork stock?",
    "Món này có thịt heo, mỡ heo hoặc nước hầm xương heo không?",
  ],
  [
    "Does this contain fish sauce, shrimp paste or meat stock?",
    "Món này có nước mắm, mắm tôm hoặc nước dùng từ thịt không?",
  ],
  [
    "Can you leave out onion, garlic and root vegetables?",
    "Có thể làm món này không dùng hành, tỏi và các loại rau củ mọc dưới đất không?",
  ],
  [
    "Is the frying oil shared with other dishes?",
    "Dầu chiên có dùng chung với các món khác không?",
  ],
  ["Please serve the chilli separately.", "Vui lòng để ớt riêng."],
];
export default function Dining({
  choose,
}: {
  choose: (value: string) => void;
}) {
  const [city, setCity] = useState(""),
    [need, setNeed] = useState("");
  const matches = places.filter(
    (p) => (!city || city === p.city) && p.style.toLowerCase().includes(need),
  );
  return (
    <section id="restaurants" className={d.directory}>
      <small>LOCAL DINING GUIDE · 28 DEC 2026</small>
      <h2>Where could we eat?</h2>
      <p>
        Browse the linked restaurant, food court and directory listings. A halal
        menu or meat supplier does not establish that an entire kitchen is
        certified. Confirm the exact outlet, current certificate, opening hours
        and group price before you go.
      </p>
      {!city && (
        <p>
          <strong>Staying in Ho Tram?</strong> Ask your resort kitchen for a
          written menu and a backup meal before leaving the city.
        </p>
      )}
      <div className={d.filters}>
        <label>
          Destination
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">All destinations</option>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          What to check
          <select value={need} onChange={(e) => setNeed(e.target.value)}>
            <option value="">All options</option>
            <option value="halal">Halal enquiries</option>
            <option value="veg">Vegetarian or vegan</option>
            <option value="vegan">Vegan</option>
            <option value="jain">Jain</option>
          </select>
        </label>
      </div>
      <p role="status">
        {matches.length
          ? matches.length +
            (matches.length === 1 ? " place" : " places") +
            " to check"
          : city === "Ho Tram"
            ? "For Ho Tram, start with your resort kitchen. Ask for a written menu and a backup meal before leaving the city."
            : "We have no matching listing here yet. Ask for a kitchen check before choosing the route."}
      </p>
      {!matches.length && (
        <button
          className={d.choose}
          type="button"
          onClick={() => choose([city, need || "meal options"].join(" · "))}
        >
          Ask about this stop →
        </button>
      )}
      <div className={d.cards}>
        {matches.map((p) => (
          <div key={p.name} className={d.card}>
            <small>
              {p.city} · {p.style}
            </small>
            <h3>{p.name}</h3>
            <div>{p.address}</div>
            <p>{p.note}</p>
            <div className={d.links}>
              <a href={p.source} target="_blank" rel="noopener noreferrer">
                View listing ↗
              </a>
              <a
                href={
                  "https://www.google.com/maps/search/?api=1&query=" +
                  encodeURIComponent(
                    [p.name, p.address, p.city, "Vietnam"].join(", "),
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Map ↗
              </a>
            </div>
            <button
              type="button"
              onClick={() => choose([p.name, p.address, p.city].join(", "))}
            >
              Check this venue →
            </button>
          </div>
        ))}
      </div>
      <details className={d.note} id="phrases">
        <summary>Show the kitchen · 6 questions in Vietnamese</summary>
        {phrases.map(([en, vi]) => (
          <div key={en}>
            <p>{en}</p>
            <p lang="vi">{vi}</p>
          </div>
        ))}
        <p>
          For allergies, name the allergen and check cross-contact with the
          kitchen directly. If preparation is uncertain, choose another meal.
        </p>
      </details>
      <h2>Fit lunch into your tour</h2>
      <div className={d.routes}>
        {routes.map(([img, name, tip, url]) => (
          <a href={url} key={name}>
            <img alt="" src={"/b/img/" + img + ".webp"} loading="lazy" />
            <span>
              <b>{name} →</b>
              {tip}
            </span>
          </a>
        ))}
      </div>
      <a href="/in#cars">Compare private cars for a meal stop →</a>
    </section>
  );
}
