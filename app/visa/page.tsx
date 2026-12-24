import PublicInquiryForm from "../../components/PublicInquiryForm";
import BVisa from "../../components/b/pages/BVisa/BVisa";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import VisaPlanner from "./VisaPlanner";
import VisaHelpGuide, { faqsJsonLd } from "./VisaHelpGuide";
import VisaQuickQuote from "./VisaQuickQuote";
import VisaTrustStories from "./VisaTrustStories";
import VisaEntryApproval from "./VisaEntryApproval";
import { fastTrackPrices, urgentPrices, getVisaPrice } from "./prices";

export const metadata: Metadata = {
  title: "Vietnam Visa Assistance",
  description:
    "Vietnam e-Visa and urgent visa assistance from GoVietStay. Real traveler stories, personal support during stressful airport moments and clear next steps.",
  alternates: {
    canonical: "https://www.govietstay.com/visa",
    languages: {
      en: "https://www.govietstay.com/visa",
      "zh-CN": "https://www.govietstay.com/cn/vietnam-evisa-chinese-passport",
      "tr-TR": "https://www.govietstay.com/tr/visa",
      "pl-PL": "https://www.govietstay.com/pl/visa",
      "nl-NL": "https://www.govietstay.com/nl/visa",
      "ro-RO": "https://www.govietstay.com/ro/visa",
      "uk-UA": "https://www.govietstay.com/uk/visa",
      "x-default": "https://www.govietstay.com/visa",
    },
  },
  openGraph: {
    title: "Vietnam Visa Assistance | GoVietStay",
    description:
      "Trusted local support for Vietnam e-Visas, urgent processing and airport fast track.",
    url: "https://www.govietstay.com/visa",
    siteName: "GoVietStay",
    type: "website",
    images: [{ url: "/brand/govietstay-official-logo.jpg", alt: "GoVietStay Vietnam visa assistance" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/govietstay-official-logo.jpg"] },
};

const WA_GENERAL =
  "https://wa.me/84937762607?text=Hello%20GoVietStay%2C%20I%20need%20support%20with%20a%20Vietnam%20visa.%20My%20nationality%20is%3A%20____.%20My%20expected%20arrival%20date%20is%3A%20____.";
const WA_URGENT =
  "https://wa.me/84937762607?text=Hello%20GoVietStay%2C%20I%20need%20urgent%20Vietnam%20visa%20support.%20My%20nationality%20is%3A%20____.%20My%20departure%20airport%20is%3A%20HAN%20/%20SGN.%20I%20need%20the%20result%20within%3A%20____.";
const fastTrackAirports = [
  { code: "HAN", name: "Hanoi", price: fastTrackPrices.HAN },
  { code: "DAD", name: "Da Nang", price: fastTrackPrices.DAD },
  { code: "SGN", name: "Ho Chi Minh City", price: fastTrackPrices.SGN },
];

const standardVisas = [
  {
    title: "3-Month Single Entry",
    price: "US$47",
    description: "For one entry into Vietnam within the approved visa period.",
    href: "https://wa.me/84937762607?text=Hello%20GoVietStay%2C%20I%20would%20like%20to%20apply%20for%20a%203-month%20single-entry%20Vietnam%20e-Visa%20%28US%2447%29.%20My%20nationality%20is%3A%20____.%20My%20expected%20arrival%20date%20is%3A%20____.",
  },
  {
    title: "3-Month Multiple Entry",
    price: "US$66",
    description: "For travelers who need to enter Vietnam more than once.",
    href: "https://wa.me/84937762607?text=Hello%20GoVietStay%2C%20I%20would%20like%20to%20apply%20for%20a%203-month%20multiple-entry%20Vietnam%20e-Visa%20%28US%2466%29.%20My%20nationality%20is%3A%20____.%20My%20expected%20arrival%20date%20is%3A%20____.",
  },
];

const urgentHan = urgentPrices.HAN.map(({ label }) => [label, `US${getVisaPrice("single", "HAN", label)} / US${getVisaPrice("multiple", "HAN", label)}`]);
const urgentSgn = urgentPrices.SGN.map(({ label }) => [label, `US${getVisaPrice("single", "SGN", label)} / US${getVisaPrice("multiple", "SGN", label)}`]);

function Logo({ className = "" }: { className?: string }) {
  return <img src="/ar-assets/logo.webp" alt="GoVietStay" className={className} />;
}

function PriceTable({
  title,
  code,
  subtitle,
  rows,
}: {
  title: string;
  code: string;
  subtitle: string;
  rows: string[][];
}) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-[#0b6b4f]/12 bg-white shadow-[0_24px_70px_rgba(6,37,27,0.08)]">
      <div className="bg-[linear-gradient(135deg,#0b6b4f_0%,#06432f_65%,#06251b_100%)] px-6 py-6 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f4d77a]">Processing location</p>
            <h3 className="mt-2 text-2xl font-black">{title}</h3>
          </div>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white/85">
            {code}
          </span>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">{subtitle}</p>
      </div>
      <div className="divide-y divide-[#0b6b4f]/8">
        {rows.map(([time, price]) => (
          <div key={time} className="flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-[#f7f1df]/70">
            <span className="font-semibold text-[#06251b]/72">{time}</span>
            <span className="text-lg font-black text-[#0b6b4f]">{price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function VisaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqsJsonLd) }} />
      {/* Design B; metadata and structured data unchanged. */}
      <BVisa slots={{book: <PublicInquiryForm productCode="vietnam-visa-consultation" productName="Vietnam visa support inquiry" sourcePage="/visa" locale="en" compact />}} />
    </>
  );
}
