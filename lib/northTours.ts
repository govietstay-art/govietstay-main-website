/**
 * Northern Vietnam day tours and short trips (DRAFT, 29/12/2026, not live).
 *
 * Programme facts come from the local operator's itineraries that David received on 29/12.
 * Only facts written in those itineraries are stated here. Points still being checked with the
 * operator (boat names, what differs between 4-star and 5-star cruises, kayak, child rules,
 * Sapa hotels, pick-up outside the Old Quarter, the stop that replaces the Mausoleum on closed
 * days, airport waiting time and night fees, holiday surcharges) are written as things
 * GoVietStay confirms before booking, never as facts.
 *
 * Prices: none yet. Every tour is "request a quote" until David chooses the selling price.
 * Booking flow (David 24/12/2026): request -> GoVietStay confirms seats and price -> 30% deposit.
 *
 * Photos marked `waitingPermission: true` are the operator's guest photos; permission to publish
 * them has been asked and not yet answered. They must not go live until it is.
 */

export type NorthStep = { time?: string; text: string };
export type NorthFaq = { q: string; a: string };
export type NorthPhoto = { src: string; alt: string; waitingPermission: boolean };
export type NorthTour = {
  code: string;
  slug: string;
  area: string;
  name: string;
  /** Card line, like the home page: area · length · how it runs */
  meta: string;
  title: string;
  description: string;
  /** One-paragraph direct answer at the top of the page (AEO/GEO). */
  answer: string;
  photo: NorthPhoto;
  photo2?: NorthPhoto;
  options?: string[];
  duration: string;
  steps: NorthStep[];
  includes: string[];
  bring: string[];
  confirm: string[];
  faq: NorthFaq[];
};

const P = (n: string, alt: string, waitingPermission = true): NorthPhoto => ({ src: `/b/img/north/${n}`, alt, waitingPermission });

