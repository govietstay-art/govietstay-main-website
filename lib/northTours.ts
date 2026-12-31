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
 * Prices: selling prices chosen by David on 29/12/2026, VND main, USD for reference. Children,
 * single rooms and any line in onRequest stay on request. Public holidays may cost more.
 * Booking flow (David 24/12/2026): request -> GoVietStay confirms seats and price -> 30% deposit.
 *
 * Operator photos: the operator allowed their use on the website (answer relayed by David, 29/12/2026).
 */

export type NorthStep = { time?: string; text: string };
export type NorthFaq = { q: string; a: string };
/** credit: set for a free-licence photo; shown once at the bottom of each page that uses it. */
/** own: a GoVietStay image already under /b/img (not /b/img/north). */
export type NorthPhoto = { src: string; alt: string; own?: boolean; credit?: { text: string; href: string; licence: string; licenceHref: string } };
/** Selling price in VND (set by David, 29/12/2026). USD is shown for reference only. */
export type NorthPrice = { label: string; vnd: number; unit: "per adult" | "per car, one way" };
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
  /** Guest photos shown as a small strip after the day plan (GoVietStay guests, sent by David). */
  guestPhotos?: NorthPhoto[];
  /** Visible hero and hub card photos; metadata, share image and structured data keep `photo`. */
  heroPhoto?: NorthPhoto;
  cardPhoto?: NorthPhoto;
  /** Landscape guest photos shown above the portrait strip. */
  guestPhotosWide?: NorthPhoto[];
  /** Second child (beyond one per two adults) pays the full adult price instead of 50%. */
  secondChildFull?: boolean;
  /** Car capacity table (transfers). */
  cars?: { car: string; guests: string; luggage: string }[];
  /** Related /travel guide. */
  guide?: { href: string; label: string };
  /** Extra photos placed further down the page. */
  morePhotos?: NorthPhoto[];
  prices: NorthPrice[];
  /** Price lines still quoted on request. */
  onRequest: string[];
  /** Holiday dates the operator names for this tour; when absent, the general wording is used. */
  holidays?: string;
  /** Lunar New Year surcharge style (operator, 29/12/2026); absent = no amount stated. */
  tet?: "coach-limo" | "group17" | "car50";
  /** True where the general height rule for children does not apply. */
  noChildRule?: boolean;
  options?: string[];
  duration: string;
  /** Heading over the steps; defaults to "The day, step by step". */
  stepsHeading?: string;
  /** "transfer" words the booking form and its intro for a car, not a tour. */
  kind?: "tour" | "transfer";
  steps: NorthStep[];
  includes: string[];
  excludes?: string[];
  bring: string[];
  confirm: string[];
  faq: NorthFaq[];
};

