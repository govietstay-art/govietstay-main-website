import type { Metadata } from "next";
import Link from "next/link";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import { EN_TOUR_BY_CODE } from "../../../lib/enTourCatalog";
import "../../../components/b/home/BHome.css";
import { Excursion } from "../Excursion";
import RequestDialog from "../RequestDialog";
import hubStyles from "../Hub.module.css";
import s from "./ThaiGuide.module.css";

export interface ThaiGuidePhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface ThaiGuidePriceTable {
  eyebrow: string;
  heading: string;
  intro?: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

export interface ThaiGuideSection {
  title: string;
  body?: string;
  bullets?: string[];
  ordered?: string[];
}

export interface ThaiGuideLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ThaiGuideData {
  slug: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  gallery: ThaiGuidePhoto[];
  whatsappText: string;
  note?: string;
  highlights: { title: string; body: string }[];
  tourSection?: {
    eyebrow: string;
    heading: string;
    intro: string;
    codes: string[];
  };
  priceTables?: ThaiGuidePriceTable[];
  sections: ThaiGuideSection[];
  externalLinks?: ThaiGuideLink[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}

export function buildThaiGuideMetadata(guide: ThaiGuideData): Metadata {
  const url = `https://www.govietstay.com/th/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: url,
      languages: hreflangFor(url, { "th-TH": url }),
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url,
      images: [`https://www.govietstay.com${guide.heroImage}`],
    },
    robots: {
      index: process.env.VERCEL_ENV !== "preview",
      follow: process.env.VERCEL_ENV !== "preview",
    },
  };
}