export const NORTH_TOURS: NorthTour[] = [
  {
    code: "HN-CITY",
    slug: "hanoi-city-day-tour",
    area: "Hanoi",
    name: "Hanoi city day tour: Ho Chi Minh complex, Temple of Literature and Hoa Lo",
    meta: "Hanoi · full day · English-speaking guide",
    title: "Hanoi City Day Tour with English Guide | GoVietStay",
    description:
      "Full-day Hanoi tour: Tran Quoc Pagoda, Ho Chi Minh complex, Museum of Ethnology, Temple of Literature and Hoa Lo. Guide, tickets and lunch included.",
    answer:
      "This full-day Hanoi tour covers Tran Quoc Pagoda, the Ho Chi Minh Mausoleum area with the One Pillar Pagoda, the Vietnam Museum of Ethnology, the Temple of Literature and Hoa Lo Prison, with an English-speaking guide, entrance tickets, lunch and water included. Pick-up is around 08:00–08:30 and the day ends around 16:15–16:30.",
    photo: P("hn-ethnology-museum-guests", "A group of travelers outside the Vietnam Museum of Ethnology in Hanoi"),
    photo2: P("hn-ba-dinh-square-guests", "Travelers on Ba Dinh Square in Hanoi"),
    duration: "About 8 hours",
    steps: [
      { time: "08:00–08:30", text: "Pick-up at your hotel. We confirm the pick-up area when you book." },
      { text: "Tran Quoc Pagoda by West Lake." },
      { text: "Ho Chi Minh Mausoleum area and the One Pillar Pagoda." },
      { text: "Vietnam Museum of Ethnology. On Mondays, the Vietnamese Women's Museum instead." },
      { text: "Lunch." },
      { text: "Temple of Literature, Vietnam's first university." },
      { text: "Hoa Lo Prison." },
      { time: "16:15–16:30", text: "Drop-off at your hotel or near Train Street." },
    ],
    includes: ["English-speaking guide", "Entrance tickets for the stops listed", "Lunch", "Drinking water", "Transport for the day"],
    bring: ["Clothes that cover shoulders and knees for the Mausoleum area and pagodas", "Comfortable walking shoes", "Passport or a copy, if you plan to enter the Mausoleum"],
    confirm: [
      "Your pick-up point, if your hotel is outside the Old Quarter.",
      "Which stop replaces the Mausoleum on days it is closed.",
      "The final price for your date and group.",
    ],
    faq: [
      { q: "Is the Ho Chi Minh Mausoleum open every day?", a: "No. Visits are on Tuesday, Wednesday, Thursday, Saturday and Sunday mornings; it is closed on Mondays and Fridays and can close for yearly maintenance. We tell you the replacement stop for your date before you book." },
      { q: "What is the dress code?", a: "Cover shoulders and knees for the Mausoleum area and the pagodas. Light, long trousers or a long skirt work well." },
      { q: "Where does the tour end?", a: "At your hotel, or near Train Street if you prefer to stay out in the Old Quarter." },
    ],
  },
  {
    code: "NB-HOALU",
    slug: "ninh-binh-hoa-lu-tam-coc-mua-cave",
    area: "Ninh Binh",
    name: "Ninh Binh day trip: Hoa Lu, Tam Coc boat ride, cycling and Mua Cave",
    meta: "Ninh Binh · full day from Hanoi · coach or limousine",
    title: "Ninh Binh Day Trip: Hoa Lu, Tam Coc & Mua Cave | GoVietStay",
    description:
      "Ninh Binh day trip from Hanoi: Hoa Lu, a 1.5-hour Tam Coc boat ride, cycling, buffet lunch and the Mua Cave viewpoint. Coach or limousine.",
    answer:
      "This day trip from Hanoi visits Hoa Lu, the 10th-century capital, takes a boat ride of about 1.5 hours through Tam Coc, includes cycling and a buffet lunch, and ends with the climb of almost 500 steps to the Mua Cave viewpoint. Pick-up is around 07:25–08:00 in the Old Quarter and you are back in Hanoi around 19:00. You can travel on the standard coach or in a smaller limousine group.",
    photo: P("nb-hang-mua-view", "Limestone peaks and rice fields seen from the top of Mua Cave in Ninh Binh"),
    photo2: P("nb-hoa-lu-gate-guests", "A tour group at the east gate of Hoa Lu ancient capital"),
    options: ["Standard coach", "Small-group limousine"],
    duration: "About 11–12 hours, door to door",
    steps: [
      { time: "07:25–08:00", text: "Pick-up in Hanoi's Old Quarter or near the Opera House." },
      { text: "Hoa Lu ancient capital and its temples." },
      { time: "12:00", text: "Buffet lunch." },
      { text: "Tam Coc by rowing boat, about 1.5 hours." },
      { text: "Cycling through the countryside." },
      { text: "Mua Cave viewpoint: almost 500 steps to the top." },
      { time: "19:00", text: "Back in Hanoi." },
    ],
    includes: ["Return transport from Hanoi", "Tam Coc boat ride", "Cycling", "Buffet lunch"],
    bring: ["Hat, sunscreen and water for the Mua Cave climb", "Shoes with grip for the stone steps", "Light rain jacket in the wet season"],
    confirm: [
      "Your pick-up point, if your hotel is outside the Old Quarter.",
      "Whether the coach or the limousine suits your group, and the price of each.",
      "Guide language and which entrance tickets are in the price.",
      "Prices for children: the rule for your date.",
    ],
    faq: [
      { q: "How hard is the Mua Cave climb?", a: "There are almost 500 stone steps. It is steady rather than technical, but it is steep and can be hot. You can skip it and wait at the bottom." },
      { q: "Tam Coc or Trang An?", a: "This tour goes to Tam Coc with Hoa Lu. Our other Ninh Binh day trip goes to Trang An with Bai Dinh Pagoda. Both end at Mua Cave." },
      { q: "What is the difference between the coach and the limousine?", a: "The route and stops are the same. The limousine is a smaller, more comfortable van. We confirm the group size and price for your date." },
    ],
  },
  {
    code: "NB-BAIDINH",
    slug: "ninh-binh-bai-dinh-trang-an-mua-cave",
    area: "Ninh Binh",
    name: "Ninh Binh day trip: Bai Dinh Pagoda, Trang An boat ride and Mua Cave",
    meta: "Ninh Binh · full day from Hanoi · joined",
    title: "Bai Dinh, Trang An & Mua Cave Day Trip from Hanoi | GoVietStay",
    description:
      "Day trip from Hanoi: Bai Dinh Pagoda by electric cart, a 2-hour Trang An boat ride through caves, buffet lunch and the Mua Cave viewpoint.",
    answer:
      "This day trip from Hanoi visits Bai Dinh Pagoda (with an electric cart both ways), takes a boat ride of about 2 hours through the caves and karst of Trang An, includes a buffet lunch, and ends with the climb of almost 500 steps to the Mua Cave viewpoint. Pick-up is around 07:25–08:00 and you are back in Hanoi around 19:30.",
    photo: P("nb-bai-dinh-arhat-corridor", "Stone arhat statues along the covered corridor at Bai Dinh Pagoda"),
    photo2: P("nb-hang-mua-view", "Limestone peaks and rice fields seen from the top of Mua Cave in Ninh Binh"),
    duration: "About 12 hours, door to door",
    steps: [
      { time: "07:25–08:00", text: "Pick-up in Hanoi." },
      { text: "Bai Dinh Pagoda, with an electric cart both ways." },
      { time: "12:30", text: "Buffet lunch." },
      { text: "Trang An by rowing boat, about 2 hours." },
      { text: "Mua Cave viewpoint: almost 500 steps to the top." },
      { time: "19:30", text: "Back in Hanoi." },
    ],
    includes: ["Return transport from Hanoi", "Guide", "Entrance tickets", "Electric cart at Bai Dinh, both ways", "Buffet lunch"],
    bring: ["Clothes that cover shoulders and knees for the pagoda", "Hat, sunscreen and water", "Shoes with grip for the stone steps"],
    confirm: [
      "Your pick-up point, if your hotel is outside the Old Quarter.",
      "Prices for children: the rule for your date.",
      "The final price for your date and group.",
    ],
    faq: [
      { q: "How long is the Trang An boat ride?", a: "About 2 hours, rowed by a local boat driver through caves and between limestone peaks." },
      { q: "Is Bai Dinh a lot of walking?", a: "The site is large. The electric cart takes you in and out, and you walk between the main halls." },
      { q: "Can I skip Mua Cave?", a: "Yes. The climb has almost 500 steps. You can wait at the bottom while others climb." },
    ],
  },
  {
    code: "HL-DAY",
    slug: "ha-long-bay-day-cruise",
    area: "Ha Long Bay",
    name: "Ha Long Bay day cruise from Hanoi: Sung Sot Cave, Luon Cave and Ti Top",
    meta: "Ha Long · full day from Hanoi · 4-star or 5-star boat",
    title: "Ha Long Bay Day Cruise from Hanoi | GoVietStay",
    description:
      "Ha Long Bay day cruise from Hanoi: about 6 hours on board with lunch, Sung Sot Cave, Luon Cave, Ti Top Island and sunset. 4-star or 5-star boat.",
    answer:
      "This Ha Long Bay day cruise picks you up in Hanoi's Old Quarter around 07:45–08:45, boards at Tuan Chau port around midday and spends about 6 hours on the bay: lunch on board, Sung Sot Cave, Luon Cave by kayak or bamboo boat, the viewpoint on Ti Top Island and a sunset party. You are back in Hanoi around 20:30–21:00. You can choose a 4-star or a 5-star boat.",
    photo: P("ha-long-bay-viewpoint-guest", "Ha Long Bay islands and boats seen from a viewpoint", false),
    photo2: P("ha-long-bay-sunset-guest", "Sunset over Ha Long Bay with cruise boats among the islands", false),
    options: ["4-star boat", "5-star boat"],
    duration: "About 13 hours, door to door; about 6 hours on the bay",
    steps: [
      { time: "07:45–08:45", text: "Pick-up around Hanoi's Old Quarter." },
      { time: "12:00", text: "Board at Tuan Chau port. Lunch on board." },
      { text: "Sung Sot Cave." },
      { text: "Luon Cave by kayak or bamboo boat." },
      { text: "Ti Top Island and its viewpoint." },
      { text: "Sunset party on board." },
      { time: "18:00", text: "Back at the port." },
      { time: "20:30–21:00", text: "Back in Hanoi." },
    ],
    includes: ["Return transport from Hanoi", "About 6 hours on the boat", "Lunch on board", "Sunset party on board"],
    bring: ["Shoes with grip for the cave and the viewpoint steps", "Sunscreen and a hat", "A light jacket for the drive back"],
    confirm: [
      "The boat for your date, and what differs between the 4-star and the 5-star option.",
      "Whether kayaking at Luon Cave is included or paid on board.",
      "Guide language and which entrance tickets are in the price.",
      "Prices for children: the rule for your date.",
      "The final price for your date and group.",
    ],
    faq: [
      { q: "How long are you on the bay?", a: "About 6 hours, from boarding around midday to the port around 18:00." },
      { q: "4-star or 5-star: which should I choose?", a: "Both follow the same route. We confirm the boat and what each option includes for your date before you pay." },
      { q: "Is the day cruise worth it compared with an overnight cruise?", a: "If you have one day, yes: you see the caves, Ti Top and the sunset. If you want a quieter bay and a sunrise, ask us about overnight cruises." },
    ],
  },
  {
    code: "SAPA-2D",
    slug: "sapa-2-days-cat-cat-fansipan",
    area: "Sapa",
    name: "Sapa 2 days 1 night from Hanoi: Cat Cat village walk and Fansipan cable car",
    meta: "Sapa · 2 days, 1 night from Hanoi",
    title: "Sapa 2 Days 1 Night from Hanoi: Cat Cat & Fansipan | GoVietStay",
    description:
      "Sapa in 2 days from Hanoi: walk Cat Cat village, stay one night in Sapa, then ride the Fansipan cable car to the summit area. Request a quote.",
    answer:
      "This 2-day trip from Hanoi drives to Sapa, walks Cat Cat village (about 3 km down and 3 km back) and spends a night in Sapa. On day 2 you ride the Fansipan cable car and climb about 600 steps to the summit area, have lunch and leave Sapa around 15:30, arriving in central Hanoi around 21:15.",
    photo: P("sapa-bamboo-walk-guests", "A walking group in a bamboo forest"),
    duration: "2 days, 1 night",
    steps: [
      { text: "Day 1: drive from Hanoi to Sapa. Lunch." },
      { text: "Day 1: walk Cat Cat village, about 3 km down and 3 km back." },
      { text: "Day 1: dinner and a night in a Sapa hotel." },
      { text: "Day 2: Fansipan cable car, then about 600 steps to the summit area." },
      { text: "Day 2: lunch." },
      { time: "15:30", text: "Day 2: leave Sapa." },
      { time: "21:15", text: "Day 2: arrive in central Hanoi." },
    ],
    includes: ["Return transport Hanoi–Sapa", "One night in a Sapa hotel", "Lunch on both days and dinner on day 1"],
    bring: ["Warm layers: Sapa and the Fansipan summit are much colder than Hanoi", "Walking shoes with grip", "Rain jacket"],
    confirm: [
      "Your Sapa hotel.",
      "Whether the Fansipan cable car ticket is in the price for your date.",
      "Guide language for the walk.",
      "Any extra for a limousine instead of the standard bus.",
      "Prices for children: the rule for your date.",
    ],
    faq: [
      { q: "How cold is Fansipan?", a: "The summit is about 3,147 m high (Vietnam's 2019 survey; older sources say 3,143 m) and much colder than Hanoi, close to freezing on winter days. Bring a warm jacket." },
      { q: "How much walking is there?", a: "About 6 km in Cat Cat on day 1, and about 600 steps from the cable car to the summit area on day 2." },
      { q: "Is 2 days enough for Sapa?", a: "It is enough for Cat Cat and Fansipan. For longer treks and homestays, ask us for a 3-day plan." },
    ],
  },
  {
    code: "HN-NOIBAI",
    slug: "noi-bai-airport-private-car",
    area: "Hanoi",
    name: "Noi Bai Airport private car to and from Hanoi",
    meta: "Hanoi · Noi Bai Airport · private car",
    title: "Noi Bai Airport Private Car to Hanoi | GoVietStay",
    description:
      "Private car between Noi Bai Airport and Hanoi. Your driver waits with a name sign at international arrivals; about 40 minutes to central Hanoi.",
    answer:
      "A private car between Noi Bai International Airport and your Hanoi hotel. For arrivals, your driver waits in the international arrivals area holding a sign with your name. The drive to central Hanoi takes about 40 minutes, depending on traffic.",
    photo: P("transfer", "A GoVietStay driver meeting two guests at a private van", false),
    duration: "About 40 minutes to central Hanoi",
    steps: [
      { text: "Send your flight number and hotel." },
      { text: "Your driver waits at international arrivals with a name sign." },
      { text: "Private drive to your hotel, about 40 minutes." },
    ],
    includes: ["Private car and driver", "Name-sign meeting at international arrivals"],
    bring: ["Your flight number", "Your hotel name and address"],
    confirm: [
      "How long the driver waits if your flight is late.",
      "Any fee for night arrivals.",
      "The car size for your group and luggage, and the final price.",
    ],
    faq: [
      { q: "Where do I meet the driver?", a: "In the international arrivals area. The driver holds a sign with your name. We send the exact meeting point with your confirmation." },
      { q: "How long is the drive?", a: "About 40 minutes to central Hanoi, longer at rush hour." },
      { q: "Can you book the return to the airport?", a: "Yes. Tell us your flight time and we suggest a pick-up time." },
    ],
  },
];

