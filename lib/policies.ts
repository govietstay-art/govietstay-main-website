/**
 * GoVietStay customer policies: the ONE canonical source for booking,
 * payment, cancellation and privacy terms.
 *
 * Landing pages, /social, the Telegram bot, the Mini App and /pay/[token]
 * should link to these pages instead of writing their own terms.
 *
 * Source: owner brief "GoVietStay – Booking, Payment & Cancellation Policy"
 * (2026-12-11), checked against /pay/[token] and the Admin booking fields.
 *
 * Status "draft" renders a review banner and noindex. Switch to "published"
 * and set effectiveDate only after the owner approves the wording.
 */

export type PolicySlug = "booking-policy" | "payment-policy" | "cancellation-policy" | "privacy-policy";

export const POLICY_META = {
  version: "1.1",
  status: "published" as "draft" | "published",
  /** ISO date; set on approval. */
  effectiveDate: "2026-12-11" as string | null,
  updatedDate: "2026-12-11",
  business: "GoVietStay",
  founded: "2024",
  baseCity: "Da Nang, Vietnam",
  email: "govietstay@gmail.com",
  whatsapp: "+84 937 762 607",
  whatsappUrl: "https://wa.me/84937762607",
  website: "https://www.govietstay.com",
};

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: [string, string]; rows: [string, string][] }
  | { type: "note"; text: string };

export type PolicySection = { id: string; heading: string; blocks: PolicyBlock[] };

export type Policy = {
  slug: PolicySlug;
  navLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  sections: PolicySection[];
  faq: { q: string; a: string }[];
};

const p = (text: string): PolicyBlock => ({ type: "p", text });
const ul = (...items: string[]): PolicyBlock => ({ type: "ul", items });

