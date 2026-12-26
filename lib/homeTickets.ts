// Attraction tickets shown on the English homepage. Moved here unchanged from app/HomeClient.tsx
// so the B homepage and the old component read one list.
export type TicketPackage = {
  name: string;
  officialPrice?: number;
  govietstayPrice: number;
  details?: string;
  /** No verified operator gate price yet (#42 8070626909): the B home shows "Check current price". */
  quoteOnly?: boolean;
  /** Last day (VN date, YYYY-MM-DD) the listed operator price is officially published for. After it, the B home shows "Check current price". */
  validUntil?: string;
};

export type TicketAttraction = {
  icon: string;
  title: string;
  location: string;
  description: string;
  packages: TicketPackage[];
  notes: string[];
  keywords: string[];
};

export const TICKET_EXCHANGE_RATE = 26000;
export const formatTicketVND = (value: number) => value.toLocaleString("en-US") + " VND";
export const formatTicketUSD = (value: number) => "$" + Math.round(value / TICKET_EXCHANGE_RATE);
export const ticketWhatsAppLink = (message: string) =>
  "https://wa.me/84937762607?text=" + encodeURIComponent(message);

export const ticketAttractions: TicketAttraction[] = [
  {
    icon: "🌉",
    title: "Ba Na Hills & Golden Bridge Tickets",
    location: "Da Nang",
    description:
      "GoVietStay Ba Na Hills tickets with fast confirmation, clear local guidance and support before, during and after the trip.",
    packages: [
      {
        name: "Cable Car - Adult / International",
        officialPrice: 1000000,
        govietstayPrice: 980000,
        details: "Golden Bridge, Fantasy Park and main sightseeing areas.",
      },
      {
        name: "Cable Car - Child / International",
        officialPrice: 800000,
        govietstayPrice: 780000,
        details: "For children from 1m to under 1.4m.",
      },
      {
        name: "Cable Car + Buffet - Adult",
        officialPrice: 1300000,
        govietstayPrice: 1280000,
        details: "Cable car ticket with buffet lunch package.",
      },
      {
        name: "Cable Car + Buffet - Child",
        officialPrice: 1000000,
        govietstayPrice: 980000,
        details: "Child buffet package from 1m to under 1.4m.",
      },
      {
        name: "Cable Car + Food Voucher - Adult",
        officialPrice: 1250000,
        govietstayPrice: 1230000,
        details: "Includes food voucher according to Sun World policy.",
        quoteOnly: true,
      },
      {
        name: "Local Resident Cable Car - Adult",
        officialPrice: 650000,
        govietstayPrice: 630000,
        details: "For Da Nang / Quang Nam residents with valid ID.",
      },
      {
        name: "Local Resident Cable Car - Child",
        officialPrice: 550000,
        govietstayPrice: 530000,
        details: "For local children with valid documents.",
      },
    ],
    notes: [
      "Children under 1m are usually free according to operator policy.",
      "Prices can change depending on Sun World policy and seasonal updates.",
      "GoVietStay supports ticket checking, timing advice, transport and WhatsApp assistance during the whole trip.",
    ],
    keywords: ["Ba Na Hills Ticket", "Golden Bridge Tour", "Da Nang Tours"],
  },
  {
    icon: "🎭",
    title: "Hoi An Memories Show Tickets",
    location: "Hoi An",
    description:
      "Hoi An Memories Land and the famous outdoor Hoi An Memories Show with GoVietStay local support and smooth booking assistance.",
    packages: [
      {
        name: "Memories Land Ticket - Adult",
        officialPrice: 100000,
        govietstayPrice: 80000,
      },
      {
        name: "Memories Land Ticket - Child",
        officialPrice: 50000,
        govietstayPrice: 30000,
        quoteOnly: true,
      },
      {
        name: "Show ECO Seat - Adult",
        officialPrice: 600000,
        govietstayPrice: 580000,
      },
      {
        name: "Show HIGH Seat - Adult",
        officialPrice: 750000,
        govietstayPrice: 730000,
      },
      {
        name: "Show VIP Seat - Adult",
        officialPrice: 1200000,
        govietstayPrice: 1180000,
      },
      {
        name: "Show ECO Seat - Child",
        officialPrice: 300000,
        govietstayPrice: 280000,
      },
      {
        name: "Show HIGH Seat - Child",
        officialPrice: 375000,
        govietstayPrice: 355000,
      },
      {
        name: "Show VIP Seat - Child",
        officialPrice: 600000,
        govietstayPrice: 580000,
      },
    ],
    notes: [
      "Show time is usually 20:00 - 21:00, except selected closing days.",
      "GoVietStay can arrange car transfer between Da Nang and Hoi An.",
      "We support seat selection guidance, ticket confirmation and local help before and after the show.",
    ],
    keywords: ["Hoi An Memories Show", "Hoi An Tours", "Hoi An Tickets"],
  },
  {
    icon: "🎡",
    title: "VinWonders Nam Hoi An Tickets",
    location: "Hoi An / Quang Nam",
    description:
      "Theme park, safari, river safari and family entertainment tickets with clear GoVietStay pricing and local travel support.",
    packages: [
      {
        name: "Entrance Ticket - Adult",
        officialPrice: 650000,
        govietstayPrice: 630000,
      },
      {
        name: "Entrance Ticket - Child / Senior",
        officialPrice: 450000,
        govietstayPrice: 430000,
      },
      {
        name: "Entrance + Buffet - Adult",
        officialPrice: 950000,
        govietstayPrice: 930000,
        quoteOnly: true,
      },
      {
        name: "Entrance + Buffet - Child",
        officialPrice: 600000,
        govietstayPrice: 580000,
        quoteOnly: true,
      },
      {
        name: "Entrance + Buggy + Buffet - Adult",
        officialPrice: 1080000,
        govietstayPrice: 1060000,
        quoteOnly: true,
      },
      {
        name: "Entrance + Buggy - Adult",
        officialPrice: 780000,
        govietstayPrice: 760000,
        quoteOnly: true,
      },
      {
        name: "Afternoon Ticket - Adult",
        officialPrice: 450000,
        govietstayPrice: 430000,
      },
      {
        name: "Afternoon Ticket - Child / Senior",
        officialPrice: 340000,
        govietstayPrice: 320000,
      },
    ],
    notes: [
      "Children under 1m are usually free according to operator policy.",
      "Afternoon ticket and buffet conditions can change by date.",
      "GoVietStay supports transfer advice from Da Nang or Hoi An and quick WhatsApp confirmation.",
    ],
    keywords: ["VinWonders Nam Hoi An", "Hoi An Tours", "Family Activities"],
  },
  {
    icon: "🚤",
    title: "Han River Cruise Tickets",
    location: "Da Nang",
    description:
      "Evening cruise tickets for Han River, Dragon Bridge views and Da Nang night scenery with GoVietStay support.",
    packages: [
      {
        name: "Han River Cruise - Adult",
        govietstayPrice: 170000,
        details: "Popular evening cruise option in Da Nang.",
        quoteOnly: true,
      },
      {
        name: "Han River Cruise - Child",
        govietstayPrice: 120000,
        details: "Child policy depends on cruise operator.",
        quoteOnly: true,
      },
    ],
    notes: [
      "Best on Friday, Saturday and Sunday if guests want Dragon Bridge fire and water show.",
      "Boarding time and pier location will be sent clearly via WhatsApp.",
      "GoVietStay supports guests before boarding and during schedule changes.",
    ],
    keywords: ["Han River Cruise", "Da Nang Tours", "Dragon Bridge"],
  },
  {
    icon: "🖼️",
    title: "3D Art Museum Tickets",
    location: "Da Nang",
    description:
      "A fun indoor photo stop for families, kids and rainy-day plans in Da Nang.",
    packages: [
      { name: "3D Art Museum - Adult", govietstayPrice: 160000, quoteOnly: true },
      { name: "3D Art Museum - Child", govietstayPrice: 120000, quoteOnly: true },
    ],
    notes: [
      "Good backup activity when the weather is rainy or too hot.",
      "GoVietStay can combine this with private car service or city route planning.",
    ],
    keywords: ["Da Nang Attractions", "Da Nang Tickets", "Family Activities"],
  },
  {
    icon: "♨️",
    title: "Nui Than Tai Hot Springs Tickets",
    location: "Da Nang Mountain Area",
    description:
      "Hot springs, water park and mountain relaxation packages for families and groups.",
    packages: [
      {
        name: "Standard Package - Adult",
        officialPrice: 490000,
        validUntil: "2026-12-31",
        govietstayPrice: 451000,
        details: "Popular Nui Than Tai entrance package.",
      },
      {
        name: "Standard Package - Child",
        officialPrice: 245000,
        validUntil: "2026-12-31",
        govietstayPrice: 216000,
        details: "Child rate from operator reference.",
      },
      {
        name: "Tich Loc Package - Adult",
        officialPrice: 755000,
        validUntil: "2026-12-31",
        govietstayPrice: 667000,
      },
      {
        name: "Tich Loc Package - Child",
        officialPrice: 377500,
        validUntil: "2026-12-31",
        govietstayPrice: 324000,
      },
      {
        name: "Duong Tue Phat Thu Package - Adult",
        officialPrice: 390000,
        validUntil: "2026-12-31",
        details: "For use after 14:00.",
        govietstayPrice: 322000,
      },
      {
        name: "Duong Tue Phat Thu Package - Child",
        officialPrice: 195000,
        validUntil: "2026-12-31",
        details: "For use after 14:00.",
        govietstayPrice: 151000,
      },
      {
        name: "Nap Khi Package - Adult",
        officialPrice: 670000,
        validUntil: "2026-12-31",
        govietstayPrice: 593000,
      },
      {
        name: "Nap Khi Package - Child",
        officialPrice: 335000,
        validUntil: "2026-12-31",
        govietstayPrice: 286500,
      },
      {
        name: "Nap Khi + Lunch Package - Adult",
        officialPrice: 843000,
        validUntil: "2026-12-31",
        govietstayPrice: 823000,
        quoteOnly: true,
      },
      {
        name: "Nap Khi + Lunch Package - Child",
        officialPrice: 421500,
        validUntil: "2026-12-31",
        govietstayPrice: 401500,
        quoteOnly: true,
      },
      {
        name: "One Day Tour Package - Adult",
        officialPrice: 843000,
        validUntil: "2026-12-31",
        govietstayPrice: 823000,
        quoteOnly: true,
      },
      {
        name: "One Day Tour Package - Child",
        officialPrice: 422000,
        validUntil: "2026-12-31",
        govietstayPrice: 402000,
        quoteOnly: true,
      },
    ],
    notes: [
      "Prices follow the 2026 Nui Than Tai list on the Da Nang city tourism portal (14/04/2026). 2027 rates are confirmed before you pay.",
      "Children under 1m enter free; children from 1m to under 1.4m pay 50% of the adult price.",
      "Opening hours are usually 08:00 - 17:00.",
      "GoVietStay can arrange private car transfer, ticket confirmation and full local support for families or groups.",
    ],
    keywords: ["Nui Than Tai", "Da Nang Tours", "Hot Springs"],
  },
];
