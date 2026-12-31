import { NORTH_TOURS, TET_2027, holidayDates } from "../../../lib/northTours";
import Heading, { payPath } from "../Heading";
import m from "../Market.module.css";
import Tours from "../Tours";
import guideLabels from "../guideLabels.json";
import programs from "../programs.json";
import { EN_TOURS } from "../../../lib/enTourCatalog";
import { tr } from "../terms";
import North, { info } from "../North";
import Services from "../Services";
import Budget from "../Budget";
import RequestDialog from "../RequestDialog";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import { lightPreviewImage } from "../../../lib/seo/previewImage";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PublicInquiryForm from "../../../components/PublicInquiryForm";
import { belarusGuides, getBelarusGuide } from "../../../lib/belarus-guides";

const ORIGIN = "https://www.govietstay.com";
export const dynamicParams = false;

export function generateStaticParams() {
  return belarusGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getBelarusGuide(slug);
  if (!guide) return { robots: { index: false } };
  const canonical = ORIGIN + "/be/" + guide.slug;
  return {
    title: { absolute: guide.seoTitle + " | GoVietStay" },
    description: guide.description,
    keywords: [
      "В'етнам для беларусаў",
      "Дананг",
      "Хойан",
      "Хюэ",
      "Фукуок",
      "Фукуок для беларусаў",
      "падарожжа па В'етнаме",
      "Цэнтральны В'етнам",
      "адпачынак у В'етнаме",
    ],
    alternates: {
      canonical,
      languages: hreflangFor(canonical, { "be-BY": canonical }),
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      locale: "be_BY",
      siteName: "GoVietStay",
      url: canonical,
      title: guide.seoTitle,
      description: guide.description,
      images: [
        { url: lightPreviewImage(ORIGIN + guide.cover), alt: guide.coverAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitle,
      description: guide.description,
      images: [lightPreviewImage(ORIGIN + guide.cover)],
    },
  };
}

function holidayNote(t: (typeof NORTH_TOURS)[number]) {
  const dates = t.holidays
    ? "24–26 і 31 снежня, 1 студзеня, на Тэт, 30 красавіка, 1 мая і 2 верасня"
    : "на Тэт, Новы год, 30 красавіка, 1 мая і 2 верасня";
  const { coach, limo, carPercent } = TET_2027;
  const amounts =
    t.tet === "car50"
      ? `за аўто на ${carPercent} % больш`
      : t.tet === "group17" || t.tet === "coach-limo"
        ? `даплата за чалавека ${coach.toLocaleString("en-US")} VND ${t.tet === "group17" ? "у звычайнай групе" : "ў звычайным аўтобусе"} або ${limo.toLocaleString("en-US")} VND ${t.tet === "group17" ? "у групе да 17 чалавек" : "у аўтобусе класа «лімузін»"}`
        : "";
  return `Цэны прыведзены для звычайных дзён. У святы (${dates}) яны вышэйшыя. ${amounts ? "Тэт, 5–8 лютага 2027 года — " + amounts + ". " : ""}Цану на вашу дату пацвердзім да перадаплаты.`;
}
const wa = "https://wa.me/84937762607";
function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
    >
      {children}
    </a>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getBelarusGuide(slug);
  if (!guide) notFound();

  const canonical = ORIGIN + "/be/" + guide.slug;
  const whatsAppUrl = wa + "?text=" + encodeURIComponent(guide.message);
  const pq = slug.startsWith("phu-quoc");
  const faqs = [
    ...guide.faqs,
    {
      q: "Як праверыць аплату з Беларусі да браніравання?",
      a: "Папрасіце разлік у VND, суму перадаплаты і даступныя спосабы аплаты менавіта для вашай замовы. Удакладніце ў банку магчымасць аперацыі. Калі грошы заблакаваныя, не плаціце паўторна да праверкі статусу.",
    },
    {
      q: "Ці можна замовіць толькі трансфер або адзін дзень з гідам?",
      a: "Такі запыт можна даслаць асобна. Укажыце дату, гатэль, колькасць людзей і багажу, узрост і рост дзяцей. Наяўнасць рускамоўнага гіда, маршрут і канчатковую суму ўзгадніце да аплаты.",
    },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "GoVietStay",
            item: ORIGIN,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Даведнікі пра В’етнам",
            item: ORIGIN + "/be/vietnam-travel",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: canonical,
          },
        ],
      },
      {
        "@type": "Article",
        "@id": canonical + "#article",
        mainEntityOfPage: canonical,
        headline: guide.title,
        description: guide.description,
        inLanguage: "be-BY",
        datePublished: "2026-10-11",
        dateModified: "2026-12-31",
        image: [
          ORIGIN + guide.cover,
          ...guide.gallery.map((x) => ORIGIN + x.src),
        ],
        author: {
          "@type": "Organization",
          name: "GoVietStay Local Team",
          url: ORIGIN,
        },
        publisher: { "@id": ORIGIN + "/#organization" },
        about: [
          { "@type": "Place", name: "Phu Quoc, Vietnam" },
          { "@type": "Place", name: "Da Nang, Vietnam" },
          { "@type": "Place", name: "Hoi An, Vietnam" },
          { "@type": "Place", name: "Hue, Vietnam" },
        ],
        isAccessibleForFree: true,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <div lang="be" className="min-h-screen bg-[#f7f7f2] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main>
        <Heading
          slug={slug}
          title={guide.title}
          lead={guide.lead}
          wa={whatsAppUrl}
        >
          <section className="w sec" id="guides">
            <h2>Ужо ёсць авіябілеты і гатэль?</h2>
            <div className={m.days}>
              <article>
                <h3>Спачатку праверце пуцёўку</h3>
                <p>
                  Калі трансфер уключаны, выберыце толькі вольны дзень. Для
                  сустрэчы ў аэрапорце паведаміце нумар рэйса, час прылёту і
                  колькасць валіз. Удакладніце месца сустрэчы і кошт чакання.
                </p>
                <a href="#inquiry">Запытаць трансфер →</a>
              </article>
              <article>
                <h3>
                  {pq
                    ? "Поўнач ці поўдзень Фукуока?"
                    : slug === "hue-central-vietnam"
                      ? "Хюэ без спешкі"
                      : "Дананг ці Хойан?"}
                </h3>
                <p>
                  {pq
                    ? "Для сафары і Grand World пакіньце дзень на поўначы. Катар і канатную дарогу з Антхоя лепш запланаваць асобна. Цэны на аўто з Дананга тут не дзейнічаюць."
                    : slug === "hue-central-vietnam"
                      ? "Пачніце з цытадэлі раніцай, пасля абеду выберыце адну грабніцу. Перад паездкай праз Хайван удакладніце надвор’е."
                      : "Для пляжа і выездаў у горы зручны Дананг, для вячэрніх прагулак — Хойан. З дзецьмі пакіньце паміж доўгімі экскурсіямі дзень адпачынку."}
                </p>
                <a href={pq ? "#phu-quoc" : "#central"}>Параўнаць праграмы →</a>
              </article>
              <article>
                <h3>Як заплаціць з Беларусі?</h3>
                <p>
                  Праверце суму ў донгах і камісію. Калі банк зарэзерваваў
                  грошы, а пацверджання няма, не паўтарайце плацёж. Не дасылайце
                  нумар карткі ці код з SMS.
                </p>
                <a href={payPath}>Праверыць спосаб і статус →</a>
              </article>
            </div>
            <p>
              Са звычайным беларускім пашпартам пры выкананні ўмоў — да 30 дзён
              без візы за адзін уезд і не больш за 90 дзён за каляндарны год.{" "}
              <a
                className="underline"
                href="https://treaty.mofa.gov.vn/content/api/files/attachment/cd95389f-5576-486f-a732-529af179bad5#page=4"
              >
                Пагадненне
              </a>
              . Даты чартарнага рэйса Мінск — Фукуок праверце ў аператара перад
              браніраваннем.
            </p>
          </section>
          {slug === "phu-quoc" && (
            <section className="w sec" id="charter">
              <h2>
                Чартар з Мінска і гатэль ужо аплачаны. Як спланаваць вольны
                дзень?
              </h2>
              <div className={m.days}>
                <article>
                  <h3>Звярцеся з ваўчарам</h3>
                  <p>
                    Праверце, ці ўключаны групавы трансфер, харчаванне і
                    экскурсіі. Калі рэйс перанеслі, спачатку звяжыцеся з
                    тураператарам. Асобнае аўто замаўляйце толькі пры патрэбе.
                  </p>
                  <a href="#inquiry">Удакладніць сустрэчу →</a>
                </article>
                <article>
                  <h3>З дзецьмі на канікулах</h3>
                  <p>
                    Зімовыя школьныя канікулы ў Беларусі — з 25.12.2026 да
                    10.01.2027, вясновыя — з 21 да 28 сакавіка 2027 года.
                    Удакладніце даты ў школе. Пасля пералёту пакіньце дзень на
                    адпачынак.
                  </p>
                  <a href="https://edu.gov.by/urovni-obrazovaniya/srenee-obr/srenee-obr/informatsiya/2026-2027-uchebnyy-god/">
                    Каляндар Міністэрства адукацыі →
                  </a>
                </article>
                <article>
                  <h3>Сваёй кампаніяй да астравоў</h3>
                  <p>
                    Параўнайце кошт за ўсю лодку і за чалавека ў зборнай групе.
                    Удакладніце трансфер з вашага гатэля, наяўнасць дзіцячых
                    камізэлек і ўмовы пераносу праз хвалі. Не пакідайце выхад у
                    мора на дзень вылету.
                  </p>
                  <a href="/be/phu-quoc-tours#islands">
                    Тры ці чатыры астравы →
                  </a>
                </article>
              </div>
            </section>
          )}
          <Tours islandFirst={pq} />
          <North />
          <Services />
          <div className="w">
            <Budget />
          </div>
          <section className="w sec">
            <h2>Іншыя напрамкі</h2>
            <div className={m.days}>
              <article>
                <h3>Ханой і Халонг</h3>
                <p>
                  Пасля пералёту пакіньце час на адпачынак у Ханоі. На круіз
                  выязджайце ў іншы дзень.
                </p>
                <a href="#north">Паўночныя маршруты →</a>
              </article>
              <article>
                <h3>Хашымін, Хочам і Муйне</h3>
                <p>
                  Для разліку паездкі з Сайгона да мора ўкажыце адрас і багаж.
                  Выбірайце Лонгтхань толькі пасля пацверджання аэрапорта
                  перавозчыкам.
                </p>
                <a href="#inquiry">Запытаць аўто →</a>
              </article>
              <article>
                <h3>Фумі, Фыакан і Чанмай</h3>
                <p>
                  Укажыце порт (Phu My, Phuoc An ці Chan May), назву лайнера і
                  крайні час вяртання на борт. Пакіньце запас часу.
                </p>
                <a href="/en/cruise-port-shore-excursions">
                  З порта на бераг (па-англійску) →
                </a>
              </article>
            </div>
          </section>
          <RequestDialog
            titles={Object.fromEntries([
              ...Object.entries(programs).map(([code, item]) => [
                code,
                item.title,
              ]),
              ...Object.entries(info).map(([code, item]) => [code, item[0]]),
            ])}
            optionLabels={Object.fromEntries(
              EN_TOURS.flatMap((t) =>
                t.options.map((o) => [o.label, tr(o.label)]),
              ),
            )}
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
        </Heading>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mt-8 relative z-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {guide.quick.map((x) => (
              <div
                key={x.title}
                className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm"
              >
                <h2 className="text-lg font-bold text-emerald-900">
                  {x.title}
                </h2>
                <p className="mt-2 text-base leading-7 text-slate-700">
                  {x.text}
                </p>
              </div>
            ))}
          </div>

          <section
            className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-base leading-8 text-amber-950 sm:p-7"
            aria-label="Важнае перад паездкай"
          >
            <strong className="text-lg">Важна перад паездкай.</strong>{" "}
            Інфармацыя аб надвор’і, правілах уезду, цэнах, працоўным часе і
            даступнасці месцаў можа змяняцца. Правярайце актуальныя ўмовы перад
            аплатай квіткоў. Даведнік абноўлены 31 снежня 2026 года.
          </section>

          <div
            className="mt-12 grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)]"
            id="guide"
          >
            <aside className="self-start lg:sticky lg:top-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-lg font-bold text-emerald-950">
                  Змест даведніка
                </h2>
                <nav
                  aria-label="Раздзелы даведніка"
                  className="mt-4 flex flex-col gap-3"
                >
                  {guide.sections.map((s, i) => (
                    <a
                      key={s.id}
                      href={"#" + s.id}
                      className="text-sm font-medium leading-6 text-slate-600 hover:text-emerald-900"
                    >
                      <span className="mr-2 font-bold text-emerald-800">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {s.title}
                    </a>
                  ))}
                  <a
                    href="#routes"
                    className="pt-1 font-semibold text-emerald-800"
                  >
                    Маршруты па днях
                  </a>
                  <a
                    href="#questions"
                    className="font-semibold text-emerald-800"
                  >
                    Частыя пытанні
                  </a>
                </nav>
              </div>
            </aside>

            <article className="min-w-0 space-y-8">
              {guide.sections.map((section) => (
                <section
                  id={section.id}
                  key={section.id}
                  className="scroll-mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9"
                >
                  <p className="text-sm font-bold tracking-[0.1em] text-emerald-800">
                    {section.kicker}
                  </p>
                  <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-slate-950 sm:text-3xl">
                    {section.title}
                  </h2>
                  {section.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="mt-5 text-base leading-8 text-slate-700 sm:text-lg"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.image && (
                    <figure className="mt-6 overflow-hidden rounded-2xl bg-slate-100">
                      <Image
                        src={section.image}
                        width={1150}
                        height={720}
                        alt={section.imageAlt || section.title}
                        sizes="(max-width: 768px) 100vw, 850px"
                        className="max-h-[430px] w-full object-cover"
                      />
                      <figcaption className="px-4 py-2.5 text-sm text-slate-500">
                        {section.imageAlt}
                      </figcaption>
                    </figure>
                  )}
                  {section.bullets && (
                    <ul className="mt-5 space-y-3 border-l-4 border-emerald-100 pl-5 text-base leading-8 text-slate-700 sm:text-lg">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="list-disc pl-1">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.note && (
                    <p className="mt-6 rounded-xl bg-[#eef6f1] px-5 py-4 text-base font-medium leading-7 text-emerald-950">
                      {section.note}
                    </p>
                  )}
                </section>
              ))}
            </article>
          </div>

          <section id="routes" className="scroll-mt-8 mt-16">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-800">
              Сплануйце свой час
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Гатовыя ідэі маршрутаў
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
              Гэта прыклады для арыенціру, а не абавязковы расклад. Час у
              дарозе, надвор’е і ўзрост удзельнікаў могуць змяніць парадак дзён.
            </p>
            <div className="mt-7 grid gap-6 lg:grid-cols-2">
              {guide.itineraries.map((r) => (
                <article
                  key={r.title}
                  className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm"
                >
                  <div className="bg-emerald-900 px-6 py-5 text-2xl font-bold text-white">
                    {r.title}
                  </div>
                  <ol className="space-y-0 px-6 py-3">
                    {r.days.map((d) => (
                      <li
                        key={d.label}
                        className="grid gap-2 border-b border-slate-100 py-4 last:border-0 sm:grid-cols-[95px_1fr]"
                      >
                        <strong className="text-emerald-900">{d.label}</strong>
                        <span className="text-base leading-7 text-slate-700">
                          {d.detail}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="m-6 rounded-xl bg-emerald-50 p-4 text-base leading-7 text-emerald-950">
                    {r.note}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16" aria-label="Фотагалерэя">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
              Месцы, пра якія ідзе гаворка
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {guide.gallery.map((p) => (
                <figure
                  key={p.src}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <Image
                    src={p.src}
                    width={680}
                    height={520}
                    alt={p.alt}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-56 w-full object-cover sm:h-64"
                  />
                  <figcaption className="p-4 text-base font-medium leading-6 text-slate-700">
                    {p.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section
            id="questions"
            className="scroll-mt-8 mt-16 rounded-3xl border border-slate-200 bg-white p-6 sm:p-9"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
              Пытанні перад паездкай
            </h2>
            <div className="mt-6 divide-y divide-slate-200">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="cursor-pointer list-none pr-4 text-lg font-bold leading-7 text-emerald-950 marker:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="float-right text-emerald-700 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-4xl text-base leading-8 text-slate-700 sm:text-lg">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-14 rounded-3xl bg-emerald-950 px-6 py-9 text-white sm:px-10 sm:py-12">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-200">
              Мясцовая дапамога без абавязковай пакупкі тура
            </p>
            <h2 className="mt-2 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl">
              Калі засталіся пытанні пра свой маршрут
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-emerald-50">
              Напішыце даты, колькасць дарослых і дзяцей, месца пражывання і
              тое, што хочаце ўбачыць. Каманда GoVietStay можа праверыць
              трансфер, квіткі або паездку з рускамоўным гідам. Падтрымка — на
              рускай мове; адказ і кошт паслуг пацвярджаюцца перад
              браніраваннем.
            </p>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex rounded-full bg-white px-6 py-3.5 text-lg font-bold text-emerald-950 hover:bg-emerald-50"
            >
              Спытайце ў WhatsApp →
            </a>
          </section>

          <section
            id="inquiry"
            className="mt-12 grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 lg:grid-cols-[1fr_1fr]"
          >
            <div>
              <h2 className="text-2xl font-extrabold text-emerald-950">
                Можна пакінуць запыт праз сайт
              </h2>
              <p className="mt-3 text-base leading-8 text-slate-700">
                На запыт адкажам па-руску. Не ўводзьце банкаўскія даныя. Яна не
                абавязвае вас браніраваць экскурсію. Адкажам пасля праверкі
                маршруту і наяўнасці паслуг.
              </p>
              <p className="mt-5 text-base leading-8 text-slate-700">
                <strong>Парада:</strong> пазначце, што вы з Беларусі, а таксама
                мову гіда, узрост дзяцей і пажаданы час выезду.
              </p>
            </div>
            <div>
              <PublicInquiryForm
                labels={guideLabels}
                productCode={
                  guide.slug === "da-nang-hoi-an"
                    ? "BE-DANANG-HOIAN-GUIDE"
                    : guide.slug === "hue-central-vietnam"
                      ? "BE-HUE-CENTRAL-GUIDE"
                      : "BE-" + guide.slug.toUpperCase() + "-GUIDE"
                }
                productName={guide.title}
                sourcePage={"/be/" + guide.slug}
                locale="ru"
                compact
              />
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
              Працягвайце планаваць
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {guide.related.map((r) => (
                <a
                  key={r.href}
                  href={r.href}
                  className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
                >
                  <h3 className="text-lg font-bold text-emerald-950">
                    {r.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-slate-600">
                    {r.text}
                  </p>
                  <span className="mt-4 block font-semibold text-emerald-800">
                    Адкрыць →
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section className="my-14 border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900">
              Афіцыйныя крыніцы і праверка дэталяў
            </h2>
            <p className="mt-2 max-w-3xl text-base leading-7 text-slate-600">
              Для гістарычных звестак выкарыстаны матэрыялы ЮНЕСКА. Правілы
              ўезду неабходна ўдакладняць на афіцыйных сайтах перад паездкай.
            </p>
            <ul className="mt-4 space-y-2 text-base leading-7">
              {guide.links.map((l) => (
                <li key={l.href}>
                  • <ExternalLink href={l.href}>{l.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <footer className="bg-slate-950 px-5 pt-9 pb-32 text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-5">
          <p className="text-base leading-7">
            <strong className="text-white">
              GoVietStay · Trusted Local Support
            </strong>
            <br />
            Дананг · Хойан · Хюэ · Фукуок
            <br />
            WhatsApp: +84 937 762 607
          </p>
          <p className="max-w-xl text-sm leading-7 text-slate-300">
            Гэты даведнік створаны як бясплатная практычная інфармацыя. Умовы
            паездак, надвор’е і кошты неабходна правяраць перад прыняццем
            рашэння. © GoVietStay 2026.
          </p>
        </div>
      </footer>
    </div>
  );
}
