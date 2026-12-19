import Link from "next/link";
import ItalySupport from "./ItalySupport";
import type {ItalySeoPage} from "../../../lib/italySeoPages";
import {italyMarketConfig} from "../../../lib/italyMarketConfig";
import {getItalyVisual} from "../../../lib/italyVisuals";
import {buildWhatsappInquiryUrl} from "../../../lib/seo/whatsappInquiry";
import {MarketHeader} from "../../../components/market-hub/HubBlocks";
import s from "../../../components/market-hub/MarketHub.module.css";

/*
  Italian registry landing (30 routes) on the shared Market Hub 2027 design.
  Content, FAQ/Article/Breadcrumb schema, prices and contacts come unchanged from
  lib/italySeoPages.ts and lib/italyMarketConfig.ts. Only presentation changed.
*/

const nf=new Intl.NumberFormat("it-IT");
const TELEGRAM="https://t.me/govietstay_travel_bot";

function PriceBox({page,whatsappUrl}:{page:ItalySeoPage;whatsappUrl:string}){
  if(!page.priceKey)return <div className={s.priceCard}><small>PREVENTIVO PRIVATO</small><h3>Prima il vantaggio, poi il prezzo.</h3><p>Mandaci data, persone, hotel e lingua della guida desiderata. Quotiamo solo le componenti che servono davvero.</p><p className={s.muted}>{italyMarketConfig.privateRule}</p><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chiedi su WhatsApp</a></div>;
  const p=italyMarketConfig.prices[page.priceKey];if(!p)return null;
  return <div className={s.priceCard}><small>{p.label}</small><h3>{nf.format(p.vnd)} VND</h3><p className={s.muted}>circa €{(p.vnd*italyMarketConfig.fx.eurPerVnd).toFixed(1).replace(".",",")} · indicativo</p><p>{p.note}</p><p className={s.same}>✓ Tariffa del pacchetto indicato; guida italiana da confermare a parte</p><em>{italyMarketConfig.priceDisclaimer} {italyMarketConfig.fx.label}</em><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Conferma data e inclusioni</a></div>
}