export const POLICIES: Record<PolicySlug, Policy> = {
  "booking-policy": {
    slug: "booking-policy",
    navLabel: "Booking",
    title: "Booking Policy",
    metaTitle: "Booking Policy | GoVietStay",
    metaDescription:
      "How booking with GoVietStay works: free travel advice, what every quote includes, when a booking is confirmed and how itinerary changes are handled.",
    summary:
      "Advice is free and you never have to book a tour to get it. Every quote lists the total price, what is and is not included, and the payment and cancellation terms before you confirm.",
    sections: [
      {
        id: "principles",
        heading: "Our principles",
        blocks: [
          p("GoVietStay works on four principles: transparency, flexibility, trust and responsibility. We respect your choices, we do not add costs you do not need, and we give you complete information before you confirm any service."),
        ],
      },
      {
        id: "free-advice",
        heading: "What is free",
        blocks: [
          p("You do not pay for:"),
          ul(
            "Vietnam travel information and advice.",
            "A personalised itinerary built with you.",
            "Joining the GoVietStay travel communities.",
            "Using our free travel tools.",
            "A free eSIM for first-time visitors to Vietnam, when the published conditions are met.",
          ),
          p("You do not have to book a tour or buy a service to receive free advice. You can travel independently and book only the services you need."),
        ],
      },
      {
        id: "quotes",
        heading: "What every quote includes",
        blocks: [
          ul(
            "Total price of the service.",
            "Number of guests.",
            "Itinerary.",
            "Services included.",
            "Services not included.",
            "Any surcharges.",
            "Payment terms.",
            "Change and cancellation terms.",
          ),
          p("Before a booking is confirmed, prices can change with the season and with the availability of rooms, vehicles, tickets and suppliers. After a booking is confirmed, we honour the agreed price and terms, unless both sides agree to a change or the change was set out in the booking terms in advance."),
          p("We never add a cost without telling you first."),
        ],
      },
      {
        id: "steps",
        heading: "How a booking works",
        blocks: [
          {
            type: "ol",
            items: [
              "You send us your request.",
              "We confirm the itinerary, the price and availability.",
              "We agree the booking terms together.",
              "We send you a personal payment link from our system. Official payment links always look like https://www.govietstay.com/pay/… .",
              "You choose a payment method.",
              "We verify the payment.",
              "We send your official booking confirmation.",
              "You pay the balance as agreed.",
            ],
          },
          { type: "note", text: "Sending a booking request, opening a payment page or sending a photo of a receipt does not by itself mean the payment has been received. Your booking is secured when we confirm it." },
        ],
      },
      {
        id: "confirmation",
        heading: "When your booking is confirmed",
        blocks: [
          p("A booking is confirmed when:"),
          ul(
            "the service details are agreed;",
            "the supplier or our operations team has confirmed availability;",
            "the deposit has been verified, or GoVietStay has approved in writing that no deposit is needed;",
            "you have accepted the booking terms.",
          ),
          p("You receive the confirmation on the channel we agreed (for example WhatsApp, Telegram, LINE or email). It shows your booking code, your name, the service dates, the itinerary, the number of guests, the total price, the amount received, the balance, the payment terms and how to reach us."),
        ],
      },
      {
        id: "changes",
        heading: "Changing your itinerary",
        blocks: [
          p("We help you adjust your plans whenever we can, for example after a weather change, a flight or cruise schedule change, a different number of guests, a new pickup time or a change in what you want to see."),
          p("Whether a change is possible depends on availability, the supplier and the real costs involved. We tell you about any extra cost or alternative before you decide."),
        ],
      },
      {
        id: "weather",
        heading: "Weather and events outside our control",
        blocks: [
          p("Your safety comes first. If a service cannot go ahead because of dangerous weather, a decision by the authorities or another event outside anyone's control, we tell you and help you choose between:"),
          ul(
            "adjusting the itinerary;",
            "moving the service to another date;",
            "replacing it with a suitable activity;",
            "a full or partial refund, when you are eligible under your booking terms.",
          ),
        ],
      },
      {
        id: "third-party",
        heading: "Services provided by partners",
        blocks: [
          p("Some services are delivered by hotels, cruise lines, airlines, tour operators or local partners. We tell you who provides each service and what our role is. Within that role, we help you contact the provider, check information and solve problems. We do not use general disclaimers to avoid our own responsibilities to you."),
        ],
      },
    ],
    faq: [
      { q: "Do I have to book a tour to get advice or an itinerary?", a: "No. Travel advice and a personalised itinerary are free, with no obligation to book." },
      { q: "When is my booking confirmed?", a: "When the details are agreed, availability is confirmed, the deposit is verified (or waived in writing) and you have accepted the terms. You then receive a written confirmation with your booking code." },
      { q: "Can the price change after I book?", a: "Not without your agreement. Prices can change before confirmation; after confirmation we honour the agreed price and terms." },
    ],
  },

  "payment-policy": {
    slug: "payment-policy",
    navLabel: "Payment",
    title: "Payment Policy",
    metaTitle: "Payment Policy: Deposit, Methods & Fees | GoVietStay",
    metaDescription:
      "GoVietStay payment terms: standard 30% deposit, accepted payment methods, currencies and fees, and how to pay safely through official payment links.",
    summary:
      "Standard tours and services take a 30% deposit and 70% balance. You pay only through a personal GoVietStay payment link or details we confirm, and any fee is shown before you pay.",
    sections: [
      {
        id: "deposit",
        heading: "Standard deposit",
        blocks: [
          p("For standard tours and travel services:"),
          ul("Deposit: 30% of the total booking value.", "Balance: 70%."),
          p("We agree when the balance is due for each booking, usually when the service starts or on the payment schedule in your confirmation."),
          { type: "table", head: ["Example", "Amount"], rows: [["Total booking value", "10,000,000 VND"], ["Deposit 30%", "3,000,000 VND"], ["Balance 70%", "7,000,000 VND"]] },
          p("The deposit secures your place, vehicles, staff, tickets and related services."),
        ],
      },
      {
        id: "special",
        heading: "Services with different terms",
        blocks: [
          p("Hotels and resorts, long-stay apartments, cruises, flights, tickets with special conditions, peak-season services and services from third-party providers can need different terms, such as a 50% deposit, full payment in advance or payment in stages."),
          p("Any term that differs from the standard 30% is explained clearly and agreed with you before the booking is confirmed."),
        ],
      },
      {
        id: "flexible",
        heading: "If paying from abroad is difficult",
        blocks: [
          p("We serve travellers from many countries, and international payments are not always easy. In suitable cases we can consider a different payment method, a later due date, a lower deposit, no deposit, or payment on arrival or when the service starts."),
          p("These are exceptions, not standard terms. They apply only when GoVietStay confirms them to you in writing."),
        ],
      },
      {
        id: "methods",
        heading: "Payment methods",
        blocks: [
          p("Your personal payment page shows the methods available for your booking:"),
          ul(
            "Vietnamese bank transfer in VND, by VietQR or bank account details shown on your payment page.",
            "International bank transfer with Wise, Revolut or your bank, to the account shown on your payment page.",
            "PayPal or an eligible Visa / Mastercard, when this option is enabled for your booking. A processing fee of up to 4.4% may apply to PayPal and card payments; if it does, your payment page shows it before you pay.",
          ),
          p("Availability depends on your country, your bank and the payment provider. We announce new payment methods only after we have checked that they work in practice."),
        ],
      },
      {
        id: "currency",
        heading: "Currency and exchange rates",
        blocks: [
          p("VND (Vietnamese dong) is our base currency. Prices shown in USD, EUR, RUB, TWD, KRW or other currencies are for reference only, unless your payment request states a confirmed amount in that currency. Exchange rates and conversion fees can depend on your bank or payment provider."),
          p("Your payment page shows the booking value in VND, the amount to pay now, the remaining balance and, where it applies, a reference exchange rate."),
        ],
      },
      {
        id: "fees",
        heading: "Payment fees",
        blocks: [
          p("PayPal and card payments may carry a processing fee of up to 4.4%. Whether it applies is agreed for each booking: when it does, your payment page shows the fee and the total before you pay; otherwise GoVietStay covers it. Bank transfers (VietQR, Wise, Revolut or your bank) have no GoVietStay fee, but your bank or provider may charge its own transfer fee or exchange-rate margin."),
          p("We tell you before you pay about any fee you are expected to cover. In some cases GoVietStay covers part or all of the fee."),
          p("We do not charge hidden fees, and we never ask you to pay an extra amount that was not agreed."),
        ],
      },
      {
        id: "security",
        heading: "Paying safely",
        blocks: [
          p("GoVietStay will never ask you for:"),
          ul(
            "your bank password, PIN or one-time code (OTP);",
            "your full card details by message;",
            "your PayPal password or e-wallet login.",
          ),
          p("Pay only through a link, account or method that GoVietStay has confirmed to you. Our payment links always start with https://www.govietstay.com/pay/. If you receive an unusual payment request, check it with us first on WhatsApp or another official channel."),
        ],
      },
    ],
    faq: [
      { q: "How much deposit do I pay?", a: "30% of the booking value for standard tours and services, with the 70% balance paid as agreed. Some services, such as hotels, cruises or flights, can need different terms, which we explain before you confirm." },
      { q: "Can I pay with a card or PayPal?", a: "Yes, when that option is enabled for your booking. PayPal and card payments may carry a processing fee of up to 4.4%, which we agree with you and show on your payment page before you pay. Bank transfers by VietQR, Wise or Revolut have no GoVietStay fee." },
      { q: "How do I know a payment request is genuine?", a: "Official links start with https://www.govietstay.com/pay/ and are sent to you personally after we confirm your booking details. If anything looks unusual, message us on WhatsApp before paying." },
    ],
  },

  "cancellation-policy": {
    slug: "cancellation-policy",
    navLabel: "Cancellation & refunds",
    title: "Cancellation & Refund Policy",
    metaTitle: "Cancellation & Refund Policy | GoVietStay",
    metaDescription:
      "How cancellations and refunds work at GoVietStay: terms by service type, weather cancellations, cruise passengers and how refunds are calculated and paid.",
    summary:
      "Day tours can be cancelled free of charge up to 24 hours before departure. Hotels, flights, tickets and cruises follow the provider's terms, which we confirm in your booking before you pay.",
    sections: [
      {
        id: "by-service",
        heading: "Cancellation terms by service",
        blocks: [
          {
            type: "table",
            head: ["Service", "Which terms apply"],
            rows: [
              ["Day tours (private and join-in)", "Free cancellation at least 24 hours before departure. 50% of the booking total 12–24 hours before departure. 100% less than 12 hours before departure, or no-show."],
              ["Car services and multi-day programmes", "The cancellation terms confirmed in your booking."],
              ["Hotels, resorts and apartments", "The room booking and cancellation conditions confirmed to you."],
              ["Flights and attraction tickets", "The conditions of the airline or ticket issuer."],
              ["Cruises (boat trips)", "The conditions of the cruise operator that you accepted."],
              ["Cruise-ship passengers on shore excursions", "Special handling when the ship changes port, cannot dock or changes its time in port. See below."],
            ],
          },
          p("If your booking confirmation states different terms, those terms apply. Where you agreed separate terms with us, we do not apply standard cancellation fees on top of them."),
        ],
      },
      {
        id: "cruise",
        heading: "Cruise-ship passengers",
        blocks: [
          p("Cruise schedules can change at short notice. If your ship changes port, does not dock, or changes its arrival or departure time, contact us as soon as you know. We adjust the excursion where we can and agree the outcome with you, in line with the terms confirmed in your booking."),
        ],
      },
      {
        id: "weather",
        heading: "Weather and safety",
        blocks: [
          p("If a service cannot go ahead because of dangerous weather, a decision by the authorities or another event outside anyone's control, we offer you a change of itinerary, another date, a suitable replacement activity, or a full or partial refund when you are eligible under your booking terms."),
        ],
      },
      {
        id: "refunds",
        heading: "How refunds work",
        blocks: [
          {
            type: "ol",
            items: [
              "We check the booking and the payment.",
              "We work out the refund under the terms you agreed.",
              "We tell you the refund amount and any valid deductions.",
              "Where possible, we refund to the original payment method.",
              "We send you confirmation once the refund is made.",
            ],
          },
          p("How long the money takes to reach you depends on the payment method, your bank and the payment provider. We do not deduct any fee that is not set out in your booking terms or allowed by applicable rules."),
        ],
      },
    ],
    faq: [
      { q: "Is there a free cancellation period?", a: "For day tours, yes: cancel at least 24 hours before departure at no charge. Between 12 and 24 hours the fee is 50%, and under 12 hours or no-show it is 100%. Hotels, flights, tickets and cruises follow the provider's terms confirmed in your booking." },
      { q: "What happens if my tour is cancelled because of the weather?", a: "We offer another date, a changed itinerary, a replacement activity, or a full or partial refund when you are eligible under your booking terms." },
      { q: "How will I get my refund?", a: "Where possible, to the method you paid with. We confirm the amount first and send you confirmation when it is paid." },
    ],
  },

  "privacy-policy": {
    slug: "privacy-policy",
    navLabel: "Privacy",
    title: "Privacy Policy",
    metaTitle: "Privacy Policy | GoVietStay",
    metaDescription:
      "What personal data GoVietStay collects, why, who processes it, how long we keep it and how to ask us to see or delete it.",
    summary:
      "We use your details only to plan and deliver your trip and to improve our website. We do not sell your data, and you can ask us to see or delete it at any time.",
    sections: [
      {
        id: "collect",
        heading: "What we collect",
        blocks: [
          ul(
            "Details you give us in a form or message: your name, contact details (phone, WhatsApp, email or messenger account), travel dates, number of guests, hotel and your message.",
            "Booking and payment records: booking code, services, amounts, payment status and payment references. We do not receive or store your full card details; card and PayPal payments are processed by the payment provider.",
            "Website usage: pages visited, the referring site and campaign tags, device, browser, operating system, approximate city, and a random visitor and session identifier. If you came through a partner's link, we record the partner code so the partner is credited.",
          ),
        ],
      },
      {
        id: "why",
        heading: "Why we use it",
        blocks: [
          ul(
            "To answer your questions and prepare quotes and itineraries.",
            "To deliver and support your booking, including sharing the needed details with the driver, guide, hotel or supplier who provides your service.",
            "To verify payments and keep accounting records.",
            "To understand how the website is used and improve it.",
          ),
        ],
      },
      {
        id: "processors",
        heading: "Services that process data for us",
        blocks: [
          ul(
            "Website hosting: Vercel.",
            "Database for enquiries and bookings: Supabase.",
            "Analytics: Google Tag Manager / Google Analytics and Yandex Metrica (including click maps and session replay).",
            "Messaging apps you choose to contact us on: WhatsApp, Telegram, LINE, KakaoTalk and others.",
            "Payment providers: banks, Wise, Revolut and PayPal, under their own privacy terms.",
          ),
          p("We do not sell your personal data."),
        ],
      },
      {
        id: "rights",
        heading: "Your choices",
        blocks: [
          p("You can ask us to show, correct or delete your personal data by emailing govietstay@gmail.com or messaging us on WhatsApp. We may need to keep booking and payment records for as long as accounting rules require."),
          p("You can block or delete cookies in your browser settings. The website still works without analytics cookies."),
        ],
      },
      {
        id: "community",
        heading: "Community groups",
        blocks: [
          p("Messages you post in our public groups (for example the LINE community or KakaoTalk group) are visible to other members. Never post card details, passwords or one-time codes in a group."),
        ],
      },
    ],
    faq: [
      { q: "Does GoVietStay sell my data?", a: "No." },
      { q: "How do I ask for my data to be deleted?", a: "Email govietstay@gmail.com or message us on WhatsApp. We delete it except records we must keep for accounting." },
    ],
  },
};

export const POLICY_ORDER: PolicySlug[] = ["booking-policy", "payment-policy", "cancellation-policy", "privacy-policy"];
