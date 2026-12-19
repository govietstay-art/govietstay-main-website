import type {KazakhstanSeoPage} from "../../../lib/kazakhstanSeoPages";
import Image from "next/image";
import {buildWhatsappInquiryUrl} from "../../../lib/seo/whatsappInquiry";
import {kazakhstanPrices,kazakhstanPriceNote} from "../../../lib/kazakhstanPrices";
import {getKazakhstanVisual,kazakhstanGalleryPool} from "../../../lib/kazakhstanVisuals";
import {getKazakhstanExtras,kazakhstanGoogleMaps} from "../../../lib/markets/kazakhstan/hub";
import {MarketHeader} from "../../../components/market-hub/HubBlocks";
import s from "../../../components/market-hub/MarketHub.module.css";
import k from "../KazakhstanHub.module.css";
import KazakhstanSupport from "./KazakhstanSupport";

/*
  Kazakhstan registry landing (30 routes) on the shared Market Hub 2027 design.
  Title, description, H1, H2, section headings, texts, FAQ, sources, prices and JSON-LD (WebPage/Article + FAQPage)
  come unchanged from lib/kazakhstanSeoPages.ts and lib/kazakhstanPrices.ts (SEO FREEZE).
  New, additive content (local tip, what to prepare, updated-date line) comes from lib/markets/kazakhstan/hub.ts.
*/

function Price({k:key,whatsappUrl}:{k:string|null;whatsappUrl:string}){
  if(!key)return <div className={s.priceCard}><small>ЦЕНА</small><h3>Расчёт по дате и группе</h3><p>Пришлите дату, количество гостей и название отеля.</p><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Запросить</a></div>;
  const p=kazakhstanPrices[key];if(!p)return null;
  if(p.kind==="dual")return <div className={s.priceCard}><small>ОРИЕНТИРОВОЧНЫЕ ТАРИФЫ</small><h3>Стандарт или русскоязычный формат</h3><div className={k.tableWrap} style={{margin:"12px 0"}}><div className={k.scroll}><table className={k.table}><thead><tr><th scope="col">Тариф</th><th scope="col">Стандарт</th><th scope="col">Русскоязычное сопровождение</th></tr></thead><tbody><tr><th scope="row">Взрослый</th><td>{p.standardAdult}</td><td>{p.russianAdult}</td></tr><tr><th scope="row">Ребёнок</th><td>{p.standardChild}</td><td>{p.russianChild}</td></tr></tbody></table></div></div><p>{p.note}</p><em>{kazakhstanPriceNote}</em><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Проверить дату</a></div>;
  return <div className={s.priceCard}><small>ЦЕНА ФУКУОК</small><h3>{p.adult}</h3><div className={k.tableWrap} style={{margin:"12px 0"}}><div className={k.scroll}><table className={k.table}><tbody><tr><th scope="row">Взрослый / основная</th><td>{p.adult}</td></tr><tr><th scope="row">Ребёнок</th><td>{p.child}</td></tr></tbody></table></div></div><p>{p.note}</p><em>{kazakhstanPriceNote}</em><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Проверить дату</a></div>;
}