/** Public sources for the facts stated on these pages (checked 29/12/2026). */
export const NORTH_SOURCES = [
  { label: "President Ho Chi Minh Mausoleum: visiting schedule", href: "https://en.bqllang.gov.vn/visiting-schedule.html", tours: ["HN-CITY"] },
  { label: "UNESCO: Trang An Landscape Complex", href: "https://whc.unesco.org/en/list/1438", tours: ["NB-BAIDINH", "NB-HOALU"] },
  { label: "Sun World Fansipan: about Fansipan", href: "https://sunworld.vn/en/fansipan/about-us", tours: ["SAPA-2D"] },
  { label: "VietnamPlus: Fansipan measured at 3,147.3 m (2019)", href: "https://en.vietnamplus.vn/fansipan-peak-found-to-be-4m-higher-than-old-measurement/155087.vnp", tours: ["SAPA-2D"] },
  { label: "Ha Long Bay Management Board: routes and sightseeing fees", href: "https://halongbay.com.vn/p/58-muc-phi-tham-quan-vinh-ha-long", tours: ["HL-DAY"] },
];

export const NORTH_BY_SLUG: Record<string, NorthTour> = Object.fromEntries(NORTH_TOURS.map((t) => [t.slug, t]));

export const NORTH_HUB = {
  path: "/tours/northern-vietnam",
  title: "Northern Vietnam Tours from Hanoi | GoVietStay",
  description:
    "Day tours from Hanoi: Ha Long Bay cruise, Ninh Binh (Tam Coc, Trang An, Mua Cave), Sapa and Fansipan, a Hanoi city tour and Noi Bai Airport car.",
  answer:
    "From Hanoi you can see Ha Long Bay in a day on a 4-star or 5-star boat, spend a day in Ninh Binh on the Tam Coc or Trang An boat ride with the Mua Cave viewpoint, take a 2-day trip to Sapa and Fansipan, or tour Hanoi itself with a guide. We confirm seats and the price for your date before any deposit.",
};
