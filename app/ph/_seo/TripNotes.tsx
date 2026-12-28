import s from "../../in/_seo/IndiaSeoGuidePage.module.css";

const notes: Record<string, [string, string, string, string]> = {
  "vietnam-visa-free-for-filipinos": [
    "What should I prepare for departure from the Philippines?",
    "Keep your passport, onward or return booking, accommodation details and a realistic itinerary together, including an offline copy. Philippine departure checks and Vietnamese entry are separate decisions. No checklist guarantees clearance. Check the requirements for each traveler, especially minors.",
    "manila-to-danang",
    "Plan arrival day",
  ],
  "manila-to-danang": [
    "Is a late Manila flight worth it?",
    "Compare the fare including bags, a possible extra hotel night and late pickup. Check the destination airport and local arrival date before booking a driver. If departing from Clark or Cebu, check the actual connections and airport changes with your airline.",
    "da-nang-airport-transfer",
    "Arrange an airport pickup",
  ],
  "da-nang-free-travel": [
    "Which parts of a DIY trip should we reserve?",
    "Block out flight days first. Put a weather-sensitive outing early in the trip, keep a free half-day and reserve the car only after everyone agrees on the stops.",
    "da-nang-4d3n-itinerary",
    "Build a 4D3N plan",
  ],
  "da-nang-4d3n-itinerary": [
    "Can we fit this into a Philippine long weekend?",
    "For Holy Week or another holiday, check your actual leave dates and return flights first. Try arrival and the riverfront on day one, Ba Na Hills on day two, a slow morning and Hoi An on day three, then pasalubong shopping before checkout if time allows.",
    "last-day-hoi-an-airport",
    "Plan the final day",
  ],
  "da-nang-first-trip": [
    "What should I save on my phone?",
    "Keep your hotel address in Vietnamese, the pickup instructions and your airline booking offline. Save copies of your travel registration and check the rules for your passport before flying.",
    "vietnam-visa-free-for-filipinos",
    "Check eTravel and travel tax",
  ],
  "ba-na-hills-private-flex": [
    "Private ride or full private tour?",
    "Ask for the vehicle, admission, cable car access, lunch and guide as separate lines. If some friends already have tickets, tell us how many still need them.",
    "da-nang-private-car",
    "Compare car arrangements",
  ],
  "hoi-an-coconut-lantern": [
    "How do we avoid paying twice for boats?",
    "The daytime basket boat in Cam Thanh and an evening lantern boat in town are separate experiences. Check both against your inclusions and agree on a meeting point after dinner.",
    "hoi-an-private-evening",
    "Plan an evening pickup",
  ],
  "hoi-an-private-evening": [
    "Where should our driver meet us?",
    "Agree on a vehicle-accessible meeting point outside the walking streets and save a map pin. Confirm the last pickup and waiting fee before sitting down for dinner.",
    "da-nang-private-car",
    "Check a return ride",
  ],
  "cham-island-tour": [
    "What if the sea trip changes?",
    "Keep a land day in reserve. Ask when the operator makes the sailing decision and whether the boat, lunch and transfers can all be moved together.",
    "my-son-sanctuary",
    "Consider a land excursion",
  ],
  "hue-day-trip": [
    "Is the Hai Van Pass included?",
    "Confirm the scenic pass or tunnel with your driver. For a train journey, check station transfers, seats and the return leg before comparing the total with a private car.",
    "da-nang-private-car",
    "Check road options",
  ],
  "my-son-sanctuary": [
    "How much walking should we expect?",
    "Ask where the shuttle ends and the walking route begins. Arrange shade breaks and confirm whether the quote includes admission and a guide.",
    "da-nang-family-travel",
    "Plan rest stops",
  ],
  "da-nang-airport-transfer": [
    "What size car do we need?",
    "Count bulky bags, strollers and mobility aids as well as passengers. Confirm the terminal, meeting point and delay policy. A central Da Nang transfer is different from a drive to Hoi An.",
    "last-day-hoi-an-airport",
    "Plan the return to the airport",
  ],
  "da-nang-private-car": [
    "One van or several Grab rides?",
    "Compare the combined app fares for everyone, including the return, against a written vehicle quote with waiting time, parking and extra stops. Check luggage space before dividing the cost.",
    "da-nang-barkada-trip",
    "Split your group budget",
  ],
  "da-nang-private-tour": [
    "Where do we need a guide?",
    "For a beach stop and dinner, a driver may be enough. For a heritage visit, check the guide language and whether the guide stays for the whole route.",
    "hue-day-trip",
    "Compare a heritage day",
  ],
  "da-nang-family-travel": [
    "Traveling with lolo, lola and kids?",
    "Ask each person about stairs and walking distance. Choose one main outing, a seated lunch and a rest window. Confirm room access and child seats directly with the provider.",
    "da-nang-airport-transfer",
    "Plan space for bags and strollers",
  ],
  "da-nang-couple-trip": [
    "How can we keep an evening flexible?",
    "Book the return ride first, then allow time for a coffee stop and dinner. If planning a couples massage, check the actual treatment time before adding another activity.",
    "da-nang-massage-guide",
    "Check spa details",
  ],
  "da-nang-barkada-trip": [
    "How much pocket money do we need for four days?",
    "List what is already paid. Split shared rides and rooms among those using them, then add each person’s own food, admission, data, pasalubong and emergency allowance. Convert the VND subtotal using your payment provider’s current PHP rate and fees.",
    "da-nang-4d3n-itinerary",
    "Match expenses to each day",
  ],
  "last-day-hoi-an-airport": [
    "Where do the bags go after checkout?",
    "Ask the hotel about storage and collection hours, or confirm a suitable private vehicle and baggage arrangements in writing. Work backwards from airline check-in and leave a traffic buffer.",
    "da-nang-airport-transfer",
    "Check the airport leg",
  ],
  "da-nang-food-guide": [
    "What can I ask before ordering?",
    "For pho, ask about the broth. For banh mi, check the filling, pâté and sauces. If halal certification matters, ask for current proof for that branch. For allergies, check shared equipment separately. Check airline and customs rules before packing food as pasalubong.",
    "da-nang-free-travel",
    "Fit a market visit into your trip",
  ],
  "da-nang-massage-guide": [
    "Does the displayed time include the foot soak?",
    "Ask for hands-on treatment minutes, room type and a total including any service fee before you start. Leave a gap before your next pickup.",
    "da-nang-couple-trip",
    "Plan a relaxed evening",
  ],
  "phu-quoc-free-travel": [
    "Which side of the island should we stay on?",
    "Mark your resort, ferry or boat departure point and evening plans on one map. Keep northern attractions and the southern islands on separate days when possible.",
    "phu-quoc-private-car",
    "Compare island transfers",
  ],
  "phu-quoc-3-islands": [
    "Which boat fits our group?",
    "Compare boat size, time on the water, snorkeling equipment and lunch. Ask about an alternative for non-swimmers before confirming.",
    "phu-quoc-4-islands-hon-thom",
    "Compare the cable car route",
  ],
  "phu-quoc-4-islands-hon-thom": [
    "Is the fourth stop worth it?",
    "Ask how much swimming time remains after the cable car connection. Compare return time and the extra cost for each child, using height and age.",
    "phu-quoc-3-islands",
    "Compare a shorter boat day",
  ],
  "phu-quoc-airport-transfer": [
    "Is the resort shuttle enough?",
    "Confirm whether it runs for your flight, which terminal it serves and how long you may wait. Compare the cost of one private ride with any separate luggage charges.",
    "phu-quoc-free-travel",
    "Choose an island base",
  ],
  "phu-quoc-private-car": [
    "Should we keep the car for the day?",
    "Compare a one-way transfer plus a return pickup with a waiting-time quote. Share resort pins and the last show time before asking for a total.",
    "sunset-town-phu-quoc",
    "Plan the evening ride",
  ],
  "phu-quoc-family-travel": [
    "Can we keep a resort day?",
    "Leave one morning unbooked and plan a backup for a cancelled boat trip. Ask whether your resort offers a shuttle before paying for a separate transfer.",
    "vinpearl-safari-phu-quoc",
    "Plan a family outing",
  ],
  "vinwonders-phu-quoc": [
    "Is a combo ticket worth buying?",
    "Check the date, child height rules, re-entry terms and which parks are covered. Only count a second attraction as savings if the group will actually use it.",
    "vinpearl-safari-phu-quoc",
    "Compare a safari day",
  ],
  "vinpearl-safari-phu-quoc": [
    "What should we confirm for grandparents?",
    "Ask about walking between shuttle stops, shaded rest areas and mobility assistance. Check the return pickup before adding a second park.",
    "phu-quoc-family-travel",
    "Plan a slower island day",
  ],
  "sunset-town-phu-quoc": [
    "What if we skip the evening show?",
    "Separate the cost of transport, bridge entry if applicable and any paid performance. Agree on a backup pickup time if the program changes.",
    "phu-quoc-private-car",
    "Arrange the return drive",
  ],
  "da-nang-vs-phu-quoc": [
    "Which is better for a short break from the Philippines?",
    "Compare usable hours after connections and airport transfers. Pick Da Nang for city and heritage day trips, or Phu Quoc for resort time. Check the exact departure airport and weather for your dates.",
    "phu-quoc-free-travel",
    "Compare the island itinerary",
  ],
};
export default function TripNotes({ slug }: { slug: string }) {
  const note = notes[slug];
  if (!note) return null;
  const [question, answer, next, label] = note;
  return (
    <section className={s.part}>
      <h2 className="title">{question}</h2>
      <p>{answer}</p>
      {slug === "vietnam-visa-free-for-filipinos" && (
        <>
          <p>
            For Filipino passengers, eTravel registration is free. Check the
            72-hour window before departure from the Philippines and again
            before your return. Save the QR code.
          </p>
          <p className="caption">
            Travel requirements checked Dec 28, 2026. Phu Quoc and TIEZA details
            rechecked Dec 29, 2026.
          </p>
          <a
            className={s.action}
            href="https://etravel.gov.ph/frequently-asked-questions"
          >
            Official eTravel FAQ ↗
          </a>
          <a
            className={s.action}
            href="https://vietnam.travel/plan-your-trip/visa-requirements/"
          >
            Vietnam Tourism · Phu Quoc entry rules ↗
          </a>
          <a className={s.action} href="https://tieza.gov.ph/full-travel-tax/">
            TIEZA full travel tax rates ↗
          </a>
          <a className={s.action} href="https://tieza.gov.ph/travel-tax/">
            TIEZA travel tax guide ↗
          </a>
        </>
      )}
      <a className={s.action} href={"/ph/" + next}>
        {label} →
      </a>
    </section>
  );
}
