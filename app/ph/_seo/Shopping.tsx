"use client";
import { useState } from "react";
import s from "../../in/_seo/IndiaSeoGuidePage.module.css";
import css from "./Shopping.module.css";

const shops = [
  [
    "Da Nang",
    "Lotte Mart",
    "6 Nai Nam, Da Nang",
    "Compare coffee sachets and coconut crackers by cost per serving. Check whether a mixed box has enough of the flavour you want.",
    "https://lottemart.com.vn/he-thong/sieu-thi-lotte-mart-da-nang/",
  ],
  [
    "Da Nang",
    "Han Market",
    "Han Market, Da Nang",
    "Look for a phin, tote or pouch. Check seams and zips, then ask whether the price is for one piece or the set.",
    "https://vietnam.travel/things-to-do/da-nang-eat-play-relax-your-ultimate-coastal-escape/",
  ],
  [
    "Da Nang",
    "Con Market",
    "Con Market, Da Nang",
    "Try a local snack before buying a whole box. Ask for the original labelled pack if you intend to take it home.",
    "https://vietnam.travel/things-to-do/da-nang-eat-play-relax-your-ultimate-coastal-escape/",
  ],
  [
    "Phu Quoc",
    "KingKong Mart",
    "KingKong Mart Tran Hung Dao, Phu Quoc",
    "Compare labelled packs of island pepper by weight. Check import rules before buying spices, or pick a non-food souvenir instead.",
    "https://visitphuquoc.com.vn/en/phu-quoc-kingkong-mart-1109",
  ],
  [
    "Phu Quoc",
    "Phu Quoc Night Market",
    "Phu Quoc Night Market, Duong Dong",
    "Browse small souvenirs after dinner in Duong Dong. If you’re staying in the south, compare the return ride with the cost of shopping near your hotel.",
    "https://vietnam.travel/things-to-do/phu-quoc-island-laid-back-leisure-getaway/",
  ],
];
function Budget() {
  const [values, set] = useState(["10", "150", ""]);
  const [people, cap, rate] = values.map(Number);
  const ok =
    Number.isInteger(people) &&
    people > 0 &&
    people <= 1000 &&
    cap > 0 &&
    cap <= 1e7;
  const fmt = (v: number) =>
    v.toLocaleString("en-PH", { maximumFractionDigits: 2 });
  return (
    <section className={s.part} id="budget">
      <p className="eyebrow">Pasalubong calculator</p>
      <h2 className="title">How much for the whole list?</h2>
      <p>
        Try the sample budget or enter your own. For dong, use the VND you
        receive for ₱1 after fees. We don’t fetch live rates.
      </p>
      <div className={css.fields}>
        {["People", "PHP per person", "VND per ₱1 (optional)"].map(
          (label, i) => (
            <label key={label}>
              {label}
              <input
                type="number"
                min={i === 0 ? 1 : 0}
                step={i === 0 ? 1 : "any"}
                inputMode={i === 0 ? "numeric" : "decimal"}
                value={values[i]}
                onChange={(e) =>
                  set(values.map((v, j) => (i === j ? e.target.value : v)))
                }
              />
            </label>
          ),
        )}
      </div>
      <output className={css.total} aria-live="polite">
        {!ok
          ? "Enter 1–1,000 people and a positive budget up to ₱10 million each."
          : "Gift budget · ₱" +
            fmt(people * cap) +
            (values[2]
              ? rate > 0 && Number.isFinite(rate * people * cap)
                ? " ≈ " + fmt(Math.floor(people * cap * rate)) + " VND"
                : " · Enter a positive exchange rate."
              : "")}
      </output>
      <p>
        At the shelf, divide the pack price by the number of gifts it makes.
        Round up to whole packs before checking the total.
      </p>
    </section>
  );
}
export default function Shopping({ wa }: { wa: string }) {
  return (
    <>
      <section className={s.part} id="shops">
        <p className="eyebrow">Market or supermarket?</p>
        <h2 className="title">Pick a stop near your route</h2>
        <p>
          Check the branch and today’s hours before leaving. A second ride can
          wipe out the savings on a few packs.
        </p>
        {["Da Nang", "Phu Quoc"].map((city) => (
          <div key={city}>
            <h3>{city}</h3>
            {shops
              .filter((a) => a[0] === city)
              .map(([, name, query, tip, source]) => (
                <div className={css.card} key={name}>
                  <strong>{name}</strong>
                  <p>{tip}</p>
                  <a
                    href={
                      "https://www.google.com/maps/search/?api=1&query=" +
                      encodeURIComponent(query)
                    }
                  >
                    Find {name} on Maps ↗
                  </a>{" "}
                  · <a href={source}>View source ↗</a>
                </div>
              ))}
          </div>
        ))}
        <p>
          Already going to <a href="/ph/hoi-an-private-evening">Hoi An</a>? Ask
          to see a lantern folded before buying it. For a tailored gift, allow
          time for a fitting and collection.
        </p>
      </section>
      <Budget />
      <section className={s.part}>
        <p className="eyebrow">Flying home to the Philippines</p>
        <h2 className="title">Check before you pack</h2>
        <div className={css.list}>
          {[
            "Check the baggage allowance on your actual fare, including connecting flights. Weigh the packed bag and compare any add-on fee with your savings.",
            "Keep food labels and receipts. Ask Philippine plant quarantine about fruit, seeds and spices before buying. Skip items you cannot verify.",
            "Read the seasoning packet too. Meat in instant noodles or snacks may need permits or be restricted. Check with the Bureau of Animal Industry.",
            "Check airline and airport restrictions separately for liquids such as fish sauce. Complete the required customs declarations on arrival.",
          ].map((t) => (
            <label key={t}>
              <input type="checkbox" />
              {t}
            </label>
          ))}
        </div>
        <a
          className={s.action}
          href="https://customs.gov.ph/wp-content/uploads/2026/01/ESSENTIAL-GUIDE-FOR-TRAVELERS.pdf"
        >
          Philippine Customs traveler guide (PDF) ↗
        </a>
        <a
          className={s.action}
          href="https://www.bai.gov.ph/Stakeholders/MeatProductsImport"
        >
          Meat import rules ↗
        </a>
        <a className={s.action} href="https://buplant.da.gov.ph/">
          Bureau of Plant Industry ↗
        </a>
      </section>
      <section className={s.part} id="price">
        <p className="eyebrow">Before your flight</p>
        <h2 className="title">One shopping stop on a private ride</h2>
        <p>
          Plan backwards from your airline’s check-in deadline. Allow for
          traffic and checkout queues. Agree on a time to leave the shop and
          confirm who will look after your bags. Keep passports and valuables
          with you.
        </p>
        <p>
          Compare <a href="/ph/da-nang-private-car">Da Nang car options</a> or a{" "}
          <a href="/ph/phu-quoc-private-car">Phu Quoc private car</a>. A direct
          transfer may not include a stop. Request a group quote with waiting
          time and parking before booking.
        </p>
        <a className={s.action} href={wa}>
          Ask for a shopping stop on WhatsApp →
        </a>
        <a className={s.action} href="/ph/last-day-hoi-an-airport">
          Plan a last day in Hoi An →
        </a>
      </section>
    </>
  );
}
