import "../../../components/b/home/BHome.css";
import {
  turkeySeoPages,
  type TurkeySeoPage,
} from "../../../lib/turkeySeoPages";
import { turkeyMarketConfig as config } from "../../../lib/turkeyMarketConfig";
import {
  NORTH_TOURS,
  holidayDates,
  holidayNote,
} from "../../../lib/northTours";
import { publicEntries } from "../../../lib/ecosystemRegistry";
import s from "../../in/Hub.module.css";
import m from "../Market.module.css";
import Postcard from "../Postcard";
import Budget from "../Budget";
import Tours, { quote } from "../Tours";
import North from "../North";
import Services from "../Services";
import RequestDialog from "../RequestDialog";

const visa = "/tr/vietnam-e-vize-turk-vatandaslari",
  central = "/tr/da-nang-gezi-rehberi",
  privateTour = "/tr/vietnam-ozel-tur";
const covers: Record<string, string> = {
  "vietnam-e-vize-turk-vatandaslari": "s-airport",
  "da-nang-gezi-rehberi": "danang",
  "ba-na-hills-altin-kopru": "x-bana",
  "hoi-an-hindistan-cevizi-ormani": "gr-basket",
  "vietnam-ozel-tur": "g/guest-da-nang-dragon-bridge-family-640w",
};
const fares = [
  ["bana", "/tr/ba-na-hills-altin-kopru", "gr-bana"],
  ["hoian", "/tr/hoi-an-hindistan-cevizi-ormani", "gr-basket"],
  ["hue", privateTour, "hue"],
  ["cham", privateTour, "x-cham"],
];
const policy: [string, string] = [
  "Ödeme ve iptal koşulları nasıl belirleniyor?",
  "Fiyatlar Vietnam dongu (VND) cinsindendir. Ödeme yapmadan önce toplam tutarı, varsa ön ödeme miktarını, kalan bakiyenin ne zaman ödeneceğini ve iptal ya da tarih değişikliği halinde iade koşullarını yazılı olarak teyit edin.",
];
const planning: Record<string, [string, string]> = {
  home: [
    "Uçak biletimi aldım, otelimi ayırttım. Sadece tur veya transfer alabilir miyim?",
    "Evet. Örneğin Hanoi’de kalıyorsanız Ninh Binh gezisi ile Ha Long Körfezi tekne turunu ayrı günlere planlayabilirsiniz. Otelinizin adını ve boş günlerinizi yazın. Oteliniz transfer sağlıyorsa yalnızca günübirlik tur için fiyat isteyin. Bayram veya ara tatilde seyahat edecekseniz tarihlerinize göre fiyatı ve müsaitliği teyit edin.",
  ],
  "vietnam-e-vize-turk-vatandaslari": [
    "Aynı ailede yeşil ve bordo pasaport varsa tek başvuru yeterli mi?",
    "Her yolcunun durumunu ayrı kontrol edin. Anne veya babanın yeşil pasaport muafiyeti bordo pasaportlu çocuğa geçmez. Hanoi ya da Da Nang’a gidecek bordo pasaportlu yolcu için vize gerekir. Phu Quoc’a özgü muafiyet bu şehirleri kapsamaz. Çocuklar dahil herkesin pasaport türünü ve güzergâhını resmî kaynaklardan doğrulayın.",
  ],
  "da-nang-gezi-rehberi": [
    "Da Nang’da üç gecem var. Yağmur yağarsa ne yapabilirim?",
    "İki tam gününüz varsa birini Ba Na Hills’e, diğerini Da Nang ve Hoi An’a ayırabilirsiniz. Sisli havada Altın Köprü’de görüş azalabilir. Tarihi sabitlemeden önce bilet değişiklik koşullarını sorun. Yağmurlu bir sabah için Cham Heykel Müzesi’nin açık olduğu saatleri kontrol edin.",
  ],
  "ba-na-hills-altin-kopru": [
    "Altın Köprü için bilet mi, günlük tur mu almalıyım?",
    "Ulaşımınızı ayarladıysanız önce bilet seçeneklerine bakın. Otelden alınmak istiyorsanız gidiş dönüş transferli bir turla karşılaştırın. Teleferik, öğle yemeği ve rehberlik için seçtiğiniz paketin kapsamını kontrol edin. Çocukların boyunu santimetre olarak bildirin.",
  ],
  "hoi-an-hindistan-cevizi-ormani": [
    "Sepet tekne gezisinden sonra Hoi An’da akşamı geçirebilir miyim?",
    "Öğleden sonra sepet tekneye binip akşamı eski şehirde geçirmek istiyorsanız dönüş saatini önceden kararlaştırın. Tekne ücreti, eski şehir giriş bileti ve Da Nang’a dönüş aracının hangilerinin fiyata dahil olduğunu sorun.",
  ],
  "vietnam-ozel-tur": [
    "Ailemle şoförlü araç mı tutmalıyım, özel tur mu seçmeliyim?",
    "Rotanız belliyse araç başına fiyat isteyin. Rehberlik ve biletler de gerekiyorsa aynı grup için özel tur toplamıyla karşılaştırın. Merdiven çıkmakta zorlanan biri varsa yürüyüş mesafesini, mola yerlerini ve aracın girişe ne kadar yaklaşabildiğini önceden sorun.",
  ],
};
const questions: [string, string][] = [
  [
    "Türkiye’den Vietnam’a giderken vize gerekiyor mu?",
    "Umuma mahsus (bordo) pasaportla Vietnam ana karasına turistik seyahat için vize gerekir. Pasaport türünüzü, giriş kapınızı ve tarihleri resmî kaynaklardan kontrol edin. E-vize tek veya çok girişli ve en fazla 90 günlük olabilir.",
  ],
  [
    "Da Nang mı, Phu Quoc mu?",
    "Tarihî şehirlerle denizi bir arada görmek için Da Nang’ı üs seçebilirsiniz. Otelde dinlenmek, tekneye binmek veya adaları görmek istiyorsanız Phu Quoc’u düşünün. Mevsimi ve aktarma süresini birlikte değerlendirin.",
  ],
  [
    "Türkçe rehber ayarlayabilir miyim?",
    "Talebinizi seyahat tarihinizle birlikte iletin. Türkçe rehberin müsaitliği ve ücreti ayrıca teyit edilir. Şoförlü araç hizmetine rehberlik otomatik olarak dahil değildir.",
  ],
  [
    "Helal yemek veya vejetaryen menü isteyebilir miyim?",
    "İhtiyacınızı rezervasyondan önce belirtin. Domuz eti içermeyen bir yemek, helal sertifikalı olduğu anlamına gelmez. Sertifika gerekiyorsa ayrıca sorun. Alkol kullanılmamasını istiyorsanız soslar ve marineler için de bunu belirtin. Alerjiniz varsa sosları, balık sosunu ve ortak pişirme ekipmanını da teyit edin.",
  ],
  [
    "Çocuklu aileler için fiyat nasıl hesaplanır?",
    "Her çocuğun yaşını ve boyunu santimetre olarak yazın. Bazı biletler yaşa, bazıları boya göre hesaplanır. Araç bedelini bir kez, girişleri kişi başına ekleyin. Bebek koltuğu gerekiyorsa önceden sorun.",
  ],
  [
    "Hava bozarsa ada turu iptal olur mu?",
    "Deniz koşullarına göre kaptan durakları değiştirebilir. Tekne hareketini bir gün önce kontrol edin. Alternatif tarih ve iade şartlarını rezervasyon sırasında sorun.",
  ],
];
const days = [
  [
    "hero",
    "Da Nang, Hoi An ve Hue",
    "İlk gün deniz kenarında dinlenin. Ertesi gün Bà Nà’ya, bir başka gün öğleden sonra Hoi An’a gidin. Hue için tam gün ayırın.",
    central,
    "Da Nang rehberi",
  ],
  [
    "r-north",
    "Hanoi, Ninh Binh ve Ha Long",
    "Hanoi’den günübirlik bir tekne turu seçin. Daha az merdiven isteyenler Mua seyir noktasına çıkmadan önce alternatifleri sormalı.",
    "#north",
    "Kuzey rotaları",
  ],
  [
    "x-4islands",
    "Phu Quoc’ta ada tatili",
    "Kuzeydeki parklarla güneydeki tekne gezisini ayrı günlere koyun. Dalgaya hassassanız kara turunu değerlendirin.",
    "#phu-quoc",
    "Ada turları",
  ],
  [
    "saigon",
    "Ho Chi Minh, Ho Tram ve Mui Ne",
    "Şehirden sonra sahilde dinlenmek için Ho Tram’ı, kum tepeleri için Mui Ne’yi düşünün. Long Thanh transferini planlamadan önce biletinizdeki havalimanı kodunu doğrulayın.",
    quote("South Vietnam car from /tr"),
    "Araç teklifi alın",
  ],
  [
    "central",
    "Phu My, Phuoc An ve Chan May",
    "Liman adını, geminizi ve gemiye son dönüş saatini paylaşın. Phu My ile Phuoc An farklı limanlardır. Chan May’den Hue veya Da Nang için aracınızı ayrıca kontrol edin.",
    "/en/cruise-port-shore-excursions",
    "Liman rehberi (İngilizce)",
  ],
];
export default function TurkeyPage({
  page,
  related,
}: {
  page?: TurkeySeoPage;
  related?: TurkeySeoPage[];
}) {
  const home = page ? "/tr" : "",
    first = page ? covers[page.slug] : "hero";
  const slides = [
    ...new Set([
      first,
      ...(page
        ? ["danang", "gr-hoian", "x-bana", "hue", "gr-basket", "central"]
        : ["x-bana", "r-north", "x-4islands", "saigon", "gr-basket"]),
    ]),
  ].slice(0, 6);
  const wa = quote(page ? "/tr/" + page.slug : "Vietnam from Türkiye"),
    tg = publicEntries("contact").find((x) => x.id === "telegram-bot")?.url;
  const extra = planning[page?.slug ?? "home"];
  const faq = [...(page?.faqs ?? questions), ...(extra ? [extra] : []), policy];
  const guides = page
    ? [...(related ?? []), ...turkeySeoPages].filter(
        (x, i, a) =>
          x.slug !== page.slug && a.findIndex((y) => y.slug === x.slug) === i,
      )
    : turkeySeoPages;
  return (
    <main lang="tr-TR" className={`gvsb ${s.hub} ${m.market}`}>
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
          }).replace(/</g, "\\u003c"),
        }}
      />
      <header className="w top">
        <a className="brand" href="/tr">
          <img
            loading="lazy"
            src="/b/img/logo.webp"
            alt=""
            width="44"
            height="44"
          />
          <span>
            GoVietStay<small>Vietnam · Türkçe</small>
          </span>
        </a>
        <nav>
          <a href={visa}>E-vize</a>
          <a href={home + "#compare"}>Rotalar</a>
          <a href={home + "#tours"}>Turlar</a>
          <a href={home + "#services"}>Bilet ve araç</a>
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
            {page?.destination ?? "Türkiye’den Vietnam’a"}
          </p>
          <h1>
            {page?.h1 ?? (
              <>
                Vietnam’ı planlamak zor değil.{" "}
                <i>Doğru rota ve doğru destek fark yaratır.</i>
              </>
            )}
          </h1>
          <p className={s.note}>
            {page?.wiifm ??
              "Hanoi’de bir tekne turu, Hoi An’da fenerlerle aydınlanan bir akşam ya da Phu Quoc’ta deniz molası… Uçak ve otelinizi aldıysanız boş gününüze uygun turu veya sadece ihtiyacınız olan aracı seçin."}
          </p>
          <div className="hcta2">
            <a className="go" href="#start">
              {page ? "Rehberi okuyun" : "Nereden başlamalı?"}
            </a>
            <a className="go" href={wa}>
              Özel fiyat sorun →
            </a>
          </div>
          <div className={s.jump}>
            <a href={home + "#prices"}>Fiyatlar</a>
            <a href={home + "#tickets"}>Biletler</a>
            <a href={home + "#cars"}>Transfer</a>
            <a href={home + "#budget"}>TL hesabı</a>
            <a href={visa}>Vize</a>
          </div>
        </div>
        <Postcard slides={slides} />
      </section>
      {page ? (
        <section className="w sec" id="start">
          <p className="ey">{page.destination}</p>
          <h2>Plan yaparken aklınızda olsun</h2>
          <p>{page.desc}</p>
          {page.priceKey === "bana" && (
            <p>
              Bilet tutarları 2026 tarifesine aittir. 2027 veya tatil tarihleri
              için güncel fiyatı yazılı olarak sorun. Sabah ve öğleden sonra
              turlarında yemek kapsamı farklı olabilir.
            </p>
          )}
          {page.type === "private" && (
            <p>
              Havalimanı kodunu, konaklayacağınız semti, valiz sayısını ve
              yürüyüş tercihlerinizi belirtin. Özel araç tutmak, halka açık bir
              teknenin veya teleferiğin yalnızca size ayrıldığı anlamına gelmez.
            </p>
          )}
          <div className={m.days}>
            {page.bullets.map((x, i) => (
              <article key={x}>
                <img
                  loading="lazy"
                  src={"/b/img/" + slides[(i % 5) + 1] + ".webp"}
                  alt=""
                />
                <p>{x}</p>
              </article>
            ))}
          </div>
          <div className={m.copy}>
            {page.sections.map((x) => (
              <article key={x.title}>
                <p className="ey">{x.eyebrow}</p>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
                {x.points && (
                  <ul>
                    {x.points.map((y) => (
                      <li key={y}>{y}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
            {page.priceKey && (
              <article>
                <h3>{config.prices[page.priceKey].label}</h3>
                <b>
                  {config.prices[page.priceKey].vnd.toLocaleString("tr-TR")} VND
                </b>
                <p>{config.prices[page.priceKey].note}</p>
                <p>{config.priceDisclaimer}</p>
              </article>
            )}
            {page.sourceLinks?.map(([title, href]) => (
              <p key={href}>
                <a href={href}>{title} ↗</a>
              </p>
            ))}
            <a href={wa}>WhatsApp’tan tarihiniz için bilgi alın →</a>
          </div>
        </section>
      ) : (
        <>
          <section className="w sec" id="start">
            <p className="ey">Kendi grubunuzla</p>
            <h2>Kaç gününüz var?</h2>
            <p>
              Dört ya da beş gününüz varsa tek bir bölge seçin. İki bölgeyi
              birleştirirken otelden çıkış, havalimanına ulaşım ve iç hat uçuşu
              için zaman bırakın. Özel turda aracı, tekneyi ve rehberi kimlerle
              paylaşacağınızı ayrı ayrı teyit edin.
            </p>
            <div className={s.jump}>
              <a href={privateTour}>Özel tur planı</a>
              <a href="#central">Orta Vietnam</a>
              <a href="#north">Kuzey</a>
              <a href="#phu-quoc">Phu Quoc</a>
            </div>
          </section>
          <section id="compare" className="w sec">
            <p className="ey">Rotaları karşılaştırın</p>
            <h2>Vietnam’da hangi bölge size uygun?</h2>
            <div className={m.days}>
              {days.map(([img, title, desc, href, label]) => (
                <article key={title}>
                  <img alt="" loading="lazy" src={"/b/img/" + img + ".webp"} />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <a href={href}>{label} →</a>
                </article>
              ))}
            </div>
          </section>
          <section id="prices" className="w sec">
            <p className="ey">Orta Vietnam</p>
            <h2>Dört popüler grup turu</h2>
            <p>
              Yetişkin başına referans fiyatlardır. Aşağıdaki seçeneklerle
              karşılaştırırken yemek, giriş ve transfer kapsamına dikkat edin.
              Aynı geziyi iki kez eklemeyin.
            </p>
            <div className={m.days}>
              {fares.map(([key, href, img]) => {
                const p = config.prices[key];
                return (
                  <article key={key}>
                    <img
                      src={"/b/img/" + img + ".webp"}
                      alt=""
                      loading="lazy"
                    />
                    <h3>{p.label}</h3>
                    <b>{p.vnd.toLocaleString("tr-TR")} VND</b>
                    <p>{p.note}</p>
                    <a href={href}>Programı planlayın →</a>
                  </article>
                );
              })}
            </div>
            <p>{config.priceDisclaimer}</p>
          </section>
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
        <p className="ey">Sık sorulan sorular</p>
        <h2>Rezervasyondan önce</h2>
        <div className={m.copy}>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <p>
            <a href={config.officialLinks.turkeyMfaVietnam}>
              T.C. Dışişleri Bakanlığı
            </a>{" "}
            ·{" "}
            <a href={config.officialLinks.vietnamEvisa}>Resmî e-vize portalı</a>
          </p>
        </div>
      </section>
      <section className="w sec" id="guides">
        <h2>Türkçe gezi rehberleri</h2>
        <div className={m.days}>
          {guides.map((x) => (
            <article key={x.slug}>
              <a href={"/tr/" + x.slug}>
                <img
                  alt=""
                  loading="lazy"
                  src={"/b/img/" + covers[x.slug] + ".webp"}
                />
                {x.h1} →
              </a>
            </article>
          ))}
        </div>
        <p>{config.guideRule}</p>
        <div className={s.jump}>
          <a href="/tr">Ana sayfa</a>
          <a href="/tr/visa">Vize desteği</a>
          <a href="/esim">eSIM</a>
          <a href="/social">Resmî hesaplar</a>
          <a href={config.googleMaps}>Haritada görün</a>
        </div>
      </section>
      <nav className={m.bar} aria-label="Hızlı iletişim">
        <a href={wa}>WhatsApp</a>
        {tg && <a href={tg}>Telegram</a>}
      </nav>
    </main>
  );
}
