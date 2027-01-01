import type { Metadata } from "next";
import { hreflangFor } from "../../lib/seo/hreflangClusters";
const AR_URL = "https://www.govietstay.com/ar";
export const metadata: Metadata = {
  title: { absolute: "رحلات خاصة في فيتنام للعائلات | GoVietStay" },
  description:
    "دليل للعائلات: دانانغ، هوي آن، هوي، وفو كوك مع سيارة خاصة، تنسيق الطعام الحلال ودعم محلي قبل الحجز.",
  alternates: {
    canonical: AR_URL,
    languages: hreflangFor(AR_URL, { ar: AR_URL }),
  },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  openGraph: {
    type: "website",
    url: AR_URL,
    locale: "ar_AR",
    siteName: "GoVietStay",
    title: "رحلات خاصة في فيتنام للعائلات | GoVietStay",
    description: "خطط رحلتك العائلية في فيتنام بمعلومات واضحة ودعم محلي.",
    images: [
      {
        url: "https://www.govietstay.com/og/hoi-an-lanterns.jpg",
        alt: "Hoi An, Vietnam — GoVietStay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://www.govietstay.com/og/hoi-an-lanterns.jpg"],
  },
};
const whatsapp =
  "https://wa.me/84937762607?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%20GoVietStay%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%AA%D8%AE%D8%B7%D9%8A%D8%B7%20%D8%B1%D8%AD%D9%84%D8%A9%20%D8%AE%D8%A7%D8%B5%D8%A9%20%D8%A5%D9%84%D9%89%20%D9%81%D9%8A%D8%AA%D9%86%D8%A7%D9%85";
const itinerary = [
  [
    "1–3",
    "هانوي ونينه بينه",
    "استقبال خاص، جولة هادئة في هانوي، ثم الطبيعة والقارب في نينه بينه.",
  ],
  [
    "4–5",
    "خليج هالونغ",
    "رحلة بحرية مختارة بعناية مع طلب الوجبات المناسب قبل الحجز.",
  ],
  [
    "6–8",
    "دا نانغ وهوي آن",
    "الجسر الذهبي، وقت شاطئ، ومدينة هوي آن القديمة في المساء.",
  ],
  [
    "9–11",
    "فو كوك",
    "منتجع عائلي، سيارة خاصة، وجزر أو أنشطة مائية حسب الطقس وراحة الأسرة.",
  ],
];

const servicePages = [
  {
    number: "01",
    href: "/ar/vietnam-family-private-tour",
    kicker: "العائلة أولاً",
    title: "رحلات فيتنام الخاصة للعائلات",
    text: "سيارة وغرف ووتيرة يومية مبنية حول الأطفال وكبار السن.",
  },
  {
    number: "02",
    href: "/ar/halal-travel-vietnam",
    kicker: "بلا تخمين",
    title: "السفر الحلال في فيتنام",
    text: "الفرق واضح بين حلال معتمد وخيار مناسب للمسلمين.",
  },
  {
    number: "03",
    href: "/ar/vietnam-11-day-itinerary",
    kicker: "من الشمال إلى البحر",
    title: "برنامج فيتنام 11 يوماً",
    text: "هانوي وهالونغ ودا نانغ وهوي آن وفو كوك بإيقاع متوازن.",
  },
  {
    number: "04",
    href: "/ar/da-nang-hoi-an-private-tour",
    kicker: "وسط فيتنام",
    title: "دا نانغ وهوي آن بشكل خاص",
    text: "الجسر الذهبي والشاطئ والفوانيس من قاعدة واحدة مريحة.",
  },
  {
    number: "05",
    href: "/ar/phu-quoc-family-tour",
    kicker: "الجزيرة للعائلة",
    title: "فو كوك بخطة طقس مرنة",
    text: "3 أو 4 جزر، هون ثوم، وقت منتجع وخيارات برية.",
  },
  {
    number: "06",
    href: "/ar/phu-quoc-tours",
    kicker: "احجز جولة منفصلة",
    title: "10 جولات فو كوك الحالية",
    text: "قارن الجزر وهون ثوم والغروب واليخت وشمال الجزيرة في صفحة واحدة.",
  },
  {
    number: "07",
    href: "/ar/da-nang-hoi-an-tours",
    kicker: "احجز ما تحتاجه فقط",
    title: "جولات دا نانغ وهوي آن",
    text: "با نا هيلز وهوي آن وجزيرة تشام وهوي ومغامرات وسط فيتنام.",
  },
];
import "../../components/b/home/BHome.css";
import s from "../in/Hub.module.css";
import m from "./Market.module.css";
import { NORTH_TOURS, holidayNote, holidayDates } from "../../lib/northTours";
import Postcard from "./Postcard";
import Tours, { quote } from "./Tours";
import Services from "./Services";
import North from "./North";
import Budget from "./Budget";
import Contact from "./Contact";
import RequestDialog from "./RequestDialog";
const slides = [
  "phu-quoc-sunset-family",
  "hoi-an-ao-dai-family",
  "ha-long-bay-viewpoint-guest",
  "ba-na-french-village-guests",
  "phu-quoc-boat-couple",
  "da-nang-evening-walk-family",
].map((x) => "guests/" + x);
const photos = [
  "gr-family",
  "guests/da-nang-local-dishes",
  "r-north",
  "gr-basket",
  "phuquoc",
  "x-4islands",
  "x-bana",
];
const faq = [
  [
    "حجزنا الطيران والفندق، هل يمكن ترتيب يوم واحد؟",
    "نعم، أرسلوا اسم الفندق والتاريخ وعدد المسافرين. إذا كان المنتجع يؤمّن التوصيل، اطلبوا سعر النشاط وحده وتأكدوا من نقطة اللقاء قبل الدفع.",
  ],
  [
    "هل السيارة الخاصة تعني أن القارب خاص أيضًا؟",
    "لا. قد تكون السيارة لكم وحدكم بينما تكون الرحلة البحرية مشتركة. حدّدوا إن كنتم تريدون قاربًا خاصًا، واسألوا عن عدد الركاب ووقت الانتظار وتكلفة المجموعة.",
  ],
  [
    "كيف نختار السيارة والغرف لعائلة كبيرة؟",
    "احسبوا كل من سيركب السيارة، بمن فيهم المرافقون ومقدّمو الرعاية. اذكروا عدد البالغين وأعمار الأطفال وعدد الحقائب وعربات الأطفال. اطلبوا تأكيد مقاعد الأطفال ومساحة الأمتعة، وهل الغرف متصلة بباب داخلي أم متجاورة فقط.",
  ],
  [
    "هل كل وجبة بلا لحم خنزير حلال؟",
    "لا. إذا اشترطتم شهادة حلال فاطلبوا قبل الدفع التحقق من سريانها للفرع المقصود، واسألوا عن المرق والصلصات والكحول وأدوات الطهي المشتركة. أخبرونا إن احتجتم وقتًا للصلاة أو وجبة نباتية.",
  ],
  [
    "هل يتوفر مرشد يتحدث العربية؟",
    "يعتمد ذلك على المدينة والتاريخ. اطلبوا تأكيد اللغة والتكلفة كتابةً قبل الدفع. السائق ليس مرشدًا، وبعض الجولات تشمل مرشدًا بالإنجليزية.",
  ],
  [
    "هل أحتاج إلى تأشيرة؟",
    "تحققوا لكل مسافر بحسب الجنسية ونوع جواز السفر ومسار الرحلة ومنافذ الدخول، لا بحسب بلد الإقامة وحده. راجعوا السلطات المختصة وشركة الطيران قبل السفر. إذا كان موعد الرحلة قريبًا، لا تفترضوا صدور التأشيرة في موعد محدد.",
  ],
  [
    "ماذا لو تغير الطقس أو موعد السفر؟",
    "قد تتغير محطات الجزر أو تتوقف القوارب. اسألوا عن البديل وشروط الإلغاء والاسترداد قبل الدفع. أكّدوا السعر لتاريخكم خصوصًا في العطلات.",
  ],
];
export default function Home() {
  return (
    <main dir="rtl" className={`gvsb ${s.hub} ${m.market} arB`} id="top">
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
      <header className="w top">
        <a className="brand" href="/ar">
          <img
            alt=""
            src="/b/img/logo.webp"
            width="44"
            height="44"
            loading="lazy"
          />
          <span>
            GoVietStay<small>فيتنام بالعربية</small>
          </span>
        </a>
        <nav>
          <a href="#guides">الأدلة</a>
          <a href="#tours">الجولات</a>
          <a href="#services">التذاكر والسيارات</a>
          <a href="#budget">الميزانية</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={whatsapp}>
            واتساب
          </a>
        </div>
      </header>
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            فيتنام مع العائلة والأصدقاء
          </p>
          <h1>
            رحلة خاصة مصممة
            <br />
            <i>لكم ولعائلتكم</i>
          </h1>
          <p className={s.note}>
            صباح بالقارب بين جبال نينه بينه، أو مساء بين فوانيس هوي آن؟ اختاروا
            ما يناسب إيقاع عائلتكم. إن حجزتم الطيران والفندق، يمكنكم طلب سيارة
            أو جولة ليوم واحد.
          </p>
          <div className="hcta2">
            <a className="go" href="#tours">
              استكشفوا الجولات
            </a>
            <a className="go" href={whatsapp}>
              اطلبوا برنامجًا خاصًا ←
            </a>
          </div>
          <div className={s.jump}>
            <a href="/ar/vietnam-ground-support-checklist">
              قائمة ما بعد حجز الفندق
            </a>
            <a href="#tickets">التذاكر</a>
            <a href="#cars">سيارة بسائق</a>
            <a href="#north">هانوي</a>
            <a href="#phu-quoc">فو كوك</a>
            <a href="#budget">حساب التكلفة</a>
          </div>
        </div>
        <Postcard slides={slides} />
      </section>
      <section className="w sec" id="guides">
        <p className="ey">قبل اختيار الجولة</p>
        <h2>ما الذي يناسب عائلتكم؟</h2>
        <div className={m.days}>
          {servicePages.map((g, i) => (
            <article key={g.href}>
              <a href={g.href}>
                <img
                  alt=""
                  loading="lazy"
                  src={"/b/img/" + photos[i] + ".webp"}
                />
                <h3>{g.title} ←</h3>
              </a>
              <p>{g.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="w sec" id="destinations">
        <h2 id="route">من هانوي إلى فو كوك في 11 يومًا</h2>
        <p>
          مثال قابل للتعديل. خصصوا وقتًا للتنقل بين المدن وراجعوا الرحلات
          الداخلية قبل تثبيت الفنادق.
        </p>
        <div className={m.days}>
          {itinerary.map(([n, h, d]) => (
            <article key={n}>
              <b>
                الأيام <bdi dir="ltr">{n}</bdi>
              </b>
              <h3>{h}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
        <a href="/ar/vietnam-11-day-itinerary">تفاصيل المسار ←</a>
      </section>
      <Tours />
      <North />
      <section className="w sec">
        <h2>الجنوب والموانئ</h2>
        <div className={m.days}>
          {[
            [
              "مدينة هو تشي منه",
              "saigon",
              "لجولة في سايغون أو نقل من المطار أرسلوا رقم الرحلة ورمز المطار المطبوع على التذكرة. تحقّقوا من المطار قبل ترتيب أي نقل من لونغ ثانه.",
              "Saigon airport or city",
            ],
            [
              "هو ترام وموي ني",
              "r-south",
              "للراحة على الساحل في هو ترام أو زيارة كثبان موي ني، أرسلوا عنوان المنتجع وعدد الليالي وموعد العودة لطلب سعر السيارة.",
              "Ho Tram or Mui Ne",
            ],
            [
              "رحلات من الميناء",
              "r-cruise",
              "لميناء فوك آن (حتى لو كُتب في التذكرة فو مي) أو تشان ماي، أرسلوا اسم السفينة والرصيف وموعد العودة الإلزامي. نتحقق من نقطة الاستقبال وإمكانية الجولة قبل تأكيدها.",
              "Cruise port shore day",
            ],
          ].map(([h, img, d, t]) => (
            <article key={t}>
              <img alt="" loading="lazy" src={"/b/img/" + img + ".webp"} />
              <h3>{h}</h3>
              <p>{d}</p>
              <a href={quote(t)}>استفسروا عن المسار ←</a>
            </article>
          ))}
        </div>
        <a href="/en/cruise-port-shore-excursions">دليل الموانئ بالإنجليزية</a>
      </section>
      <Services />
      <div className="w">
        <Budget />
      </div>
      <RequestDialog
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
      <section className="w sec" id="faq">
        <h2 id="care">قبل الحجز</h2>
        <div className={m.copy}>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <a href="https://evisa.gov.vn/">
            البوابة الرسمية للتأشيرة الإلكترونية
          </a>
        </div>
        <div className={s.jump}>
          <a href="/esim">شريحة إلكترونية</a>
          <a href="/social">قنواتنا الرسمية</a>
          <a href="/ar/phu-quoc-private-pool-villas">فلل بمسابح خاصة</a>
          <a href="/ar/vietnam-honeymoon">شهر العسل</a>
          <a href="#top">أعلى الصفحة</a>
        </div>
      </section>
      <Contact wa={whatsapp} />
    </main>
  );
}
