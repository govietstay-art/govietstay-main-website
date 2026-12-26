// Ho Tram experience catalog (draft, quote first). Content from ops-hub release-gates/en-2027/hotram-cicada
// PRODUCT-HANDOFF.md (a4af01c) and ADVENTURE-AND-COASTAL-SEO-HANDOFF.md (518ca15), public English copy only.
// No supplier rates, costs or margins in this file. Every price is confirmed with the guest before any deposit.

export type Status = "quote" | "hold";
export type Item = {
  code: string;
  /** Selling price for the whole private group of adults, VND, for 2 / 4 / 6 guests (GoVietStay price list approved by David 24/12; Thang 25/12 18:20 "Sử dụng ngay"). */
  prices?: [number, number, number];
  title: string;
  duration: string;
  format: string;
  summary: string;
  timeline?: [string, string][];
  includes?: string[];
  excludes?: string[];
  choose?: string;
  /** Package photos: Cicada venue files (brochure 24/12; Thang 25/12 22:50: "công khai") in /b/sat/hotram/cicada/, or "gvs:" GoVietStay files in /b/sat/hotram/. */
  photos?: string[];
  note?: string;
  status: Status;
  ask: string;
};
export type Group = { id: string; title: string; lead: string; items: Item[] };

const PRIVATE_CAR = "Private car from your Ho Tram resort; venue guide and activities may be shared";
const VENUE_INCL = ["Private car to the venue and back (Ho Tram resort area)", "Venue entry", "Venue forest guide and listed equipment"];

