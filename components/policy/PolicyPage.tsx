import type { Metadata } from "next";
import Link from "next/link";
import { POLICIES, POLICY_META, POLICY_ORDER, type Policy, type PolicyBlock, type PolicySlug } from "../../lib/policies";
import {
  POLICY_LOCALE_NAME,
  POLICY_TRANSLATIONS,
  POLICY_UI,
  policyLocales,
  policyPath,
  type PolicyLocale,
} from "../../lib/policyI18n";

const BASE = POLICY_META.website;

function getPolicy(slug: PolicySlug, locale: PolicyLocale): Policy {
  if (locale === "en") return POLICIES[slug];
  const t = POLICY_TRANSLATIONS[slug]?.[locale];
  if (!t) throw new Error(`No ${locale} translation for ${slug}`);
  return t;
}

/** hreflang map for every language this policy exists in. */
function policyAlternates(slug: PolicySlug): Record<string, string> {
  const langs: Record<string, string> = {};
  for (const l of policyLocales(slug)) langs[l] = `${BASE}${policyPath(slug, l)}`;
  langs["x-default"] = `${BASE}${policyPath(slug, "en")}`;
  return langs;
}

export function policyMetadata(slug: PolicySlug, locale: PolicyLocale = "en"): Metadata {
  const policy = getPolicy(slug, locale);
  const url = `${BASE}${policyPath(slug, locale)}`;
  const draft = POLICY_META.status === "draft";
  return {
    title: { absolute: policy.metaTitle },
    description: policy.metaDescription,
    alternates: { canonical: url, languages: policyAlternates(slug) },
    openGraph: {
      type: "website",
      url,
      siteName: "GoVietStay",
      locale: POLICY_UI[locale].ogLocale,
      title: policy.metaTitle,
      description: policy.metaDescription,
      images: [{ url: locale === "ru" ? `${BASE}/og/govietstay-brand-card.jpg` : `${BASE}/og/hoi-an-lanterns.jpg`, width: 1200, height: 630, alt: "GoVietStay" }],
    },
    robots: draft ? { index: false, follow: true } : { index: true, follow: true },
  };
}