const P = (n: string, alt: string, own = false): NorthPhoto => ({ src: `/b/img/north/${n}`, alt, own });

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
    prices: [
      { label: "Full day with lunch", vnd: 840000, unit: "per adult" },
      { label: "Small group of up to 17 guests", vnd: 1040000, unit: "per adult" },
    ],
    onRequest: [],
    tet: "group17",
    photo: P("hn-ethnology-museum-guests", "A group of travelers outside the Vietnam Museum of Ethnology in Hanoi"),
    photo2: P("hn-ba-dinh-square-guests", "Travelers on Ba Dinh Square in Hanoi"),
    duration: "About 8 hours",
    steps: [
      { time: "08:00–08:30", text: "Pick-up at your hotel in the Old Quarter. Staying outside the Old Quarter? Meet us at the Opera House." },
      { text: "Tran Quoc Pagoda by West Lake." },
      { text: "Ho Chi Minh Mausoleum complex and the One Pillar Pagoda. On Mondays and Fridays the Mausoleum is closed, so you see the complex from outside." },
      { text: "Vietnam Museum of Ethnology. On Mondays, the Vietnamese Women's Museum instead." },
      { text: "Lunch." },
      { text: "Temple of Literature, Vietnam's first university." },
      { text: "Hoa Lo Prison." },
      { time: "16:15–16:30", text: "Drop-off at your hotel in the Old Quarter." },
    ],
    includes: ["English-speaking guide", "Entrance tickets for the stops listed", "Lunch", "Drinking water", "Transport for the day"],
    bring: ["Clothes that cover shoulders and knees for the Mausoleum area and pagodas", "Comfortable walking shoes", "Passport or a copy, if you plan to enter the Mausoleum"],
    confirm: [
    ],
    faq: [
      { q: "Is the Ho Chi Minh Mausoleum open every day?", a: "No. Visits are on Tuesday, Wednesday, Thursday, Saturday and Sunday mornings. On Mondays and Fridays it is closed, and the tour visits the Mausoleum complex from outside. It can also close for yearly maintenance." },
      { q: "What is the dress code?", a: "Cover shoulders and knees for the Mausoleum area and the pagodas. Light, long trousers or a long skirt work well." },
      { q: "Where does the tour end?", a: "At your hotel in the Old Quarter." },
      { q: "Does the tour include Train Street?", a: "No. In March 2025 Hanoi's tourism department asked travel companies not to run tours there because of the safety risk, so it is not a stop on this tour." },
      { q: "What are the Mausoleum's opening hours?", a: "From November to March, 08:00 to 11:00 (weekends and holidays to 11:30). From April to October, 07:30 to 10:30 (weekends and holidays to 11:00). It is closed to visitors on Mondays and Fridays. It also closes once a year for maintenance; in 2026 that was from 4 September to 2 November. The dates change, so we tell you when you book. On closed days the tour sees the complex from outside." },
      { q: "Can I cancel for free?", a: "Yes, up to 24 hours before departure. From 12 to 24 hours before, the fee is 50% of the booking total; under 12 hours, or if you do not show up, it is 100%. If your confirmation states different terms, those apply. See our cancellation policy." },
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
    prices: [
      { label: "Standard coach", vnd: 1040000, unit: "per adult" },
      { label: "Limousine, group of 17–22", vnd: 1200000, unit: "per adult" },
    ],
    onRequest: [],
    tet: "coach-limo",
    photo: P("nb-hang-mua-view", "Limestone peaks and rice fields seen from the top of Mua Cave in Ninh Binh"),
    photo2: P("nb-hoa-lu-gate-guests", "A tour group at the east gate of Hoa Lu ancient capital"),
    morePhotos: [P("nb-rowing-boats-guests", "Guests in small rowing boats on a river between green hills in Ninh Binh")],
    options: ["Standard coach", "Small-group limousine"],
    duration: "About 11–12 hours, door to door",
    steps: [
      { time: "07:25–08:00", text: "Pick-up at your hotel in the Old Quarter. Staying outside the Old Quarter? Meet us at the Opera House." },
      { text: "Hoa Lu ancient capital and its temples." },
      { time: "12:00", text: "Buffet lunch." },
      { text: "Tam Coc by rowing boat, about 1.5 hours." },
      { text: "Cycling through the countryside." },
      { text: "Mua Cave viewpoint: almost 500 steps to the top." },
      { time: "19:00", text: "Back in Hanoi." },
    ],
    includes: ["Return transport from Hanoi", "English-speaking guide", "Entrance fees for the stops listed", "Tam Coc boat ride, about 1.5 hours", "Cycling", "Buffet lunch, with vegetarian dishes", "One bottle of water per person", "Conical hat or raincoat to borrow, depending on the weather"],
    excludes: ["Drinks at lunch", "Tips for the guide", "Travel insurance", "Personal expenses"],
    guide: { href: "/travel/hanoi-to-ninh-binh", label: "Hanoi to Ninh Binh: train, van or day tour" },
    bring: ["Hat, sunscreen and water for the Mua Cave climb", "Shoes with grip for the stone steps", "Light rain jacket in the wet season"],
    confirm: [
      "Whether the coach or the limousine suits your group.",
    ],
    faq: [
      { q: "How hard is the Mua Cave climb?", a: "There are almost 500 stone steps. It is steady rather than technical, but it is steep and can be hot. You can skip it and wait at the bottom." },
      { q: "Tam Coc or Trang An?", a: "This tour takes you to Tam Coc: about 1.5 hours by rowing boat on an open river, plus Hoa Lu and cycling. Our other Ninh Binh trip goes to Trang An: about 2 hours by boat through caves, plus Bai Dinh Pagoda. Both end at Mua Cave. On normal dates they start from 1,040,000 VND and 1,310,000 VND per adult; holidays cost more." },
      { q: "How far is Ninh Binh from Hanoi?", a: "About 95 km, 2 to 2.5 hours each way." },
      { q: "Are the entrance tickets included?", a: "Yes, for Hoa Lu, the Tam Coc boat and Mua Cave." },
      { q: "Do I tip the rower?", a: "Tips are not in the price and are your choice. Travel guides suggest about 30,000 to 50,000 VND." },
      { q: "Can I cancel for free?", a: "Yes, up to 24 hours before departure. From 12 to 24 hours before, the fee is 50% of the booking total; under 12 hours, or if you do not show up, it is 100%. If your confirmation states different terms, those apply. See our cancellation policy." },
      { q: "What is the difference between the coach and the limousine?", a: "The route and stops are the same. The limousine is a more comfortable van for a group of 17–22 guests." },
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
    prices: [
      { label: "Standard coach", vnd: 1310000, unit: "per adult" },
      { label: "Limousine, group of 17–22", vnd: 1470000, unit: "per adult" },
    ],
    onRequest: [],
    tet: "coach-limo",
    photo: P("nb-bai-dinh-arhat-corridor", "Stone arhat statues along the covered corridor at Bai Dinh Pagoda"),
    photo2: P("nb-bai-dinh-tower-guests", "A tour group in front of the bell tower at Bai Dinh Pagoda"),
    morePhotos: [P("nb-hang-mua-view", "Limestone peaks and rice fields seen from the top of Mua Cave in Ninh Binh")],
    duration: "About 12 hours, door to door",
    steps: [
      { time: "07:25–08:00", text: "Pick-up at your hotel in the Old Quarter. Staying outside the Old Quarter? Meet us at the Opera House." },
      { text: "Bai Dinh Pagoda, with an electric cart both ways." },
      { time: "12:30", text: "Buffet lunch." },
      { text: "Trang An by rowing boat, about 2 hours." },
      { text: "Mua Cave viewpoint: almost 500 steps to the top." },
      { time: "19:30", text: "Back in Hanoi." },
    ],
    includes: ["Return transport from Hanoi", "English-speaking guide", "Entrance tickets", "Electric cart at Bai Dinh, both ways", "Buffet lunch, with vegetarian dishes", "One bottle of water per person"],
    excludes: ["Drinks at lunch", "Tips for the guide", "Travel insurance", "Personal expenses"],
    guide: { href: "/travel/hanoi-to-ninh-binh", label: "Hanoi to Ninh Binh: train, van or day tour" },
    bring: ["Clothes that cover shoulders and knees for the pagoda", "Hat, sunscreen and water", "Shoes with grip for the stone steps"],
    confirm: [
    ],
    faq: [
      { q: "How long is the Trang An boat ride?", a: "About 2 hours, rowed by a local boat driver through caves and between limestone peaks." },
      { q: "Is Bai Dinh a lot of walking?", a: "The site is large. The electric cart takes you in and out, and you walk between the main halls." },
      { q: "Can I skip Mua Cave?", a: "Yes. The climb has almost 500 steps. You can wait at the bottom while others climb." },
      { q: "Are the entrance tickets included?", a: "Yes, for the Trang An boat and Mua Cave, and the electric cart at Bai Dinh is included both ways." },
      { q: "Trang An or Tam Coc?", a: "This tour takes you to Trang An: about 2 hours by boat through caves, plus Bai Dinh Pagoda. Our other Ninh Binh trip goes to Tam Coc: about 1.5 hours by rowing boat on an open river, plus Hoa Lu and cycling. Both end at Mua Cave. On normal dates they start from 1,310,000 VND and 1,040,000 VND per adult; holidays cost more." },
      { q: "Is Trang An ever closed?", a: "Yes, at times. In 2026 the boats stopped several times: one route from 31 July after heavy rain raised the water in the caves, and the whole area from 9 November in heavy rain and strong wind. A route can also close for repairs. We check your date when we confirm your booking, and if the boats stop on the day, the plan may change." },
      { q: "Can I cancel for free?", a: "Yes, up to 24 hours before departure. From 12 to 24 hours before, the fee is 50% of the booking total; under 12 hours, or if you do not show up, it is 100%. If your confirmation states different terms, those apply. See our cancellation policy." },
    ],
  },
  {
    code: "HL-DAY",
    slug: "ha-long-bay-day-cruise",
    secondChildFull: true,
    area: "Ha Long Bay",
    name: "Ha Long Bay day cruise from Hanoi: Sung Sot Cave, Luon Cave and Ti Top",
    meta: "Ha Long · full day from Hanoi · Otis Cruise or Otis Premium",
    title: "Ha Long Bay Day Cruise from Hanoi | GoVietStay",
    description:
      "Ha Long Bay day cruise from Hanoi: about 6 hours on board with lunch, Sung Sot Cave, Luon Cave, Ti Top Island and sunset. 4-star or 5-star boat.",
    answer:
      "This Ha Long Bay day cruise picks you up in Hanoi's Old Quarter around 07:45–08:45, boards at Tuan Chau port around midday and spends about 6 hours on the bay: lunch on board, Sung Sot Cave, Luon Cave by kayak or bamboo boat, the viewpoint on Ti Top Island and a sunset party. You are back in Hanoi around 20:30–21:00. You can choose the 4-star Otis Cruise or the 5-star Otis Premium Cruise.",
    prices: [
      { label: "4-star Otis Cruise (set-menu lunch), standard coach", vnd: 1140000, unit: "per adult" },
      { label: "4-star Otis Cruise (set-menu lunch), limousine", vnd: 1340000, unit: "per adult" },
      { label: "5-star Otis Premium Cruise (buffet lunch), standard coach", vnd: 1340000, unit: "per adult" },
      { label: "5-star Otis Premium Cruise (buffet lunch), limousine", vnd: 1540000, unit: "per adult" },
    ],
    onRequest: [],
    tet: "coach-limo",
    photo: P("ha-long-bay-viewpoint-guest", "Ha Long Bay islands and boats seen from a viewpoint", true),
    photo2: P("ha-long-bay-sunset-guest", "Sunset over Ha Long Bay with cruise boats among the islands", true),
    heroPhoto: { src: "/b/img/g/guest-ha-long-deck-group", alt: "A smiling group on a boat deck in Ha Long Bay, with a rock islet and other boats behind" },
    cardPhoto: { src: "/b/img/g/guest-ha-long-rowing-boat-guests", alt: "Three guests in life jackets in a small rowing boat in Ha Long Bay, by a floating pier" },
    guestPhotosWide: [
      { src: "/b/img/g/guest-ha-long-rowing-boat-guests", alt: "Three guests in life jackets in a small rowing boat by a floating pier in Ha Long Bay" },
      { src: "/b/img/g/guest-ha-long-rowing-boat-cave", alt: "Three guests in life jackets in a rowing boat under a cave arch in Ha Long Bay" },
    ],
    guestPhotos: [
      { src: "/b/img/g/guest-ha-long-deck-guest", alt: "A guest on the deck of a Ha Long Bay cruise boat, with a rock islet and a boat behind her" },
      { src: "/b/img/g/guest-ha-long-boat-friends", alt: "Four friends on the deck of a day cruise boat with Ha Long Bay islands behind them" },
      { src: "/b/img/g/guest-ha-long-kayak-cliffs", alt: "Guests kayaking between limestone cliffs in Ha Long Bay" },
      { src: "/b/img/g/guest-ha-long-boat-deck-sunset", alt: "Lanterns and deck chairs on a cruise boat at sunset in Ha Long Bay" },
    ],
    options: ["4-star Otis Cruise", "5-star Otis Premium Cruise"],
    duration: "About 13 hours, door to door; about 6 hours on the bay",
    steps: [
      { time: "07:45–08:45", text: "Pick-up at your hotel in the Old Quarter. Staying outside the Old Quarter? Meet us at the Opera House." },
      { text: "About 30 minutes' rest stop on the way, with food and shops (at your own expense)." },
      { time: "12:00", text: "Board at Tuan Chau port. Lunch on board." },
      { text: "Sung Sot Cave: steps up to the entrance, then 40 to 45 minutes inside." },
      { text: "Luon Cave by kayak (included) or bamboo boat." },
      { text: "Ti Top Island: swim at the beach or climb to the viewpoint." },
      { text: "Sunset party on board." },
      { time: "18:00", text: "Back at the port." },
      { time: "20:30–21:00", text: "Back in Hanoi." },
    ],
    includes: ["Return transport from Hanoi", "About 6 hours on the boat", "Lunch on board: set menu on Otis Cruise, buffet on Otis Premium Cruise", "Kayaking at Luon Cave", "Sunset party on board", "On the 5-star Otis Premium Cruise: English-speaking guide, entrance fees and tickets, a small bottle of water on the bus", "On the 4-star Otis Cruise: English-speaking guide on board, entrance fees and tickets"],
    excludes: ["Drinks with your meal", "Tips for the guide and driver", "Travel insurance", "Personal expenses"],
    guide: { href: "/travel/hanoi-to-ha-long-bay", label: "Hanoi to Ha Long Bay: van, car or day cruise" },
    bring: ["Your passport: since December 2025, foreign visitors give passport details for the bay ticket", "Shoes with grip for the cave and the viewpoint steps", "Sunscreen and a hat", "A light jacket for the drive back"],
    confirm: [
    ],
    faq: [
      { q: "How long are you on the bay?", a: "About 6 hours, from boarding around midday to the port around 18:00." },
      { q: "Is the bay entrance fee included?", a: "Yes, on both the 4-star and the 5-star cruise. The bay's Route 2 ticket, which covers Sung Sot, Luon Cave and Ti Top, is 250,000 VND on the official list." },
      { q: "Is there a guide on the 4-star boat?", a: "Yes, an English-speaking guide on board, as on the 5-star boat." },
      { q: "How many steps are there?", a: "Sung Sot Cave has a climb of steps to its entrance, and the Ti Top viewpoint is about 400 steps up. The Ti Top climb is optional." },
      { q: "Can I swim?", a: "At Ti Top beach, in the marked swimming area. The water is cool from December to March." },
      { q: "What if the boat cannot sail?", a: "The port authority, not the cruise company, decides whether Ha Long boats sail. If your boat cannot leave, we offer another date, a changed itinerary, a replacement activity, or a full or partial refund when you are eligible under your booking terms." },
      { q: "Do you stop at shops?", a: "There is one rest stop of about 30 minutes with food and shops. Buying is up to you." },
      { q: "Can I cancel for free?", a: "Yes, up to 24 hours before departure. Later than that, the terms in your confirmation apply. See our cancellation policy." },
      { q: "4-star or 5-star: which should I choose?", a: "Both follow the same route and include kayaking. The 4-star Otis Cruise serves a set-menu lunch; the 5-star Otis Premium Cruise serves a buffet lunch." },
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
      "Sapa in 2 days from Hanoi: walk Cat Cat village, stay one night in Sapa, then ride the Fansipan cable car to the summit area. From 3,600,000 VND.",
    answer:
      "This 2-day trip from Hanoi drives to Sapa, walks Cat Cat village (about 3 km down and 3 km back) and spends a night in Sapa. On day 2 you ride the Fansipan cable car and climb about 600 steps to the summit area, have lunch and leave Sapa around 15:30, arriving in central Hanoi around 21:15.",
    prices: [
      { label: "Hotel: Golden Villa, May Hotel or similar, two sharing", vnd: 3600000, unit: "per adult" },
      { label: "4-star hotel, two sharing (we confirm the hotel)", vnd: 3800000, unit: "per adult" },
    ],
    onRequest: ["Single room", "Limousine instead of the bus", "Children (this trip has its own child rule)"],
    noChildRule: true,
    holidays: "24–26 December, 31 December, 1 January, Lunar New Year (Tet), 30 April, 1 May and 2 September",
    photo: P("sapa-rice-terraces", "Rice terraces on the hillsides around Sapa"),
    duration: "2 days, 1 night",
    steps: [
      { time: "06:00–07:00", text: "Day 1: pick-up in Hanoi's Old Quarter, bus to Sapa." },
      { text: "Day 1: lunch in Sapa and hotel check-in." },
      { text: "Day 1: walk Cat Cat village, about 3 km down and 3 km back." },
      { text: "Day 1: dinner and a night in a Sapa hotel." },
      { text: "Day 2: breakfast at the hotel, then the Fansipan cable car and about 600 steps to the summit area." },
      { text: "Day 2: lunch in Sapa." },
      { time: "15:30", text: "Day 2: leave Sapa." },
      { time: "21:15", text: "Day 2: arrive in central Hanoi." },
    ],
    includes: [
      "Air-conditioned bus Hanoi–Sapa–Hanoi, with pick-up in Hanoi's Old Quarter",
      "Local guide in Sapa",
      "One night in a superior room in a Sapa hotel, two people sharing",
      "Meals in the programme: lunch and dinner on day 1, breakfast and lunch on day 2",
      "Fansipan cable car ticket",
      "Entrance fees in the programme",
    ],
    guestPhotos: [
      { src: "/b/img/g/guest-sapa-sun-plaza-station", alt: "A guest walking towards Sun Plaza, Sapa Station, in Sapa town" },
      { src: "/b/img/g/guest-sapa-mountain-view", alt: "Two guests looking out over the mountains near Sapa" },
      { src: "/b/img/g/guest-sapa-balcony-morning-mist", alt: "Morning mist over the mountains, seen from a balcony in Sapa" },
    ],
    guide: { href: "/travel/hanoi-to-sapa", label: "Hanoi to Sapa: bus, night train or van" },
    excludes: ["Drinks", "Single room supplement"],
    bring: ["Warm layers: Sapa and the Fansipan summit are much colder than Hanoi", "Walking shoes with grip", "Rain jacket"],
    confirm: [
      "Your hotel: Golden Villa, May Hotel or similar; for the 4-star option, the hotel name.",
      "Guide language for the walk.",
      "Any extra for a limousine instead of the standard bus.",
    ],
    faq: [
      { q: "How cold is Fansipan?", a: "The summit is about 3,147 m high (Vietnam's 2019 survey; older sources say 3,143 m) and much colder than Hanoi, close to freezing on winter days. Bring a warm jacket." },
      { q: "How much walking is there?", a: "About 6 km in Cat Cat on day 1, and about 600 steps from the cable car to the summit area on day 2." },
      { q: "Is 2 days enough for Sapa?", a: "It is enough for Cat Cat and Fansipan. For longer treks and homestays, ask us for a 3-day plan." },
      { q: "Will I see anything from Fansipan in winter?", a: "Not always. Fog is common from December to March. Clear mornings give the best chance, and this tour goes up at about 08:00." },
      { q: "Is the Fansipan cable car ticket included?", a: "Yes. The cable car ticket and the entrance fees in the programme are in the price. Drinks and the single room supplement are not." },
      { q: "Does the Fansipan cable car ever close?", a: "Yes, for yearly maintenance. In 2026 it closed from 21 to 27 September. We check your date before you pay." },
      { q: "How long is the bus from Hanoi to Sapa?", a: "Plan on about 6 hours. On day 2 the bus leaves Sapa around 15:30 and reaches central Hanoi around 21:15." },
      { q: "What is there to see in Cat Cat?", a: "Cat Cat is a H'mong village below Sapa town. The walk is about 3 km down and 3 km back, and the village has a small hydroelectric station that the French built in 1925." },
      { q: "What is special about the Fansipan cable car?", a: "It climbs 1,410 m between its two stations, a Guinness World Record according to its operator, and takes about 15 minutes." },
      { q: "Is the trip suitable for older guests or small children?", a: "The Cat Cat walk is about 6 km with a climb back. It is not suitable for guests who have difficulty walking or for children under 6." },
    ],
  },
  {
    code: "HN-NOIBAI",
    slug: "noi-bai-airport-private-car",
    area: "Noi Bai Airport car",
    name: "Noi Bai Airport private car to and from Hanoi",
    meta: "Hanoi · Noi Bai Airport · private car",
    title: "Noi Bai Airport Private Car to Hanoi | GoVietStay",
    description:
      "Private car between Noi Bai Airport and Hanoi. Pick-up at Terminal 1 or Terminal 2: your driver contacts you and waits with a name sign. About 40 minutes to central Hanoi.",
    answer:
      "A private car between Noi Bai International Airport and your Hanoi hotel. For arrivals, your driver waits outside the arrivals hall at Terminal 1 (domestic) or Terminal 2 (international), holding a sign with your name. The drive to central Hanoi takes about 40 minutes, depending on traffic.",
    prices: [
      { label: "4-seat car", vnd: 470000, unit: "per car, one way" },
      { label: "7-seat car", vnd: 540000, unit: "per car, one way" },
      { label: "16-seat van", vnd: 800000, unit: "per car, one way" },
    ],
    onRequest: [],
    tet: "car50",
    noChildRule: true,
    photo: {
      src: "/b/img/north/hn-noi-bai-terminal-2",
      alt: "Terminal 2, the international terminal at Noi Bai Airport, Hanoi",
      credit: { text: "Noi Bai Terminal 2: photo by Tycho (shansov.net), Wikimedia Commons, cropped", href: "https://commons.wikimedia.org/wiki/File:Noibai_New_Terminal.jpg", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
    },
    stepsHeading: "How the transfer works",
    cars: [
      { car: "4-seat car", guests: "3", luggage: "At least 2 suitcases; more depends on their size" },
      { car: "7-seat car", guests: "6", luggage: "At least 2 suitcases; more depends on their size" },
      { car: "16-seat van", guests: "15", luggage: "At least 2 suitcases; more depends on their size" },
    ],
    kind: "transfer",
    duration: "About 40 minutes to central Hanoi",
    steps: [
      { text: "Send your flight number and hotel." },
      { text: "Your driver contacts you and waits at arrivals, Terminal 1 or Terminal 2, with a name sign, free of charge until you are out, on the same day." },
      { text: "Private drive to your hotel, about 40 minutes." },
    ],
    includes: ["Private car and driver", "Name-sign meeting at Terminal 1 or Terminal 2 arrivals", "Free waiting until you are out, on the same day"],
    bring: ["Your flight number", "Your hotel name and address"],
    confirm: [
      "Any fee for night arrivals.",
      "Whether your bags fit the car you choose.",
    ],
    faq: [
      { q: "Where do I meet the driver?", a: "Outside the arrivals hall at Terminal 1 or Terminal 2. The driver holds a sign with your name. We send the exact meeting point with your confirmation." },
      { q: "Which car do I need?", a: "A 4-seat car takes up to 3 guests, a 7-seat car up to 6 and a 16-seat van up to 15. Each takes at least 2 suitcases; more depends on their size. Tell us your bags and we suggest the right car." },
      { q: "Do you pick up from domestic flights?", a: "Yes. We meet you at Terminal 1 for domestic flights and Terminal 2 for international flights." },
      { q: "Is a private car worth it?", a: "For one or two people with light bags, a ride app or the airport bus costs less. A booked car suits families, late arrivals and anyone who wants a driver waiting with a name sign and one fixed price." },
      { q: "What if my flight is late?", a: "Send us the flight number. Your driver waits free of charge until you are out, on the same day." },
      { q: "How do I avoid airport taxi scams?", a: "Do not follow anyone who offers a taxi inside the arrivals hall. Use a driver holding your name, or order the ride yourself in the app." },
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

/** David 29/12/2026: guests must see that holiday dates cost more or are priced differently. */
export const HOLIDAYS_GENERAL = "public holidays such as Lunar New Year (Tet), New Year, 30 April, 1 May and 2 September";
/**
 * Lunar New Year 2027 (operator: 5–8 February 2027). Selling surcharge per person,
 * set 29/12/2026; easy to change here.
 */
export const TET_2027 = { label: "Lunar New Year, 5–8 February 2027", dates: ["2027-02-05", "2027-02-06", "2027-02-07", "2027-02-08"], coach: 340000, limo: 400000, carPercent: 50 };
const vndTxt = (n: number) => n.toLocaleString("en-US") + " VND";
export const tetLine = (t: NorthTour): string | null => {
  if (t.tet === "coach-limo") return `${TET_2027.label}: add ${vndTxt(TET_2027.coach)} per person by standard coach, ${vndTxt(TET_2027.limo)} by limousine.`;
  if (t.tet === "group17") return `${TET_2027.label}: add ${vndTxt(TET_2027.coach)} per person, or ${vndTxt(TET_2027.limo)} in the small group of 17.`;
  if (t.tet === "car50") return `${TET_2027.label}: the car price is ${TET_2027.carPercent}% higher.`;
  return null;
};
const SAPA_MONTH_DAYS = ["12-24", "12-25", "12-26", "12-31", "01-01", "04-30", "05-01", "09-02"];
/** Vietnam's fixed-date public holidays, for tours where the operator gave no list. */
const PUBLIC_MONTH_DAYS = ["01-01", "04-30", "05-01", "09-02"];
/** "MM-DD" fixed holidays plus full "YYYY-MM-DD" Tet dates, for the form's date check (display only). */
export const holidayDates = (t: NorthTour) => [...(t.holidays ? SAPA_MONTH_DAYS : PUBLIC_MONTH_DAYS), ...TET_2027.dates];
export const holidayNote = (t: NorthTour) => {
  const tet = tetLine(t);
  return `Prices are for normal dates. On ${t.holidays ?? HOLIDAYS_GENERAL} the price is higher${tet ? ". " + tet + " Other holidays: we confirm the price for your date before any deposit." : "; we confirm the price for your date before any deposit."}`;
};

/** Operator's child rule (29/12/2026), by height; one child per two adults at these terms. */
export const CHILD_RULE = [
  { label: "Children under 1 m", text: "Free" },
  { label: "Children from 1 m to under 1.2 m", text: "50% of the adult price; sights tickets not included" },
  { label: "Children from 1.2 m", text: "Adult price" },
];
export const CHILD_NOTE = "These child prices apply to one child per two adults; a second child pays 50%. Tell us each child's height when you book.";
/** Ha Long day cruise follows the operator's programme: a second child pays the full adult price (David 29/12/2026 16:57). */
export const CHILD_NOTE_SECOND_FULL = "These child prices apply to one child per two adults; a second child pays the full adult price. Tell us each child's height when you book.";
export const childNote = (t: { secondChildFull?: boolean }) => (t.secondChildFull ? CHILD_NOTE_SECOND_FULL : CHILD_NOTE);

/** Hub page: comparison and questions before choosing (text checked 29/12/2026). */
export const NORTH_COMPARE = [
  { tour: "Hanoi city day", slug: "hanoi-city-day-tour", time: "About 8 hours", feet: "Easy walking", best: "First day in Hanoi, history", from: "840,000 VND per adult" },
  { tour: "Ninh Binh: Hoa Lu, Tam Coc", slug: "ninh-binh-hoa-lu-tam-coc-mua-cave", time: "11 to 12 hours, door to door", feet: "Cycling; Mua Cave, almost 500 steps, optional", best: "Rice fields and an easy 1.5-hour boat ride", from: "1,040,000 VND per adult" },
  { tour: "Ninh Binh: Bai Dinh, Trang An", slug: "ninh-binh-bai-dinh-trang-an-mua-cave", time: "About 12 hours, door to door", feet: "Temple walking; Mua Cave optional", best: "Caves, temples, a 2-hour boat ride", from: "1,310,000 VND per adult" },
  { tour: "Ha Long Bay day cruise", slug: "ha-long-bay-day-cruise", time: "About 13 hours, about 6 on the bay", feet: "Steps up to Sung Sot Cave; about 400 at Ti Top, optional", best: "Seeing the bay with only one day", from: "1,140,000 VND per adult" },
  { tour: "Sapa 2 days 1 night", slug: "sapa-2-days-cat-cat-fansipan", time: "2 days", feet: "About 6 km in Cat Cat, about 600 steps on Fansipan", best: "Mountains and villages", from: "3,600,000 VND per adult" },
];
export const NORTH_HUB_FAQ: NorthFaq[] = [
  { q: "Ha Long Bay or Ninh Binh for one day?", a: "Choose Ha Long Bay (also spelled Halong Bay) if the sea and the caves are your reason for coming north. It is the longer day, about 13 hours door to door with about 6 on the water. Choose Ninh Binh for a shorter drive, about 2 hours each way, a rowing boat between limestone peaks and more time on land." },
  { q: "Trang An or Tam Coc?", a: "Trang An is the longer boat ride, about 2 hours on our tour, through caves and past temples. Tam Coc is about 1.5 hours on an open river with rice fields, golden from late May to early June. If you want caves, take Trang An. If you want countryside and cycling, take Tam Coc." },
  { q: "Can I see Ha Long Bay and Ninh Binh on the same day?", a: "No. Each takes 11 to 13 hours from Hanoi. Give them a day each." },
  { q: "Which tour is easiest for older parents or children?", a: "The Hanoi city day has the least climbing. On both Ninh Binh tours you can skip Mua Cave and wait at the bottom. On the Ha Long cruise the Ti Top climb is optional, and you can stay on the beach." },
  { q: "Is two days enough for Sapa?", a: "It is enough for Cat Cat village and the Fansipan cable car. Most of day 1 morning and day 2 evening is on the road." },
  { q: "What happens in bad weather?", a: "The port authority, not the cruise company, decides whether Ha Long boats sail. If your boat cannot leave, we offer another date, a changed itinerary, a replacement activity, or a full or partial refund when you are eligible under your booking terms. In Sapa, fog is common from December to March and can hide the view from Fansipan." },
  { q: "When is the best time to visit the north?", a: "October to early December brings mild, drier weather. February to April can be misty on Ha Long Bay, and storms are most likely from June to October." },
  { q: "How many days do you need for northern Vietnam?", a: "Our tours fill five days: one in Hanoi, one in Ninh Binh, one on Ha Long Bay and two in Sapa. The Ha Long and Ninh Binh trips are long days of 11 to 13 hours, so add a rest day if you can. With one free day, choose one of the day trips." },
  { q: "Are Ha Long Bay and Trang An UNESCO World Heritage sites?", a: "Yes. Ha Long Bay was listed in 1994, and since 2023 the site also includes the Cat Ba Archipelago. Trang An in Ninh Binh was listed in 2014 for both its landscape and its history, and the site includes the old capital, Hoa Lu." },
  { q: "Can I cancel for free?", a: "For our day trips from Hanoi, yes, up to 24 hours before departure. For Sapa and the airport car, the terms in your confirmation apply. See our cancellation policy." },
];
export const NORTH_GUIDES = [
  { href: "/travel/hanoi-to-ninh-binh", label: "Hanoi to Ninh Binh: train, van or day tour" },
  { href: "/travel/hanoi-to-ha-long-bay", label: "Hanoi to Ha Long Bay: van, car or day cruise" },
  { href: "/travel/hanoi-to-sapa", label: "Hanoi to Sapa: bus, night train or van" },
];
