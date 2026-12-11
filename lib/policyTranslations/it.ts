/** Italian versions of the payment, cancellation and privacy policies. Mirrors lib/policies.ts (EN, canonical). */
import type { Policy, PolicyBlock } from "../policies";

const p = (text: string): PolicyBlock => ({ type: "p", text });
const ul = (...items: string[]): PolicyBlock => ({ type: "ul", items });
const ol = (...items: string[]): PolicyBlock => ({ type: "ol", items });

export const PAYMENT_IT: Policy = {
  slug: "payment-policy",
  navLabel: "Pagamento",
  title: "Condizioni di pagamento",
  metaTitle: "Condizioni di pagamento: acconto, metodi e commissioni | GoVietStay",
  metaDescription:
    "Condizioni di pagamento GoVietStay: acconto standard del 30%, metodi di pagamento accettati, valuta e commissioni, e come pagare in sicurezza con i link ufficiali.",
  summary:
    "Per tour e servizi standard chiediamo un acconto del 30% e il saldo del 70%. Paghi solo tramite un link personale GoVietStay o coordinate che ti abbiamo confermato, e vedi ogni commissione prima di pagare.",
  sections: [
    {
      id: "deposit",
      heading: "Acconto standard",
      blocks: [
        p("Per tour e servizi di viaggio standard:"),
        ul("Acconto: 30% del valore totale della prenotazione.", "Saldo: 70%."),
        p("Concordiamo la scadenza del saldo per ogni prenotazione, di solito all'inizio del servizio o secondo il piano di pagamento indicato nella tua conferma."),
        { type: "table", head: ["Esempio", "Importo"], rows: [["Valore totale della prenotazione", "10.000.000 VND"], ["Acconto 30%", "3.000.000 VND"], ["Saldo 70%", "7.000.000 VND"]] },
        p("L'acconto garantisce il tuo posto, i veicoli, il personale, i biglietti e i servizi collegati."),
      ],
    },
    {
      id: "special",
      heading: "Servizi con condizioni diverse",
      blocks: [
        p("Hotel e resort, appartamenti per soggiorni lunghi, crociere, voli, biglietti con condizioni speciali, servizi in alta stagione e servizi di fornitori terzi possono richiedere condizioni diverse, per esempio un acconto del 50%, il pagamento completo in anticipo o il pagamento a rate."),
        p("Ogni condizione diversa dal 30% standard ti viene spiegata chiaramente e concordata con te prima della conferma."),
      ],
    },
    {
      id: "flexible",
      heading: "Se pagare dall'estero è difficile",
      blocks: [
        p("Assistiamo viaggiatori di molti Paesi e i pagamenti internazionali non sono sempre semplici. Nei casi adatti possiamo valutare un metodo di pagamento diverso, una scadenza più avanti, un acconto più basso, nessun acconto, oppure il pagamento all'arrivo o all'inizio del servizio."),
        p("Sono eccezioni, non condizioni standard. Valgono solo se GoVietStay te le conferma per iscritto."),
      ],
    },
    {
      id: "methods",
      heading: "Metodi di pagamento",
      blocks: [
        p("La tua pagina di pagamento personale mostra i metodi disponibili per la tua prenotazione:"),
        ul(
          "Bonifico bancario vietnamita in VND, tramite VietQR o le coordinate indicate nella pagina di pagamento.",
          "Bonifico internazionale con Wise, Revolut o la tua banca, sul conto indicato nella pagina di pagamento.",
          "PayPal o una carta Visa / Mastercard idonea, se l'opzione è attiva per la tua prenotazione. Per PayPal e carta può essere applicata una commissione fino al 4,4%: se si applica, la vedi nella pagina di pagamento prima di pagare.",
        ),
        p("La disponibilità dipende dal tuo Paese, dalla tua banca e dal fornitore di pagamento. Annunciamo nuovi metodi solo dopo aver verificato che funzionano davvero."),
      ],
    },
    {
      id: "currency",
      heading: "Valuta e tassi di cambio",
      blocks: [
        p("La nostra valuta di riferimento è il VND (dong vietnamita). I prezzi in USD, EUR, RUB, TWD, KRW o altre valute sono indicativi, a meno che la richiesta di pagamento non indichi un importo confermato in quella valuta. Tassi di cambio e costi di conversione possono dipendere dalla tua banca o dal fornitore di pagamento."),
        p("La pagina di pagamento mostra il valore della prenotazione in VND, l'importo da pagare ora, il saldo residuo e, se previsto, un tasso di cambio indicativo."),
      ],
    },
    {
      id: "fees",
      heading: "Commissioni di pagamento",
      blocks: [
        p("Per PayPal e carta può essere applicata una commissione fino al 4,4%. Si concorda per ogni prenotazione: se si applica, la pagina di pagamento mostra la commissione e il totale prima che tu paghi; altrimenti la copre GoVietStay. Sui bonifici (VietQR, Wise, Revolut o la tua banca) GoVietStay non applica commissioni, ma la tua banca o il fornitore possono applicare una propria commissione o un margine sul cambio."),
        p("Ti informiamo prima del pagamento di ogni commissione a tuo carico. In alcuni casi GoVietStay copre la commissione in parte o del tutto."),
        p("Non applichiamo costi nascosti e non ti chiediamo mai di pagare importi non concordati."),
      ],
    },
    {
      id: "security",
      heading: "Pagare in sicurezza",
      blocks: [
        p("GoVietStay non ti chiederà mai:"),
        ul(
          "la password della banca, il PIN o il codice monouso (OTP);",
          "i dati completi della carta via messaggio;",
          "la password di PayPal o l'accesso al portafoglio elettronico.",
        ),
        p("Paga solo tramite link, conti o metodi che GoVietStay ti ha confermato. I nostri link di pagamento iniziano sempre con https://www.govietstay.com/pay/. Se ricevi una richiesta di pagamento insolita, verificala prima con noi su WhatsApp o un altro canale ufficiale."),
      ],
    },
  ],
  faq: [
    { q: "Quanto devo versare come acconto?", a: "Il 30% del valore della prenotazione per tour e servizi standard; il saldo del 70% si paga come concordato. Alcuni servizi, come hotel, crociere o voli, possono avere condizioni diverse, che ti spieghiamo prima della conferma." },
    { q: "Posso pagare con carta o PayPal?", a: "Sì, se l'opzione è attiva per la tua prenotazione. Per PayPal e carta può essere applicata una commissione fino al 4,4%, che concordiamo con te e mostriamo nella pagina di pagamento prima del pagamento. Sui bonifici con VietQR, Wise o Revolut GoVietStay non applica commissioni." },
    { q: "Come capisco se una richiesta di pagamento è autentica?", a: "I link ufficiali iniziano con https://www.govietstay.com/pay/ e ti vengono inviati personalmente dopo che abbiamo confermato i dettagli della prenotazione. Se qualcosa ti sembra strano, scrivici su WhatsApp prima di pagare." },
  ],
};

