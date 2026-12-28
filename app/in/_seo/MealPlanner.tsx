"use client";
import { useState } from "react";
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
  const lines = requests.flatMap(([label, question]) =>
    Number(counts[label]) > 0
      ? [`${label} (${counts[label]}): ${question}`]
      : [],
  );
  const message = [
    "Hello from /in/danang-indian-food. Please check our meal options before booking.",
    "Date … Tour or restaurant … Total guests … Meal time …",
    "Requests may overlap. Please confirm each separately.",
    ...lines,
    "Please send the menu, alternatives and any extra cost for the group before we pay a deposit.",
  ].join("\n");
  return (
    <section id="meal-request" className={s.section}>
      <h2>What does your group need?</h2>
      <p>
        Enter the number of guests for each request. Count the same guest twice
        if they have two needs. You can review the message and add individual
        details in WhatsApp before sending.
      </p>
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
      {lines.length > 0 ? (
        <a
          className={s.mealLink}
          target="_blank"
          rel="noopener noreferrer"
          href={"https://wa.me/84937762607?text=" + encodeURIComponent(message)}
        >
          Review meal request in WhatsApp →
        </a>
      ) : (
        <p>Enter a guest count to prepare your message.</p>
      )}
    </section>
  );
}
