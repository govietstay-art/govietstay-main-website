"use client";
import { useState } from "react";
import Dining from "./Dining";
import d from "./Dining.module.css";
import s from "./IndiaSeoGuidePage.module.css";

const requests = [
  [
    "Halal-certified kitchen",
    "Can you share the current halal certificate covering this outlet and the meal we would be served?",
  ],
  [
    "Halal meat",
    "Can you confirm the meat supplier and halal documentation, cooking ingredients and shared equipment?",
  ],
  [
    "No pork or lard",
    "Please check for pork, lard and pork stock, including in sauces.",
  ],
  [
    "Pure vegetarian",
    "Is a fully vegetarian kitchen available? Please check for egg, fish sauce and meat stock.",
  ],
  ["Jain", "Please check the Jain menu with us. Ingredients to avoid …"],
  [
    "Vegan",
    "Please check for dairy, ghee, egg, honey, fish sauce and animal stock.",
  ],
  [
    "Food allergy",
    "Which allergens are present and how does the kitchen prevent cross-contact? We will specify the allergy separately.",
  ],
  ["Mild food", "Can you serve a mild portion with chilli on the side?"],
];
export default function MealPlanner() {
  const [counts, setCounts] = useState<Record<string, string>>({});
  const [venue, setVenue] = useState("");
  const [day, setDay] = useState("");
  const [meal, setMeal] = useState("Lunch");
  const [total, setTotal] = useState("");
  const mismatch =
    Boolean(total) &&
    (Number(total) < 1 ||
      Object.values(counts).some((n) => Number(n) > Number(total)));
  const lines = requests.flatMap(([label, question]) =>
    Number(counts[label]) > 0
      ? [`${label} (${counts[label]}): ${question}`]
      : [],
  );
  const message = [
    "Hello from /in/danang-indian-food. Please check our meal options before booking.",
    `Date ${day || "…"} · ${meal} · Total guests ${total || "…"}`,
    "Tour or restaurant: " + (venue || "…"),
    "Please confirm the branch and timing. If a private car is needed, quote waiting time and any extra stop separately.",
    "Requests may overlap. Please confirm each separately.",
    ...lines,
    "Please send the menu, alternatives and any extra cost for the group before we pay a deposit.",
  ].join("\n");
  return (
    <>
      <Dining
        choose={(value) => {
          setVenue(value);
          document.getElementById("meal-request")?.focus();
        }}
      />
      <section
        tabIndex={-1}
        style={{ scrollMarginTop: 20 }}
        id="meal-request"
        className={s.section}
      >
        <h2>What does your group need?</h2>
        <p>
          Enter the number of guests for each request. Include a guest in every
          category that applies to them. You can review the message and add
          individual details in WhatsApp before sending.
        </p>
        <div className={d.context}>
          <label style={{ gridColumn: "1 / -1" }}>
            Tour or restaurant
            <input
              name="venue"
              placeholder="Choose above or enter your plan"
              maxLength={145}
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
            />
          </label>
          <label>
            Meal date
            <input
              type="date"
              value={day}
              onChange={(e) => setDay(e.target.value)}
            />
          </label>
          <label>
            Meal
            <select value={meal} onChange={(e) => setMeal(e.target.value)}>
              {["Breakfast", "Lunch", "Dinner", "Packed meal"].map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
          <label>
            Total guests
            <input
              placeholder="Optional"
              inputMode="numeric"
              maxLength={3}
              value={total}
              onChange={(e) => setTotal(e.target.value.replace(/\D/g, ""))}
            />
          </label>
          <a href="#restaurants">Choose a venue ↑</a>
        </div>
        <div className={s.mealGrid}>
          {requests.map(([label]) => (
            <label key={label}>
              {label}
              <input
                type="text"
                inputMode="numeric"
                placeholder="0"
                maxLength={3}
                value={counts[label] ?? ""}
                onChange={(e) =>
                  setCounts({
                    ...counts,
                    [label]: e.target.value.replace(/\D/g, ""),
                  })
                }
              />
            </label>
          ))}
        </div>
        {mismatch ? (
          <p role="alert">
            Enter at least one guest. No single request can exceed the group
            size.
          </p>
        ) : lines.length > 0 || venue.trim() ? (
          <a
            className={s.mealLink}
            target="_blank"
            rel="noopener noreferrer"
            href={
              "https://wa.me/84937762607?text=" + encodeURIComponent(message)
            }
          >
            Review meal request in WhatsApp →
          </a>
        ) : (
          <p>Enter a guest count to prepare your message.</p>
        )}
      </section>
    </>
  );
}
