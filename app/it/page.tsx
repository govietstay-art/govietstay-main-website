import type {Metadata} from "next";
import Link from "next/link";
import ItalySupport from "./_seo/ItalySupport";
import ExperienceFinder from "../../components/market-hub/ExperienceFinder";
import {FounderBlock,HelpTopics,HubHero,JourneyStages,PhotoStrip,SupportTimeline} from "../../components/market-hub/HubBlocks";
import s from "../../components/market-hub/MarketHub.module.css";
import {italyMarketConfig} from "../../lib/italyMarketConfig";
import {
  italyFinderCopy,italyFinderItems,italyFormats,italyFounder,italyGuestGallery,italyHelpTopics,
  italyHero,italyHubWhatsapp,italyJourney,italyRegions,italySupport,
} from "../../lib/markets/italy/hub";

// SEO contract unchanged from the indexed version (title, description, canonical, hreflang, OG).
export const metadata:Metadata={
  title:{absolute:"Pacchetti viaggio Vietnam e tour privati 2026–2027 | GoVietStay"},
  description:"Pacchetti viaggio Vietnam personalizzati, tour privati e itinerari su misura per coppie e famiglie: Da Nang, Hoi An, Hue e Phu Quoc. Guida italiana su richiesta e preventivo trasparente.",
  alternates:{canonical:"https://www.govietstay.com/it",languages:{"it-IT":"https://www.govietstay.com/it","en":"https://www.govietstay.com","ru":"https://www.govietstay.com/ru","x-default":"https://www.govietstay.com"}},
  robots:{index:true,follow:true},
  openGraph:{type:"website",url:"https://www.govietstay.com/it",title:"GoVietStay Italia | Vietnam fai da te e privato",description:"Volo e hotel li scegli tu. In Vietnam hai un team locale quando serve davvero.",locale:"it_IT",siteName:"GoVietStay",images:[{url:"https://www.govietstay.com/og/hoi-an.jpg",alt:"GoVietStay Italia"}]},
  twitter:{card:"summary_large_image",title:"GoVietStay Italia | Vietnam fai da te e privato",description:"Volo e hotel li scegli tu. In Vietnam hai un team locale quando serve davvero.",images:["https://www.govietstay.com/og/hoi-an.jpg"]}
};

export default function ItalyHub(){
  const schema={"@context":"https://schema.org","@type":"CollectionPage",name:"GoVietStay Italia",url:"https://www.govietstay.com/it",inLanguage:"it-IT"};
  return <main className={s.page} lang="it-IT">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <a className={s.skip} href="#esperienze">Vai a esperienze e prezzi</a>
    <div className={s.top}><b>ITALIA → VIETNAM</b> · Da Nang · Hoi An · Hue · Phu Quoc<Link href="/travel">English →</Link></div>
    <header className={s.nav}><div className={`${s.wrap} ${s.navInner}`}>
      <Link href="/it" className={s.brand}><img src="/govietstay-logo.jpg" alt="GoVietStay" width={40} height={40}/><span><b>GoVietStay</b><small>VIAGGIATORI ITALIANI</small></span></Link>
      <nav className={s.navLinks} aria-label="Sezioni"><a href="#domande">Prima di partire</a><a href="#viaggio">Organizza</a><a href="#esperienze">Esperienze</a><a href="#chi-siamo">Chi siamo</a></nav>
      <a className={s.navCta} href={italyHubWhatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </div></header>

    <HubHero {...italyHero}/>

    <HelpTopics id="domande" eyebrow="Prima di partire" title="Le domande che ci fanno tutti, con una risposta chiara" intro="Le risposte brevi sono qui. Ogni scheda apre la guida completa, con fonti e dettagli aggiornati." topics={italyHelpTopics}/>

    <JourneyStages id="viaggio" eyebrow="Il tuo viaggio, passo dopo passo" title="Dalle prime domande al giorno della partenza" intro="Tutte le nostre guide in italiano, ordinate come si prepara davvero un viaggio: prima le basi, poi l'itinerario, infine esperienze e servizi." stages={italyJourney}/>

    <ExperienceFinder id="esperienze" items={italyFinderItems} regions={italyRegions} formats={italyFormats} copy={italyFinderCopy}/>

    <section className={s.section} aria-label="Prezzi e privato"><div className={`${s.wrap} ${s.noteGrid}`}>
      <div className={s.note} id="prezzi"><p className={s.eyebrow}>Prezzi chiari</p><h2>Stesso prodotto, stesso prezzo. La lingua non deve diventare una tassa.</h2><p>{italyMarketConfig.standardPriceRule} EUR è mostrato solo per orientarti; il prezzo ufficiale della prenotazione resta in VND.</p><small>{italyMarketConfig.priceDisclaimer} {italyMarketConfig.fx.label}</small></div>
      <div className={s.note} id="privato"><p className={s.eyebrow}>Quando scegliere il privato</p><h2>Privato non significa lusso. Significa che il tuo tempo appartiene a te.</h2><p>Il tour standard resta disponibile allo stesso prezzo English. Il privato lo scegli solo quando ti porta un vantaggio reale: partire quando ha senso, restare di più dove ti piace, saltare ciò che non interessa e adattare il ritmo a bambini o senior.</p><p>{italyMarketConfig.privateRule}</p><p className={s.inlineLinks}><Link href="/it/tour-privato-da-nang">Tour privato Da Nang →</Link><Link href="/it/tour-su-misura-vietnam-centrale">Tour su misura →</Link></p></div>
    </div></section>

    <SupportTimeline id="supporto" eyebrow="Prima, durante e dopo" title={italySupport.title} moments={italySupport.moments} image={italySupport.image}/>

    <PhotoStrip id="ospiti" eyebrow="Persone reali" title="Prima di comprare una promessa, guarda viaggi che esistono davvero" note="Usiamo solo foto reali di ospiti e viaggi GoVietStay. Nessuna vacanza perfetta inventata dall'AI." photos={italyGuestGallery} link={{href:italyMarketConfig.googleMaps,label:"Leggi le recensioni su Google Maps",external:true}}/>

    <FounderBlock id="chi-siamo" story={italyFounder}/>

    <section className={s.section} aria-label="Pacchetti Vietnam: domande frequenti"><div className={s.wrap}>
      <div className={s.note}><p className={s.eyebrow}>Viaggio su misura</p><h2>Pacchetti viaggio Vietnam: cosa include il preventivo?</h2><p>Un pacchetto personalizzato può includere alloggi, trasferimenti aeroportuali, auto privata, escursioni e guide in italiano nei giorni più importanti, in base a disponibilità e richiesta. Anche chi ha già volo e hotel può scegliere solo i servizi locali.</p><p>Per un preventivo scrivici date di viaggio, numero di adulti e bambini con età, città desiderate, categoria hotel, budget indicativo e lingua della guida. Ti invieremo un itinerario con servizi inclusi ed esclusi, costi e condizioni prima di qualsiasi conferma.</p><p className={s.inlineLinks}><a href={italyHubWhatsapp} target="_blank" rel="noopener noreferrer">Richiedi un preventivo per il tuo pacchetto Vietnam →</a></p></div>
      <div className={s.final} style={{marginTop:18}}><div><p className={s.eyebrowLight}>Il tuo team locale in Vietnam</p><h2>Hai già volo e hotel oppure vuoi un viaggio completo? Mandaci date, numero di persone e destinazioni.</h2></div><a className={s.btnWa} href={italyHubWhatsapp} target="_blank" rel="noopener noreferrer">Scrivi su WhatsApp</a></div>
    </div></section>

    <ItalySupport whatsappUrl={italyHubWhatsapp}/>
  </main>
}