export default function ItalyPage({page,related}:{page:ItalySeoPage;related:ItalySeoPage[]}){
  const whatsappUrl=buildWhatsappInquiryUrl(page.whatsappText || `Ciao GoVietStay! Vorrei informazioni: ${page.h1}. Date: ... Persone: ... Hotel: ...`);
  const visual=getItalyVisual(page.slug,page.destination);
  const canonical=`https://www.govietstay.com/it/${page.slug}`;
  const schema={"@context":"https://schema.org","@type":page.type==="guide"?"Article":"WebPage",headline:page.h1,description:page.desc,url:canonical,inLanguage:"it-IT",dateModified:page.updated,author:{"@type":"Organization",name:"GoVietStay"}};
  const breadcrumbSchema={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"GoVietStay Italia",item:"https://www.govietstay.com/it"},{"@type":"ListItem",position:2,name:page.h1,item:canonical}]};
  const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:page.faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))};
  const privateLike=page.type==="private"||page.slug.includes("bambini")||page.slug.includes("coppia");
  const updated=new Date(page.updated+"T00:00:00Z").toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  let n=1;const step=()=>String(n++).padStart(2,"0");
  return <main className={s.page} lang="it-IT">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema)}}/>
    <MarketHeader home="/it" tagline="ITALIA → VIETNAM" places="Da Nang · Hoi An · Hue · Phu Quoc" whatsappUrl={whatsappUrl} links={[{href:"/it",label:"Home Italia"},{href:"/it/tour-privato-da-nang",label:"Privato"},{href:"/it/vietnam-centrale-fai-da-te",label:"Centro"},{href:"/it/phu-quoc-fai-da-te",label:"Phu Quoc"}]}/>

    <section className={s.lpHero}>
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div className={s.heroCopy}>
          <nav className={s.crumbs} aria-label="Percorso"><Link href="/it">GoVietStay Italia</Link><span aria-hidden="true">›</span><span>{page.destination}</span></nav>
          <p className={s.pill}>{page.destination} · VIAGGIATORI ITALIANI</p>
          <h1 className={s.h1Lp}>{page.h1}</h1>
          <p className={s.heroLead}>{page.desc}</p>
          <div className={s.heroActions}><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Scrivi su WhatsApp</a><a className={s.btnGhost} href="#prezzo">Prezzo / opzioni</a></div>
          <p className={s.heroAside}>Preferisci Telegram? <a href={TELEGRAM} target="_blank" rel="noopener noreferrer">Apri GoVietStay Assistant</a> · Aggiornato il {updated}</p>
        </div>
        <div className={s.lpVisual}>
          <figure className={s.heroFigure}><img src={visual.hero} alt={page.h1} width={1200} height={900} fetchPriority="high" decoding="async"/><figcaption>Foto reali GoVietStay</figcaption></figure>
          <aside className={s.point}><small>IL PUNTO IN 30 SECONDI</small><h2>{page.wiifm}</h2><p>{page.bullets[0]}</p>
            {page.type!=="guide"?<dl><div><dt>Guida</dt><dd>Lingua su conferma</dd></div><div><dt>Prezzo</dt><dd>Verifica il pacchetto</dd></div><div><dt>Privato</dt><dd>Il tuo gruppo</dd></div></dl>:<dl><div><dt>Consiglio locale</dt><dd>{page.destination}</dd></div></dl>}
          </aside>
        </div>
      </div>
    </section>

    <section className={s.scanRow} aria-label="In breve"><div className={`${s.wrap} ${s.scanGrid}`}>{page.bullets.map((x,i)=><div key={x}><small>0{i+1}</small><b>{x}</b></div>)}</div></section>

    <div className={`${s.wrap} ${s.lpLayout}`}>
      <article className={s.lpArticle}>
        <section className={s.story}><p className={s.eyebrow}>{step()} · Cosa ci guadagni tu</p><h2>{page.wiifm}</h2><p>{page.desc}</p></section>
        <div className={s.lpGallery}>{visual.gallery.map((src,i)=><figure key={src}><img src={src} alt={`${visual.label} ${i+1}`} loading="lazy" width={600} height={450}/>{i===0?<figcaption>Foto reali GoVietStay</figcaption>:null}</figure>)}</div>
        {page.sections?.map(section=><section className={s.story} key={section.heading}><p className={s.eyebrow}>{step()} · Guida pratica</p><h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{section.bullets?.length?<ul className={s.ticks}>{section.bullets.map(x=><li key={x}>{x}</li>)}</ul>:null}</section>)}
        {privateLike?<section className={s.privateCard}><img src="/travelers/germany.jpg" alt="Tour privato GoVietStay" loading="lazy" width={800} height={600}/><div><p className={s.eyebrowLight}>Privato · su misura</p><h2>Il tuo gruppo non deve adattarsi al tour. È il tour che deve adattarsi al gruppo.</h2><p className={s.chips}>Data · persone · bambini/senior · hotel · lingua guida · interessi · cose da evitare</p><p>{italyMarketConfig.guideRule}</p><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Costruiamo il giorno</a></div></section>:null}
        {page.links?.length?<section className={s.story}><p className={s.eyebrow}>{step()} · Continua a organizzare</p><h2>Approfondisci e organizza il viaggio</h2><ul className={s.linkList}>{page.links.map(item=><li key={item.href}><a href={item.href}>{item.label} →</a><span>{item.description}</span></li>)}</ul></section>:null}
        <section className={s.checkCard}><p className={s.eyebrow}>{step()} · Prima di prenotare</p><h2>Tre dettagli che cambiano davvero l&apos;esperienza</h2><ul className={s.ticks}>{page.bullets.map(x=><li key={x}>{x}</li>)}</ul></section>
        <section id="prezzo" className={s.story}><p className={s.eyebrow}>{step()} · Prezzo</p><PriceBox page={page} whatsappUrl={whatsappUrl}/></section>
        {page.officialUrl?<section className={s.officialCard}><p className={s.eyebrow}>Fonte ufficiale</p><h2>Questa informazione può cambiare.</h2><p>Per visto o regole di ingresso mettiamo la fonte ufficiale direttamente nella pagina.</p><a href={page.officialUrl} target="_blank" rel="noopener noreferrer">Apri la fonte ufficiale ↗</a></section>:null}
        <section className={s.localCard}><div><p className={s.eyebrowLight}>{step()} · Supporto locale</p><h2>Il valore del team locale si vede quando il programma non va come previsto.</h2><p>Meteo, mare, volo in ritardo, bambini stanchi o voglia di cambiare giornata: qui il contatto diretto conta più di un catalogo.</p><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Parla con GoVietStay</a></div><img src={visual.gallery[0]} alt={visual.label} loading="lazy" width={600} height={450}/></section>
        <section className={s.faqBlock}><p className={s.eyebrow}>{step()} · Domande frequenti</p><h2>Le cose da capire prima di pagare</h2>{page.faqs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}</section>
      </article>
      <aside className={s.lpAside}><div className={s.stickyCard}><img src={visual.gallery[1]} alt={visual.label} loading="lazy" width={600} height={450}/><small>HAI GIÀ VOLO + HOTEL?</small><h3>Mandaci 5 cose.</h3><p>Data · persone · hotel · interessi · lingua guida desiderata.</p><a className={s.btnWa} href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a><Link href="/it/tour-su-misura-vietnam-centrale">Tour su misura →</Link><a href={italyMarketConfig.googleMaps} target="_blank" rel="noopener noreferrer">Google Maps →</a></div></aside>
    </div>

    <section className={s.sectionIvory}><div className={s.wrap}><p className={s.eyebrow}>Potrebbe servirti anche</p><h2 className={s.h2}>Pagine collegate</h2><div className={s.relatedGrid}>{related.map(x=>{const v=getItalyVisual(x.slug,x.destination);return <a href={`/it/${x.slug}`} key={x.slug}><img src={v.hero} alt={x.h1} loading="lazy" width={600} height={400}/><div><small>{x.destination}</small><b>{x.h1}</b><span>Apri →</span></div></a>})}</div><p className={s.inlineLinks}><Link href="/it">← Tutte le guide GoVietStay Italia</Link></p></div></section>
    <ItalySupport whatsappUrl={whatsappUrl}/>
  </main>
}