export default function KazakhstanPage({page,related}:{page:KazakhstanSeoPage;related:KazakhstanSeoPage[]}){
  const whatsappUrl=buildWhatsappInquiryUrl(page.whatsappText);
  const v0=getKazakhstanVisual(page.slug,page.destination);
  // a photo is never shown twice on a page: drop gallery shots that are this page's hero or a related card's hero
  const used=new Set<string>([v0.hero,...related.map(x=>getKazakhstanVisual(x.slug,x.destination).hero)]);
  const pool=page.slug.includes("phu-quoc")?kazakhstanGalleryPool.phuquoc:kazakhstanGalleryPool.danang;
  const v={...v0,gallery:[...new Set([...v0.gallery,...pool])].filter(g=>!used.has(g)).slice(0,2)};
  const canonical=`https://www.govietstay.com/kz/${page.slug}`;
  const extras=getKazakhstanExtras(page);
  const schema={"@context":"https://schema.org","@type":page.type==="guide"||page.type==="arrival"?"Article":"WebPage",headline:page.h1,description:page.description,url:canonical,inLanguage:"ru-KZ",dateModified:page.updated,author:{"@type":"Organization",name:"GoVietStay"}};
  const faq=page.faqs?.length?page.faqs.map(x=>[x.question,x.answer]):[["Можно купить только эту услугу?","Да. GoVietStay не требует покупать полный пакет."],["Русский гид включён?","Только если это прямо указано или отдельно подтверждено перед бронированием."],["Цена в тенге?","Основная цена — VND. Ориентир в ₸ менеджер пересчитает на день запроса."],["Можно private?","Да, возможность частной программы проверяется по дате и группе."]];
  const updated=new Date(page.updated+"T00:00:00Z").toLocaleDateString("ru-RU",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  return <main className={s.page} lang="ru-KZ">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    {page.faqs?.length?<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:page.faqs.map(x=>({"@type":"Question",name:x.question,acceptedAnswer:{"@type":"Answer",text:x.answer}}))})}}/>:null}
    <a className={s.skip} href="#price">Перейти к цене и условиям</a>
    <MarketHeader home="/kz" tagline="КАЗАХСТАН → ВЬЕТНАМ" places="Дананг · Хойан · Фукуок" whatsappUrl={whatsappUrl} brandSub="КАЗАХСТАН → ВЬЕТНАМ" english={{href:"/ru",label:"Русская версия →"}} navLabel="Разделы" links={[{href:"/kz",label:"Главная KZ"},{href:"/kz/danang-tours-russian",label:"Дананг"},{href:"/kz/phu-quoc-tours-russian",label:"Фукуок"},{href:"/kz/vietnam-visa-free-kazakhstan",label:"Виза"}]}/>

    <section className={s.lpHero}>
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div className={s.heroCopy}>
          <nav className={s.crumbs} aria-label="Навигация по разделам"><a href="/kz">GoVietStay Казахстан</a><span aria-hidden="true">›</span><span>{page.destination}</span></nav>
          <p className={s.pill}>{page.destination} · ДЛЯ ГОСТЕЙ ИЗ КАЗАХСТАНА</p>
          <h1 className={s.h1Lp}>{page.h1}</h1>
          <h2 className={s.heroLead}>{page.hero}</h2>
          <ul className={s.assure}>{page.benefits.map(x=><li key={x}>{x}</li>)}</ul>
          <div className={s.heroActions}><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a><a className={s.btnGhost} href="#price">Цена / условия</a></div>
        </div>
        <div className={s.lpVisual}>
          <figure className={s.heroFigure}><Image src={v.hero} alt={page.h1} width={1200} height={900} priority sizes="(max-width: 900px) 100vw, 600px"/><figcaption>Материалы GoVietStay</figcaption></figure>
          <aside className={s.point}><small>ПОЧЕМУ GOVIETSTAY</small><h3>Мы на стороне поездки, а не авиапакета.</h3><p>Перелёт и отель можно купить в Казахстане. У нас — услуги уже во Вьетнаме.</p><dl><div><dt>Язык</dt><dd>Русская поддержка</dd></div><div><dt>Цена</dt><dd>VND + USD ориентир</dd></div><div><dt>Private</dt><dd>По запросу</dd></div></dl></aside>
        </div>
      </div>
    </section>

    <section className={s.scanRow} aria-label="Коротко"><div className={`${s.wrap} ${s.scanGrid}`}>{page.benefits.map((x,i)=><div key={x}><small>0{i+1}</small><b>{x}</b><p>{i===0?page.description:i===1?"Финальная программа подтверждается перед бронированием.":"Если едете семьёй, сообщите возраст детей и пожелания."}</p></div>)}</div></section>

    <div className={`${s.wrap} ${s.lpLayout}`}>
      <article className={s.lpArticle}>
        <section className={s.story}><p className={s.eyebrow}>01 · КОРОТКО</p><h2>{page.h1}</h2><p>{page.description}</p></section>
        {v.gallery.length>0&&<div className={s.lpGallery}>{(v.gallery.length>1?v.gallery.slice(0,-1):v.gallery).map((src,i)=><figure key={src}><Image src={src} alt={`${v.label}: фото GoVietStay ${i+1}`} loading="lazy" width={600} height={450}sizes="(max-width: 900px) 100vw, 420px" />{i===0?<figcaption>Материалы GoVietStay</figcaption>:null}</figure>)}</div>}
        <section className={s.checkCard}><p className={s.eyebrow}>02 · ПЕРЕД БРОНИРОВАНИЕМ</p><h2>Три вещи, которые стоит уточнить</h2><ul className={s.ticks}><li>Дата и количество гостей</li><li>Что точно входит в цену</li><li>Нужен ли русский гид или private</li></ul></section>
        <section id="price" className={s.story}><p className={s.eyebrow}>03 · ЦЕНА</p><Price k={page.priceKey} whatsappUrl={whatsappUrl}/></section>
        <section className={s.localCard}><div><p className={s.eyebrowLight}>04 · ЛОКАЛЬНАЯ ПОМОЩЬ</p><h2>Погода и планы могут поменяться уже во Вьетнаме.</h2><span>Именно здесь локальная команда полезнее большого каталога турпакетов.</span><p style={{margin:"14px 0 0"}}><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp GoVietStay</a></p></div>{v.gallery.length>1&&<Image src={v.gallery[v.gallery.length-1]} alt={v.label} loading="lazy" width={600} height={450}sizes="(max-width: 900px) 100vw, 420px" />}</section>
        <section className={s.story} aria-label="Совет местной команды"><p className={s.eyebrow}>СОВЕТ МЕСТНОЙ КОМАНДЫ</p><h2>Что мы советуем на практике</h2><p>{extras.tip}</p><h3 style={{marginTop:18,fontSize:19}}>{extras.askTitle}</h3><ul className={s.ticks}>{extras.prepare.map(x=><li key={x}>{x}</li>)}</ul><p className={s.muted}>Страница подготовлена местной командой GoVietStay в Дананге. Обновлено: {updated}.</p></section>
        {page.sections?.map((section,i)=><section className={s.story} key={section.heading}><p className={s.eyebrow}>{String(i+2).padStart(2,"0")} · ПРАКТИЧЕСКАЯ ИНФОРМАЦИЯ</p><h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</section>)}
        {page.sources?.length?<section className={s.officialCard}><h2>Официальные источники</h2>{page.sources.map(source=><p key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></p>)}</section>:null}
        <section className={s.faqBlock}><p className={s.eyebrow}>05 · FAQ</p><h2>Частые вопросы</h2>{faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}</section>
      </article>
      <aside className={s.lpAside}><div className={s.stickyCard}><small>ГОСТЯМ ИЗ КАЗАХСТАНА</small><h3>Уже есть билеты и hotel?</h3><p>Пришлите дату, состав группы и название отеля — согласуем условия.</p><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="/kz/vietnam-visa-free-kazakhstan">Виза 30 дней →</a><a href="/ru">Русская версия →</a><a href={kazakhstanGoogleMaps} target="_blank" rel="noopener noreferrer">Отзывы на Google Maps →</a></div></aside>
    </div>

    <section className={s.sectionIvory}><div className={s.wrap}><p className={s.eyebrow}>СМОТРИТЕ ТАКЖЕ</p><h2 className={s.h2}>Связанные страницы</h2><div className={s.relatedGrid}>{related.map(x=>{const z=getKazakhstanVisual(x.slug,x.destination);return <a href={`/kz/${x.slug}`} key={x.slug}><Image src={z.hero} alt={x.h1} loading="lazy" width={600} height={400}sizes="(max-width: 900px) 100vw, 420px" /><div><small>{x.destination}</small><b>{x.h1}</b><span>Открыть →</span></div></a>})}</div><p className={s.inlineLinks}><a href="/kz">← Все страницы GoVietStay Казахстан</a></p></div></section>
    <KazakhstanSupport whatsappUrl={whatsappUrl}/>
  </main>
}
