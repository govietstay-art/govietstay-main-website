/* eslint-disable @next/next/no-img-element */
/* Northern /travel guides (draft 29/12/2026). Renders the guide text from lib/northGuides.ts:
   headings, paragraphs, tables, lists, photo lines and the "Questions guests ask" FAQ. */
import type { ReactNode } from "react";
import BNorthShell from "./BNorthShell";
import type { NorthGuide } from "../../../../lib/northGuides";

const BASE = "https://www.govietstay.com";

/** Alt text for photo lines that give none. */
const ALTS: Record<string, string> = {
  "/b/img/g/guest-ha-long-boat-friends": "Four friends on the deck of a day cruise boat with Ha Long Bay islands behind them",
  "/b/img/g/guest-ha-long-kayak-cliffs": "Guests kayaking between limestone cliffs in Ha Long Bay",
  "/b/img/g/guest-ha-long-boat-deck-sunset": "Lanterns and deck chairs on a cruise boat at sunset in Ha Long Bay",
};

export function guideImgUrl(src: string) {
  return src.startsWith("/b/img/guests/") ? `${src}.webp` : `${src}-1200w.webp`;
}

function Pic({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  if (src.startsWith("/b/img/guests/")) return <img src={`${src}.webp`} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />;
  return (
    <img
      src={`${src}-1200w.webp`}
      srcSet={`${src}-640w.webp 640w, ${src}-1200w.webp 1200w`}
      sizes="(max-width: 860px) 92vw, 820px"
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

/** Inline markdown: **bold**, *italic*, [text](href). */
function inline(s: string, key = "i"): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)|\*(.+?)\*/g;
  let last = 0, m: RegExpExecArray | null, n = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const k = `${key}-${n++}`;
    if (m[1] !== undefined) out.push(<b key={k}>{inline(m[1], k)}</b>);
    else if (m[2] !== undefined) out.push(<a key={k} href={m[3]}>{inline(m[2], k)}</a>);
    else out.push(<em key={k}>{inline(m[4], k)}</em>);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, "$1").replace(/\*(.+?)\*/g, "$1");
const cells = (row: string) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

type Faq = { q: string; a: string };

function parse(body: string) {
  const lines = body.split("\n");
  const nodes: ReactNode[] = [];
  const faq: Faq[] = [];
  let h1 = "";
  let inFaq = false;
  let i = 0, k = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith("# ")) { h1 = l.slice(2).trim(); i++; continue; }
    if (l.startsWith("## ")) {
      const h = l.slice(3).trim();
      inFaq = h === "Questions guests ask";
      nodes.push(<h2 key={k++}>{h}</h2>);
      i++;
      continue;
    }
    const photo = l.match(/^\*Photo: `([^`]+)`(?:\. Alt: "(.+?)")?\*$/);
    if (photo) {
      const alt = photo[2] ?? ALTS[photo[1]] ?? "";
      nodes.push(<figure className={"gvs-gshot ng-fig" + (photo[1].includes("/guest-sapa-") ? " tall" : "")} key={k++}><Pic src={photo[1]} alt={alt} /></figure>);
      i++;
      continue;
    }
    if (l.startsWith("|")) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      nodes.push(
        <div className="nv-tw" key={k++}><table className="nv-compare">
          <thead><tr>{head.map((c, j) => <th scope="col" key={j}>{inline(c)}</th>)}</tr></thead>
          <tbody>{body.map((r, ri) => <tr key={ri}>{r.map((c, j) => j === 0 ? <th scope="row" key={j}>{inline(c)}</th> : <td key={j}>{inline(c)}</td>)}</tr>)}</tbody>
        </table></div>
      );
      continue;
    }
    if (/^\d+\. /.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ""));
      nodes.push(<ol key={k++}>{items.map((x, j) => <li key={j}>{inline(x)}</li>)}</ol>);
      continue;
    }
    if (l.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) items.push(lines[i++].slice(2));
      nodes.push(<ul key={k++}>{items.map((x, j) => <li key={j}>{inline(x)}</li>)}</ul>);
      continue;
    }
    const q = l.match(/^\*\*(.+\?)\*\*$/);
    if (inFaq && q) {
      const a = (lines[i + 1] ?? "").trim();
      faq.push({ q: q[1], a: plain(a) });
      nodes.push(<details key={k++}><summary>{q[1]}</summary><p>{inline(a)}</p></details>);
      i += 2;
      continue;
    }
    nodes.push(<p key={k++}>{inline(l)}</p>);
    i++;
  }
  return { h1, nodes, faq };
}

function Ld({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default function BNorthGuide({ g }: { g: NorthGuide }) {
  const { h1, nodes, faq } = parse(g.body);
  const url = `${BASE}/travel/${g.slug}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: h1,
      description: g.description,
      image: [BASE + guideImgUrl(g.top.src)],
      datePublished: "2026-12-29",
      dateModified: "2026-12-29",
      inLanguage: "en",
      author: { "@type": "Organization", name: "GoVietStay", url: BASE },
      publisher: { "@type": "Organization", name: "GoVietStay", logo: { "@type": "ImageObject", url: `${BASE}/b/img/logo.webp` } },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "Travel guides", item: `${BASE}/travel` },
        { "@type": "ListItem", position: 3, name: h1, item: url },
      ],
    },
    ...(faq.length
      ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
      : []),
  ];
  return (
    <BNorthShell crumbs={[{ href: "/", label: "Home" }, { href: "/travel", label: "Travel guides" }, { label: h1 }]}>
      {ld.map((d, j) => <Ld key={j} data={d} />)}
      <div className="w ng">
        <figure className="nv-herofig"><Pic src={g.top.src} alt={g.top.alt} eager /></figure>
        <header className="nv-head"><p className="ey">Northern Vietnam · Travel guide</p><h1>{h1}</h1></header>
        <article className="nv-sec nv-faq ng-body">{nodes}</article>
      </div>
    </BNorthShell>
  );
}
