/**
 * Market Hub contract v1 — shared, locale-agnostic building blocks for
 * market landing hubs (/it first; /en, /tw, /ko, /de, /ja can reuse).
 *
 * Rules:
 * - Components never contain market text. Every visible string comes from a
 *   market adapter (e.g. lib/markets/italy/hub.ts) through these types.
 * - Links are plain, server-rendered anchors so every URL stays crawlable.
 * - Prices are passed as already-formatted text from the market's verified
 *   price source. Components never compute or invent a price.
 * - Props are serializable so the same data feeds the client finder.
 */

export type HubLink = {
  href: string;
  /** Meaningful anchor text (customer language, not an SEO label). */
  label: string;
  /** One short line under the link. */
  hint?: string;
  external?: boolean;
};

export type JourneyGroup = { title: string; links: HubLink[] };

export type JourneyStage = {
  id: string;
  step: string;
  title: string;
  intro: string;
  groups: JourneyGroup[];
};

export type HelpTopic = {
  question: string;
  answer: string;
  href: string;
  cta: string;
  external?: boolean;
};

export type SupportMoment = { when: string; title: string; text: string };

export type FounderStory = {
  image: { src: string; alt: string; width: number; height: number };
  name: string;
  role: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  facts: { value: string; label: string }[];
  links: HubLink[];
};

export type FinderFacet = { id: string; label: string };

export type FinderItem = {
  id: string;
  /** Existing landing page for this experience. */
  href: string;
  title: string;
  region: string;
  format: string;
  image: string;
  imageAlt: string;
  /** Pre-formatted price from the verified source, or the quote wording. */
  priceText: string;
  priceSub?: string;
  summary: string;
  points: string[];
  /** Conditions / what is still confirmed per date. */
  note: string;
};

export type FinderCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  regionLabel: string;
  formatLabel: string;
  allLabel: string;
  /** "{n}" is replaced with the count. */
  resultsOne: string;
  resultsMany: string;
  compareAdd: string;
  compareRemove: string;
  compareLimit: string;
  open: string;
  compareTitle: string;
  compareEmpty: string;
  compareClear: string;
  rows: { region: string; format: string; price: string; summary: string; points: string; note: string };
  inquiryIntro: string;
  inquiryOutro: string;
  inquiryCta: string;
  inquiryHint: string;
  emptyResults: string;
};
