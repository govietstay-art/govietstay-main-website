import type { Metadata } from "next";
import type { ReactNode } from "react";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import s from "./Story.module.css";

type Photo = readonly [string, string, number, number];
type Guide = {
  slug: string;
  title: string;
  description: string;
  heading: string;
  cover: Photo;
  faq: readonly (readonly [string, string])[];
  request: string;
  action: string;
};
const origin = "https://www.govietstay.com";
export function metadataFor(g: Guide): Metadata {
  const canonical = origin + "/ja/" + g.slug;
  const live = process.env.VERCEL_ENV !== "preview";
  return {
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical, languages: hreflangFor(canonical) },
    robots: { index: live, follow: live },
    openGraph: {
      type: "article",
      url: canonical,
      title: g.title,
      description: g.description,
      locale: "ja_JP",
      siteName: "GoVietStay",
      images: [
        { url: origin + "/b/img/" + g.cover[0] + ".webp", alt: g.cover[1] },
      ],
    },
  };
}
export function Moment({ photo }: { photo: Photo }) {
  const [id, alt, w, h] = photo;
  return (
    <figure className={s.moment}>
      <img
        src={"/b/img/" + id + ".webp"}
        width={w}
        height={h}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
      <figcaption>{alt}</figcaption>
    </figure>
  );
}
export default function Story({
  g,
  lead,
  children,
}: {
  g: Guide;
  lead: ReactNode;
  children: ReactNode;
}) {
  const family = g.slug === "da-nang-family-itinerary";
  const [id, alt, w, h] = g.cover;
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "ja-JP",
    mainEntity: g.faq.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };
  return (
    <main className={s.story} lang="ja">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <header>
        <a href="/ja">
          <img
            src="/b/img/logo.webp"
            width={38}
            height={38}
            alt=""
            fetchPriority="low"
          />
          GoVietStay
        </a>
        <a href="#quote">旅程を相談する ↘</a>
      </header>
      <article>
        <div className={s.hero}>
          <div>
            <span className={s.kicker}>
              ダナン ＆ ホイアン　／　{family ? "家族旅行" : "帰国日の過ごし方"}
            </span>
            <h1>{g.heading.split("、")[0]}、<br />{g.heading.split("、")[1]}</h1>
            {lead}
          </div>
          <figure>
            <img
              src={"/b/img/" + id + ".webp"}
              width={w}
              height={h}
              alt={alt}
              fetchPriority="high"
            />
            <figcaption>{alt}</figcaption>
          </figure>
        </div>
        <nav aria-label="プランを比較" className={s.options}>
          {(family
            ? [
                ["3泊4日", "海とホイアン", "自由に使える日が2日"],
                ["4泊5日", "山と海をゆっくり", "遠出の間に休息日を1日"],
              ]
            : [
                ["プラン A", "ダナンでひと休み", "ホテルで荷物を受け取る"],
                ["プラン B", "ホイアンから空港へ", "車と荷物の扱いを先に相談"],
              ]
          ).map(([label, title, body], i) => (
            <a key={label} href={i ? "#plan-b" : "#plan-a"}>
              <small>{label}　↓</small>
              <b>{title}</b>
              {body}
            </a>
          ))}
        </nav>
        <div className={s.copy}>
          {children}
          <h2>よくあるご質問</h2>
          {g.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <section id="quote" className={s.quote}>
            <h2>{g.action}</h2>
            <p>{g.request}</p>
            <a
              href={
                "https://wa.me/84937762607?text=" +
                encodeURIComponent(g.request)
              }
            >
              WhatsAppで相談文を開く ↗
            </a>
            <small>
              内容を編集してから送信してください。お問い合わせだけで予約や決済が成立することはありません。日本語ガイドの可否、料金総額、変更・取消条件は予約金のお支払い前にご確認ください。
            </small>
          </section>
          <nav className={s.more} aria-label="関連記事">
            <a
              href={
                family ? "/ja/da-nang-last-day" : "/ja/da-nang-family-itinerary"
              }
            >
              {family
                ? "帰国日、深夜便までの過ごし方"
                : "家族で過ごすダナンの3泊と4泊を比較"}{" "}
              →
            </a>
            <a href="/ja">ベトナム旅行ガイド →</a>
            <a href="/social">公式窓口（英語） →</a>
          </nav>
        </div>
      </article>
    </main>
  );
}
