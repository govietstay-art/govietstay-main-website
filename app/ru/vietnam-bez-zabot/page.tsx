import { ruShare } from "@/lib/seo/ruShare";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import k from "../../../components/ru/knowledge.module.css";
import KnowledgeCenter from "../../../components/ru/KnowledgeCenter";
import { RuBar, RuFooter, RuHeader, RuIco, ruExt, ruStyles as s, ruTg } from "../../../components/ru/RuShell";
import { CATEGORIES, ENTRIES, FACTS } from "../../../lib/russia/knowledge";

const BASE = "https://www.govietstay.com";
const CANONICAL = `${BASE}/ru/vietnam-bez-zabot`;
const OG_IMAGE = `${BASE}/og/phu-quoc.jpg`;
const UPDATED = "2026-12-12";
const TITLE = "Вьетнам без забот: визы, деньги, eSIM, погода и поездка на русском";
const DESCRIPTION = "Центр знаний GoVietStay для русскоговорящих гостей: виза, перелёты, деньги, eSIM, погода, районы, дети, трансферы, круизы и помощь. У каждого факта источник и дата проверки.";

export const metadata: Metadata = ruShare("/ru/vietnam-bez-zabot", {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL, languages: { ru: CANONICAL } },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: CANONICAL,
    siteName: "GoVietStay",
    title: "Вьетнам без забот | GoVietStay",
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: "Вьетнам без забот — центр знаний GoVietStay" }],
  },
  twitter: { card: "summary_large_image", title: "Вьетнам без забот | GoVietStay", description: DESCRIPTION, images: [OG_IMAGE] },
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${CANONICAL}#page`,
      url: CANONICAL,
      name: "Вьетнам без забот",
      description: DESCRIPTION,
      inLanguage: "ru",
      dateModified: UPDATED,
      isPartOf: { "@id": `${BASE}/#website` },
      publisher: { "@id": `${BASE}/#organization` },
      breadcrumb: { "@id": `${CANONICAL}#breadcrumb` },
      hasPart: CATEGORIES.map((c) => ({ "@type": "WebPageElement", name: c.title, url: `${CANONICAL}#${c.id}` })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoVietStay", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "Вьетнам на русском", item: `${BASE}/ru` },
        { "@type": "ListItem", position: 3, name: "Вьетнам без забот", item: CANONICAL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL}#faq`,
      inLanguage: "ru",
      mainEntity: FACTS.filter((f) => ["visa-ru-45", "visa-kz-30", "pq-declaration", "emergency", "deposit-30", "esim-gift"].includes(f.id)).map((f) => ({
        "@type": "Question",
        name: CATEGORIES.find((c) => c.id === f.cat)?.ask ?? f.text,
        acceptedAnswer: { "@type": "Answer", text: `${f.text} Источник: ${f.source.label}. Проверено ${f.verifiedAt}.` },
      })),
    },
  ],
};

export default function Page() {
  return (
    <main className={s.page} lang="ru">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <RuHeader source="kb" />
      <section className={s.hero} aria-labelledby="kb-title">
        <div className={s.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={s.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">Вьетнам без забот</span></nav>
            <p className={s.pill}>Центр знаний · Vietnam Without Worries</p>
            <h1 id="kb-title">Вьетнам без забот</h1>
            <p className={s.lead}>Ответы на вопросы до поездки и на месте: виза, деньги, связь, погода, районы, дети, трансферы, круизы. Каждый изменчивый факт — с источником и датой проверки.</p>
            <div className={s.actions}>
              <a className={s.btnTg} href={ruTg("kb", "hero")} {...ruExt}><RuIco name="telegram" size={22} />Спросить в Telegram</a>
              <a className={`${s.btnGhost} ${k.heroExtra}`} href="#topics">Все темы</a>
            </div>
            <ul className={`${s.assure} ${k.heroExtra}`}><li>{ENTRIES.length} материалов в одном месте</li><li>Источники и даты проверки</li><li>Ответ лично на русском</li></ul>
          </div>
          <div className={`${s.heroVisual} ${k.heroPhoto}`}>
            <Image className={s.heroImg} src="/ru/phu-quoc-island-bay.webp" alt="Побережье Фукуока: бирюзовое море и острова" width={1800} height={1344} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
            <p className={s.fine}>Фото направления · Фукуок</p>
          </div>
        </div>
      </section>

      <KnowledgeCenter />

      <section className={s.final} aria-labelledby="kb-final">
        <div className={s.wrap}>
          <p className={s.eyebrow} style={{ justifyContent: "center" }}>GoVietStay · Trusted Local Support</p>
          <h2 id="kb-final" className={s.orn}>Не нашли ответ?</h2>
          <p>Мы во Вьетнаме и отвечаем лично. Спросить можно бесплатно: бронировать у нас ничего не обязательно.</p>
          <div className={s.finalActions}>
            <a className={s.btnTg} href={ruTg("kb", "final")} {...ruExt}><RuIco name="telegram" size={22} />Telegram</a>
            <Link className={s.btnGhost} href="/ru#catalog">Экскурсии и цены</Link>
          </div>
        </div>
      </section>
      <RuFooter />
      <RuBar source="kb" />
    </main>
  );
}
