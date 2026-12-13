import { ruShare } from "@/lib/seo/ruShare";
import {lightPreviewImage} from "../../../../lib/seo/previewImage";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "../../../../components/ru/RuShell";

// Low-resolution source photos replaced in the hero only (OG/schema keep article.image).
const HERO_FIX: Record<string, string> = {
  "/tour/bana.jpg": "/social/golden-bridge-group.webp",
  "/tour/cham.jpg": "/tour/cham-island/guest-on-island.jpg",
  "/tour/combo-1-ru-v2.png": "/tour/coconut.jpg",
};
import RuSources from "../../../../components/ru/RuSources";
import JsonLd from "../../../../components/JsonLd";
import { aktualnoArticles, getAktualnoArticle } from "../../../../lib/aktualnoArticles";

type Props = { params: Promise<{ slug: string }> };
const BASE = "https://www.govietstay.com/ru/aktualno";

export function generateStaticParams() {
  return aktualnoArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getAktualnoArticle(slug);
  if (!article) return {};
  const canonical = `${BASE}/${article.slug}`;

  return ruShare(new URL(canonical).pathname, {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical, languages: { ru: canonical } },
    openGraph: {
      type: "article",
      locale: "ru_RU",
      url: canonical,
      siteName: "GoVietStay",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.published,
      modifiedTime: article.modified,
      images: [{ url: lightPreviewImage(article.image), alt: article.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt, images: [lightPreviewImage(article.image)] },
  });
}

export default async function AktualnoArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getAktualnoArticle(slug);
  if (!article) notFound();

  const related = aktualnoArticles.filter((item) => item.slug !== article.slug).slice(0, 3);
  const whatsapp = `https://wa.me/84937762607?text=${encodeURIComponent(`Здравствуйте, у меня вопрос по материалу: ${article.title} [${article.slug}]`)}`;
  const canonical = `${BASE}/${article.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": article.category === "today" ? "NewsArticle" : "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: [article.image],
    datePublished: article.published,
    dateModified: article.modified,
    mainEntityOfPage: canonical,
    inLanguage: "ru",
    author: { "@type": "Person", name: "David Tran", url: "https://www.govietstay.com/#founder" },
    publisher: { "@type": "Organization", name: "GoVietStay", url: "https://www.govietstay.com/ru", logo: { "@type": "ImageObject", url: "https://www.govietstay.com/logo.png" } },
  };
  const faqSchema = article.faq ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
  } : null;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "GoVietStay на русском", item: "https://www.govietstay.com/ru" },
      { "@type": "ListItem", position: 2, name: "Актуально", item: BASE },
      { "@type": "ListItem", position: 3, name: article.title, item: canonical },
    ],
  };

  const heroSrc = HERO_FIX[article.image.replace("https://www.govietstay.com", "")] ?? article.image.replace("https://www.govietstay.com", "");
  const src = `akt_${article.slug.replace(/-/g, "_")}`;
  return (
    <main className={s.page} lang="ru">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <RuHeader source={src} />
      <article>
        <header className={s.hero}>
          <div className={s.heroInner}>
            <div>
              <nav aria-label="Хлебные крошки" className={s.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span><Link href="/ru/aktualno">Актуально</Link><span aria-hidden="true">/</span><span aria-current="page">{article.categoryLabel}</span></nav>
              <p className={s.pill}>{article.categoryLabel} · {article.location}</p>
              <h1>{article.title}</h1>
              <p className={s.lead}>{article.excerpt}</p>
              <p className={s.alt}>Дэвид Тран и местная команда GoVietStay · {article.displayDate} · {article.readingTime}</p>
              <div className={s.actions} style={{ marginTop: 18 }}>
                <a className={s.btnTg} href={ruTg(src, "hero")} {...ruExt}><RuIco name="telegram" size={22} />Спросить в Telegram</a>
                <Link className={s.btnGhost} href={article.relatedTourUrl}>{article.relatedTourLabel}</Link>
              </div>
            </div>
            <div className={s.heroVisual}>
              <Image className={s.heroImg} src={heroSrc} alt={article.imageAlt} width={1600} height={1400} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
            </div>
          </div>
        </header>

        <section className={s.section} aria-label="Короткий ответ">
          <div className={s.wrap}>
            <div className={`${s.card} ${s.answer}`}><p className={s.eyebrow}>Короткий ответ</p><p>{article.summary}</p></div>
          </div>
        </section>

        <section className={s.sectionIvory} aria-label="Материал">
          <div className={s.wrap} style={{ maxWidth: 860 }}>
            <div style={{ display: "grid", gap: 18 }}>
              {article.sections.map((section, index) => (
                <section key={section.heading} id={`section-${index + 1}`} className={`${s.card} ${s.block}`}>
                  <p className={s.eyebrow}>0{index + 1}</p>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && <ul className={s.check}>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                </section>
              ))}
            </div>
          </div>
        </section>

        {article.faq && (
          <section className={s.section} id="faq" aria-labelledby="akt-faq">
            <div className={s.wrap} style={{ maxWidth: 860 }}>
              <div className={s.head}><p className={s.eyebrow}>FAQ</p><h2 id="akt-faq" className={s.orn}>Частые вопросы</h2></div>
              <div className={s.faq}>{article.faq.map((item, i) => <details key={item.question} open={i === 0}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
            </div>
          </section>
        )}
      </article>

      {article.sources && article.verifiedAt ? <RuSources sources={article.sources} verified={article.verifiedAt} /> : null}

      <section className={s.sectionIvory} aria-labelledby="akt-related">
        <div className={s.wrap}>
          <div className={s.head}><p className={s.eyebrow}>Читать дальше</p><h2 id="akt-related">Полезно перед поездкой</h2><p><Link className={s.more} href="/ru/aktualno">Все материалы →</Link></p></div>
          <div className={s.related}>
            {article.links?.map((l) => <Link href={l.href} key={l.href} className={s.card}><b>{l.label} →</b><span>{l.text}</span></Link>)}
            {related.map((item) => <Link href={`/ru/aktualno/${item.slug}`} key={item.slug} className={s.card}><b>{item.title} →</b><span>{item.categoryLabel}</span></Link>)}
          </div>
        </div>
      </section>

      <section className={s.final} aria-labelledby="akt-cta">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · поддержка на русском</p>
          <h2 id="akt-cta" className={s.orn}>Получите точное подтверждение перед поездкой</h2>
          <p>Дата, отель, количество взрослых и детей — этого достаточно, чтобы начать.</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg(src, "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <a className={s.btnWa} href={whatsapp} {...ruExt}><RuIco name="whatsapp" size={20} color="#178049" />Написать в WhatsApp</a>
          </div>
        </div>
      </section>
      <RuFooter />
      <RuBar source={src} whatsapp={whatsapp} />
    </main>
  );
}
