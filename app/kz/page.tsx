import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type {Metadata} from "next";
import Image from "next/image";
import {kazakhstanSeoPages} from "../../lib/kazakhstanSeoPages";
import {getKazakhstanVisual} from "../../lib/kazakhstanVisuals";
import ExperienceFinder from "../../components/market-hub/ExperienceFinder";
import {FounderBlock,HelpTopics,HubHero,MarketHeader,PhotoStrip,SupportTimeline} from "../../components/market-hub/HubBlocks";
import s from "../../components/market-hub/MarketHub.module.css";
import k from "./KazakhstanHub.module.css";
import KazakhstanSupport from "./_seo/KazakhstanSupport";
import {
  kazakhstanCompare,kazakhstanDestinations,kazakhstanFinderCopy,kazakhstanFinderFormats,kazakhstanFinderItems,
  kazakhstanFormats,kazakhstanFounder,kazakhstanGoogleMaps,kazakhstanGuestGallery,kazakhstanHero,kazakhstanHubWhatsapp,
  kazakhstanPriceText,kazakhstanQuickAnswers,kazakhstanRegions,kazakhstanSupport,kazakhstanWhatsapp,
} from "../../lib/markets/kazakhstan/hub";

// SEO contract unchanged from the indexed version (title, description, canonical, hreflang, robots, FAQPage schema).
export const metadata:Metadata={title:{absolute:"Вьетнам из Казахстана: Дананг, Фукуок и экскурсии | GoVietStay"},description:"Вьетнам из Казахстана: как выбрать Дананг или Фукуок, проверить въезд, встретить рейс из Алматы или Астаны и заказать экскурсии с поддержкой на русском.",alternates:{canonical:"https://www.govietstay.com/kz",languages:hreflangFor("https://www.govietstay.com/kz", {"ru-KZ":"https://www.govietstay.com/kz"})},robots:{index:true,follow:true}};

const wa=kazakhstanWhatsapp;
const by=(slug:string)=>kazakhstanSeoPages.find(p=>p.slug===slug)!;
const featured=["ba-na-hills-golden-bridge","cham-island-tour","hoi-an-coconut-forest","hue-from-danang","phu-quoc-three-islands","phu-quoc-four-islands-hon-thom"];
const intentSlugs=["vietnam-from-kazakhstan","danang-from-almaty","danang-from-astana","phu-quoc-from-almaty","phu-quoc-from-astana","vietnam-visa-free-kazakhstan","danang-first-time-kazakhstan","vietnam-with-kids-kazakhstan","halal-vietnam-danang-phu-quoc","danang-or-phu-quoc"];

function CompareTable({t}:{t:{title:string;caption:string;head:string[];rows:string[][];link:{href:string;label:string}}}){
  return <div className={k.tableWrap}><h3>{t.title}</h3><div className={k.scroll}><table className={k.table}><caption>{t.caption}</caption><thead><tr>{t.head.map((h,i)=><th key={i} scope="col">{h||"Критерий"}</th>)}</tr></thead><tbody>{t.rows.map(r=><tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c,i)=><td key={i}>{c}</td>)}</tr>)}</tbody></table></div><p className={k.tableLink}><a href={t.link.href}>{t.link.label}</a></p></div>;
}

