import BPiNetworkVietnam from "../../components/b/pages/BPiNetworkVietnam/BPiNetworkVietnam";
export const metadata = {
  title: "Pi Network Vietnam Travel | 10% Pioneer Welcome | GoVietStay",
  description:
    "A special GoVietStay landing page for Pi Pioneers travelling to Vietnam. 10% Pioneer welcome, local support, WhatsApp, Telegram, Google Reviews and trusted Vietnam travel guides.",
  alternates: {
    canonical: "https://www.govietstay.com/pi-network-vietnam",
  },
  openGraph: {
    title: "Pi Pioneer travelling to Vietnam? Welcome to GoVietStay",
    description:
      "Eight years of belief. One global community. 10% Pioneer welcome in Vietnam.",
    url: "https://www.govietstay.com/pi-network-vietnam",
    siteName: "GoVietStay",
    type: "website",
    images: [
      {
        url: "/pi-network/govietstay-pi-handshake.webp",
        width: 1254,
        height: 1254,
        alt: "GoVietStay and Pi Pioneer community",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoVietStay x Pi Pioneer Community",
    description:
      "Pi Pioneer travelling to Vietnam? Claim a 10% Pioneer welcome with GoVietStay.",
    images: ["/pi-network/govietstay-pi-handshake.webp"],
  },
};

const whatsapp =
  "https://wa.me/84937762607?text=Hello%20GoVietStay%2C%20I%20am%20a%20Pi%20Pioneer.%20I%20want%20to%20claim%20the%2010%25%20Pioneer%20welcome.%20Code%3A%20PI10";

const telegram = "https://t.me/govietstay_travel_bot";
const googleReviews = "https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic";

const destinations = [
  {
    code: "01",
    city: "PHU QUOC",
    title: "Pearl Island, planned around your trip.",
    copy:
      "Island hopping, airport transfer, family planning and weather-aware local support.",
    href: "/travel/phu-quoc-travel-guide",
  },
  {
    code: "02",
    city: "DA NANG",
    title: "Vietnam's coastal city with a trusted local base.",
    copy:
      "Ba Na Hills, beaches, airport transfer, private cars and Central Vietnam planning.",
    href: "/travel/da-nang-travel-guide",
  },
  {
    code: "03",
    city: "HOI AN",
    title: "Ancient streets, lantern evenings and local experiences.",
    copy:
      "Coconut Forest, basket boat, Ancient Town, food, lanterns and a practical evening route.",
    href: "/travel/hoi-an-day-trip-from-da-nang",
  },
  {
    code: "04",
    city: "HUE",
    title: "A full heritage day with time to understand it.",
    copy:
      "Imperial City, cultural context, Hai Van routing and joined or private options.",
    href: "/travel/hue-day-trip-from-da-nang",
  },
];

export default function PiNetworkVietnamPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Pi Network Vietnam Travel | GoVietStay",
    url: "https://www.govietstay.com/pi-network-vietnam",
    description:
      "Independent GoVietStay travel page welcoming Pi Pioneers visiting Vietnam.",
    mainEntity: {
      "@type": "Offer",
      name: "Pi Pioneer Welcome - PI10",
      description:
        "10% off eligible GoVietStay bookings for Pi Pioneers travelling to Vietnam.",
      url: "https://www.govietstay.com/pi-network-vietnam",
      seller: {
        "@type": "Organization",
        name: "GoVietStay",
        url: "https://www.govietstay.com",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* Design B; metadata and structured data unchanged. */}
      <BPiNetworkVietnam />
    </>
  );
}
