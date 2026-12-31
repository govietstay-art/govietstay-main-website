import { israelMarketConfig as C } from "../../../lib/israelMarketConfig";
import { getIsraelVisual } from "../../../lib/israelVisuals";
import { israelSeoPages } from "../../../lib/israelSeoPages";
import Link from "next/link";
import { israelSeoEditorial } from "../../../lib/israelSeoEditorial";
import { Header, paper, Ltr } from "../HeadIL";
import GuideHero from "../GuideHero";
import Contact from "../Contact";
import RequestDialog from "../RequestDialog";
import ShortForm from "../ShortForm";
import { quote } from "../Tours";
import { NORTH_TOURS, holidayNote, holidayDates } from "../../../lib/northTours";
import m from "../Market.module.css";
import s from "../../in/Hub.module.css";

export default function IsraelPage({
  p,
  preview,
}: {
  p: (typeof israelSeoPages)[number];
  preview: boolean;
}) {
  const v = getIsraelVisual(p.slug, p.destination);
  const related = israelSeoPages
    .filter((x) => x.slug !== p.slug && x.destination === p.destination)
    .slice(0, 4);
  const editorial = israelSeoEditorial[p.slug];
  const canonical = `https://www.govietstay.com/il/${p.slug}`;
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": canonical + "#webpage",
    url: canonical,
    name: p.h1,
    description: p.desc,
    inLanguage: "he-IL",
    isPartOf: { "@id": "https://www.govietstay.com/#website" },
    publisher: { "@id": "https://www.govietstay.com/#organization" },
    ...(editorial ? { dateModified: editorial.updated } : {}),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "GoVietStay ישראל",
        item: "https://www.govietstay.com/il",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: p.h1,
        item: `https://www.govietstay.com/il/${p.slug}`,
      },
    ],
  };
  const std = p.priceKey
    ? C.standard[p.priceKey as keyof typeof C.standard]
    : null;
  const pr = p.privateKey
    ? C.private[p.privateKey as keyof typeof C.private]
    : null;
  const wa = quote(p.h1);
  return (
    <main lang="he-IL" dir="rtl" className={paper}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      {editorial?.faqs?.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type":"FAQPage",
              mainEntity: editorial.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
      ) : null}
      <Header />
      <section className="w sec">
        <p className="ey">{p.destination}</p>
        <h1>{p.h1}</h1>
        <p className={s.note}>{p.desc}</p>
        <blockquote>{p.wiifm}</blockquote>
        <GuideHero src={v.hero} alt={p.h1} />
      </section>
      <section className={`w sec ${m.copy}`}>
        <article>
          <small>מה יוצא לכם מזה?</small>
          <h2>{p.wiifm}</h2>
          <p>{p.desc}</p>
          <h2>לפני שמזמינים</h2>
          {p.bullets.map((x) => (
            <p key={x}>✓ {x}</p>
          ))}
          {editorial ? (
            <section aria-label="עצות מעשיות למטיילים">
              <p>
                <small>
                  מידע מעשי · עודכן <Ltr>{editorial.updated}</Ltr>
                </small>
              </p>
              {editorial.sections.map((section) => (
                <section key={section.title}>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                </section>
              ))}
              <h2>שאלות נפוצות לפני הזמנה</h2>
              {editorial.faqs.map((f) => (
                <section key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </section>
              ))}
            </section>
          ) : null}
          <h2 id="price">מחיר</h2>
          {std ? (
            <div>
              <small>מחיר סטנדרטי</small>
              <h3>
                <Ltr>≈ ₪{std.ils}</Ltr>
              </h3>
              <b>
                <Ltr>{std.vnd.toLocaleString()} VND</Ltr>
              </b>
              <p>אותו מחיר כמו באנגלית. השקל להמחשה בלבד.</p>
            </div>
          ) : null}
          {pr ? (
            <div>
              <small>נקודת פתיחה לפרטי</small>
              <h3>
                <Ltr>≈ ₪{pr.ils}</Ltr> לקבוצה
              </h3>
              <b>
                <Ltr>{pr.vnd.toLocaleString()} VND</Ltr>
              </b>
              <p>
                בסיס לתכנון בלבד; שפה, שעות, כרטיסים וקבוצה משפיעים על המחיר
                הסופי.
              </p>
            </div>
          ) : null}
          {!std && !pr ? (
            <div>
              <h3>הצעה לפי הקבוצה</h3>
              <p>שלחו תאריך, אנשים, מלון ושפת מדריך רצויה.</p>
            </div>
          ) : null}
          <p>{C.disclaimer}</p>
          <p>
            רכב בלבד, כרטיס בלבד וסיור עם מדריך הם שירותים נפרדים. כרטיסי
            כניסה לאתרים אינם כלולים אלא אם צוין במפורש.
          </p>
          <a className={s.jump} href={wa}>
            אישור מחיר ב-WhatsApp
          </a>
          <h2>מדריך בשפה שאתם צריכים</h2>
          <p>{C.guide}</p>
          <p>
            כשר ושבת רק לפי בקשה, בדקו איתנו. אין כאן טענת כשרות או הבטחת
            זמינות.
          </p>
          {related.length > 0 ? (
            <nav aria-label="מידע קשור">
              <h2>מידע נוסף לפי היעד</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/il/${r.slug}`}>{r.h1}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          <p>
            <a href="/il#tours">לקטלוג הסיורים בדף הבית</a>
            {" · "}
            <a href="/il#services">לכרטיסים ולהסעות</a>
          </p>
          <ShortForm preview={preview} sourcePage={`/il/${p.slug}`} />
        </article>
      </section>
      <Contact wa={wa} />
      <RequestDialog
        preview={preview}
        north={Object.fromEntries(
          NORTH_TOURS.map((t) => [
            t.code,
            {
              kind: t.kind,
              note: holidayNote(t),
              holidayMonthDays: holidayDates(t),
              childRule: t.noChildRule ? undefined : ("height" as const),
            },
          ]),
        )}
      />
    </main>
  );
}