export default function ThaiGuidePage({
  guide,
  related,
}: {
  guide: ThaiGuideData;
  related: { slug: string; shortTitle: string; lead: string }[];
}) {
  const whatsappHref =
    "https://wa.me/84937762607?text=" + encodeURIComponent(guide.whatsappText);
  const hasCentralTours = Boolean(
    guide.tourSection?.codes.some((code) => EN_TOUR_BY_CODE[code]?.region === "central"),
  );

  return (
    <main className={`gvsb ${hubStyles.hub} ${s.page}`} lang="th">
      <header className="w top">
        <Link className="brand" href="/th">
          <img src="/b/img/logo.webp" alt="GoVietStay" width={36} height={36} />
          <span>
            <b>GoVietStay</b>
            <small>เวียดนาม · ดูแลโดยทีมท้องถิ่น</small>
          </span>
        </Link>
        <nav aria-label="เมนูหลัก">
          <Link href="/th">หน้าหลัก</Link>
          <Link href="/th#experiences">ทัวร์และราคา</Link>
          <Link href="/th/attraction-tickets">ตั๋วเข้าชม</Link>
          <Link href="/th/da-nang-private-car">รถส่วนตัว</Link>
          <Link href="/th/request-tour">สอบถาม</Link>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </header>

      <div className="w">
        <nav className={s.crumb} aria-label="เส้นทางหน้า">
          <Link href="/th">หน้าหลักภาษาไทย</Link>
          <span aria-hidden="true">/</span>
          <span>{guide.shortTitle}</span>
        </nav>
      </div>

      <section className={`w ${s.hero}`}>
        <div className={s.heroText}>
          <p className="ey">{guide.eyebrow}</p>
          <h1 className="serif">{guide.h1}</h1>
          <p className={s.heroLead}>{guide.lead}</p>
          <div className={s.heroCtas}>
            <a className="cta wa" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              สอบถามทาง WhatsApp
            </a>
            <Link className="go" href="/th/request-tour">
              ส่งแบบฟอร์มขอราคา
            </Link>
            <a className="go" href="/social">
              ติดต่อทาง LINE / โซเชียล
            </a>
          </div>
          <p className={s.note}>
            {guide.note ||
              "ยืนยันราคาสุดท้าย วันเดินทาง และที่ว่างก่อนวางมัดจำ ยังไม่ต้องชำระเงินตอนส่งคำขอ ไกด์ภาษาไทยแจ้งได้เมื่อขอ"}
          </p>
        </div>
        <figure className={s.heroMedia}>
          <img src={guide.heroImage} alt={guide.heroAlt} fetchPriority="high" />
          <figcaption>{guide.heroCaption}</figcaption>
        </figure>
      </section>

      {guide.gallery.length ? (
        <section className="w sec" aria-label="ภาพบรรยากาศจริงจาก GoVietStay">
          <p className="ey">ภาพบรรยากาศจริง</p>
          <h2>มุมสวยและประสบการณ์จริงกับ GoVietStay</h2>
          <div className={`${s.galleryGrid}${guide.gallery.length >= 4 ? ` ${s.galleryGrid4}` : ""}`}>
            {guide.gallery.map((photo) => (
              <figure key={photo.src + photo.caption} className={s.galleryCard}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className="w sec">
        <p className="ey">จุดเด่นสำคัญ</p>
        <h2>ข้อมูลหลักที่ควรรู้ก่อนเดินทาง</h2>
        <div className={s.highlights}>
          {guide.highlights.map((item) => (
            <article key={item.title} className={s.hiCard}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {guide.priceTables?.map((table) => (
        <section key={table.heading} className="w sec">
          <p className="ey">{table.eyebrow}</p>
          <h2>{table.heading}</h2>
          {table.intro ? <p className={s.heroLead}>{table.intro}</p> : null}
          <div className={s.tableWrap}>
            <table className={s.priceTable}>
              <thead>
                <tr>
                  {table.columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, idx) => (
                  <tr key={`${row[0]}-${idx}`}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        data-label={table.columns[cIdx]}
                        className={cIdx > 0 ? s.priceStrong : undefined}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {table.note ? <p className={s.tableNote}>{table.note}</p> : null}
          </div>
        </section>
      ))}

      {guide.tourSection ? (
        <section className="w sec" id="tours">
          <p className="ey">{guide.tourSection.eyebrow}</p>
          <h2>{guide.tourSection.heading}</h2>
          <p className={s.heroLead}>{guide.tourSection.intro}</p>
          <div className={hubStyles.ex}>
            {guide.tourSection.codes.map((code) => (
              <Excursion key={code} code={code} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="w sec">
        <p className="ey">รายละเอียดและคำแนะนำ</p>
        <h2>วางแผนทริปให้ราบรื่น</h2>
        <div className={s.sections}>
          {guide.sections.map((sec) => (
            <article key={sec.title} className={s.secCard}>
              <h3>{sec.title}</h3>
              {sec.body ? <p>{sec.body}</p> : null}
              {sec.bullets?.length ? (
                <ul>
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {sec.ordered?.length ? (
                <ol>
                  {sec.ordered.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ol>
              ) : null}
            </article>
          ))}
        </div>
        {guide.externalLinks?.length ? (
          <div className={s.extBar}>
            {guide.externalLinks.map((lnk) =>
              lnk.external ? (
                <a
                  key={lnk.href}
                  className={s.extLink}
                  href={lnk.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {lnk.label} ↗
                </a>
              ) : (
                <Link key={lnk.href} className={s.extLink} href={lnk.href}>
                  {lnk.label} →
                </Link>
              ),
            )}
          </div>
        ) : null}
      </section>

      <section className="w sec">
        <p className="ey">คำถามที่พบบ่อย</p>
        <h2>FAQ สำหรับนักเดินทางจากไทย</h2>
        <div className={s.faqList}>
          {guide.faqs.map((f) => (
            <details key={f.q} className={s.faqItem}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="w sec">
        <div className={s.ctaBand}>
          <div>
            <h2 className="serif">พร้อมเช็กราคาหรือปรับโปรแกรมตามวันบินของคุณไหม?</h2>
            <p>
              ส่งวันที่เดินทาง จำนวนผู้ใหญ่และเด็ก พร้อมเมืองหรือบริการที่สนใจ ทีมท้องถิ่น GoVietStay
              ตอบกลับพร้อมราคาสุทธิที่ชัดเจนก่อนยืนยันจอง
            </p>
          </div>
          <div className={s.ctaBtns}>
            <a className="cta wa" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              คุยทาง WhatsApp
            </a>
            <Link className={s.btnOutlineLight} href="/th/request-tour">
              ส่งแบบฟอร์มขอราคา
            </Link>
            <a className={s.btnOutlineLight} href="/social">
              LINE และช่องทางอื่น
            </a>
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="w sec">
          <p className="ey">หน้าที่เกี่ยวข้อง</p>
          <h2>ดูคู่มือและบริการภาษาไทยเพิ่มเติม</h2>
          <div className={s.relatedGrid}>
            {related.map((item) => (
              <Link key={item.slug} href={`/th/${item.slug}`} className={s.relCard}>
                <strong>{item.shortTitle}</strong>
                <span>{item.lead}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <footer className="foot">
        <div className="w">
          <p className="fjourney">
            <Link href="/th">← กลับหน้าหลักภาษาไทย GoVietStay</Link>
            {" · "}
            <Link href="/th/request-tour">สอบถามทัวร์และรถ</Link>
            {" · "}
            <a href="/social">LINE &amp; โซเชียล</a>
            {" · "}
            <a href="/community">GoVietStay Stories</a>
          </p>
        </div>
      </footer>

      {hasCentralTours ? <RequestDialog /> : null}
    </main>
  );
}
