import "../../../components/b/home/BHome.css";
import s from "../../in/Hub.module.css";
import m from "../Market.module.css";
import Postcard from "../Postcard";
import Budget from "../Budget";
import Tours, { quote } from "../Tours";
import North from "../North";
import RequestDialog from "../RequestDialog";
import Services from "../Services";
import { mnPages, mnUrl, type MnPage } from "../content";
import { publicEntries } from "../../../lib/ecosystemRegistry";
import {
  NORTH_TOURS,
  holidayDates,
  holidayNote,
} from "../../../lib/northTours";

const island = "/ru/phu-quoc-island-bay.webp",
  bridge = "/kz/hero-ba-na-golden-bridge.webp",
  coast = "/ru/nha-trang-aerial-coast.webp";
const town = "g/guest-phu-quoc-sunset-town-fountain-640w",
  canal = "g/guest-phu-quoc-grand-world-canal-front-640w",
  beach = "g/guest-phu-quoc-beach-couple-640w",
  reef = "t/pq-trip-3-three-islands-0",
  safari = "g/guest-phu-quoc-safari-gate-family-640w";
const covers: Record<string, string> = {
  "": island,
  "da-nang": "danang",
  "central-vietnam/5-days": "haivan",
  "da-nang/ba-na-hills": bridge,
  "hoi-an": "hero",
  hue: "hue",
  "da-nang/private-tours": "gr-basket",
  "phu-quoc": beach,
  "phu-quoc/private-tours": "x-4islands",
  "phu-quoc/7-days": safari,
  "phu-quoc/3-islands": reef,
  "phu-quoc/grand-world": canal,
  "phu-quoc/sunset-town": town,
  "phu-quoc/weather": island,
};
const link = (key: string) =>
  key.startsWith("/") ? key : "/b/img/" + key + ".webp";
const embassy =
  "https://vnembassy-manila.mofa.gov.vn/vi/web/guest/tin-chi-tiet/chi-tiet/danh-muc-mien-thi-thuc-cua-viet-nam-voi-cac-nuoc-cap-nhat-den-thang-112026--63578-596.html";