export const catalog: Group[] = [
  {
    id: "forest-family",
    title: "Forest and family",
    lead: "Gentle days at Cicada, a woodland venue a few kilometers inland from the resorts.",
    items: [
      {
        code: "HT-NATURE", photos: ["forest-lake", "mini-farm-deer", "mini-farm-rabbit"], prices: [1050000, 1650000, 2100000], title: "Ho Tram Forest Discovery", duration: "About 3 hours with transfers", format: PRIVATE_CAR, status: "quote",
        summary: "A gentle nature break: a guided woodland walk of 3–4 km if it suits your group, then the mini farm, maze and pottery village.",
        timeline: [["Pickup", "Your Ho Tram resort"], ["On arrival", "Short orientation at Cicada"], ["Next 2–3 hours", "Guided walk, mini farm, maze, pottery village"], ["Afternoon", "Back at your resort"]],
        includes: [...VENUE_INCL],
        excludes: ["Lunch", "Horse, ATV and workshops", "Fishing gear"],
        note: "Ask about shorter venue activities if your group prefers less walking; the venue confirms suitability.",
        ask: "Hello GoVietStay, I am interested in the Ho Tram Forest Discovery. Our date, group size, ages and hotel are:",
      },
      {
        code: "HT-NATURE-LUNCH", photos: ["forest-lake", "local-vietnamese-meal"], prices: [1450000, 2450000, 3350000], title: "Forest Discovery and Local Lunch", duration: "About 4–5 hours", format: PRIVATE_CAR, status: "quote",
        summary: "Our main forest day: the woodland walk and farm, then a Vietnamese home-style lunch before an easy ride back.",
        timeline: [["Around 09:00", "Resort pickup"], ["Around 09:30", "Forest walk and mini farm"], ["Around 11:30", "Home-style lunch: two mains, a vegetable dish, soup, seasonal fruit"], ["12:30–13:30", "Free time, then back to your resort"]],
        includes: [...VENUE_INCL, "Home-style lunch and drinking water"],
        excludes: ["Horse, ATV and workshops", "Drinks beyond water"],
        note: "Times are a suggestion; we plan the pace with you. Tell us about allergies or diets.",
        ask: "Hello GoVietStay, I am interested in the Forest Discovery and Local Lunch. Our date, group size, ages, diets and hotel are:",
      },
      {
        code: "HT-TREE", photos: ["hiking-gear"], prices: [1850000, 3300000, 4550000], title: "Plant a Tree and Nature Walk", duration: "2–3 hours on site", format: PRIVATE_CAR, status: "quote",
        summary: "Plant a sapling with the venue team's tools and guidance, then explore the woodland, maze and pottery village.",
        timeline: [["Pickup", "Your Ho Tram resort"], ["On site", "Guided woodland walk"], ["Then", "Tree planting with instruction and tools"], ["Break", "Fruit and water, maze or pottery village"]],
        includes: [...VENUE_INCL, "Tree planting with tools", "Fruit and water"],
        excludes: ["Lunch (can be added)"],
        note: "A hands-on outing children remember. We don't promise ownership of the tree.",
        ask: "Hello GoVietStay, I am interested in Plant a Tree and Nature Walk at Ho Tram. Our date, group size and hotel are:",
      },
    ],
  },
  {
    id: "forest-rides",
    title: "Horseback and ATV days",
    lead: "Riders must meet the venue's age, height, weight and health limits; we plan something else for anyone who prefers not to ride.",
    items: [
      {
        code: "HT-HORSE15", photos: ["forest-horseback"], prices: [2250000, 4100000, 5750000], title: "Forest Walk and Horse Introduction", duration: "Half day, about 4–5 hours", format: PRIVATE_CAR, status: "quote",
        summary: "A guided forest walk, lunch and a 15-minute horseback introduction on the venue's approved route.",
        timeline: [["Pickup", "Your Ho Tram resort"], ["Morning", "Safety briefing and guided walk"], ["Midday", "Home-style lunch"], ["Afternoon", "15-minute horse introduction, free time, return"]],
        includes: [...VENUE_INCL, "Lunch", "Horse introduction with venue safety gear"],
        excludes: ["ATV", "Beach riding"],
        ask: "Hello GoVietStay, I am interested in the Ho Tram forest walk and horse introduction. Riders' ages, heights and weights, our date and hotel are:",
      },
      {
        code: "HT-ATV20", prices: [2750000, 5000000, 7150000], title: "Forest ATV Adventure", duration: "Half day, about 4–5 hours", format: PRIVATE_CAR, status: "quote",
        summary: "The forest walk and lunch, plus a 20-minute ATV ride on the venue's forest track.",
        timeline: [["Pickup", "Your Ho Tram resort"], ["Morning", "Safety briefing and guided walk"], ["Midday", "Home-style lunch"], ["Afternoon", "20-minute forest ATV, free time, return"]],
        includes: [...VENUE_INCL, "Lunch", "ATV with venue safety gear"],
        excludes: ["Horse riding", "Beach ATV"],
        note: "ATVs are matched to riders' weights; a solo ride is not guaranteed.",
        ask: "Hello GoVietStay, I am interested in the Ho Tram forest ATV adventure. Riders' ages, heights and weights, our date and hotel are:",
      },
      {
        code: "HT-ACTIVITY07", photos: ["forest-horseback", "forest-lake"], prices: [3750000, 7100000, 10250000], title: "Forest Adventure and Creative Workshop", duration: "Full day, about 10:00–16:00 on site", format: PRIVATE_CAR, status: "quote",
        summary: "One ride of your choice, horse or ATV, plus a creative nature art workshop.",
        choose: "Choose one: 30 minutes on horseback OR 20 minutes on an ATV.",
        timeline: [["10:00", "Arrival and briefing"], ["10:30", "Forest walk"], ["11:30", "Lunch"], ["13:00", "Horse or ATV"], ["13:45", "Creative workshop"], ["15:00", "Fruit break, then free time"], ["16:00", "Finish and return to your resort"]],
        includes: [...VENUE_INCL, "Lunch and fruit", "One ride", "Workshop materials", "Insurance as listed by the venue"],
        excludes: ["The second ride (choose horse or ATV, not both)", "Beach riding"],
        ask: "Hello GoVietStay, I am interested in the Ho Tram forest adventure and creative workshop (horse or ATV). Our date, group size, ages and hotel are:",
      },
      {
        code: "HT-ACTIVITY05", photos: ["forest-horseback", "local-vietnamese-meal"], prices: [4700000, 9000000, 13100000], title: "Full Forest Adventure", duration: "Full day, about 10:00–15:15 on site", format: PRIVATE_CAR, status: "quote",
        summary: "For travelers who want both: 30 minutes on horseback AND 30 minutes on an ATV.",
        timeline: [["10:00", "Arrival and briefing"], ["10:30", "Forest walk"], ["11:30", "Lunch"], ["13:00", "Horse, 30 minutes"], ["14:00", "ATV, 30 minutes"], ["14:45", "Fruit, then free time"], ["15:15", "Finish and return to your resort"]],
        includes: [...VENUE_INCL, "Lunch and fruit", "Horse and ATV", "Insurance as listed by the venue"],
        excludes: ["Creative workshop", "Beach riding"],
        ask: "Hello GoVietStay, I am interested in the Full Forest Adventure (horse and ATV). Riders' ages, heights and weights, our date and hotel are:",
      },
      {
        code: "HT-ACTIVITY06", photos: ["forest-horseback", "tent-view", "local-vietnamese-meal"], prices: [5350000, 10250000, 15000000], title: "Full Forest Adventure with Day Camp", duration: "Full day, about 08:30–16:00 on site", format: PRIVATE_CAR, status: "quote",
        summary: "The full adventure with both rides, plus a tent at the campsite to rest between activities. A day camp, not an overnight stay.",
        includes: [...VENUE_INCL, "Lunch and fruit", "Horse and ATV", "Tent for daytime rest", "Insurance as listed by the venue"],
        excludes: ["Overnight stay", "Beach riding", "Extra paid activities"],
        ask: "Hello GoVietStay, I am interested in the Full Forest Adventure with Day Camp. Riders' ages, heights and weights, our date and hotel are:",
        timeline: [["Pickup", "Your Ho Tram resort; orientation and safety briefing at Cicada"], ["Morning", "Guided woodland walk and venue activities at an easy pace"], ["Midday", "Vietnamese lunch, then rest in your day-camp tent"], ["Afternoon", "30 minutes on horseback and 30 minutes on an ATV, in the venue's slots; fruit break"], ["Around 16:00", "Finish and return to your resort"]],
        note: "We check rider eligibility before confirming and arrange alternatives on request.",
      },
    ],
  },
  {
    id: "forest-camping",
    title: "Forest camping, 2 days and 1 night",
    lead: "We confirm tent sizes, bathrooms, insects and weather for your date before you decide.",
    items: [
      {
        code: "HT-CAMP01", photos: ["forest-camping", "outdoor-bbq"], prices: [4050000, 7650000, 11100000], title: "Forest Camp and BBQ", duration: "2 days, 1 night", format: PRIVATE_CAR, status: "quote",
        summary: "Walk the forest, help set up camp, share a barbecue dinner and an outdoor movie if conditions allow, and sleep in a tent.",
        timeline: [["Day 1, around 13:45", "Arrival, forest walk, camp setup"], ["Evening", "BBQ dinner, outdoor movie if possible"], ["Day 2", "Breakfast and venue activities"], ["Around 10:00", "Pack up and return to your resort"]],
        includes: [...VENUE_INCL, "Tent", "BBQ dinner and breakfast"],
        excludes: ["Resort room", "Horse and ATV"],
        ask: "Hello GoVietStay, I am interested in Ho Tram forest camping and BBQ. Our dates, group size, children's ages and hotel are:",
      },
      {
        code: "HT-CAMP02", photos: ["forest-camping", "forest-horseback"], prices: [4400000, 8350000, 12150000], title: "Forest Camp with Adventure", duration: "2 days, 1 night", format: PRIVATE_CAR, status: "quote",
        summary: "The camp and BBQ, plus one ride.",
        choose: "Choose one: 15 minutes on an ATV OR 20 minutes on horseback.",
        includes: [...VENUE_INCL, "Tent", "BBQ dinner and breakfast", "One ride"],
        excludes: ["Resort room", "The second ride", "Extra meals or paid activities unless confirmed"],
        ask: "Hello GoVietStay, I am interested in Ho Tram forest camping with one ride. Our dates, group size, ages and hotel are:",
        timeline: [["Day 1, afternoon", "Private transfer from your resort, orientation, forest walk, settle into camp"], ["During your stay", "One ride: 15 minutes on an ATV OR a 20-minute horseback introduction; the venue sets your slot"], ["Day 1, evening", "BBQ dinner, outdoor movie if the weather allows, night in a tent"], ["Day 2, morning", "Breakfast and venue time, then back to your resort"]],
        note: "We confirm tent capacity and rider requirements before you book.",
      },
      {
        code: "HT-CAMP03", photos: ["forest-camping", "forest-horseback", "outdoor-bbq"], prices: [6600000, 12800000, 18800000], title: "Forest Adventure Overnight", duration: "2 days, 1 night", format: PRIVATE_CAR, status: "quote",
        summary: "Our fullest camp: three meals and both rides, horse and ATV, 30 minutes each.",
        includes: ["Private car to the venue and back (Ho Tram resort area)", "Venue entry", "Venue forest guide and listed equipment", "Tent", "Three meals in total", "Horse and ATV"],
        excludes: ["Resort room", "Meals beyond the three listed", "Optional paid activities", "Beach riding"],
        ask: "Hello GoVietStay, I am interested in the Ho Tram forest adventure overnight. Our dates, group size, ages and hotel are:",
        timeline: [["Day 1", "Resort pickup, orientation, guided woodland walk, settle into camp"], ["During your stay", "30 minutes on horseback and 30 minutes on an ATV, at times the venue assigns"], ["Day 1, evening", "Night at camp, away from the resort strip"], ["Day 2", "Remaining meals and activities, pack up and return"]],
        note: "We confirm the meal schedule, rider eligibility, tent setup and facilities before you book.",
      },
    ],
  },
  {
    id: "forest-groups",
    title: "Groups of 15 or more",
    lead: "Quote only; the venue confirms the schedule, capacity and guide language for your date.",
    items: [
      {
        code: "HT-TEAM", photos: ["team-activity"], title: "Ho Tram Forest Team Day", duration: "About 09:00–14:00", format: "Group transfer from your Ho Tram resort", status: "quote",
        summary: "Easy, safe team games among the trees, such as a clue hunt or relay, planned around your group's abilities, with rest time and a group lunch.",
        includes: ["Group transfer", "Venue entry and team games", "Group lunch (booked at least 48 hours ahead)"],
        ask: "Hello GoVietStay, I would like a quote for a Ho Tram forest team day. Group size, date and hotel are:",
        timeline: [["Morning", "Group pickup from your Ho Tram accommodation; meet the venue team"], ["Briefing", "Teams and activities chosen to suit everyone, such as a clue hunt or relays"], ["Late morning", "Team activities with rest and water breaks; gentler options for anyone who prefers"], ["Midday", "Group lunch, optional free time, return around 14:00"]],
        excludes: ["Overnight camping", "Horseback or ATV rides", "Workshops, extra meals and drinks unless quoted"],
        note: "We confirm the games, capacity, vehicles and guide language before any deposit.",
      },
      {
        code: "HT-CAMP04", photos: ["forest-camping", "team-activity"], title: "Team Forest Camp", duration: "2 days, 1 night", format: "Group transfer from your Ho Tram resort", status: "quote",
        summary: "A forest walk, team building, meals and a night in tents for companies, families and friends traveling together.",
        ask: "Hello GoVietStay, I would like a quote for a Ho Tram team forest camp. Group size, dates and hotel are:",
        timeline: [["Day 1", "Group transport to Cicada, orientation, guided forest walk, team building with the venue team"], ["Afternoon and evening", "Camp setup, shared meals as confirmed, free time, night in tents"], ["Day 2", "Remaining activities and meals as agreed, then group transfer back"]],
        includes: ["Group transport around the Ho Tram resort area", "Venue entry", "Venue-guided walk", "Team-building program", "Tent", "Meals as listed in your quote"],
        excludes: ["Resort rooms", "Additional meals", "Horseback, ATV or workshops unless quoted"],
        note: "We confirm the minimum group size, equipment, meals, language, facilities and weather plan first.",
      },
    ],
  },
  {
    id: "coast-hike",
    title: "Reserve and coast",
    lead: "Outings we only run with an authorized guide or a licensed operator.",
    items: [
      {
        code: "HT-TAMBO", title: "Guided Tam Bo forest hike", duration: "Half day, about 08:00–12:00", format: "Private car; reserve-authorized guide", status: "quote",
        summary: "A morning hike in the Binh Chau–Phuoc Buu Nature Reserve toward Tam Bo, a low forested peak. We confirm the route, length and difficulty before quoting.",
        ask: "Hello GoVietStay, I am interested in a guided Tam Bo forest hike near Ho Tram. Our date, group size, fitness level and hotel are:",
        timeline: [["Around 08:00", "Private resort pickup; meet an authorized reserve guide at the entry point"], ["Morning", "Briefing and walk on the approved trail toward Tam Bo, with rest and photo stops"], ["If conditions allow", "Reach the agreed viewpoint; a summit or clear view is not guaranteed"], ["Around 12:00", "Back at your accommodation, later if the approved route is longer"]],
        includes: ["Private car to the trailhead and back", "Authorized reserve guide", "Entry and permit fees that apply"],
        excludes: ["Lunch unless added", "Off-trail activities", "Water and equipment unless confirmed"],
        note: "Bring closed-toe shoes, water and sun or rain protection. Best for guests comfortable on uneven woodland trails; we confirm route length, fitness level and access first.",
      },
      {
        code: "HT-WATERFALL", title: "Waterfall and riverside picnic", duration: "In preparation", format: "Not open for booking yet", status: "hold",
        summary: "A countryside picnic by a waterfall inland from Ho Tram. We are still confirming the exact site, access and safe swimming area.",
        ask: "Hello GoVietStay, please tell me when the Ho Tram waterfall picnic opens. Our travel dates are:",
      },
      {
        code: "HT-FISHING", title: "Before-dawn sea fishing", duration: "In preparation", format: "Not open for booking yet", status: "hold",
        summary: "We will only offer sea fishing on a boat licensed to carry visitors, with insurance and life jackets confirmed. Until then, see the Binh Chau fishing port at sunrise from the shore.",
        ask: "Hello GoVietStay, I am interested in the Binh Chau fishing port at sunrise. Our date, group size and hotel are:",
      },
      {
        code: "HT-NIGHTSEA", title: "A night at sea with local fishers", duration: "Planning only", format: "Planned with local fishing specialists", status: "hold",
        summary: "For experienced, adventurous travelers, we are exploring a longer after-dark fishing trip with local fishing specialists. It is different from the before-dawn trip: longer, at night, and for adults who are fit and comfortable on a moving boat. Not recommended for anyone prone to seasickness. We will only offer it once the vessel's license, insurance, safety equipment, capacity and weather rules are confirmed.",
        note: "Until then, the Binh Chau fishing port at sunrise shows the fishing life from the shore.",
        ask: "Hello GoVietStay, please tell me if the night fishing trip opens. Our travel dates are:",
      },
    ],
  },
  {
    // Three day trips from Ho Tram (Work #16 8069135345 / 8069193356; Grok 8067113228). Quote only, no public price;
    // access, opening times and the guide are confirmed for the date. The Ho Tram catalog is frozen after these.
    id: "day-trips",
    title: "Day trips beyond the resort",
    lead: "Private days out with your own car and an English-speaking guide. Each one is quoted for your date after we confirm access, opening times and the guide.",
    items: [
      {
        code: "HT-HISTORY", photos: ["gvs:long-phuoc-tunnels-gate-4x3", "gvs:long-tan-cross-rubber-plantation"], title: "Long Tan and Long Phuoc: history and remembrance", duration: "About 6 hours, 08:00–14:30", format: "Private car and English-speaking guide", status: "quote",
        summary: "A quiet, respectful day for travelers who want to understand the war years in this part of Vietnam, including Australian and New Zealand visitors to Long Tan. Your guide explains the history from more than one perspective. Access to memorial sites can change at short notice, so the order of the stops follows what is open on your date.",
        timeline: [["08:00", "Private pickup at your Ho Tram resort"], ["Around 09:00", "A local village and market, with background on the region"], ["Around 10:00", "The Long Phuoc tunnels heritage site if it is open that day; you can stay above ground if you prefer"], ["Around 11:00", "A quiet private visit to the Long Tan Cross site, and Nui Dat only where visits are allowed"], ["Around 12:15", "Vietnamese lunch"], ["Around 14:30", "Back at your resort"]],
        includes: ["Private car from your Ho Tram resort and back", "English-speaking guide", "Lunch", "Bottled water"],
        excludes: ["Entry fees not listed in your quote", "Ceremonies or commemorative services", "Extra stops"],
        note: "Small groups only. Official ceremonies are not permitted at the Long Tan Cross, and visitors should not wear uniforms or medals or carry flags or banners (Australian Government Smartraveller). We confirm current access to each site before quoting.",
        ask: "Hello GoVietStay, I am interested in the Long Tan and Long Phuoc history day from Ho Tram. Our date, group size and hotel are:",
      },
      {
        code: "HT-COAST", title: "Phuoc Hai, Minh Dam and the Long Hai coast", duration: "About 7–8 hours, 08:00–16:30", format: "Private car and English-speaking guide", status: "quote",
        summary: "A coastal culture day west of Ho Tram: a working fishing village, the Minh Dam mountains, the Dinh Co temple by the sea and one Vung Tau highlight. Walking is optional; the gentle version skips the hills rather than packing in more stops. There is no boat trip on this day.",
        timeline: [["08:00", "Private pickup at your resort"], ["Around 09:00", "Phuoc Hai waterfront and fishing village, watching the boats from a safe public spot"], ["Around 10:00", "The Minh Dam memorial area at the foot of the mountains, or a guided hike when the weather and your group suit it"], ["Around 11:00", "The coastal road over Nuoc Ngot pass, stopping only where it is safe and allowed"], ["Around 11:30", "Dinh Co temple by the sea; shoulders and knees covered, and there are steps"], ["Around 12:15", "Seafood or local lunch"], ["Around 14:00", "One Vung Tau highlight, such as the Bai Truoc seafront"], ["15:00–16:30", "Drive back to your resort"]],
        includes: ["Private car from your Ho Tram resort and back", "English-speaking guide", "Lunch", "Bottled water"],
        excludes: ["Boat or speedboat trips", "Entry fees not listed in your quote", "A hike when the forecast does not suit"],
        note: "We confirm current access, parking and how much walking is involved for your date before quoting.",
        ask: "Hello GoVietStay, I am interested in the Phuoc Hai, Minh Dam and Long Hai coast day. Our date, group size, walking preference and hotel are:",
      },
      {
        code: "HT-COUNTRY", photos: ["gvs:cacao-farm-family", "gvs:cacao-pod-open", "gvs:cacao-tree-pods"], title: "Countryside, sheep and chocolate", duration: "About 6–7 hours, 08:00–15:15", format: "Private car and English-speaking guide", status: "quote",
        summary: "A gentle inland day for families: a short stop at the Suoi Nghe sheep field, then Binon Cacao, a cacao farm and chocolate maker, to see the farm, learn how chocolate is made and join a chocolate-making workshop when one can be arranged. A recent news report says only one flock remains at Suoi Nghe, so we check with the keeper first; if the sheep are not there, we tell you before you book and spend the time at the cacao farm or in the countryside instead.",
        choose: "Prefer just the chocolate? Ask for the cacao farm on its own, about 4–6 hours.",
        timeline: [["08:00", "Private pickup at your resort"], ["Around 09:00", "Suoi Nghe sheep field: a short, shaded stop if the keeper and flock are there, with no feeding or handling unless the keeper allows it"], ["Around 10:15", "Binon Cacao: the cacao farm, how chocolate is made, and a workshop when arranged"], ["Around 12:00", "Vietnamese lunch"], ["Around 13:00", "Café time and a walk on the paths open to visitors"], ["14:00–15:15", "Drive back to your resort"]],
        includes: ["Private car from your Ho Tram resort and back", "English-speaking guide", "Lunch", "Bottled water"],
        excludes: ["Chocolate workshop unless confirmed in your quote", "Chocolate and gifts you buy"],
        note: "Tell us about allergies and dietary needs. We confirm the workshop, language, group size and opening hours before quoting.",
        ask: "Hello GoVietStay, I am interested in the countryside, sheep and chocolate day near Ho Tram. Our date, group size, children's ages and hotel are:",
      },
    ],
  },
];
