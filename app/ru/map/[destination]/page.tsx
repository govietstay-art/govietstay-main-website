import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DiscoveryExplorer from "../../../../components/discovery/DiscoveryExplorer";
import JsonLd from "../../../../components/JsonLd";
import { RuBar, RuFooter, RuHeader, ruStyles } from "../../../../components/ru/RuShell";
import { adapterDestinations, adapterHrefs, adapterPoints } from "../../../../lib/discovery/adapter-189";
import { pick } from "../../../../lib/discovery/l10n";
import { destinationJsonLd, isIndexable, pointsOf } from "../../../../lib/discovery/pages";
import { RU_CONTACT } from "../../../../lib/russia/channels";
import s from "../../../../components/ru/travelmap.module.css";

// Only destinations that pass the editorial gate (>= 5 verified, reviewed, fresh points) get a page.
// Everything else is a 404 until its content exists: no thin pages, no duplicate hubs.
export const dynamicParams = false;
const BASE = "https://www.govietstay.com/ru/map";

function load() {
  const dests = adapterDestinations();
  const points = adapterPoints();
  return { dests, points, ok: dests.filter((d) => isIndexable(d, points, "ru")) };
}

export function generateStaticParams() {
  return load().ok.map((d) => ({ destination: d.id as string }));
}

export async function generateMetadata({ params }: { params: Promise<{ destination: string }> }): Promise<Metadata> {
  const { destination } = await params;
  const { ok } = load();
  const d = ok.find((x) => x.id === destination);
  if (!d) return {};
  const name = pick(d.name, "ru") ?? destination;
  const url = `${BASE}/${destination}`;
  const title = `${name}: карта и проверенные места — GoVietStay`;
  const description = `${name}: аэропорты, пляжи и места с источником и датой проверки. Выберите, что нужно, и откройте место в Яндекс Картах, Google Maps или OpenStreetMap.`;
  return {
    title, description,
    alternates: { canonical: url, languages: { ru: url } },
    robots: { index: true, follow: true },
    openGraph: { type: "website", locale: "ru_RU", url, siteName: "GoVietStay", title, description, images: [{ url: "https://www.govietstay.com/og/hoi-an.jpg", alt: "GoVietStay" }] },
  };
}

export default async function Page({ params }: { params: Promise<{ destination: string }> }) {
  const { destination } = await params;
  const { dests, points, ok } = load();
  const d = ok.find((x) => x.id === destination);
  if (!d) notFound();
  const name = pick(d.name, "ru") ?? destination;
  const url = `${BASE}/${destination}`;
  const mine = pointsOf(d, points);
  const ld = destinationJsonLd({ url, name: `${name}: карта и проверенные места`, lang: "ru", dest: d, points: mine, pointName: (p) => pick(p.title, "ru") ?? p.slug, pointText: (p) => pick(p.summary, "ru"), modified: mine.map((p) => p.updatedAt).sort().at(-1) ?? "2026-12-12" });
  const crumbs = { "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "GoVietStay на русском", item: "https://www.govietstay.com/ru" },
    { "@type": "ListItem", position: 2, name: "Карта путешественника", item: BASE },
    { "@type": "ListItem", position: 3, name, item: url },
  ] };
  return (
    <div className={ruStyles.page} lang="ru">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [crumbs, ...ld["@graph"]] }} />
      <RuHeader source="map" />
      <section className={ruStyles.section}>
        <div className={ruStyles.wrap}>
          <div className={ruStyles.head}>
            <p className={ruStyles.crumbs}><Link href="/ru/map">Карта путешественника</Link> <span>/</span> {name}</p>
            <h1 className={s.h1}>{name}: карта и проверенные места</h1>
            <p className={ruStyles.lead}>Каждое место здесь имеет источник и дату проверки. Чего мы не проверили, того на странице нет.</p>
          </div>
          <DiscoveryExplorer locale="ru" destinations={dests} points={mine} hrefs={adapterHrefs()} tgSource="map" wa={RU_CONTACT.whatsapp}
            initialDestination={destination} lockDestination mapEnabled={process.env.NEXT_PUBLIC_DISCOVERY_MAP === "on"} />
        </div>
      </section>
      <RuFooter />
      <RuBar source={`map-${destination}`.replace(/[^a-z0-9-]/g, "")} />
    </div>
  );
}