export const CANCELLATION_IT: Policy = {
  slug: "cancellation-policy",
  navLabel: "Cancellazione e rimborsi",
  title: "Condizioni di cancellazione e rimborso",
  metaTitle: "Cancellazione e rimborsi | GoVietStay",
  metaDescription:
    "Come funzionano cancellazioni e rimborsi con GoVietStay: condizioni per tipo di servizio, cancellazioni per maltempo, passeggeri di navi da crociera e calcolo e pagamento dei rimborsi.",
  summary:
    "I tour giornalieri si possono cancellare gratuitamente fino a 24 ore prima della partenza. Hotel, voli, biglietti e crociere seguono le condizioni del fornitore, che ti confermiamo nella prenotazione prima del pagamento.",
  sections: [
    {
      id: "by-service",
      heading: "Condizioni di cancellazione per servizio",
      blocks: [
        {
          type: "table",
          head: ["Servizio", "Quali condizioni valgono"],
          rows: [
            ["Tour giornalieri (privati e di gruppo)", "Cancellazione gratuita almeno 24 ore prima della partenza. 50% del totale tra 12 e 24 ore prima. 100% a meno di 12 ore dalla partenza o in caso di mancata presentazione."],
            ["Servizi auto e programmi di più giorni", "Le condizioni di cancellazione indicate nella tua conferma."],
            ["Hotel, resort e appartamenti", "Le condizioni di prenotazione e cancellazione della camera che ti abbiamo confermato."],
            ["Voli e biglietti per attrazioni", "Le condizioni della compagnia aerea o dell'emittente del biglietto."],
            ["Crociere (escursioni in barca)", "Le condizioni dell'operatore che hai accettato."],
            ["Passeggeri di navi da crociera in escursione a terra", "Gestione speciale se la nave cambia porto, non riesce ad attraccare o cambia l'orario in porto. Vedi sotto."],
          ],
        },
        p("Se la tua conferma indica condizioni diverse, valgono quelle. Se hai concordato con noi condizioni particolari, non aggiungiamo le penali standard."),
      ],
    },
    {
      id: "cruise",
      heading: "Passeggeri di navi da crociera",
      blocks: [
        p("Gli orari delle crociere possono cambiare con poco preavviso. Se la tua nave cambia porto, non attracca o cambia l'orario di arrivo o di partenza, contattaci appena lo sai. Adattiamo l'escursione quando possibile e concordiamo con te la soluzione, secondo le condizioni confermate nella prenotazione."),
      ],
    },
    {
      id: "weather",
      heading: "Meteo e sicurezza",
      blocks: [
        p("Se un servizio non può svolgersi per maltempo pericoloso, una decisione delle autorità o un altro evento che nessuno può controllare, ti proponiamo un cambio di itinerario, un'altra data, un'attività sostitutiva adatta oppure un rimborso totale o parziale, se previsto dalle condizioni della prenotazione."),
      ],
    },
    {
      id: "refunds",
      heading: "Come funzionano i rimborsi",
      blocks: [
        ol(
          "Verifichiamo la prenotazione e il pagamento.",
          "Calcoliamo il rimborso secondo le condizioni concordate.",
          "Ti comunichiamo l'importo del rimborso ed eventuali trattenute giustificate.",
          "Quando possibile, rimborsiamo con lo stesso metodo di pagamento.",
          "Ti inviamo la conferma una volta effettuato il rimborso.",
        ),
        p("I tempi di accredito dipendono dal metodo di pagamento, dalla tua banca e dal fornitore di pagamento. Non tratteniamo commissioni che non siano indicate nelle condizioni della prenotazione o consentite dalle norme applicabili."),
      ],
    },
  ],
  faq: [
    { q: "C'è un periodo di cancellazione gratuita?", a: "Per i tour giornalieri sì: cancelli gratis almeno 24 ore prima della partenza. Tra 12 e 24 ore la penale è del 50%, sotto le 12 ore o in caso di mancata presentazione del 100%. Hotel, voli, biglietti e crociere seguono le condizioni del fornitore indicate nella prenotazione." },
    { q: "Cosa succede se il tour viene annullato per maltempo?", a: "Ti proponiamo un'altra data, un itinerario modificato, un'attività sostitutiva oppure un rimborso totale o parziale, se previsto dalle condizioni della prenotazione." },
    { q: "Come ricevo il rimborso?", a: "Quando possibile, con lo stesso metodo con cui hai pagato. Prima ti confermiamo l'importo, poi ti inviamo la conferma del pagamento." },
  ],
};

