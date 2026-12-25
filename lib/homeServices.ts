// Practical services on the English homepage. Moved unchanged from app/HomeClient.tsx.
export type Service = {
  icon: string;
  title: string;
  description: string;
  price: string;
  details: string[];
  bestFor: string[];
  note: string;
};

export const services: Service[] = [
  {
    icon: "🎫",
    title: "Tickets & Attractions",
    description:
      "Attraction tickets at the listed price, with local help to choose the right ticket, time and transfer.",
    price: "Listed ticket prices, confirmed before you pay",
    details: [
      "Ba Na Hills & Golden Bridge tickets",
      "Hoi An Memories Show tickets",
      "VinWonders Nam Hoi An tickets",
      "Han River Cruise and 3D Art Museum tickets",
      "Nui Than Tai, Coconut Forest and other attraction support",
      "Fast confirmation via WhatsApp / Zalo / Email",
      "Support before, during and after the trip",
    ],
    bestFor: [
      "Self-guided travelers",
      "Families who need clear instructions",
      "Guests comparing official ticket prices",
      "Travelers who want a local person to support the whole process",
    ],
    note: "Ticket prices may change without prior notice from operators. GoVietStay confirms the latest rate before booking.",
  },
  {
    icon: "🚘",
    title: "Da Nang Airport Transfer",
    description:
      "Private airport pickup and drop-off with trusted local drivers and clear WhatsApp support.",
    price: "Price per vehicle in the private car table; confirmed before you pay",
    details: [
      "Da Nang Airport pickup and drop-off",
      "Da Nang Airport to hotel in Da Nang, Hoi An or Hue",
      "4-seat, 7-seat and 16-seat vehicles available",
      "Clear meeting point and driver information before arrival",
      "Flight-time based pickup support",
    ],
    bestFor: [
      "First-time visitors",
      "Families with luggage",
      "Late-night or early-morning flights",
      "Travelers who want a smooth arrival",
    ],
    note: "Send flight number, arrival time, hotel name and number of guests. GoVietStay will suggest the correct vehicle.",
  },
  {
    icon: "🚗",
    title: "Private Car Service",
    description:
      "Flexible private cars for Da Nang, Hoi An, Hue, Hai Van Pass and custom day trips.",
    price: "Per-vehicle prices for 22 routes in the private car table; other routes quoted",
    details: [
      "4-seat car for 1-3 guests",
      "7-seat car for 4-6 guests",
      "16-seat van for 7-14 guests",
      "Custom route planning for sightseeing, transfers and day trips",
      "Clean vehicle, friendly driver and WhatsApp support",
    ],
    bestFor: [
      "Private tours",
      "Families",
      "Small groups",
      "Travelers who dislike fixed group schedules",
    ],
    note: "Prices can change by date, route, waiting time and vehicle availability. Contact GoVietStay for the best quote.",
  },
  {
    icon: "🏝️",
    title: "Private Tours Vietnam",
    description:
      "Da Nang Tours, Hoi An Tours, Hue Tours and custom Central Vietnam experiences with local care.",
    price: "Contact for private tour price",
    details: [
      "Golden Bridge Tour and Ba Na Hills Tour",
      "Cham Island Tour and snorkeling support",
      "Hoi An Ancient Town, Memories Show and Coconut Forest",
      "Hue Imperial City and heritage route",
      "Private guide, private car and flexible itinerary options",
    ],
    bestFor: [
      "Families with elderly guests",
      "Couples",
      "Groups of friends",
      "Travelers who want comfort and trust",
    ],
    note: "GoVietStay designs private tours around guest pace, language, pickup location and travel style.",
  },
  {
    icon: "📶",
    title: "Tourist SIM & eSIM",
    description: "Stay connected from the moment you arrive in Vietnam.",
    price: "Popular package: 5GB/day, 100 free minutes, 30 days validity",
    details: [
      "VN SKY tourist SIM support",
      "5GB/day data package option",
      "100 free domestic mobile minutes depending on package",
      "30 days validity",
      "Delivery or pickup support in Da Nang when available",
      "Setup guidance for WhatsApp, Grab and Google Maps",
    ],
    bestFor: [
      "International travelers",
      "Remote workers",
      "Families needing navigation",
      "Guests using WhatsApp, Grab and Google Maps",
    ],
    note: "Carrier packages can change. GoVietStay checks current SIM availability before confirmation.",
  },
  {
    icon: "💬",
    title: "Local Travel Support & WhatsApp Travel Assistant",
    description:
      "Real local assistance before, during and after the journey — not only ticket selling.",
    price: "Free first consultation on WhatsApp",
    details: [
      "Tour planning and timing advice",
      "Restaurant and local food recommendations",
      "Ticket booking and vehicle coordination",
      "English, Russian and local Vietnamese support",
      "Help when plans change because of weather or schedule issues",
      "Support before arrival, during the trip and even after the journey",
    ],
    bestFor: [
      "First-time Vietnam travelers",
      "Travelers needing local confidence",
      "Guests comparing tour, ticket and car options",
      "People who prefer real human support",
    ],
    note: "GoVietStay focuses on helping first, recommending second and selling later.",
  },
];