const prep = [
  {
    question: "Монголын энгийн паспорттой бол виз хэрэгтэй юу?",
    answer:
      "Зургаан сараас доошгүй хүчинтэй энгийн паспорттой Монгол Улсын иргэн цалин хөлстэй ажил хийхгүй бол Вьетнамд 30 хүртэл хоног визгүй зорчиж болно. Энэ нь зөвхөн Фукуок аралд хамаарахгүй. Удаан хугацаагаар үлдэх бол визээ, өөр улсаар дамжих бол тухайн улсын шаардлагыг урьдчилж шалгаарай.",
  },
  {
    question: "Өвөл Фукуок руу шууд нисэх үү?",
    answer:
      "2026 оны 12 дугаар сарын 18-нд МИАТ-ын захиалгат нислэг Фукуокт очсон. Энэ нь тогтмол хуваарь биш. Буцах нислэг, тээшний хэмжээ, тосох унаа багтсан эсэхийг тасалбар олгосон газраас лавлаарай.",
  },
  {
    question: "Фукуок уу, Нячанг уу?",
    answer:
      "Буудалдаа амарч, нэг өдөр арлуудаар аялах бол Фукуокийг сонгож болно. Хотын эрэг, кафе, явган зугаалгыг илүүд үзвэл Нячангийг харьцуулаарай. Кам Рань нисэх буудлаас буудал хүрэх унааг багцдаа шалгаарай. Энд Нячангийн аялал худалдахгүй.",
  },
  {
    question: "QPay эсвэл төгрөгөөр төлж болох уу?",
    answer:
      "GoVietStay-д QPay болон төгрөгөөр төлөх боломж баталгаажаагүй. Үнийг Вьетнам донгоор (VND) лавлаж, төлбөрийн аргыг тохироорой. Гадаадад ажилладаг карт, бага хэмжээний бэлэн донг бэлдэж, банк эсвэл зөвшөөрөлтэй цэгт валют солиулаарай.",
  },
  {
    question: "Хүүхдийн хоол, хөтчийн хэлийг яаж тохирох вэ?",
    answer:
      "Хүүхдийн нас, өндөр, харшил, халуун ногоогүй хоол хэрэгтэй эсэхээ хэлээрэй. Англи эсвэл орос хэлээр бичиж болно. Монгол хэлтэй хөтөчтэй эсэх, нэмэлт зардлыг урьдчилгаа өгөхөөс өмнө лавлаарай.",
  },
];
export default function MnLanding({ page: p }: { page: MnPage }) {
  const hub = !p.slug,
    pq = p.slug.startsWith("phu-quoc"),
    base = hub ? "" : "/mn",
    url = mnUrl(p.slug);
  const slides = [
    ...new Set([
      covers[p.slug],
      ...(hub
        ? [island, bridge, "hero", "r-north", coast, "x-4islands"]
        : pq
          ? [island, canal, reef, town, "x-4islands", safari]
          : [bridge, "hero", "hue", "danang", "gr-basket", "central"]),
    ]),
  ].slice(0, 6);
  const wa = quote(url + " · " + p.heading),
    tg = publicEntries("contact").find((x) => x.id === "telegram-bot")?.url;
  const faq = hub ? [...prep, ...p.faqs] : p.faqs;
  const guides = mnPages.filter(
    (x) => x.slug && x.slug !== p.slug && (hub || p.related.includes(x.slug)),
  );
  return (
    <main lang="mn" className={`gvsb ${s.hub} ${m.market}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              url: "https://www.govietstay.com" + url,
              name: p.title,
              description: p.description,
              inLanguage: "mn-MN",
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]).replace(/</g, "\\u003c"),
        }}
      />
      <header className="w top">
        <a className="brand" href="/mn">
          <img
            src="/b/img/logo.webp"
            alt=""
            loading="lazy"
            width="44"
            height="44"
          />
          <span>
            GoVietStay<small>Монгол · Вьетнам</small>
          </span>
        </a>
        <nav>
          <a href="/mn/phu-quoc">Фукуок</a>
          <a href="/mn/da-nang">Дананг</a>
          <a href={base + "#tours"}>Аялал</a>
          <a href={base + "#services"}>Унаа, тасалбар</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={wa}>
            WhatsApp
          </a>
        </div>
      </header>
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            {p.eyebrow}
          </p>
          <h1>{p.heading}</h1>
          <p className={s.note}>{p.intro}</p>
          <div className="hcta2">
            <a className="go" href={hub || pq ? "#free" : "#guide"}>
              {hub || pq ? "Чөлөөт өдрөө сонгох" : "Хөтөч унших"}
            </a>
            <a className="go" href={wa}>
              Үнэ лавлах →
            </a>
          </div>
          <div className={s.jump}>
            <a href="/mn#guides">Хөтөч</a>
            <a href={base + "#tours"}>Аялал</a>
            <a href={base + "#cars"}>Машин</a>
            <a href={base + "#tickets"}>Тасалбар</a>
            <a href={base + "#budget"}>₮ Тооцоо</a>
          </div>
        </div>
        <Postcard slides={slides} />
      </section>
      {(hub || pq) && (
        <section id="free" className="w sec">
          <p className="ey">Фукуок · Нэг өдөр</p>
          <h2>Нислэг, буудал эсвэл багц аяллаа захиалчихсан уу?</h2>
          <p>
            Чөлөөт өдрөө л төлөвлөе. Багцад тань нисэх буудлын унаа багтсан бол
            дахин захиалах шаардлагагүй. Буудлын нэр, чөлөөтэй цаг, хэдэн хүн
            явахаа бичээрэй.
          </p>
          <div className={m.days}>
            {[
              [
                safari,
                "Хойд арал · Гэр бүлээрээ",
                "Өглөө Safari, үдэд амралт. Хүүхдүүд ядраагүй бол орой Grand World-оор алхаарай.",
                "grand-world",
              ],
              [
                "x-4islands",
                "Өмнөд арал · Далай",
                "Завь эсвэл дүүжин замаас сонгоорой. Салхитай өдөр завь явах эсэхийг лавлаж, нөөц өдөр үлдээгээрэй.",
                "3-islands",
              ],
              [
                beach,
                "Амарч, ойрхон зугаалах",
                "Эрэг дээр амраад ойрхон хооллоорой. Орой Sunset Town орох бол буцах цагаа жолоочтой тохироорой.",
                "sunset-town",
              ],
            ].map(([img, title, desc, slug]) => (
              <article key={slug}>
                <img loading="lazy" src={link(img)} alt={title} />
                <h3>{title}</h3>
                <p>{desc}</p>
                <a href={"/mn/phu-quoc/" + slug}>Хөтөч →</a>
                <a
                  href={quote(
                    url +
                      " · Phu Quoc free day " +
                      slug +
                      " · no airport ride unless requested",
                  )}
                >
                  Өдрийн үнэ лавлах →
                </a>
              </article>
            ))}
          </div>
        </section>
      )}
      {hub && (
        <section className="w sec" id="destinations">
          <p className="ey">Вьетнамын бүсүүд</p>
          <h2>Өвлийн амралтаар далай юу, хот уу?</h2>
          <div className={m.days}>
            {[
              [
                bridge,
                "Дананг · Хой Ан · Хюэ",
                "Алтан гүүрт нэг өдөр, Хой Аны дэнлүүнд нэг орой үлдээгээрэй. Хюэ рүү эрт гарна.",
                "/mn/central-vietnam/5-days",
                "5 өдрийн маршрут",
              ],
              [
                "r-north",
                "Ханой · Халонг",
                "Ханойд байрлаад булангаар завиар аялах эсвэл Нинь Бинь рүү явж болно. Ахмад настай бол алхах зай, шатыг лавлаарай.",
                "#north",
                "Хойд зүгийн аялал",
              ],
              [
                "saigon",
                "Хошимин · Хо Чам · Муй Не",
                "Хотын дараа Хо Чамын эрэг эсвэл Муй Негийн манхан руу явах унааг тусад нь лавлаарай. Лонг Тхань руу явах эсэхийг тасалбар дээрх нисэх буудлын кодоор нягтална.",
                quote("South Vietnam private car /mn"),
                "Унаа лавлах",
              ],
              [
                "r-cruise",
                "Фыок Ан · Чан Май · Тьен Са",
                "Хөлгийн нэр, боомт, эрэгт буух болон буцаж суух цагаа хэлээрэй. Өмнөд Вьетнамд бид Фыок Ан боомтоос тосно; тасалбар дээр Фу Ми гэж бичсэн бол бидэнд хэлээрэй.",
                "/en/cruise-port-shore-excursions",
                "Боомтын хөтөч (англи)",
              ],
            ].map(([img, title, desc, href, label]) => (
              <article key={title}>
                <img alt="" loading="lazy" src={link(img)} />
                <h3>{title}</h3>
                <p>{desc}</p>
                <a href={href}>{label} →</a>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="w sec" id="guide">
        <p className="ey">Аяллын тэмдэглэл</p>
        <h2>Маршрутаа төлөвлөхөд</h2>
        <div className={m.days}>
          {p.facts.map((f, i) => (
            <article key={f}>
              <img alt="" loading="lazy" src={link(slides[1 + (i % 5)])} />
              <p>{f}</p>
            </article>
          ))}
        </div>
        <div className={m.copy}>
          {p.sections.map((x) => (
            <article key={x.title}>
              <h3>{x.title}</h3>
              <p>{x.body}</p>
              <ul>
                {x.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
          {p.source && <a href={p.source.url}>{p.source.label} ↗</a>}
        </div>
      </section>
      {hub && (
        <>
          <Tours />
          <North />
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
        </>
      )}
      <section className="w sec" id="faq">
        <p className="ey">Аяллын өмнө</p>
        <h2>Түгээмэл асуулт</h2>
        <div className={m.copy}>
          {faq.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
          {hub && (
            <p>
              <a href={embassy}>Визийн нөхцөл · ГХЯ</a> ·{" "}
              <a href="https://evisa.gov.vn/">Цахим виз</a> ·{" "}
              <a href="https://victoriatour.com/news-insights/victoria-in-action/victoria-tour-stands-out-with-charter-flight-carrying-246-mongolian-travelers-to-phu-quoc">
                Захиалгат нислэгийн мэдээ
              </a>
            </p>
          )}
        </div>
      </section>
      <section className="w sec" id="guides">
        <h2>Аяллын хөтөч</h2>
        <div className={m.days}>
          {guides.map((x) => (
            <article key={x.slug}>
              <a href={mnUrl(x.slug)}>
                <img alt="" loading="lazy" src={link(covers[x.slug])} />
                {x.heading} →
              </a>
            </article>
          ))}
        </div>
        <p>
          WhatsApp-аар англи эсвэл орос хэлээр бичээрэй. Монгол хэлтэй хөтчийг
          урьдчилан лавлана уу.
        </p>
        <div className={s.jump}>
          <a href="/mn">Нүүр</a>
          <a href="/travel">English</a>
          <a href="/ru">Русский</a>
          <a href="/esim">eSIM</a>
          <a href="/social">Албан ёсны сувгууд</a>
        </div>
      </section>
      <nav className={m.bar} aria-label="Холбоо барих">
        <a href={wa}>WhatsApp</a>
        {tg && <a href={tg}>Telegram</a>}
      </nav>
    </main>
  );
}
