import { Header, paper, Ltr } from "./HeadIL";
import m from "./Market.module.css";
import s from "../in/Hub.module.css";
import { NORTH_TOURS, holidayNote, holidayDates } from "../../lib/northTours";
import Postcard from "./Postcard";
import Contact from "./Contact";
import Budget from "./Budget";
import Tours, { quote } from "./Tours";
import North from "./North";
import Services from "./Services";
import RequestDialog from "./RequestDialog";
import ShortForm from "./ShortForm";
import { israelSeoPages } from "../../lib/israelSeoPages";
import { hreflangFor } from "../../lib/seo/hreflangClusters";

const url = "https://www.govietstay.com/il";
export const metadata = {
  title: {
    absolute: "חבילות נופש בווייטנאם וטיולים פרטיים 2026–2027 | GoVietStay",
  },
  description:
    "חבילות נופש בווייטנאם בהתאמה אישית, טיולים פרטיים למשפחות וזוגות, מלונות, הסעות ומדריכים לפי בקשה בדה נאנג, הוי אן, הואה ופו קווק.",
  alternates: {
    canonical: url,
    languages: hreflangFor(url, { "he-IL": url }),
  },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  openGraph: {
    type: "website",
    locale: "he_IL",
    url,
    title: "וייטנאם לישראלים 2026–2027 | GoVietStay",
    description: "טיולים פרטיים ותמיכה מקומית בווייטנאם למטיילים מישראל.",
    images: [
      {
        url: "https://www.govietstay.com/og/hoi-an-lanterns.jpg",
        alt: "הוי אן, וייטנאם",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://www.govietstay.com/og/hoi-an-lanterns.jpg"],
  },
};

const faq = [
  [
    "כמה ימים צריך לטיול בווייטנאם?",
    "כיוון כללי: בשבועיים עדיף אזור אחד או שניים, לא את כל המדינה. ציינו שעות נסיעה בין עצירות. כל תאריך מאושר בבקשת הצעה.",
  ],
  [
    "איזה מסלול מתאים לפי אורך הטיול ושדה הנחיתה?",
    "אם נוחתים בהאנוי (HAN), אפשר להתחיל בצפון ואז לרדת למרכז. אם נוחתים בדה נאנג (DAD), המרכז הוא בסיס נוח. פו קווק (PQC) מתאים לסיום חוף בעונה היבשה. הו צ'י מין סיטי (SGN) רלוונטי לדרום. אלה דוגמאות, לא חבילות סגורות.",
  ],
  [
    "כבר הזמנו טיסה ומלון. אפשר רק הסעה או כרטיסים?",
    "כן. אפשר לבקש רק רכב, רק כרטיסים, סיור עם מדריך או תוכנית רחבה יותר. בכל כרטיס מצוין אם זה רכב בלבד, כרטיס בלבד או סיור. אם המלון כבר כולל הסעה, אין צורך לשלם עליה פעמיים.",
  ],
  [
    "צריך ויזה לישראלים?",
    "דרכון ישראלי רגיל נכנס לווייטנאם היבשתית באשרה אלקטרונית דרך https://evisa.gov.vn, בכפוף לאישור. לפו קווק יש פטור אשרה לאי בלבד, בתנאים של האי. בדקו כל נוסע בנפרד לפני הטיסה.",
  ],
  [
    "יש טיסה ישירה מתל אביב?",
    "ארקיע חנכה את הקו הישיר תל אביב–האנוי ב־5 בינואר 2026. לוח הטיסות והתדירות משתנים, ולכן בדקו אותם מול חברת התעופה לפני ההזמנה. אל על ביטלה את ההשקה המתוכננת להאנוי. לא מצאנו אישור עדכני לטיסה ישירה מתל אביב להו צ'י מין סיטי; בדקו את לוח הטיסות לפני ההזמנה.",
  ],
  [
    "האם יש מדריך בעברית?",
    "אפשר לבקש. עברית אינה מובטחת. שפת השירות בשטח מאושרת לתאריך ולמסלול. אפשר לכתוב בעברית ב-WhatsApp. הטופס המקוון באנגלית, ושפות התמיכה בטופס הן אנגלית, רוסית ווייטנאמית.",
  ],
  [
    "מה כלול במחיר הסיור?",
    "בכל כרטיס מופיע מה כלול ומה לא. כרטיסי כניסה לאתרים מפתיעים מטיילים כשהם לא כלולים. השוו סיור מול כרטיס בלבד.",
  ],
  [
    "מה קורה אם יורד גשם או יש טייפון?",
    "בסתיו בצפון ובמרכז ייתכנו גשם כבד או טייפון. בפו קווק יש עונה רטובה. אם שירות לא יכול להתקיים בגלל מזג אוויר מסוכן או החלטת רשות, בודקים שינוי מסלול, תאריך, החלפה או החזר לפי תנאי ההזמנה. סיורי יום ניתנים לביטול בלי חיוב עד 24 שעות לפני היציאה, אלא אם האישור קובע אחרת.",
  ],
];

const routes = [
  [
    "7–10 ימים",
    "אזור אחד או שניים. למשל מרכז (הואה, דה נאנג, הוי אן) או צפון קצר אחרי נחיתה בהאנוי. השאירו יום הגעה קל.",
  ],
  [
    "שבועיים",
    "שני אזורים בקצב איטי. למשל צפון ומרכז, או מרכז ופו קווק בעונה היבשה. ציינו שעות נסיעה בין בסיסים.",
  ],
  [
    "שלושה שבועות",
    "אפשר להוסיף דרום או פו קווק בלי לדחוס כל יום. נחיתה בהאנוי ויציאה מהו צ'י מין סיטי, או להפך, היא אפשרות נפוצה.",
  ],
];

export default function Page() {
  const preview = process.env.VERCEL_ENV === "preview";
  return (
    <main lang="he-IL" dir="rtl" className={paper} id="start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          }),
        }}
      />
      <Header />
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            זוגות, משפחות וקבוצות קטנות
          </p>
          <h1>
            חבילות נופש בווייטנאם בהתאמה אישית.{" "}
            <i>טיול פרטי מלא או רק השירותים שאתם צריכים.</i>
          </h1>
          <p className={s.note}>
            טיול עצמאי עם תמיכה מקומית. אפשר להזמין שירותים בנפרד או לבקש
            מסלול: רכב פרטי, הסעה, סיור או כרטיסים. תאריך עדכון:{" "}
            <Ltr>31.12.2026</Ltr>.
          </p>
          <div className="hcta2">
            <a className="go" href="#rutas">
              מסלולים לפי אורך הטיול
            </a>
            <a className={s.jump} href="#sueltos">
              כבר יש טיסה ומלון ↓
            </a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="rutas">
        <h2>מסלולים לפי אורך הטיול ושדה הנחיתה</h2>
        <p className={s.note}>
          משפחות רבות מעדיפות קצב איטי: אזור אחד או שניים בשבועיים, עם שעות
          נסיעה ברורות בין עצירות. הצפון כולל האנוי, הא לונג, נין בין וסאפה.
          המרכז כולל דה נאנג, הוי אן והואה. הדרום כולל הו צ'י מין סיטי, מוי
          נה, הו טראם ולונג תהאן. יש גם יציאות מנמלי שייט.
        </p>
        <div className={m.days}>
          {routes.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="w sec" id="sueltos">
        <h2>כבר יש טיסה ומלון?</h2>
        <p className={s.note}>
          אז אפשר לבקש רק את מה שחסר. כל שירות מסומן לפי מה שאושר: רכב בלבד,
          כרטיס בלבד, סיור עם מדריך או חבילה.
        </p>
        <div className={m.days}>
          <article>
            <h3>רכב בלבד</h3>
            <p>
              הסעת שדה או רכב פרטי, למשל מהא לונג לשדה האנוי לטיסת פנים, או
              ואן לחמישה לנין בין או לסאפה. לא כולל מדריך, כרטיסים, ארוחות או
              סירה.
            </p>
            <a className={s.jump} href="#cars">
              להסעות ←
            </a>
          </article>
          <article>
            <h3>כרטיסים בלבד</h3>
            <p>
              כרטיסי כניסה לאדם, בלי הסעה. השוו מול סיור כדי לא לשלם פעמיים.
            </p>
            <a className={s.jump} href="#tickets">
              לכרטיסים ←
            </a>
          </article>
          <article>
            <h3>סיור עם מדריך</h3>
            <p>
              תוכנית יום עם ההיקף שפורסם. שפת המדריך מאושרת לפני תשלום.
            </p>
            <a className={s.jump} href="#tours">
              לסיורים ←
            </a>
          </article>
          <article>
            <h3>סיורי יום</h3>
            <p>
              בא נה, הוי אן, הואה או איי פו קווק. בדקו ים, גובה ילדים ומה
              כלול.
            </p>
            <a className={s.jump} href="#central">
              לתוכניות ←
            </a>
          </article>
        </div>
      </section>
      <section className="w sec" id="temporada">
        <h2>מזג אוויר ומוכנות לשינוי</h2>
        <div className={m.days}>
          <article>
            <h3>פסח 2027</h3>
            <p>
              בחלק מלוחות בתי הספר חופשת פסח 2027 היא בערך בין{" "}
              <Ltr>13–28.4</Ltr>. זה חל רק על המוסדות האלה, לא על כל המשפחות.
              כדאי לתכנן טיול אביב מוקדם. אין הבטחת מזג אוויר.
            </p>
          </article>
          <article>
            <h3>יולי–אוגוסט</h3>
            <p>
              בחופש הגדול רבים בוחרים חוף בדה נאנג או בהוי אן. בפו קווק
              יולי–ספטמבר עלולים להיות גשומים או סוערים יותר. בדקו תחזית
              מקומית; אין הבטחת ים שקט.
            </p>
          </article>
          <article>
            <h3>סוכות 2027</h3>
            <p>
              סוכות 2027 חל באמצע אוקטובר, בערך{" "}
              <Ltr>15–23.10</Ltr>. במרכז וייטנאם זה עלול להיות זמן של גשם
              כבד או טייפון. הצפון או הדרום עשויים להתאים יותר, לפי התחזית.
              אין הבטחת מזג אוויר.
            </p>
          </article>
        </div>
      </section>
      <Tours />
      <North />
      <section className="w sec" id="otros">
        <h2>אזורים נוספים</h2>
        <p className={s.note}>
          פו קווק, הו צ'י מין סיטי, מוי נה, הו טראם ונמלי שייט אפשר לשלב
          במשקל קטן יותר מהמרכז. אם הכרטיס מציין טאן סון נאט (
          <Ltr>SGN</Ltr>
          ), הנחיתה היא בהו צ'י מין סיטי וממשיכים בכביש.
        </p>
        <div className={m.days}>
          <article>
            <h3>פו קווק</h3>
            <p>איים, חוף והסעות. הקטלוג למעלה.</p>
            <a className={s.jump} href="#phu-quoc">
              לפו קווק ←
            </a>
          </article>
          <article>
            <h3>הו צ'י מין סיטי, מוי נה והו טראם</h3>
            <p>
              הסעה בכביש מ־
              <Ltr>SGN</Ltr> אם הטיסה נוחתת שם. שאלו אם המלון כבר כולל הסעה.
            </p>
            <a
              className={s.jump}
              href={quote("הסעה פרטית מטאן סון נאט להו טראם או למוי נה")}
            >
              בקשת מחיר להסעה ←
            </a>
          </article>
          <article>
            <h3>יום בנמל</h3>
            <p>
              Phu My, Phuoc An או Chan May: ציינו אונייה, מסוף, שעת ירידה
              ושעת חזרה.
            </p>
            <a className={s.jump} href="/en/cruise-port-shore-excursions">
              סיורי נמל (באנגלית) ←
            </a>
          </article>
        </div>
      </section>
      <Services />
      <div className="w">
        <Budget />
      </div>
      <section className="w sec" id="guides">
        <h2>30 מדריכים לפי שאלות אמיתיות</h2>
        <div className={m.guides}>
          {israelSeoPages.map((p) => (
            <a href={`/il/${p.slug}`} key={p.slug}>
              <small>{p.destination}</small>
              <h3>{p.h1}</h3>
              <p>{p.wiifm}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="w sec" id="confianza">
        <h2>GoVietStay, תשלום ויצירת קשר</h2>
        <p className={s.note}>
          GoVietStay מארגנת הסעות, כרטיסים וסיורים מבסיס בדה נאנג. כל הצעה
          מפרטת סכום, מה כלול, מה לא כלול ותנאי תשלום וביטול לפני אישור.
          המקדמה הסטנדרטית היא 30%. אפשר לכתוב ב-WhatsApp או בטלגרם. כשר /
          שבת רק לפי בקשה, בדקו איתנו, בלי טענת כשרות. בפנייה ציינו תאריכים,
          טיסה, מלון, מבוגרים, גילי ילדים, מזוודות והשירות המבוקש.
        </p>
        <p className={s.note}>
          נקודת מפגש ושלט עם השם, סוג הרכב, רשימת כלול ולא כלול, תנאי שינוי
          ותאריך עדכון מופיעים בהצעה או בכרטיס השירות.
        </p>
        <div className="hcta2">
          {[
            ["/booking-policy", "איך מזמינים"],
            ["/payment-policy", "תשלום"],
            ["/cancellation-policy", "ביטול"],
            ["/social", "ערוצי GoVietStay"],
          ].map(([href, label]) => (
            <a key={href} className={s.jump} href={href}>
              {label} ↗
            </a>
          ))}
        </div>
        <ShortForm preview={preview} sourcePage="/il" />
      </section>
      <section className="w sec" id="faq">
        <h2>לפני הטיול לווייטנאם</h2>
        <p className={s.note}>
          דרכון ישראלי רגיל: אשרה אלקטרונית ליבשה דרך{" "}
          <a href="https://evisa.gov.vn">evisa.gov.vn</a>, בכפוף לאישור. פטור
          פו קווק חל על האי בלבד. מקור רשמי:{" "}
          <a href="https://embassies.gov.il/vietnam/en/news/direct-flight">
            שגרירות ישראל בווייטנאם
          </a>
          .
        </p>
        {faq.map(([q, a]) => (
          <details className="border-b py-4" key={q}>
            <summary className="cursor-pointer font-bold">{q}</summary>
            <p className={s.note}>{a}</p>
          </details>
        ))}
        <div className="hcta2">
          {[
            ["https://evisa.gov.vn/", "אשרה אלקטרונית"],
            ["/il/vietnam-evisa-israelis", "ויזה לישראלים"],
            ["/il/family-vietnam", "וייטנאם למשפחות"],
            ["/il/danang-airport-transfer", "הסעה משדה דה נאנג"],
            ["/esim", "eSIM"],
            ["/social", "ערוצי GoVietStay"],
          ].map(([href, label]) => (
            <a key={href} className={s.jump} href={href}>
              {label} ↗
            </a>
          ))}
        </div>
      </section>
      <Contact wa={quote("סיור יום בווייטנאם")} />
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