function Block({ block }: { block: PolicyBlock }) {
  switch (block.type) {
    case "p":
      return <p className="mt-4 leading-7 text-[#06251b]/80">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-4 space-y-2 text-[#06251b]/80">
          {block.items.map((t) => (
            <li key={t} className="flex gap-3 leading-7">
              <span aria-hidden="true" className="mt-[2px] font-bold text-[#0b6b4f]">✓</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-4 space-y-3">
          {block.items.map((t, i) => (
            <li key={t} className="flex gap-4 leading-7 text-[#06251b]/80">
              <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b6b4f] text-sm font-bold text-white">{i + 1}</span>
              <span>{t}</span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-[#0b6b4f]/15">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-[#0b6b4f]/8 text-[#06251b]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">{block.head[0]}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{block.head[1]}</th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([a, b]) => (
                <tr key={a} className="border-t border-[#0b6b4f]/10 align-top">
                  <th scope="row" className="px-4 py-3 font-medium text-[#06251b]">{a}</th>
                  <td className="px-4 py-3 text-[#06251b]/80">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note":
      return (
        <p className="mt-5 rounded-2xl border-l-4 border-[#d9762d] bg-[#fff8e8] px-5 py-4 leading-7 text-[#06251b]">{block.text}</p>
      );
  }
}

function formatDate(iso: string, dateLocale: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

// JSON-LD of PolicyPage, for the design B page. Same code as PolicyPage up to its return.
export function PolicyPageSchemas({ slug, locale = "en" }: { slug: PolicySlug; locale?: PolicyLocale }) {
  const policy = getPolicy(slug, locale);
  const ui = POLICY_UI[locale];
  const url = `${BASE}${policyPath(slug, locale)}`;
  const draft = POLICY_META.status === "draft";
  const locales = policyLocales(slug);
  const contactUrl = ui.contactUrl ?? POLICY_META.whatsappUrl;
  /** A policy without a version in this language links to its English page. */
  const navHref = (s: PolicySlug) => (POLICY_TRANSLATIONS[s]?.[locale as Exclude<PolicyLocale, "en">] ? policyPath(s, locale) : policyPath(s, "en"));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: policy.title,
      description: policy.metaDescription,
      inLanguage: locale,
      isPartOf: { "@id": `${BASE}/#website` },
      publisher: { "@id": `${BASE}/#organization` },
      dateModified: POLICY_META.updatedDate,
      ...(POLICY_META.effectiveDate ? { datePublished: POLICY_META.effectiveDate } : {}),
      version: POLICY_META.version,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: policy.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

export default function PolicyPage({ slug, locale = "en" }: { slug: PolicySlug; locale?: PolicyLocale }) {
  const policy = getPolicy(slug, locale);
  const ui = POLICY_UI[locale];
  const url = `${BASE}${policyPath(slug, locale)}`;
  const draft = POLICY_META.status === "draft";
  const locales = policyLocales(slug);
  const contactUrl = ui.contactUrl ?? POLICY_META.whatsappUrl;
  /** A policy without a version in this language links to its English page. */
  const navHref = (s: PolicySlug) => (POLICY_TRANSLATIONS[s]?.[locale as Exclude<PolicyLocale, "en">] ? policyPath(s, locale) : policyPath(s, "en"));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: policy.title,
      description: policy.metaDescription,
      inLanguage: locale,
      isPartOf: { "@id": `${BASE}/#website` },
      publisher: { "@id": `${BASE}/#organization` },
      dateModified: POLICY_META.updatedDate,
      ...(POLICY_META.effectiveDate ? { datePublished: POLICY_META.effectiveDate } : {}),
      version: POLICY_META.version,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: policy.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f1df] text-[#06251b]" lang={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {draft && (
        <div role="status" className="bg-[#d9762d] px-4 py-2 text-center text-sm font-semibold text-white">
          {ui.draftBanner}
        </div>
      )}

      <header className="bg-[#06251b] px-4 pb-14 pt-6 text-white md:px-10">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <img src="/ar-assets/logo.webp" alt="GoVietStay" width={44} height={44} className="h-11 w-11 rounded-full bg-[#fff8e8] object-contain p-1" />
            <span className="leading-tight">
              <b className="block text-lg">GoVietStay</b>
              <small className="hidden text-[10px] font-semibold tracking-[3px] text-white/60 sm:block">TRUSTED LOCAL SUPPORT</small>
            </span>
          </Link>
          <a href={contactUrl} target="_blank" rel="noopener noreferrer" aria-label={ui.contactLabel} className="rounded-full bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700">
            <span className="hidden sm:inline">{ui.contactLabel}</span>
            <span className="sm:hidden">{ui.contactShort}</span>
          </a>
        </div>
        <div className="mx-auto mt-12 max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-[4px] text-yellow-400">{ui.eyebrow}</p>
          <h1 className="mt-3 text-[2rem] font-bold leading-tight [overflow-wrap:anywhere] [hyphens:auto] sm:text-4xl md:text-6xl">{policy.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80">{policy.summary}</p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/60">
            <div><dt className="inline">{ui.version} </dt><dd className="inline font-semibold text-white">{POLICY_META.version}</dd></div>
            <div><dt className="inline">{ui.effective} </dt><dd className="inline font-semibold text-white">{POLICY_META.effectiveDate ? formatDate(POLICY_META.effectiveDate, ui.dateLocale) : ui.onApproval}</dd></div>
            <div><dt className="inline">{ui.updated} </dt><dd className="inline font-semibold text-white">{formatDate(POLICY_META.updatedDate, ui.dateLocale)}</dd></div>
          </dl>
          {ui.channels && (
            <div className="mt-6 flex flex-wrap gap-2 text-sm">
              {ui.channels.map((c) => (
                <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 px-4 py-2 font-semibold text-white transition hover:border-yellow-400 hover:text-yellow-300">{c.label}</a>
              ))}
            </div>
          )}
          {locales.length > 1 && (
            <nav aria-label={ui.languages} className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              {locales.map((l) => (
                <Link
                  key={l}
                  href={policyPath(slug, l)}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === locale ? "page" : undefined}
                  className={`rounded-full border px-3 py-1 font-semibold transition ${l === locale ? "border-yellow-400 bg-yellow-400 text-[#06251b]" : "border-white/30 text-white/80 hover:border-white hover:text-white"}`}
                >
                  {POLICY_LOCALE_NAME[l]}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>

      <nav aria-label={ui.eyebrow} className="sticky top-0 z-10 overflow-hidden border-b border-[#0b6b4f]/15 bg-[#f7f1df]/95 px-4 backdrop-blur md:px-10">
        <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto py-3">
          {POLICY_ORDER.map((s) => (
            <Link
              key={s}
              href={navHref(s)}
              aria-current={s === slug ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${s === slug ? "bg-[#06251b] text-white" : "bg-white text-[#06251b] hover:bg-[#0b6b4f]/10"}`}
            >
              {ui.navLabels[s]}
            </Link>
          ))}
        </div>
      </nav>

      <div className="px-4 md:px-10"><div className="mx-auto grid max-w-5xl gap-10 py-12 md:grid-cols-[200px_1fr]">
        <aside className="hidden md:block">
          <p className="text-xs font-semibold uppercase tracking-[3px] text-[#0b6b4f]">{ui.onThisPage}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {policy.sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="text-[#06251b]/70 hover:text-[#06251b]">{s.heading}</a></li>
            ))}
            <li><a href="#faq" className="text-[#06251b]/70 hover:text-[#06251b]">{ui.questions}</a></li>
          </ul>
        </aside>

        <article>
          {policy.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 border-b border-[#0b6b4f]/10 pb-10 pt-2 [&:not(:first-child)]:pt-10">
              <h2 className="text-2xl font-bold md:text-3xl">{s.heading}</h2>
              {s.blocks.map((b, i) => <Block key={i} block={b} />)}
            </section>
          ))}

          <section id="faq" className="scroll-mt-24 pt-10">
            <h2 className="text-2xl font-bold md:text-3xl">{ui.questions}</h2>
            <div className="mt-5 space-y-3">
              {policy.faq.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-[#0b6b4f]/15 bg-white px-5 py-4">
                  <summary className="cursor-pointer list-none font-semibold marker:hidden">{f.q}</summary>
                  <p className="mt-3 leading-7 text-[#06251b]/80">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-3xl bg-[#06251b] p-6 text-white md:p-8">
            <h2 className="text-xl font-bold">{ui.responsibleHeading}</h2>
            <p className="mt-3 leading-7 text-white/80">
              {ui.responsibleText(POLICY_META.business, POLICY_META.baseCity, POLICY_META.founded)} <a className="underline" href={`mailto:${POLICY_META.email}`}>{POLICY_META.email}</a> {ui.responsibleOr} <a className="underline" href={POLICY_META.whatsappUrl} target="_blank" rel="noopener noreferrer">{POLICY_META.whatsapp}</a>{locale === "zh-TW" ? "。" : "."}
            </p>
            <p className="mt-3 text-sm leading-6 text-white/60">
              {ui.responsibleNote}
            </p>
            {ui.channels && (
              <div className="mt-6 flex flex-wrap gap-2 text-sm">
                {ui.channels.map((c) => (
                  <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 px-4 py-2 font-semibold text-white transition hover:border-yellow-400 hover:text-yellow-300">{c.label}</a>
                ))}
              </div>
            )}
            {ui.englishOnly && <p className="mt-3 text-sm leading-6 text-white/60">{ui.englishOnly}</p>}
          </section>
        </article>
      </div></div>
    </main>
  );
}
