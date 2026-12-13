import { notFound } from "next/navigation";
import Link from "next/link";
import { feed } from "../../../../lib/discovery/registry.generated";
import RuTravelMap from "../../../../components/ru/RuTravelMap";
import {
  RuHeader,
  RuBar,
  RuFooter,
  ruStyles as s,
} from "../../../../components/ru/RuShell";
import JsonLd from "../../../../components/JsonLd";
type Props = { params: Promise<{ path: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...feed.destinations.map((d) => ({ path: [d.id] })),
    ...feed.points.map((p) => ({ path: [p.destination, p.slug] })),
  ];
}
function lookup(path: string[]) {
  const [id, slug] = path;
  const d = feed.destinations.find((x) => x.id === id);
  const points = feed.points.filter(
    (p) => p.destination === id && (!slug || p.slug === slug),
  );
  if (!d || !points.length || path.length > 2) notFound();
  const title = slug ? points[0].title.ru : d.name.ru;
  return {
    d,
    points,
    title,
    url: "https://www.govietstay.com/ru/map/" + path.join("/"),
  };
}
export async function generateMetadata({ params }: Props) {
  const { d, title, url, points } = lookup((await params).path);
  return {
    title: title + " · Карта Вьетнама | GoVietStay",
    description: d.name.ru + " · " + points.map((p) => p.title.ru).join(" · "),
    robots: { index: false, follow: true },
    alternates: { canonical: url, languages: { ru: url } },
  };
}
export default async function Page({ params }: Props) {
  const { path } = await params;
  const { d, title, points } = lookup(path);
  const verified = points.filter(
    (p) => p.verification.status === "verified" && p.category !== "emergency",
  );
  return (
    <div lang="ru" className={s.page}>
      <RuHeader source="map" />
      <section className={s.section}>
        <div className={s.wrap}>
          <Link href="/ru/map">← Карта Вьетнама</Link>
          {path[1] && (
            <>
              {" "}
              · <Link href={"/ru/map/" + d.id}>{d.name.ru}</Link>
            </>
          )}
          <h1>{title}</h1>
          {d.cruise && !path[1] && <p>{d.cruise.note.ru}</p>}
          {d.hubs.map((h) => (
            <a key={h.url} className={s.more} href={h.url}>
              Путеводитель · {d.name.ru} →
            </a>
          ))}
          <RuTravelMap initial={d.id} point={path[1]} />
          {verified.length > 0 && (
            <JsonLd
              data={{
                "@context": "https://schema.org",
                "@type": "ItemList",
                itemListElement: verified.map((p, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: p.title.ru,
                  url:
                    "https://www.govietstay.com/ru/map/" +
                    p.destination +
                    "/" +
                    p.slug,
                })),
              }}
            />
          )}
        </div>
      </section>
      <RuFooter />
      <RuBar source="map" />
    </div>
  );
}