export default function KazakhstanHub(){
  const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:[{ "@type":"Question",name:"Нужна ли виза во Вьетнам для граждан Казахстана?",acceptedAnswer:{"@type":"Answer",text:"Для обычных паспортов Казахстана опубликовано освобождение до 30 дней на поездку с общим лимитом 90 дней за 180 дней при соблюдении условий. Проверяйте актуальные правила перед вылетом."}},{ "@type":"Question",name:"Куда из Казахстана поехать — в Дананг или на Фукуок?",acceptedAnswer:{"@type":"Answer",text:"Дананг подходит для городского отдыха и поездок в Хойан, Бана Хиллс и Хюэ; Фукуок — для пляжного отдыха и островных программ. Сезон и район отеля влияют на маршрут."}}]};
  const cards=(slugs:string[])=>slugs.map(slug=>{const p=by(slug);const v=getKazakhstanVisual(p.slug,p.destination);return <a className={k.feat} href={`/kz/${slug}`} key={slug}><div className={k.featPhoto}><Image src={v.hero} alt={p.h1} width={640} height={480} loading="lazy"sizes="(max-width: 900px) 100vw, 420px" /><span>{p.destination}</span></div><div className={k.featBody}><h3>{p.h1}</h3><p>{p.description}</p><div className={k.featFoot}><strong>{kazakhstanPriceText(slug)}</strong><b>Подробнее →</b></div></div></a>});
  return <main className={s.page} lang="ru-KZ">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
    <a className={s.skip} href="#poezdki">Перейти к экскурсиям и ценам</a>
    <MarketHeader home="/kz" tagline="ҚАЗАҚСТАН → VIỆT NAM" places="Алматы · Астана → Дананг · Фукуок" whatsappUrl={wa} brandSub="ДЛЯ ГОСТЕЙ ИЗ КАЗАХСТАНА" english={{href:"/ru",label:"Русская версия →"}} navLabel="Разделы" links={[{href:"#danang",label:"Дананг"},{href:"#phuquoc",label:"Фукуок"},{href:"#kz",label:"Перед вылетом"},{href:"#family",label:"Семья"}]}/>

    <HubHero {...kazakhstanHero} leadAs="h2"/>

    <HelpTopics id="otvety" eyebrow="Перед вылетом" title="Короткие ответы на вопросы, которые задают чаще всего" intro="Самое важное — в двух-трёх предложениях. Каждая карточка ведёт на страницу, где тема разобрана подробно." topics={kazakhstanQuickAnswers}/>

    <section className={s.section} id="kuda" aria-labelledby="kuda-title"><div className={s.wrap}>
      <p className={s.eyebrow}>Выбор направления</p>
      <h2 id="kuda-title" className={s.h2}>Куда поехать: море, город или оба варианта</h2>
      <p className={s.lead}>Решите, что для вашей семьи важнее: пляжный отпуск или насыщенные дни с поездками. Сезон и район отеля влияют на маршрут.</p>
      <div className={k.destGrid}>{kazakhstanDestinations.map(d=><a className={k.dest} href={d.href} key={d.key}><Image src={d.image} alt={d.alt} width={640} height={480} loading="lazy"sizes="(max-width: 900px) 100vw, 420px" /><div><small>{d.season}</small><h3>{d.title}</h3><p>{d.text}</p><b>{d.cta} →</b></div></a>)}</div>
      <CompareTable t={kazakhstanCompare}/>
    </div></section>

    <section className={s.sectionIvory} id="poezdki" aria-label="Экскурсии и цены"><div className={s.wrap}>
      <div className={k.sectionHead} id="danang"><p className={s.eyebrow}>01 · ДАНАНГ</p><h2 className={s.h2}>Только то, что нужно уже во Вьетнаме.</h2><span>GoVietStay не конкурирует с казахстанскими агентствами за авиапакет. Наша зона — экскурсии, transfer и помощь после прилёта.</span></div>
      <div className={k.feats}>{cards(featured.slice(0,4))}</div>
    </div></section>

    <section className={s.section} aria-label="Цены"><div className={s.wrap}><div className={k.priceBand}><div><p className={s.eyebrow}>ЦЕНЫ ДЛЯ ГОСТЕЙ ИЗ КАЗАХСТАНА</p><h2>Проверяйте актуальный тариф на вашу дату.</h2><span>Основная валюта VND, USD — ориентир. Нужен пример в ₸ — менеджер пересчитает по курсу на день запроса.</span></div><a href="/ru">Сравнить с /ru →</a></div></div></section>

    <section className={s.sectionIvory} id="phuquoc" aria-label="Фукуок"><div className={s.wrap}>
      <div className={k.sectionHead}><p className={s.eyebrow}>02 · ФУКУОК</p><h2 className={s.h2}>Resort уже куплен? Выбирайте только нужные активности.</h2><span>3/4 острова, Хон Тхом, закат, кальмары, private и яхта.</span><p className={s.inlineLinks}><a href="/kz/phu-quoc-tours-russian">Все экскурсии →</a></p></div>
      <div className={`${k.feats} ${k.three}`}>
        {cards(featured.slice(4))}
        <a className={k.feat} href="/kz/phu-quoc-private-sailing"><div className={k.featPhoto}><Image src="/tour/phuquoc/partner-2026/pq-08.jpg" alt="Частный парусный маршрут на Фукуоке" width={640} height={480} loading="lazy"sizes="(max-width: 900px) 100vw, 420px" /><span>ЧАСТНЫЙ МАРШРУТ</span></div><div className={k.featBody}><h3>Частный парусный маршрут</h3><div className={k.featFoot}><strong>{kazakhstanPriceText("phu-quoc-private-sailing")}</strong><b>Смотреть →</b></div></div></a>
      </div>
    </div></section>

    <ExperienceFinder id="podbor" items={kazakhstanFinderItems} regions={kazakhstanRegions} formats={kazakhstanFinderFormats} copy={kazakhstanFinderCopy}/>

    <section className={s.section} id="family" aria-label="Семья и индивидуальные программы"><div className={`${s.wrap} ${k.family}`}>
      <div><Image src="/tour/phuquoc/tour-02-2.jpg" alt="Белый пляж на Фукуоке, где удобно отдыхать с детьми" width={800} height={600} loading="lazy"sizes="(max-width: 900px) 100vw, 420px" /></div>
      <div><p className={s.eyebrow}>03 · СЕМЬЯ / PRIVATE</p><h2>Сначала скажите, кто едет. Потом строим маршрут.</h2><div className={k.askList}>{["Сколько гостей?","Возраст детей?","Есть старшие родители?","Что любите?","Что точно не хотите?"].map((x,i)=><span key={x}><b>0{i+1}</b>{x}</span>)}</div><p className={s.inlineLinks}><a href="/kz/family-tours-danang">Семейные маршруты →</a></p></div>
    </div></section>

    <section className={s.sectionIvory} aria-label="Стандарт и индивидуальная программа"><div className={s.wrap}><CompareTable t={kazakhstanFormats}/></div></section>

    <section className={s.section} id="kz" aria-label="Запросы из Казахстана"><div className={s.wrap}>
      <div className={k.sectionHead}><p className={s.eyebrow}>04 · ЗАПРОСЫ ИЗ КАЗАХСТАНА</p><h2 className={s.h2}>Рейс, виза, дети и питание: практические ответы перед поездкой.</h2></div>
      <div className={k.intent}>{intentSlugs.map(slug=>{const p=by(slug);return <a href={`/kz/${slug}`} key={slug}><small>{p.destination}</small><h3>{p.h1}</h3><p>{p.description}</p><b>Читать →</b></a>})}</div>
    </div></section>

    <PhotoStrip id="gosti" eyebrow="05 · РЕАЛЬНЫЕ ГОСТИ" title="Меньше обещаний — больше реальных поездок." note="Только реальные фото гостей и поездок GoVietStay. Без стоковых картинок и без придуманного отдыха." photos={kazakhstanGuestGallery} link={{href:kazakhstanGoogleMaps,label:"Отзывы на Google Maps",external:true}}/>

    <SupportTimeline id="podderzhka" eyebrow="Прежде всего помощь" title={kazakhstanSupport.title} moments={kazakhstanSupport.moments} image={kazakhstanSupport.image}/>

    <FounderBlock id="o-nas" story={kazakhstanFounder}/>

    <section className={s.section} id="answers" aria-label="Ответы перед бронированием"><div className={s.wrap}>
      <div className={k.sectionHead}><p className={s.eyebrow}>06 · ВОПРОСЫ ПЕРЕД ПОЕЗДКОЙ</p><h2 className={s.h2}>Вьетнам из Казахстана: ответы перед бронированием</h2></div>
      <div className={k.intent}>
        <a href="/kz/vietnam-visa-free-kazakhstan"><small>ВЪЕЗД</small><h3>Нужна ли виза казахстанцам?</h3><p>Для обычного паспорта — опубликованные условия до 30 дней за поездку и общий лимит 90 дней в 180-дневном периоде. Перед вылетом проверьте действующие правила.</p><b>Проверить официальные условия →</b></a>
        <a href="/kz/vietnam-from-kazakhstan"><small>НАПРАВЛЕНИЕ</small><h3>Дананг или Фукуок?</h3><p>Сравните регионы по месяцу поездки, интересам семьи, расстояниям и планам на экскурсии.</p><b>Как выбрать →</b></a>
        <a href="/kz/danang-from-almaty"><small>ПЕРЕЛЁТ ИЗ АЛМАТЫ</small><h3>Как добраться от аэропорта до отеля?</h3><p>Проверяем номер прибывающего рейса, трансфер в Дананг или Хойан и время на отдых.</p><b>Прилёт из Алматы →</b></a>
        <a href="/kz/danang-from-astana"><small>ПЕРЕЛЁТ ИЗ АСТАНЫ</small><h3>Когда планировать экскурсии?</h3><p>Выделите время на паспортный контроль, дорогу и заселение; крупную экскурсию оставьте на другой день.</p><b>Прилёт из Астаны →</b></a>
      </div>
    </div></section>

    <section className={s.sectionIvory} aria-label="Все страницы"><div className={s.wrap}>
      <div className={k.sectionHead}><p className={s.eyebrow}>07 · 30 ЦЕЛЕВЫХ СТРАНИЦ</p><h2 className={s.h2}>Вся карта рынка Kazakhstan.</h2></div>
      <div className={k.directory}>{[["Экскурсии",kazakhstanSeoPages.filter(p=>p.type==="product")],["Private & transfer",kazakhstanSeoPages.filter(p=>p.type==="private"||p.type==="transfer")],["Алматы / Астана",kazakhstanSeoPages.filter(p=>p.type==="arrival")],["Гайды",kazakhstanSeoPages.filter(p=>p.type==="guide")]].map(([label,items])=><div key={label as string}><h3>{label as string}</h3>{(items as typeof kazakhstanSeoPages).map(p=><a href={`/kz/${p.slug}`} key={p.slug}>{p.h1}<span>→</span></a>)}</div>)}</div>
      <p className={s.inlineLinks}><a href="https://www.govietstay.com/social">Официальные каналы и страница бренда GoVietStay →</a></p>
    </div></section>

    <section className={s.section} aria-label="Связаться"><div className={s.wrap}><div className={k.final}><Image src="/tommy/hoi-an-night-hero.png" alt="Набережная Хойана вечером" width={800} height={600} loading="lazy"sizes="(max-width: 900px) 100vw, 420px" /><div><p>ҚАЗАҚСТАННАН КЕЛДІҢІЗ БЕ?</p><h2>Билеты уже есть? Пришлите дату и название отеля — дальше разберёмся вместе.</h2><a className={s.btnWa} href={kazakhstanHubWhatsapp} target="_blank" rel="noopener noreferrer">WhatsApp GoVietStay</a><p className={k.thanks}>Қош келдіңіз! Ответим в WhatsApp на русском.</p></div></div></div></section>

    <KazakhstanSupport whatsappUrl={wa}/>
  </main>
}