export const PRIVACY_IT: Policy = {
  slug: "privacy-policy",
  navLabel: "Privacy",
  title: "Informativa sulla privacy",
  metaTitle: "Informativa sulla privacy | GoVietStay",
  metaDescription:
    "Quali dati personali raccoglie GoVietStay, perché, chi li tratta, per quanto li conserviamo e come chiedere di vederli o cancellarli.",
  summary:
    "Usiamo i tuoi dati solo per organizzare e realizzare il tuo viaggio e per migliorare il sito. Non vendiamo i tuoi dati e puoi chiederci in qualsiasi momento di vederli o cancellarli.",
  sections: [
    {
      id: "collect",
      heading: "Cosa raccogliamo",
      blocks: [
        ul(
          "I dati che ci dai in un modulo o messaggio: nome, contatti (telefono, WhatsApp, email o account di messaggistica), date di viaggio, numero di ospiti, hotel e il tuo messaggio.",
          "Dati di prenotazione e pagamento: codice di prenotazione, servizi, importi, stato del pagamento e riferimenti del pagamento. Non riceviamo né conserviamo i dati completi della carta: i pagamenti con carta e PayPal sono gestiti dal fornitore di pagamento.",
          "Uso del sito: pagine visitate, sito di provenienza e tag di campagna, dispositivo, browser, sistema operativo, città approssimativa e un identificativo casuale di visitatore e sessione. Se arrivi dal link di un partner, registriamo il codice partner per riconoscergli la segnalazione.",
        ),
      ],
    },
    {
      id: "why",
      heading: "Perché li usiamo",
      blocks: [
        ul(
          "Per rispondere alle tue domande e preparare preventivi e itinerari.",
          "Per realizzare e assistere la tua prenotazione, anche condividendo i dati necessari con l'autista, la guida, l'hotel o il fornitore del servizio.",
          "Per verificare i pagamenti e tenere la contabilità.",
          "Per capire come viene usato il sito e migliorarlo.",
        ),
      ],
    },
    {
      id: "processors",
      heading: "Servizi che trattano i dati per nostro conto",
      blocks: [
        ul(
          "Hosting del sito: Vercel.",
          "Database di richieste e prenotazioni: Supabase.",
          "Analisi: Google Tag Manager / Google Analytics e Yandex Metrica (incluse mappe dei clic e registrazione delle sessioni).",
          "App di messaggistica che scegli per contattarci: WhatsApp, Telegram, LINE, KakaoTalk e altre.",
          "Fornitori di pagamento: banche, Wise, Revolut e PayPal, secondo le loro informative sulla privacy.",
        ),
        p("Non vendiamo i tuoi dati personali."),
      ],
    },
    {
      id: "rights",
      heading: "I tuoi diritti",
      blocks: [
        p("Puoi chiederci di vedere, correggere o cancellare i tuoi dati personali scrivendo a govietstay@gmail.com o su WhatsApp. Potremmo dover conservare i dati di prenotazione e pagamento per il tempo richiesto dalle norme contabili."),
        p("Puoi bloccare o cancellare i cookie nelle impostazioni del browser. Il sito funziona anche senza cookie di analisi."),
      ],
    },
    {
      id: "community",
      heading: "Gruppi e community",
      blocks: [
        p("I messaggi che pubblichi nei nostri gruppi aperti (per esempio la community LINE o il gruppo KakaoTalk) sono visibili agli altri membri. Non pubblicare mai in un gruppo dati della carta, password o codici monouso."),
      ],
    },
  ],
  faq: [
    { q: "GoVietStay vende i miei dati?", a: "No." },
    { q: "Come chiedo la cancellazione dei miei dati?", a: "Scrivi a govietstay@gmail.com o su WhatsApp. Li cancelliamo, tranne i dati che dobbiamo conservare per la contabilità." },
  ],
};
