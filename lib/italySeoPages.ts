export type ItalySeoPage = {
  slug:string;
  type:"product"|"private"|"transfer"|"guide";
  destination:string;
  priceKey:string|null;
  title:string;
  h1:string;
  desc:string;
  wiifm:string;
  bullets:string[];
  faqs:[string,string][];
  officialUrl?:string|null;
  updated:string;
  whatsappText?:string;
  sections?:{heading:string;paragraphs:string[];bullets?:string[]}[];
  links?:{href:string;label:string;description:string}[];
};

export const italySeoPages:ItalySeoPage[] = [
  {
    "slug": "vietnam-senza-visto-45-giorni",
    "type": "guide",
    "destination": "Italia → Vietnam",
    "priceKey": null,
    "title": "Vietnam senza visto per italiani 2026–2027 | 45 giorni | GoVietStay",
    "h1": "Vietnam senza visto per italiani: fino a 45 giorni per viaggiare con più libertà",
    "desc": "Per il passaporto italiano ordinario, la politica attuale prevede l'esenzione dal visto fino a 45 giorni. È un vantaggio enorme per chi vuole costruire il viaggio con calma, senza un pacchetto organizzato.",
    "wiifm": "Meno burocrazia prima della partenza, più libertà per decidere cosa fare una volta arrivati.",
    "bullets": [
      "Controlla sempre la regola ufficiale prima del volo.",
      "Per soggiorni più lunghi serve verificare la soluzione di visto appropriata.",
      "La regola del visto non sostituisce gli altri requisiti di ingresso."
    ],
    "faqs": [
      [
        "Gli italiani hanno bisogno del visto per 2 settimane in Vietnam?",
        "Con la politica attuale, un passaporto italiano ordinario può entrare senza visto fino a 45 giorni, rispettando le condizioni d'ingresso."
      ],
      [
        "La regola vale anche per Da Nang e Hoi An?",
        "Sì, l'esenzione riguarda l'ingresso in Vietnam secondo la politica in vigore."
      ],
      [
        "Posso restare più di 45 giorni senza visto?",
        "No. Per un soggiorno più lungo occorre verificare la soluzione di visto corretta prima del viaggio."
      ],
      [
        "Dove controllo la regola?",
        "Sul sito ufficiale del Ministero degli Affari Esteri vietnamita o dell'ambasciata vietnamita."
      ]
    ],
    "officialUrl": "https://vnembassy-roma.mofa.gov.vn/vi/web/guest/tin-chi-tiet/chi-tiet/viet-nam-39-s-visa-exemption-list-57163-172.html",
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Prima di acquistare voli non rimborsabili",
        "paragraphs": [
          "Controlla la regola vigente per la tua nazionalità, il tipo di passaporto e le date effettive di ingresso e uscita. Non basarti sul solo fatto che il volo parta dall'Italia.",
          "Se il viaggio include Cambogia o Thailandia e un successivo rientro in Vietnam, verifica separatamente le condizioni del nuovo ingresso."
        ]
      },
      {
        "heading": "Documenti da preparare",
        "paragraphs": [
          "Tieni a disposizione passaporto, itinerario, indirizzo del primo alloggio e informazioni sul volo di uscita. Controlla i requisiti sul sito istituzionale indicato in questa pagina.",
          "Per un caso particolare rivolgiti alle autorità competenti: il supporto locale non sostituisce una decisione dell'immigrazione."
        ]
      }
    ]
  },
  {
    "slug": "viaggio-vietnam-fai-da-te",
    "type": "guide",
    "destination": "Vietnam",
    "priceKey": null,
    "title": "Vietnam fai da te 2026–2027 | Da Nang, Hoi An, Hue e Phu Quoc",
    "h1": "Vietnam fai da te: prenota da solo ciò che è semplice, usa un team locale quando serve davvero",
    "desc": "Volo e hotel puoi comprarli dove preferisci. GoVietStay entra in gioco dopo l'arrivo: transfer, auto privata, escursioni, guida nella lingua richiesta e cambi dell'ultimo minuto.",
    "wiifm": "Paghi solo il supporto locale che ti serve, senza comprare un pacchetto completo che non vuoi.",
    "bullets": [
      "Costruisci il viaggio intorno ai tuoi ritmi, non intorno a un pullman.",
      "Usa tour standard solo quando conviene davvero.",
      "Per famiglia, coppia o piccoli gruppi, il privato può valere molto più della differenza di prezzo."
    ],
    "faqs": [
      [
        "GoVietStay vende anche voli dall'Italia?",
        "Il focus è sul servizio locale in Vietnam, non sul pacchetto volo+hotel dall'Italia."
      ],
      [
        "Posso prenotare solo un transfer?",
        "Sì."
      ],
      [
        "Posso chiedere una guida in italiano?",
        "Sì, la lingua richiesta viene verificata in base a data e disponibilità."
      ],
      [
        "Devo pagare subito?",
        "No: prima vengono confermati prezzo, inclusioni e disponibilità."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Come costruire il viaggio senza un pacchetto rigido",
        "paragraphs": [
          "Scegli prima le basi e i trasferimenti tra regioni, poi l'hotel e infine le attività. Da Nang è una base pratica per alternare Hoi An, mare e visite culturali; Phu Quoc richiede una scelta della zona coerente con il tempo in resort.",
          "Non prenotare ogni giornata in anticipo: lascia uno spazio per recuperare dal volo o cambiare piano."
        ]
      },
      {
        "heading": "Cosa organizzare con un team locale",
        "paragraphs": [
          "Un transfer è utile quando arrivi con molti bagagli; un'auto privata può unire più soste; una guida è utile quando vuoi approfondire la cultura. Puoi richiedere ciascuna componente separatamente.",
          "Confronta preventivi con lo stesso itinerario, durata, lingua, biglietti e condizioni di cancellazione."
        ]
      }
    ]
  },
  {
    "slug": "da-nang-fai-da-te",
    "type": "guide",
    "destination": "Da Nang",
    "priceKey": null,
    "title": "Da Nang fai da te: cosa vedere, dove dormire e tour da Da Nang",
    "h1": "Da Nang fai da te: mare, città e gite a Hoi An e Hue",
    "desc": "Come visitare Da Nang fai da te: cosa vedere tra My Khe e Marble Mountains, dove alloggiare, tour a Hoi An, Ba Na Hills e Hue, transfer aeroportuali e guida italiana su richiesta.",
    "wiifm": "Una base a Da Nang ti permette di decidere giorno per giorno se restare al mare o muoverti in un'altra città, senza acquistare un pacchetto completo.",
    "bullets": [
      "My Khe o zona centro: scegli l'hotel secondo la tua routine.",
      "Hoi An al pomeriggio e alla sera senza cambiare necessariamente alloggio.",
      "Hue e Ba Na Hills richiedono giornate separate e piani meteo realistici."
    ],
    "faqs": [
      [
        "Cosa vedere a Da Nang fai da te?",
        "Puoi visitare My Khe, zone della città e Marble Mountains in autonomia. Hoi An, Ba Na Hills e Hue sono gite possibili da organizzare su giornate separate."
      ],
      [
        "Quanti giorni servono a Da Nang?",
        "Tre giorni consentono una prima visita; quattro o cinque permettono Hoi An, Ba Na Hills e anche del tempo libero. Hue richiede una giornata intera."
      ],
      [
        "Dove conviene dormire a Da Nang?",
        "My Khe è pratica se vuoi stare vicino al mare; il centro può facilitare altre attività urbane. Scegli in base alle distanze dal tuo hotel."
      ],
      [
        "Si può andare a Hoi An da Da Nang senza tour?",
        "Sì. Puoi organizzare il trasferimento e visitare la città antica autonomamente, verificando il rientro serale."
      ],
      [
        "Quando conviene un'auto privata a Da Nang?",
        "Se viaggi in famiglia, hai varie soste o vuoi una giornata lunga a Hue, l'auto privata aiuta a concordare tempi e percorso."
      ],
      [
        "Il periodo delle piogge rende impossibili le escursioni?",
        "Non automaticamente, ma può cambiare la visibilità a Ba Na Hills e l'operatività in mare. Controlla le condizioni vicine alla data."
      ]
    ],
    "updated": "2026-09-28",
    "sections": [
      {
        "heading": "Cosa vedere a Da Nang fai da te in 3–5 giorni",
        "paragraphs": [
          "Da Nang combina spiaggia, quartieri cittadini, Marble Mountains e facile accesso a Hoi An. Per il primo giorno scegli attività vicine all'hotel e non mettere un'escursione lunga subito dopo il volo. Con quattro o cinque giorni puoi dedicare giornate separate a Ba Na Hills e Hue.",
          "Non tutte le attrazioni richiedono una guida: per la città puoi muoverti in autonomia; per la storia e le trasferte lunghe verifica se preferisci un tour organizzato o un'auto privata."
        ]
      },
      {
        "heading": "Dove dormire a Da Nang: My Khe o centro",
        "paragraphs": [
          "My Khe è pratica per passeggiate e tempo al mare; il centro facilita alcuni spostamenti urbani. Per scegliere l'hotel verifica la distanza reale dalla spiaggia, dal centro e dall'aeroporto, oltre alla disponibilità di servizi adatti alla tua famiglia.",
          "Se programmi più sere a Hoi An valuta il transfer di ritorno prima di partire."
        ]
      },
      {
        "heading": "Da Nang–Hoi An: cosa fare senza correre",
        "paragraphs": [
          "Nel pomeriggio puoi visitare la foresta di cocco di Cam Thanh se ti interessa il basket boat, poi passeggiare nel centro storico di Hoi An al tramonto. Gli ingressi, le attività opzionali e la cena dipendono dal programma acquistato.",
          "Un'auto privata consente di concordare tappe e rientro. Per un transfer semplice puoi richiedere soltanto il veicolo."
        ]
      },
      {
        "heading": "Ba Na Hills e Hue da Da Nang: serve prenotare un tour?",
        "paragraphs": [
          "Ba Na Hills è un'attività montana di una giornata: controlla il meteo e le inclusioni di funivia e buffet. Hue è una giornata culturale più lunga; valuta il passo Hai Van quando condizioni e orari lo consentono.",
          "Una guida italiana è disponibile soltanto su verifica preventiva; non è inclusa automaticamente nelle tariffe standard esposte sul sito."
        ]
      },
      {
        "heading": "Trasporto dall'aeroporto e piano per la stagione delle piogge",
        "paragraphs": [
          "Per il transfer dall'aeroporto DAD invia numero del volo, orario di arrivo, hotel e bagagli. Per famiglie con bambini specifica in anticipo i seggiolini.",
          "Da Nang ha periodi di piogge intense in autunno. Verifica il meteo a breve termine e conserva almeno un giorno flessibile per spostare attività di montagna o in mare."
        ]
      }
    ],
    "links": [
      {
        "href": "/it/vietnam-centrale-fai-da-te",
        "label": "Vietnam centrale fai da te",
        "description": "Scegli le tappe principali."
      },
      {
        "href": "/it/transfer-aeroporto-da-nang",
        "label": "Transfer dall'aeroporto",
        "description": "Come organizzare l'arrivo a DAD."
      },
      {
        "href": "/it/itinerario-da-nang-4-giorni",
        "label": "Da Nang in 4 giorni",
        "description": "Una proposta di programma."
      },
      {
        "href": "/it/tour-privato-da-nang",
        "label": "Tour privato Da Nang",
        "description": "Soste, auto e guida su richiesta."
      }
    ]
  },
  {
    "slug": "quanti-giorni-a-da-nang",
    "type": "guide",
    "destination": "Da Nang",
    "priceKey": null,
    "title": "Quanti giorni a Da Nang? 3, 4 o 5 giorni | GoVietStay",
    "h1": "Quanti giorni a Da Nang? Il numero giusto dipende da quanto vuoi correre",
    "desc": "Tre giorni bastano per vedere gli highlights. Quattro o cinque giorni permettono di aggiungere Hoi An, Bà Nà Hills e tempo libero senza trasformare la vacanza in una lista.",
    "wiifm": "Scegli una durata che lasci spazio anche alle cose che scoprirai sul posto.",
    "bullets": [
      "3 giorni: essenziale e veloce.",
      "4 giorni: equilibrio molto buono.",
      "5 giorni: più facile aggiungere mare, Hue o una giornata flessibile."
    ],
    "faqs": [
      [
        "3 giorni sono troppo pochi?",
        "Non necessariamente, ma devi scegliere bene le priorità."
      ],
      [
        "Con 4 giorni posso vedere Hoi An e Bà Nà Hills?",
        "Sì, dedicando una giornata a ciascuna esperienza."
      ],
      [
        "Con 5 giorni vale la pena Hue?",
        "Sì, soprattutto se ti interessa la storia."
      ],
      [
        "Meglio avere un giorno vuoto?",
        "Spesso sì: meteo e stanchezza cambiano i programmi."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Tre, quattro o cinque giorni: scegli in base alle notti",
        "paragraphs": [
          "Con tre giorni effettivi scegli una giornata a Bà Nà Hills, un pomeriggio a Hoi An e tempo per Da Nang. Con quattro puoi inserire Marble Mountains o una giornata più lenta.",
          "Con cinque, valuta Hue come giornata intera oppure una giornata di mare. Non contare come giorno completo un arrivo serale o una partenza al mattino."
        ]
      },
      {
        "heading": "Come evitare di perdere tempo nei trasferimenti",
        "paragraphs": [
          "Raggruppa le visite secondo la direzione: Hoi An e Marble Mountains possono essere compatibili, mentre Hue è una giornata separata verso nord.",
          "Prima di confermare un tour considera zona dell'hotel, orario di rientro e condizioni meteo."
        ]
      }
    ]
  },
  {
    "slug": "itinerario-da-nang-4-giorni",
    "type": "guide",
    "destination": "Da Nang · Hoi An",
    "priceKey": null,
    "title": "Itinerario Da Nang 4 giorni 2026–2027 | Hoi An + Bà Nà Hills",
    "h1": "Da Nang in 4 giorni: vedere molto senza sacrificare il ritmo",
    "desc": "Arrivo leggero, una giornata Bà Nà Hills, un pomeriggio-sera a Hoi An e una giornata flessibile per mare, città o tour privato.",
    "wiifm": "Un itinerario che protegge il tempo della vacanza invece di riempirlo a forza.",
    "bullets": [
      "Non mettere Bà Nà Hills il giorno dell'arrivo.",
      "Hoi An rende meglio nel pomeriggio e la sera.",
      "Tieni l'ultimo giorno flessibile in base al volo."
    ],
    "faqs": [
      [
        "Posso aggiungere Hue?",
        "Sì, ma il viaggio diventa più intenso."
      ],
      [
        "Bà Nà Hills e Hoi An nello stesso giorno?",
        "Possibile, ma poco consigliato se cerchi una vacanza rilassata."
      ],
      [
        "Posso trasformare un giorno in tour privato?",
        "Sì."
      ],
      [
        "L'itinerario è adatto ai bambini?",
        "Sì, con ritmi e orari adattati."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Esempio di programma giorno per giorno",
        "paragraphs": [
          "Giorno 1: arrivo, hotel e passeggiata vicino all'alloggio. Giorno 2: Bà Nà Hills, verificando orari e visibilità. Giorno 3: Hoi An nel pomeriggio con una possibile sosta a Marble Mountains.",
          "Giorno 4: spiaggia, mercato o visita breve, secondo l'orario del volo. Se Hue è irrinunciabile, sostituisci una giornata invece di comprimere due escursioni."
        ]
      },
      {
        "heading": "Come trasformarlo in un preventivo",
        "paragraphs": [
          "Indica orari di volo, hotel, numero di adulti ed età dei bambini, oltre agli interessi del gruppo. Separa i servizi necessari dalle attività facoltative.",
          "Conferma sempre se il prezzo include biglietti, pasti, auto, guida e tempi di attesa."
        ]
      }
    ]
  },
  {
    "slug": "ba-na-hills-ponte-dorato",
    "type": "product",
    "destination": "Da Nang",
    "priceKey": "bana",
    "title": "Bà Nà Hills e Ponte Dorato 2026–2027 | Tour standard o privato",
    "h1": "Bà Nà Hills e Ponte Dorato: standard se vuoi risparmiare, privato se vuoi controllare il tempo",
    "desc": "Il prezzo standard resta uguale al tour English di GoVietStay. Il vero upgrade è il privato: orario più flessibile, meno attese e una giornata costruita sul tuo gruppo.",
    "wiifm": "Non paghi di più perché sei italiano; paghi di più solo se scegli più libertà.",
    "bullets": [
      "Prezzo standard: identico al prodotto English/pubblico.",
      "Tour privato quotato per gruppo e configurazione.",
      "Guida nella lingua richiesta disponibile su conferma, in base alla data."
    ],
    "faqs": [
      [
        "Il prezzo italiano è più alto del tour English?",
        "No. Il prezzo standard pubblicato è lo stesso."
      ],
      [
        "La guida italiana è inclusa?",
        "Solo se confermata; la lingua della guida viene verificata in base alla disponibilità."
      ],
      [
        "Posso partire più tardi?",
        "Con un setup privato c'è più flessibilità, sempre rispettando gli orari del parco."
      ],
      [
        "Il buffet è incluso?",
        "Solo se scritto nella conferma finale."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Come organizzare la giornata al Golden Bridge",
        "paragraphs": [
          "Dedica una giornata al complesso se vuoi visitare il ponte, il villaggio e le altre attrazioni senza correre. Controlla le condizioni in quota: il cielo può essere diverso rispetto alla costa.",
          "Un trasferimento privato consente di concordare l'orario di partenza e rientro, ma non elimina le code degli impianti."
        ]
      },
      {
        "heading": "Standard o privato: cosa confrontare",
        "paragraphs": [
          "Verifica se il pacchetto include ingresso, funivia, buffet, transfer e guida. Comunica età e altezza dei bambini per verificare la tariffa applicabile.",
          "La guida in italiano non è automatica: chiedi una conferma separata e scritta."
        ]
      }
    ]
  },
  {
    "slug": "hoi-an-in-un-giorno",
    "type": "guide",
    "destination": "Hoi An",
    "priceKey": null,
    "title": "Hoi An in un giorno 2026–2027 | Da Nang → Hoi An senza fretta",
    "h1": "Hoi An in un giorno: non arrivare troppo presto, resta abbastanza per vedere le lanterne",
    "desc": "Una giornata ben fatta parte dopo pranzo, può includere la foresta di cocco e arriva nella città antica quando la luce diventa più bella.",
    "wiifm": "Meno caldo, più atmosfera, più tempo utile proprio quando Hoi An dà il meglio.",
    "bullets": [
      "Pomeriggio: foresta di cocco se ti interessa.",
      "Tardo pomeriggio: centro storico.",
      "Sera: lanterne, cena e passeggiata senza fretta."
    ],
    "faqs": [
      [
        "Vale la pena dormire a Hoi An?",
        "Sì se vuoi più tempo serale; per un viaggio breve anche un'escursione da Da Nang funziona bene."
      ],
      [
        "Serve una guida?",
        "Dipende da quanto ti interessa la storia; può essere utile ma non obbligatoria."
      ],
      [
        "Si può fare in auto privata?",
        "Sì."
      ],
      [
        "La barca con le lanterne è obbligatoria?",
        "No."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Un itinerario dal pomeriggio alla sera",
        "paragraphs": [
          "Se parti da Da Nang, puoi scegliere una visita breve a Marble Mountains oppure la foresta di cocco, poi raggiungere il centro storico di Hoi An. Non è necessario fare entrambe le soste.",
          "Lascia tempo per attraversare le vie pedonali, scegliere la cena e vedere le lanterne dopo il tramonto."
        ]
      },
      {
        "heading": "Come scegliere le attività",
        "paragraphs": [
          "Una guida ha valore per chi vuole capire le case storiche e le tradizioni; una passeggiata autonoma è spesso sufficiente per chi vuole soprattutto atmosfera e fotografie.",
          "Concorda in anticipo punto di incontro, rientro e biglietti eventualmente esclusi."
        ]
      }
    ]
  },
  {
    "slug": "tour-privato-hoi-an",
    "type": "private",
    "destination": "Hoi An",
    "priceKey": null,
    "title": "Tour privato Hoi An 2026–2027 | Coppie e famiglie | GoVietStay",
    "h1": "Hoi An privata: il vero lusso è non guardare l'orologio del gruppo",
    "desc": "Auto privata, guida nella lingua richiesta se disponibile, soste scelte dal tuo gruppo e libertà di mangiare dove preferisci.",
    "wiifm": "Resti di più dove ti piace e salti ciò che non ti interessa.",
    "bullets": [
      "Nessun estraneo nel componente privato confermato.",
      "Orari e soste più flessibili.",
      "La guida può essere richiesta in italiano o altra lingua, soggetta a disponibilità."
    ],
    "faqs": [
      [
        "Il tour è solo per noi?",
        "Sì, per le componenti confermate come private."
      ],
      [
        "Posso saltare la foresta di cocco?",
        "Sì."
      ],
      [
        "Posso scegliere il ristorante?",
        "Sì, nel limite dell'itinerario e del tempo concordato."
      ],
      [
        "Quanto costa?",
        "Il privato viene quotato in base a numero di persone, auto, guida e durata."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Costruisci un percorso intorno al tuo gruppo",
        "paragraphs": [
          "Scegli tra centro storico, foresta di cocco, laboratori artigianali e tempo libero. Se viaggi con bambini o senior, limita le soste e lascia spazio per pasti e pause.",
          "Il centro storico richiede tratti a piedi; chiedi un punto di discesa comodo e concorda il ritrovo con l'autista."
        ]
      },
      {
        "heading": "Cosa deve contenere la conferma privata",
        "paragraphs": [
          "Chiedi veicolo, durata, guida e lingua confermata, ingressi, eventuale barca e pasti. Auto privata non significa automaticamente che tutte le attività siano esclusive.",
          "Indica se preferisci un programma culturale, fotografico o gastronomico, così il preventivo rispecchia le tue priorità."
        ]
      }
    ]
  },
  {
    "slug": "foresta-di-cocco-hoi-an",
    "type": "product",
    "destination": "Hoi An",
    "priceKey": "hoian",
    "title": "Foresta di cocco Hoi An: basket boat e tour da Da Nang",
    "h1": "Foresta di cocco Hoi An: basket boat e lanterne in un giorno",
    "desc": "Foresta di cocco Hoi An a Cam Thanh: come arrivare da Da Nang, giro in basket boat tranquillo o con spettacolo, tour standard e privato e serata nella città antica.",
    "wiifm": "Abbina una navigazione tra le palme a una serata a Hoi An, sapendo in anticipo che cosa è incluso e che lo spettacolo della barca che gira è facoltativo.",
    "bullets": [
      "Cam Thanh si trova nell'area di Hoi An: verifica transfer e imbarco.",
      "Puoi richiedere un giro senza rotazioni acrobatiche.",
      "Confronta inclusioni della barca, cena, ingressi, guida e rientro."
    ],
    "faqs": [
      [
        "Dove si trova la foresta di cocco di Hoi An?",
        "A Cam Thanh, vicino a Hoi An. Da Da Nang puoi arrivare con auto privata o con un tour che includa il transfer."
      ],
      [
        "Quanto costa il giro in basket boat?",
        "Dipende dalla durata, dall'imbarco e se compri solo la barca o un tour con altri servizi. Il costo totale e le inclusioni vengono confermati prima del pagamento."
      ],
      [
        "È obbligatorio fare il giro acrobatico con la barca?",
        "No, puoi richiedere una navigazione tranquilla prima di partire. Gli spettacoli sono opzionali."
      ],
      [
        "Posso visitare foresta di cocco e Hoi An in un giorno?",
        "Sì, la foresta nel pomeriggio e il centro storico al tramonto sono una combinazione possibile, con transfer da concordare."
      ],
      [
        "Il tour include cena e biglietti?",
        "Dipende dal programma. Verifica esattamente basket boat, transfer, ingressi, cena e lingua della guida."
      ],
      [
        "Posso richiedere una guida italiana?",
        "Sì, soggetta a disponibilità e conferma, con costo distinto dal tour standard."
      ]
    ],
    "updated": "2026-09-28",
    "sections": [
      {
        "heading": "Dove si trova la foresta di cocco di Hoi An?",
        "paragraphs": [
          "La foresta di cocco di Bay Mau è a Cam Thanh, vicino alla città antica di Hoi An. Da Da Nang puoi arrivare in auto privata o con un tour con transfer. Conferma il punto d'imbarco e l'orario di ritorno prima di partire."
        ]
      },
      {
        "heading": "Basket boat: si può evitare la barca che gira?",
        "paragraphs": [
          "Sì, chiedi una navigazione tranquilla prima dell'imbarco. Le rotazioni acrobatiche sono opzionali e dipendono dall'operatore. Con bambini verifica le taglie dei giubbotti salvagente; in caso di maltempo la navigazione può cambiare."
        ]
      },
      {
        "heading": "Foresta di cocco e centro storico di Hoi An nello stesso giorno",
        "paragraphs": [
          "Puoi visitare Cam Thanh nel pomeriggio e proseguire per il centro storico di Hoi An verso il tramonto, con tempo per le lanterne e la cena. Il prezzo del pacchetto non include automaticamente cena, ogni ingresso o guida italiana: verifica la conferma scritta."
        ]
      }
    ],
    "links": [
      {
        "href": "/it/hoi-an-in-un-giorno",
        "label": "Hoi An in un giorno",
        "description": "Organizza il pomeriggio e le lanterne."
      },
      {
        "href": "/it/tour-privato-hoi-an",
        "label": "Tour privato Hoi An",
        "description": "Un itinerario flessibile."
      }
    ]
  },
  {
    "slug": "isole-cham-snorkeling",
    "type": "product",
    "destination": "Da Nang · Hoi An",
    "priceKey": "cham",
    "title": "Isole Cham e snorkeling 2026–2027 | Da Nang/Hoi An | GoVietStay",
    "h1": "Isole Cham: una giornata di mare vera, ma il mare decide se si parte",
    "desc": "Motoscafo, snorkeling e pranzo: il prezzo standard resta quello del tour English. Per gruppi o famiglie si può verificare una soluzione privata.",
    "wiifm": "Sai prima quando il mare non è adatto, invece di scoprire problemi all'ultimo minuto.",
    "bullets": [
      "Operatività legata alle condizioni reali del mare.",
      "Età dei bambini da comunicare prima della prenotazione.",
      "Opzioni private su richiesta."
    ],
    "faqs": [
      [
        "Se piove il tour viene cancellato?",
        "Non automaticamente: contano soprattutto mare e decisioni operative/sicurezza."
      ],
      [
        "Adatto a bambini piccoli?",
        "Va valutato in base a età, salute e condizioni del mare."
      ],
      [
        "Il prezzo standard è uguale all'English tour?",
        "Sì."
      ],
      [
        "Posso partire da Hoi An?",
        "Il pickup dipende dalla posizione dell'hotel."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Quando ha senso scegliere Cham Island",
        "paragraphs": [
          "È una giornata di mare: scegli questa escursione se ti interessa soprattutto la barca e lo snorkeling, non come semplice sostituto di una visita in città.",
          "Verifica la partenza con l'operatore e non considerare il bel tempo sulla costa una garanzia delle condizioni in mare."
        ]
      },
      {
        "heading": "Prima di salire a bordo",
        "paragraphs": [
          "Comunica età dei bambini e ogni esigenza rilevante per la sicurezza; verifica giubbotti, modalità di snorkeling, transfer e pranzo inclusi.",
          "Chiedi in anticipo le condizioni di riprogrammazione o cancellazione e prepara un'alternativa a Hoi An se l'uscita non è operativa."
        ]
      }
    ]
  },
  {
    "slug": "hue-da-da-nang",
    "type": "product",
    "destination": "Hue",
    "priceKey": "hue",
    "title": "Hue da Da Nang 2026–2027 | Tour standard o privato | GoVietStay",
    "h1": "Hue da Da Nang: se la storia ti interessa davvero, vale una giornata intera",
    "desc": "Il prezzo standard è uguale al tour English. Il privato ha più senso per coppie, famiglie e viaggiatori che vogliono meno fermate inutili.",
    "wiifm": "Più tempo nei luoghi che ti interessano, meno energie spese per seguire il ritmo di altri.",
    "bullets": [
      "È una giornata più lunga di Hoi An.",
      "Famiglie e senior beneficiano molto dell'auto privata.",
      "Guida nella lingua richiesta soggetta a disponibilità."
    ],
    "faqs": [
      [
        "È una giornata molto lunga?",
        "Sì, è una vera escursione full-day."
      ],
      [
        "Posso prenotare solo auto privata?",
        "Sì."
      ],
      [
        "Il prezzo standard è lo stesso dell'English tour?",
        "Sì."
      ],
      [
        "Posso chiedere guida italiana?",
        "Sì, soggetta a disponibilità e conferma."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Una giornata culturale verso nord",
        "paragraphs": [
          "Scegli Cittadella e uno o più luoghi legati alla storia imperiale secondo il tuo interesse. Evita di aggiungere troppe tappe se parti e rientri a Da Nang nello stesso giorno.",
          "Concorda le pause e il percorso: una sosta panoramica è utile solo se resta tempo sufficiente per le visite."
        ]
      },
      {
        "heading": "Auto privata o visita guidata",
        "paragraphs": [
          "L'auto privata offre flessibilità negli spostamenti; una guida può spiegare architettura, storia e contesto. Sono servizi distinti.",
          "Prima di prenotare verifica ingressi, pranzo, durata, lingua e punto di rientro."
        ]
      }
    ]
  },
  {
    "slug": "my-son-da-hoi-an",
    "type": "guide",
    "destination": "Hoi An · My Son",
    "priceKey": null,
    "title": "My Son da Hoi An 2026–2027 | Tempio Cham e tour privato | GoVietStay",
    "h1": "My Son: se vuoi capire un po' di Vietnam, non solo fotografarlo",
    "desc": "Un sito Cham UNESCO che funziona bene come mezza giornata o come parte di un itinerario privato da Hoi An.",
    "wiifm": "Una visita culturale con abbastanza contesto per ricordare qualcosa oltre alle foto.",
    "bullets": [
      "Meglio con guida se vuoi comprendere la storia.",
      "Mattina più fresca nelle giornate calde.",
      "Facile da integrare in un tour privato."
    ],
    "faqs": [
      [
        "Serve una guida?",
        "Non è obbligatoria, ma rende molto più interessante il sito."
      ],
      [
        "Posso combinare My Son e Hoi An?",
        "Sì, soprattutto con un itinerario privato ben organizzato."
      ],
      [
        "È adatto ai bambini?",
        "Dipende da età, caldo e interesse."
      ],
      [
        "Posso chiedere guida in italiano?",
        "Sì, da verificare per la data."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Come visitare il santuario Cham",
        "paragraphs": [
          "Una partenza al mattino può aiutare a evitare parte del caldo; porta acqua e scarpe adatte a camminare. Il percorso dipende dal tempo a disposizione e dal ritmo del gruppo.",
          "Una guida è particolarmente utile se vuoi distinguere le diverse strutture e comprendere il contesto storico."
        ]
      },
      {
        "heading": "Come abbinarlo a Hoi An",
        "paragraphs": [
          "Per una giornata equilibrata visita My Son prima e lascia il centro storico di Hoi An per più tardi, con una pausa pranzo.",
          "Verifica se ingresso, guida, trasferimento e attese sono inclusi nel preventivo."
        ]
      }
    ]
  },
  {
    "slug": "transfer-aeroporto-da-nang",
    "type": "transfer",
    "destination": "Da Nang",
    "priceKey": null,
    "title": "Transfer aeroporto Da Nang 2026–2027 | Auto privata | GoVietStay",
    "h1": "Aeroporto di Da Nang → hotel: la parte più semplice del viaggio deve restare semplice",
    "desc": "Invia numero del volo, hotel, persone e bagagli. GoVietStay sceglie il veicolo adatto e conferma il prezzo prima dell'arrivo.",
    "wiifm": "Niente contrattazioni appena atterrato e niente auto troppo piccola per le valigie.",
    "bullets": [
      "Veicolo privato per la prenotazione confermata.",
      "Prezzo per tratta/veicolo in base alla destinazione.",
      "Supporto WhatsApp se volo o incontro cambiano."
    ],
    "faqs": [
      [
        "Posso andare direttamente a Hoi An?",
        "Sì."
      ],
      [
        "L'autista parla italiano?",
        "Non è garantito; il supporto e l'eventuale guida si gestiscono separatamente."
      ],
      [
        "Cosa succede se il volo è in ritardo?",
        "Comunica il numero del volo e resta raggiungibile."
      ],
      [
        "Quando pago?",
        "Le condizioni vengono confermate nella prenotazione."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Quali informazioni inviare per il pickup",
        "paragraphs": [
          "Indica data locale, numero del volo, aeroporto di arrivo, hotel esatto, adulti, bambini e quantità e dimensioni dei bagagli. Un numero di passeggeri da solo non basta per scegliere il veicolo.",
          "Per un arrivo internazionale considera il tempo necessario per i controlli e il ritiro bagagli."
        ]
      },
      {
        "heading": "Prima della conferma del trasferimento",
        "paragraphs": [
          "Chiedi prezzo per veicolo, luogo di incontro, condizioni in caso di ritardo, eventuali supplementi e contatto operativo. Comunica in anticipo l'eventuale necessità di un seggiolino.",
          "Se il volo cambia, avvisa il team e attendi la conferma del nuovo pickup."
        ]
      }
    ]
  },
  {
    "slug": "auto-privata-da-nang-hoi-an",
    "type": "private",
    "destination": "Da Nang · Hoi An",
    "priceKey": null,
    "title": "Auto privata Da Nang Hoi An 2026–2027 | GoVietStay",
    "h1": "Auto privata Da Nang–Hoi An: compra tempo, non lusso",
    "desc": "Per coppie, famiglie e piccoli gruppi, un'auto privata significa partire quando vuoi, fermarti dove serve e non aspettare passeggeri sconosciuti.",
    "wiifm": "Più tempo utile nel posto che sei venuto a vedere.",
    "bullets": [
      "Quotazione per veicolo/tragitto.",
      "Fermate extra concordate prima.",
      "Guida nella lingua richiesta separata dall'autista, se necessaria."
    ],
    "faqs": [
      [
        "Il prezzo è per persona?",
        "Normalmente il trasferimento/auto privata viene quotato per veicolo e percorso."
      ],
      [
        "Posso fermarmi a Marble Mountains?",
        "Sì, se concordato nel percorso."
      ],
      [
        "L'autista fa anche da guida?",
        "Non automaticamente."
      ],
      [
        "Posso prenotare un van?",
        "Sì, in base a persone e bagagli."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Trasferimento diretto oppure auto con soste?",
        "paragraphs": [
          "Se devi soltanto cambiare hotel, chiedi un trasferimento diretto. Se vuoi visitare Marble Mountains o altri luoghi lungo il percorso, indica le fermate e il tempo previsto.",
          "In una giornata con più tappe, concorda durata complessiva, punto di rientro e spazio per i bagagli."
        ]
      },
      {
        "heading": "Come leggere il preventivo",
        "paragraphs": [
          "Verifica se si tratta di sola auto con autista oppure di auto più guida. Chiedi se pedaggi, parcheggi, attesa e ingressi sono inclusi.",
          "Per gruppi e famiglie, numero e dimensione dei bagagli determinano il tipo di veicolo insieme ai posti necessari."
        ]
      }
    ]
  },
  {
    "slug": "tour-privato-da-nang",
    "type": "private",
    "destination": "Da Nang · Hoi An · Hue",
    "priceKey": null,
    "title": "Tour privato Da Nang in italiano: Hoi An, Hue e Ba Na Hills",
    "h1": "Tour privato a Da Nang: itinerari su misura per famiglie e coppie",
    "desc": "Tour privato da Da Nang con auto e tappe concordate: Hoi An, Ba Na Hills, Hue e Marble Mountains. Guida in italiano su richiesta, costi per gruppo e servizi inclusi da confermare.",
    "wiifm": "Scegli un solo gruppo — il tuo — e decidi quanto tempo restare in ciascun luogo, senza pagare automaticamente una guida o biglietti che non ti servono.",
    "bullets": [
      "Privato significa veicolo e programma riservati al gruppo per le componenti confermate.",
      "Guida in italiano, biglietti e pasti vengono indicati separatamente.",
      "Il preventivo dipende da data, hotel, durata, auto, età dei bambini e tappe."
    ],
    "faqs": [
      [
        "Che cosa include un tour privato a Da Nang?",
        "Comprende le componenti riportate nella conferma, come auto e autista per il gruppo. Guida italiana, biglietti, pasti e orari extra non sono automaticamente inclusi."
      ],
      [
        "Quanto costa un tour privato da Da Nang?",
        "Dipende da numero di persone, hotel, durata, itinerario, veicolo, guida e biglietti. Richiedi un preventivo per il tuo gruppo e la tua data."
      ],
      [
        "Posso fare Hoi An e la foresta di cocco in privato?",
        "Sì, puoi organizzare Cam Thanh nel pomeriggio e il centro storico di Hoi An verso sera, concordando gli orari e le attività."
      ],
      [
        "Per andare a Hue si può percorrere il passo Hai Van?",
        "Puoi richiederlo in alternativa al tunnel quando meteo e sicurezza stradale lo permettono. La scelta va concordata perché influisce sui tempi."
      ],
      [
        "È disponibile una guida italiana per i tour privati?",
        "La guida italiana può essere richiesta ma è soggetta a disponibilità e preventivo. Un autista non è automaticamente una guida turistica."
      ],
      [
        "Posso prenotare soltanto auto privata e autista?",
        "Sì, se il percorso e la disponibilità lo consentono. La quotazione è distinta da guide, pasti e biglietti opzionali."
      ]
    ],
    "updated": "2026-09-28",
    "sections": [
      {
        "heading": "Che cosa include un tour privato da Da Nang?",
        "paragraphs": [
          "Un itinerario privato si costruisce partendo da hotel, data, numero di ospiti, interessi e tappe. Auto e autista sono dedicati al gruppo secondo le ore e la tratta confermate; non significa automaticamente guida italiana, ingressi, pranzo o disponibilità di ogni spettacolo.",
          "Il preventivo deve distinguere trasporto, guida, biglietti, pasti ed eventuali supplementi per orari extra o hotel fuori zona."
        ]
      },
      {
        "heading": "Hoi An privata: foresta di cocco e città delle lanterne",
        "paragraphs": [
          "Un pomeriggio può unire la foresta di cocco di Cam Thanh e il centro storico di Hoi An, lasciando più tempo per le lanterne e una cena scelta dal gruppo. Il basket boat è facoltativo; prima di partire concorda quanto vuoi dedicare a ciascuna attività e l'orario di rientro."
        ]
      },
      {
        "heading": "Hue privata da Da Nang: passo Hai Van o tunnel",
        "paragraphs": [
          "Hue richiede un'intera giornata. Per il viaggio panoramico puoi chiedere il passo Hai Van, Lang Co e laguna Lap An quando le condizioni stradali e il meteo lo consentono. Se vuoi visitare con calma Cittadella, tombe imperiali e pagoda Thien Mu, riduci le soste o valuta un pernottamento.",
          "La disponibilità di una guida italiana per Hue viene verificata separatamente dall'auto."
        ]
      },
      {
        "heading": "Ba Na Hills privata: orari e biglietti",
        "paragraphs": [
          "Un'auto privata offre flessibilità sull'orario di partenza, ma le attrazioni restano soggette agli orari del parco. Verifica che cosa è compreso tra funivia, buffet, guida e trasferimento; il meteo può ridurre la visibilità del Ponte Dorato."
        ]
      },
      {
        "heading": "Quanto costa un tour privato e come richiedere un preventivo",
        "paragraphs": [
          "Non c'è un prezzo unico per tutti i gruppi. Invia data, hotel, numero di adulti, bambini con età, destinazioni preferite, durata e lingua della guida. Se ti serve soltanto un'auto o un transfer, possiamo quotare quel servizio senza aggiungere automaticamente un tour completo.",
          "La proposta finale deve precisare cosa è incluso, cosa resta a pagamento e le condizioni di annullamento applicabili alla prenotazione."
        ]
      }
    ],
    "links": [
      {
        "href": "/it/tour-privato-hoi-an",
        "label": "Hoi An privata",
        "description": "Programma serale con soste a Cam Thanh."
      },
      {
        "href": "/it/hue-da-da-nang",
        "label": "Hue da Da Nang",
        "description": "Cittadella, tombe e percorso panoramico."
      },
      {
        "href": "/it/guida-in-italiano-vietnam-centrale",
        "label": "Guida italiana",
        "description": "Come richiedere una guida per le giornate culturali."
      },
      {
        "href": "/it/transfer-aeroporto-da-nang",
        "label": "Transfer aeroporto",
        "description": "Se ti serve soltanto il trasporto."
      }
    ]
  },
  {
    "slug": "vietnam-con-bambini",
    "type": "guide",
    "destination": "Vietnam centrale",
    "priceKey": null,
    "title": "Vietnam con bambini 2026–2027 | Da Nang, Hoi An e Phu Quoc",
    "h1": "Vietnam con bambini: meno tappe, più margine per sonno, caldo e cambi di programma",
    "desc": "Il viaggio di famiglia funziona meglio quando non provi a trasformare ogni giorno in un'escursione completa.",
    "wiifm": "Genitori meno stressati e bambini con ancora energia per godersi davvero il viaggio.",
    "bullets": [
      "Un'attività principale al giorno è spesso sufficiente.",
      "Il privato protegge sonnellini, pasti e orari.",
      "Mare e motoscafo vanno valutati in base all'età."
    ],
    "faqs": [
      [
        "Da Nang è adatta ai bambini?",
        "Sì, soprattutto alternando spiaggia, Hoi An e attività selezionate."
      ],
      [
        "Phu Quoc è più facile con bambini?",
        "Può esserlo per resort, Safari e VinWonders."
      ],
      [
        "Serve un tour privato?",
        "Non sempre, ma per famiglie spesso migliora molto il comfort."
      ],
      [
        "Potete fornire seggiolino?",
        "Va richiesto e confermato in anticipo."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Organizza le giornate secondo l'età",
        "paragraphs": [
          "Con bambini piccoli lascia tempo per sonnellini e pasti e scegli una sola attività importante. Con bambini più grandi puoi alternare cultura, spiaggia e parchi, senza programmare ogni ora.",
          "Scegli l'hotel vicino alle attività principali per limitare i trasferimenti ripetuti."
        ]
      },
      {
        "heading": "Dati utili per un programma family",
        "paragraphs": [
          "Comunica età e, per attività con limiti di accesso, altezza dei bambini. Verifica disponibilità dei seggiolini e condizioni dei tour in barca.",
          "Chiedi in anticipo quali biglietti hanno tariffe bambini, cosa succede con il maltempo e quali attività possono essere sostituite."
        ]
      }
    ]
  },
  {
    "slug": "vietnam-in-coppia",
    "type": "guide",
    "destination": "Da Nang · Hoi An · Phu Quoc",
    "priceKey": null,
    "title": "Vietnam in coppia 2026–2027 | Da Nang, Hoi An o Phu Quoc | GoVietStay",
    "h1": "Vietnam in coppia: non riempire ogni ora — scegli i momenti giusti",
    "desc": "Hoi An al tramonto, mattine lente al mare, una giornata importante a Bà Nà Hills e qualche spostamento privato quando fa davvero la differenza.",
    "wiifm": "Più tempo insieme, meno tempo a seguire il ritmo di un gruppo.",
    "bullets": [
      "Hoi An è il momento serale più forte del Vietnam centrale.",
      "Phu Quoc è ideale se il resort conta quanto le escursioni.",
      "Privato utile nei giorni romantici o fotografici, non necessariamente tutti i giorni."
    ],
    "faqs": [
      [
        "Da Nang o Phu Quoc per una coppia?",
        "Da Nang offre più varietà culturale; Phu Quoc è più resort/isola."
      ],
      [
        "Serve un tour privato ogni giorno?",
        "No."
      ],
      [
        "Hoi An vale una notte?",
        "Sì, ma anche una buona serata da Da Nang funziona molto bene."
      ],
      [
        "Potete organizzare una giornata su misura?",
        "Sì."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Alterna momenti speciali e tempo libero",
        "paragraphs": [
          "Per il Vietnam centrale combina una serata a Hoi An, una giornata culturale e mattine senza programmi rigidi. A Phu Quoc scegli una zona del resort coerente con le escursioni che desideri.",
          "Se un tramonto è importante, mantieni un piano alternativo in caso di nuvole o pioggia."
        ]
      },
      {
        "heading": "Dove investire in un servizio privato",
        "paragraphs": [
          "Scegli l'auto privata nei giorni con più spostamenti o quando vuoi decidere il ritmo. Per le attività semplici, valuta servizi standard o una visita autonoma.",
          "Concorda eventuali richieste speciali prima del pagamento, senza assumere che siano comprese nel pacchetto."
        ]
      }
    ]
  },
  {
    "slug": "vietnam-centrale-fai-da-te",
    "type": "guide",
    "destination": "Vietnam centrale",
    "priceKey": null,
    "title": "Vietnam centrale: cosa vedere fai da te tra Da Nang, Hoi An e Hue",
    "h1": "Vietnam centrale fai da te: cosa vedere e come organizzare i trasferimenti",
    "desc": "Vietnam centrale cosa vedere: Da Nang, Hoi An, Hue, My Son e Ba Na Hills. Guida pratica agli spostamenti fai da te, quando prendere un'auto privata e come evitare giornate troppo piene.",
    "wiifm": "Puoi viaggiare in autonomia senza cambiare hotel ogni giorno e prenotare un autista o una guida soltanto nelle tappe che lo richiedono.",
    "bullets": [
      "Da Nang è una base pratica per aeroporto, mare e gite.",
      "Hoi An si presta a una serata a piedi e a Cam Thanh nel pomeriggio.",
      "Hue è una giornata intera da Da Nang; My Son richiede una visita a parte."
    ],
    "faqs": [
      [
        "Vietnam centrale: cosa vedere in 5–7 giorni?",
        "Puoi combinare Da Nang, Hoi An, Ba Na Hills e Hue, aggiungendo My Son o una giornata libera se hai sette giorni. Il ritmo dipende dalla stagione e dalla posizione dell'hotel."
      ],
      [
        "Si può visitare il Vietnam centrale fai da te senza tour di gruppo?",
        "Sì. Da Nang e Hoi An sono adatte alle visite autonome, mentre puoi acquistare soltanto i transfer o alcune giornate private più complesse."
      ],
      [
        "Meglio dormire a Da Nang o a Hoi An?",
        "Da Nang è pratica per aeroporto e gite; Hoi An è comoda se vuoi vivere la città antica la sera. Non è obbligatorio cambiare hotel tra le due."
      ],
      [
        "È possibile visitare Hue in giornata da Da Nang?",
        "Sì, ma serve un'intera giornata. Se vuoi includere il passo Hai Van e molte visite storiche, riduci le soste oppure valuta una notte a Hue."
      ],
      [
        "Serve la guida italiana per un viaggio fai da te?",
        "No. Puoi richiederla soltanto per le visite culturali, come Hue e My Son, verificando disponibilità e costo prima di prenotare."
      ],
      [
        "Si può fare tutto con Grab?",
        "Per alcune tratte urbane e trasferimenti semplici è pratico; per Hue, itinerari con soste multiple o famiglie con bagagli un'auto prenotata può essere più prevedibile."
      ]
    ],
    "updated": "2026-09-28",
    "sections": [
      {
        "heading": "Vietnam centrale: cosa vedere se viaggi fai da te",
        "paragraphs": [
          "Le tappe più pratiche da combinare sono Da Nang, Hoi An e Hue, con possibilità di aggiungere My Son o Ba Na Hills secondo interessi, stagione e giorni disponibili. Puoi visitare Da Nang e il centro storico di Hoi An in autonomia, ma devi organizzare separatamente trasporto e ingresso dove richiesto.",
          "La scelta di una base conta più del numero di tappe: Da Nang è comoda per aeroporto e mare, Hoi An per l'atmosfera serale. Se vuoi approfondire Hue con calma, valuta di pernottare una notte."
        ]
      },
      {
        "heading": "Da Nang e Hoi An: come muoversi senza cambiare hotel",
        "paragraphs": [
          "Da Nang è una base comoda se vuoi alternare My Khe, Marble Mountains e le escursioni. A Hoi An puoi arrivare con transfer, auto privata o altri mezzi disponibili per le tue esigenze, concordando come tornare dopo le lanterne.",
          "La foresta di cocco di Cam Thanh si abbina a Hoi An nel pomeriggio; verifica il punto d'imbarco, il tipo di giro in basket boat e ciò che include ogni biglietto."
        ]
      },
      {
        "heading": "Hue e passo Hai Van: quando scegliere un'auto privata",
        "paragraphs": [
          "Hue richiede una vera giornata da Da Nang. Un'auto privata permette di concordare il passo panoramico Hai Van, Lang Co e laguna Lap An quando meteo e sicurezza lo permettono, ma troppe soste riducono il tempo per la Cittadella e gli altri siti.",
          "Se desideri una spiegazione storica in italiano, richiedi la guida con anticipo: l'autista non è automaticamente una guida turistica."
        ]
      },
      {
        "heading": "Ba Na Hills e My Son: due giornate diverse",
        "paragraphs": [
          "Ba Na Hills, Ponte Dorato e funivia richiedono parecchie ore e vanno pianificati insieme alle condizioni meteo in montagna. My Son è una visita culturale con templi Cham, particolarmente interessante con una guida nella lingua desiderata se disponibile.",
          "Non comprimere entrambi nello stesso giorno solo per risparmiare un transfer, soprattutto se viaggi con bambini o senior."
        ]
      },
      {
        "heading": "Come dividere 5–7 giorni nel Vietnam centrale",
        "paragraphs": [
          "Con cinque giorni puoi scegliere Da Nang, una giornata a Hoi An, una a Ba Na Hills e una a Hue, lasciando un po' di margine. Con sette giorni puoi aggiungere My Son o tempo libero, senza cambiare alloggio continuamente.",
          "Se il tuo viaggio coincide con piogge forti o mare mosso, meglio mantenere un giorno flessibile per spostare le attività all'aperto."
        ]
      }
    ],
    "links": [
      {
        "href": "/it/itinerario-vietnam-centrale",
        "label": "Itinerario di 7 giorni",
        "description": "Programma giorno per giorno tra Da Nang, Hoi An e Hue."
      },
      {
        "href": "/it/guida-in-italiano-vietnam-centrale",
        "label": "Guida italiana",
        "description": "Quando richiederla e come distinguere guida e autista."
      },
      {
        "href": "/it/tour-privato-da-nang",
        "label": "Tour privato Da Nang",
        "description": "Solo le giornate per le quali serve un'auto con tappe concordate."
      },
      {
        "href": "/it/foresta-di-cocco-hoi-an",
        "label": "Foresta di cocco e Hoi An",
        "description": "Cam Thanh, basket boat e lanterne."
      }
    ]
  },
  {
    "slug": "itinerario-vietnam-centrale",
    "type": "guide",
    "destination": "Vietnam centrale",
    "priceKey": null,
    "title": "Vietnam centrale in 7 giorni: Da Nang, Hoi An e Hue",
    "h1": "Vietnam centrale in 7 giorni: cosa vedere giorno per giorno",
    "desc": "Cosa vedere in Vietnam in 7 giorni se scegli il centro: un itinerario realistico da Da Nang a Hoi An, Ba Na Hills e Hue, con tempi di viaggio, tappe e una giornata flessibile.",
    "wiifm": "Questo programma copre il Vietnam centrale, non l'intero Paese: una settimana con poche basi permette di visitare senza passare ogni giorno in viaggio.",
    "bullets": [
      "Giorni 1–2: arrivo e Da Nang.",
      "Giorni 3–5: Hoi An, Ba Na Hills e Hue in giornate separate.",
      "Giorni 6–7: My Son, mare o tempo libero secondo il volo."
    ],
    "faqs": [
      [
        "Cosa vedere in Vietnam in 7 giorni?",
        "Se scegli il Vietnam centrale puoi visitare Da Nang, Hoi An, Ba Na Hills e Hue, lasciando un giorno flessibile per My Son o il mare. Non è un itinerario per coprire l'intero Vietnam."
      ],
      [
        "7 giorni bastano per Da Nang, Hoi An e Hue?",
        "Sì, con Da Nang o Hoi An come base e giornate separate per Hue e Ba Na Hills."
      ],
      [
        "È meglio dormire a Da Nang o Hoi An?",
        "Da Nang è pratica per aeroporto e visite fuori città; Hoi An offre più tempo per il centro storico la sera. Dipende dal tuo itinerario."
      ],
      [
        "Si può aggiungere Phu Quoc in una settimana?",
        "Possibile, ma richiede spostamenti aggiuntivi e riduce il tempo nel Vietnam centrale."
      ],
      [
        "La guida italiana serve tutti i giorni?",
        "No. Puoi richiederla solo per le visite culturali; disponibilità e costo vanno confermati."
      ],
      [
        "Che cosa fare se piove?",
        "Mantieni un giorno flessibile e verifica il meteo per Ba Na Hills, attività in mare e Isole Cham vicino alla data."
      ]
    ],
    "updated": "2026-09-28",
    "sections": [
      {
        "heading": "Cosa vedere in Vietnam in 7 giorni: perché concentrarsi sul centro",
        "paragraphs": [
          "Visitare nord, centro e sud in una sola settimana richiede trasferimenti continui. Questo itinerario dedica sette giorni a Da Nang, Hoi An e Hue, con una base principale a Da Nang o Hoi An. Puoi organizzare alcune tappe in autonomia e richiedere auto o guida solo quando servono."
        ]
      },
      {
        "heading": "Giorni 1 e 2: arrivo a Da Nang e prime visite",
        "paragraphs": [
          "Giorno 1: transfer dall'aeroporto DAD e una passeggiata vicino all'hotel; non programmare una gita lunga subito dopo il volo.",
          "Giorno 2: Da Nang e, se ti interessa, Marble Mountains. Adatta le visite alle distanze, al caldo e al meteo."
        ]
      },
      {
        "heading": "Giorno 3: foresta di cocco e Hoi An",
        "paragraphs": [
          "Visita Cam Thanh e la foresta di cocco nel pomeriggio se desideri il giro in basket boat. Prosegui verso il centro storico di Hoi An, dove il tardo pomeriggio e la sera sono ideali per passeggiare tra le lanterne. Concorda il rientro se dormi a Da Nang."
        ]
      },
      {
        "heading": "Giorno 4: Ba Na Hills e Ponte Dorato",
        "paragraphs": [
          "Dedica a Ba Na Hills un giorno intero, tra transfer, funivia, Ponte Dorato e villaggio francese. Buffet, biglietti e lingua della guida dipendono dal pacchetto confermato. Il meteo in montagna può essere diverso da quello costiero."
        ]
      },
      {
        "heading": "Giorno 5: Hue e passo Hai Van opzionale",
        "paragraphs": [
          "Da Da Nang, Hue è una vera giornata intera. In auto privata puoi richiedere il percorso panoramico sul passo Hai Van, compatibilmente con la sicurezza stradale, e le soste a Lang Co o alla laguna Lap An. A Hue scegli Cittadella e uno o due luoghi storici secondo il tempo.",
          "Se vuoi visitare Hue in modo più approfondito, valuta una notte in città e riduci le soste lungo la strada."
        ]
      },
      {
        "heading": "Giorni 6 e 7: My Son, mare o partenza",
        "paragraphs": [
          "Giorno 6: puoi visitare My Son, scegliere un'esperienza gastronomica o una giornata di mare. Le Isole Cham dipendono dal mare e dall'autorizzazione alla navigazione.",
          "Giorno 7: mantieni il programma compatibile con il volo e il tempo necessario per il transfer verso l'aeroporto."
        ]
      },
      {
        "heading": "Quanto costa una settimana nel Vietnam centrale?",
        "paragraphs": [
          "Il totale dipende dal tipo di hotel, transfer, numero di escursioni standard e giornate private. Puoi prenotare solo un transfer o le singole giornate che preferisci; una guida italiana va richiesta e quotata separatamente."
        ]
      }
    ],
    "links": [
      {
        "href": "/it/guida-in-italiano-vietnam-centrale",
        "label": "Guida italiana",
        "description": "Per le visite culturali."
      },
      {
        "href": "/it/foresta-di-cocco-hoi-an",
        "label": "Foresta di cocco Hoi An",
        "description": "Tappa del terzo giorno."
      },
      {
        "href": "/it/hue-da-da-nang",
        "label": "Hue da Da Nang",
        "description": "Organizza la giornata storica."
      }
    ]
  },
  {
    "slug": "miglior-periodo-da-nang",
    "type": "guide",
    "destination": "Da Nang",
    "priceKey": null,
    "title": "Miglior periodo per Da Nang 2026–2027 | Meteo e mare | GoVietStay",
    "h1": "Quando andare a Da Nang? La risposta cambia se vuoi mare, foto o escursioni",
    "desc": "Non esiste un mese perfetto per tutti. Il mare, il caldo e la pioggia cambiano il valore di Cham Island, Bà Nà Hills e giornate all'aperto.",
    "wiifm": "Scegli il periodo in base a ciò che vuoi fare, non in base a una tabella generica.",
    "bullets": [
      "Il mare conta molto per Isole Cham.",
      "Bà Nà Hills può avere meteo diverso dalla costa.",
      "Tieni una giornata flessibile se il mare è una priorità."
    ],
    "faqs": [
      [
        "La pioggia rovina sempre il viaggio?",
        "No, ma può cambiare le attività migliori."
      ],
      [
        "Cham Island parte tutto l'anno?",
        "No, l'operatività dipende anche dalle condizioni del mare."
      ],
      [
        "Bà Nà Hills con pioggia?",
        "È possibile, ma visibilità ed esperienza possono cambiare."
      ],
      [
        "Potete aiutare a spostare un tour?",
        "Quando disponibilità e condizioni lo permettono, sì."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Scegli il periodo secondo il tipo di vacanza",
        "paragraphs": [
          "Se il mare è prioritario, controlla soprattutto condizioni della costa e operatività delle barche. Se preferisci cultura e gastronomia, puoi organizzare giornate utili anche con meteo variabile.",
          "Le previsioni per Bà Nà Hills e Da Nang possono differire; verifica la visibilità poco prima della visita."
        ]
      },
      {
        "heading": "Un programma resistente al maltempo",
        "paragraphs": [
          "Tieni una giornata intercambiabile tra escursione in barca, visita culturale e riposo. Evita di basare una vacanza breve su una sola uscita in mare.",
          "Verifica previsioni e condizioni di modifica delle prenotazioni con l'operatore prima di impegnare il budget."
        ]
      }
    ]
  },
  {
    "slug": "cosa-mangiare-a-da-nang",
    "type": "guide",
    "destination": "Da Nang",
    "priceKey": null,
    "title": "Cosa mangiare a Da Nang 2026–2027 | Guida per italiani | GoVietStay",
    "h1": "Cosa mangiare a Da Nang: meglio un buon posto vicino che una lista virale dall'altra parte della città",
    "desc": "Mi Quang, banh xeo, seafood, caffè vietnamita e cucina locale: il consiglio più utile dipende dal quartiere dove dormi.",
    "wiifm": "Meno tempo in taxi e più probabilità di trovare un posto davvero adatto ai tuoi gusti.",
    "bullets": [
      "Per il seafood conferma sempre l'unità di prezzo.",
      "Controlla recensioni recenti.",
      "Segnala allergie e preferenze prima di una giornata privata."
    ],
    "faqs": [
      [
        "La cucina è molto piccante?",
        "Spesso il peperoncino è regolabile o servito a parte."
      ],
      [
        "Si trova cucina vegetariana?",
        "Sì, ma conviene verificare il locale specifico."
      ],
      [
        "Potete consigliare ristoranti vicino all'hotel?",
        "Sì."
      ],
      [
        "Il tour privato può includere soste food?",
        "Sì, se concordato."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Cosa assaggiare e come scegliere il quartiere",
        "paragraphs": [
          "Prova mì Quảng, bánh xèo e caffè vietnamita; per il pesce scegli un locale che spieghi chiaramente peso, prezzo e preparazione. La zona di My Khe e il centro offrono esperienze diverse.",
          "Chiedi la composizione del piatto se non conosci salse e condimenti."
        ]
      },
      {
        "heading": "Come ordinare senza sorprese",
        "paragraphs": [
          "Prima di ordinare frutti di mare verifica se il prezzo è per porzione o per peso e chiedi il totale. Per allergie, comunica l'ingrediente da evitare e verifica il rischio di contaminazione.",
          "Per un percorso gastronomico privato indica quartiere, budget, preferenze e alimenti che non mangi."
        ]
      }
    ]
  },
  {
    "slug": "massaggi-spa-da-nang",
    "type": "guide",
    "destination": "Da Nang",
    "priceKey": null,
    "title": "Massaggi e spa a Da Nang 2026–2027 | Guida pratica | GoVietStay",
    "h1": "Spa a Da Nang: guarda igiene, durata reale e recensioni prima del prezzo",
    "desc": "A Da Nang il rapporto qualità-prezzo può essere ottimo, ma conviene confrontare minuti reali del trattamento, ambiente e costi extra.",
    "wiifm": "Un'ora che ti fa stare meglio invece di un'offerta economica che ti fa perdere tempo.",
    "bullets": [
      "Controlla la durata netta del trattamento.",
      "Leggi recensioni recenti.",
      "Chiedi se servizio, transfer o mancia sono inclusi."
    ],
    "faqs": [
      [
        "Serve prenotare?",
        "Per orari popolari o piccoli gruppi è consigliato."
      ],
      [
        "Potete consigliare vicino all'hotel?",
        "Sì."
      ],
      [
        "La mancia è obbligatoria?",
        "Dipende dalla struttura e dal servizio; chiedi se non è chiaro."
      ],
      [
        "Potete organizzare il transfer?",
        "Per alcune opzioni, sì."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Come confrontare due centri benessere",
        "paragraphs": [
          "Chiedi durata effettiva del trattamento, tipologia di massaggio, prezzo totale e condizioni di prenotazione. Controlla igiene, privacy e recensioni recenti, non soltanto le foto.",
          "Se desideri un trattamento di coppia, chiedi se la stanza e gli orari sono disponibili per entrambi."
        ]
      },
      {
        "heading": "Prima di prenotare",
        "paragraphs": [
          "Comunica eventuali esigenze o condizioni di salute al centro e chiedi se il trattamento è appropriato; non considerare un massaggio turistico una cura medica.",
          "Per gruppi o orari serali, conferma disponibilità e tempi di trasferimento prima di costruire il resto del programma."
        ]
      }
    ]
  },
  {
    "slug": "phu-quoc-fai-da-te",
    "type": "guide",
    "destination": "Phu Quoc",
    "priceKey": null,
    "title": "Phu Quoc fai da te: cosa vedere tra nord, centro e sud",
    "h1": "Phu Quoc fai da te: dove dormire, cosa vedere e come spostarsi",
    "desc": "Come organizzare Phu Quoc fai da te: nord per Safari e VinWonders, centro per Duong Dong, sud per Sunset Town e Hon Thom. Itinerario 3–7 giorni, transfer, isole e meteo.",
    "wiifm": "Scegli un hotel vicino alle attività che ti interessano davvero: meno trasferimenti tra nord e sud e più tempo per spiaggia e famiglia.",
    "bullets": [
      "Nord: Safari, VinWonders e Grand World; scegli al massimo un parco grande al giorno.",
      "Centro: Duong Dong, mercati e spiaggia, con collegamenti verso altre zone.",
      "Sud: Sunset Town, funivia Hon Thom e tour alle isole quando il mare è sicuro."
    ],
    "faqs": [
      [
        "Cosa vedere a Phu Quoc fai da te?",
        "Dividi l'isola tra nord (Safari, VinWonders, Grand World), centro (Duong Dong e spiagge) e sud (Sunset Town e Hon Thom). Dedica una giornata a ciascuna zona principale, senza attraversare continuamente l'isola."
      ],
      [
        "Dove conviene dormire a Phu Quoc, al nord o al sud?",
        "Il nord è comodo per Safari e VinWonders; il sud per Sunset Town e Hon Thom. Il centro è una base intermedia. Scegli in base alle attività che contano di più per te."
      ],
      [
        "Quanti giorni servono a Phu Quoc?",
        "Tre o quattro giorni permettono un primo assaggio dell'isola; cinque o sette giorni consentono di alternare nord, sud, mare e riposo, con margine per il meteo."
      ],
      [
        "Si può visitare Sunset Town senza un tour?",
        "Sì, le aree liberamente accessibili si possono esplorare in autonomia. Alcune attrazioni e gli spettacoli richiedono biglietti specifici da verificare."
      ],
      [
        "Qual è la differenza tra tour 3 isole e 4 isole più Hon Thom?",
        "Sono prodotti distinti per numero di soste, tipo di barca e presenza della funivia. Verifica sempre il pacchetto specifico, i transfer e i biglietti compresi."
      ],
      [
        "Quando è meglio fare snorkeling a Phu Quoc?",
        "Scegli un giorno con condizioni marine sicure confermate dall'operatore. Con vento forte o allerta non uscire in barca; prevedi una visita terrestre alternativa."
      ]
    ],
    "updated": "2026-09-28",
    "sections": [
      {
        "heading": "Phu Quoc fai da te: da quale zona iniziare?",
        "paragraphs": [
          "Phu Quoc è abbastanza grande da rendere poco pratico attraversarla più volte al giorno. La prima scelta è il quartiere dell'hotel: da lì raggruppa le attività in nord, centro e sud. Per chi visita l'isola per la prima volta, una giornata di parco a nord e una di mare o Sunset Town a sud sono più gestibili di un unico itinerario continuo.",
          "Se vuoi solo rilassarti in resort non devi acquistare ogni escursione proposta: il team locale può suggerire le attività raggiungibili con meno spostamenti."
        ]
      },
      {
        "heading": "Nord di Phu Quoc: Safari, VinWonders e Grand World",
        "paragraphs": [
          "Il nord è pratico se vuoi dedicare tempo a Safari, VinWonders o Grand World. Safari e VinWonders possono richiedere molte ore; con bambini è meglio scegliere il parco prioritario e tenere la sera libera o riservarla a una breve passeggiata.",
          "Chi alloggia al sud deve valutare anche il trasferimento di andata e ritorno. Orari e biglietti vanno verificati per la data effettiva."
        ]
      },
      {
        "heading": "Centro: Duong Dong, spiagge e serate semplici",
        "paragraphs": [
          "Il centro e la zona di Duong Dong sono adatti a una serata al mercato, a ristoranti e alle giornate tranquille vicino all'hotel. Una visita autonoma qui è spesso sufficiente, senza guida né tour completo.",
          "Se hai prenotato un tour al sud o al nord, conferma se il pickup è incluso per il tuo hotel: non tutti i pacchetti coprono le stesse zone."
        ]
      },
      {
        "heading": "Sud: Sunset Town, Hon Thom e tour delle isole",
        "paragraphs": [
          "Sunset Town è una buona passeggiata serale; per Kiss Bridge e alcuni spettacoli possono servire biglietti distinti. La funivia di Hon Thom e i pacchetti per le isole hanno orari, inclusioni e possibili restrizioni specifiche.",
          "I tour 3 isole in barca e 4 isole con funivia non sono intercambiabili. Confronta il pacchetto identificato, eventuali transfer, pranzo, snorkeling, tariffe per bambini e lingua della guida prima di pagare."
        ]
      },
      {
        "heading": "Itinerario di 3–7 giorni a Phu Quoc con ritmi realistici",
        "paragraphs": [
          "Con tre giorni scegli una zona grande e tieni spazio per la spiaggia. Con quattro o cinque giorni puoi dedicare un giorno al nord, uno al sud e uno o due al riposo. In una settimana lascia anche un giorno di riserva nel caso in cui il mare non permetta un'uscita in barca.",
          "Per famiglie alterna parchi grandi e giornate lente: chiedi sempre eventuali limiti di altezza per biglietti e attrazioni."
        ]
      },
      {
        "heading": "Quando prenotare le isole e come organizzare il transfer",
        "paragraphs": [
          "Le escursioni in barca si confermano secondo le condizioni del mare e le decisioni operative. Non basta il mese sul calendario a garantire l'uscita; prevedi un'attività terrestre alternativa.",
          "Per arrivare dall'aeroporto PQC invia numero del volo, hotel, persone, bagagli e richieste per bambini. Il prezzo cambia per zona e veicolo e viene confermato prima del pagamento."
        ]
      }
    ],
    "links": [
      {
        "href": "/it/tour-3-isole-phu-quoc",
        "label": "Tour 3 isole in barca",
        "description": "Snorkeling, pranzo e tariffa del pacchetto specifico."
      },
      {
        "href": "/it/tour-4-isole-hon-thom",
        "label": "4 isole e Hon Thom",
        "description": "Funivia e giornata di mare secondo programma."
      },
      {
        "href": "/it/phu-quoc-con-bambini",
        "label": "Phu Quoc con bambini",
        "description": "Come alternare parchi e riposo."
      },
      {
        "href": "/it/auto-privata-phu-quoc",
        "label": "Auto privata sull'isola",
        "description": "Transfer per hotel, nord e sud."
      }
    ]
  },
  {
    "slug": "tour-3-isole-phu-quoc",
    "type": "product",
    "destination": "Phu Quoc",
    "priceKey": "pq3",
    "title": "3 isole Phu Quoc in barca: prezzi TRIP 3 John’s Tours",
    "h1": "Tour 3 isole Phu Quoc in barca: snorkeling e pranzo",
    "desc": "TRIP 3 John’s Tours: 3 isole in barca, snorkeling e pranzo. Tariffa pubblicata 820.000 VND adulto; 570.000 VND bambino, secondo condizioni. Guida inglese; italiano su richiesta.",
    "wiifm": "Scegli un pacchetto identificato, confrontando il numero di soste e ciò che è incluso prima di pagare.",
    "bullets": [
      "TRIP 3 in barca: adulto 820.000 VND, bambino 570.000 VND secondo tariffa applicabile.",
      "La barca privata e la guida italiana richiedono un preventivo separato.",
      "Soste e ordine delle isole possono cambiare con le condizioni del mare."
    ],
    "faqs": [
      [
        "Quanto costa il tour 3 isole in barca a Phu Quoc?",
        "La tariffa pubblicata di John’s Tours per il pacchetto TRIP 3 è 820.000 VND per adulto e 570.000 VND per bambino. Verifica età, zona del pickup, disponibilità e contenuto della conferma."
      ],
      [
        "Il tour 3 isole include la guida italiana?",
        "Non automaticamente. Il programma standard pubblicato prevede la guida in inglese; la guida italiana può essere richiesta, in base a disponibilità e preventivo."
      ],
      [
        "Qual è la differenza tra il tour in barca e quello in motoscafo?",
        "Sono pacchetti distinti per tipo di imbarcazione, itinerario e inclusioni. La tariffa indicata qui si riferisce soltanto al TRIP 3 in barca."
      ],
      [
        "Cosa succede se il mare è mosso?",
        "Le soste o la partenza possono cambiare secondo le condizioni reali e le decisioni del capitano. Chiedi prima le condizioni di riprogrammazione."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Quale tour stai confrontando?",
        "paragraphs": [
          "La tariffa qui indicata riguarda TRIP 3 in barca di John's Tours, non un generico tour in motoscafo. Confronta itinerario, tipo di imbarcazione, pranzo, snorkeling e zona di pickup.",
          "Se cerchi una giornata esclusiva chiedi un preventivo distinto per barca privata; la guida italiana va verificata separatamente."
        ]
      },
      {
        "heading": "Come prepararsi alla giornata",
        "paragraphs": [
          "Comunica età dei bambini, posizione dell'hotel ed esigenze rilevanti per la sicurezza in mare. Chiedi l'equipaggiamento disponibile e le condizioni di modifica in caso di mare mosso.",
          "Verifica soste e programma nella conferma scritta prima di pagare: l'ordine può cambiare per ragioni operative."
        ]
      }
    ]
  },
  {
    "slug": "tour-4-isole-hon-thom",
    "type": "product",
    "destination": "Phu Quoc",
    "priceKey": "pq4",
    "title": "4 isole + Hon Thom Phu Quoc: prezzi CABLE CAR TRIP",
    "h1": "4 isole e funivia Hon Thom: il programma CABLE CAR TRIP",
    "desc": "John’s Tours CABLE CAR TRIP: 4 isole più funivia Hon Thom. Tariffa pubblicata 1.700.000 VND adulto e 1.190.000 VND bambino, soggetta a condizioni di età e altezza.",
    "wiifm": "Un pacchetto preciso per chi vuole mare e funivia nello stesso giorno, senza confonderlo con altri programmi di 3 isole o tour privati.",
    "bullets": [
      "Prezzo pubblico CABLE CAR TRIP: 1.700.000 VND adulto e 1.190.000 VND bambino secondo condizioni.",
      "Funivia inclusa per il pacchetto indicato; altri biglietti e attività vanno verificati.",
      "Guida italiana, transfer fuori zona e privato da confermare separatamente."
    ],
    "faqs": [
      [
        "Quanto costa il tour 4 isole più Hon Thom?",
        "La tariffa pubblicata del pacchetto John’s Tours CABLE CAR TRIP è 1.700.000 VND adulto e 1.190.000 VND bambino secondo condizioni, da confermare per data e composizione del gruppo."
      ],
      [
        "La funivia di Hon Thom è inclusa nel pacchetto?",
        "Sì, nel programma CABLE CAR TRIP indicato. Altre attività e biglietti devono essere verificati nella conferma scritta."
      ],
      [
        "Il tour è adatto a bambini piccoli?",
        "Valuta la durata della giornata e comunica età e altezza: il prezzo e l'accesso alle attività possono dipendere da queste condizioni."
      ],
      [
        "È possibile prenotare una guida italiana o una barca privata?",
        "Puoi richiederle, ma non fanno parte automaticamente del pacchetto standard. Disponibilità e tariffa vengono confermate separatamente."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Come valutare una giornata con funivia",
        "paragraphs": [
          "Il pacchetto CABLE CAR TRIP di John's Tours combina la parte in mare e la funivia: valuta se preferisci una giornata intensa o una visita a Hon Thom più rilassata.",
          "Non dare per scontato che qualsiasi attività sull'isola sia inclusa; confronta il programma e gli ingressi della proposta specifica."
        ]
      },
      {
        "heading": "Dati per verificare prezzo e accesso",
        "paragraphs": [
          "Indica data, hotel, numero di adulti, età e altezza dei bambini. Chiedi lingua della guida, transfer, condizioni di riprogrammazione e programma in caso di maltempo.",
          "La guida in italiano e la versione privata richiedono conferma e preventivo distinti."
        ]
      }
    ]
  },
  {
    "slug": "auto-privata-phu-quoc",
    "type": "private",
    "destination": "Phu Quoc",
    "priceKey": null,
    "title": "Auto privata a Phu Quoc 2026–2027: itinerari e preventivo | GoVietStay",
    "h1": "Auto privata a Phu Quoc con autista: nord, sud e Sunset Town senza corse inutili",
    "desc": "Come organizzare una giornata in auto privata a Phu Quoc: hotel, zone nord e sud, fermate, bambini, costi inclusi ed esclusi e preventivo su misura.",
    "wiifm": "Un itinerario concreto dal tuo hotel, soste concordate e costi chiari prima della conferma. Nessun obbligo di acquistare escursioni o una guida.",
    "bullets": [
      "Scegli un itinerario nord oppure sud partendo dalla posizione dell'hotel.",
      "Indica data, numero di persone, bambini, bagagli e ore richieste per un preventivo per veicolo.",
      "Biglietti, funivia, pasti e guida in italiano sono da confermare separatamente."
    ],
    "faqs": [
      [
        "Quanto costa un'auto privata a Phu Quoc per un giorno?",
        "Dipende da hotel, percorso, durata, passeggeri e veicolo. Invia data e tappe per ricevere un preventivo preciso prima della prenotazione."
      ],
      [
        "Posso prenotare solo l'auto con autista, senza guida?",
        "Sì, per i percorsi disponibili puoi richiedere solo auto e conducente. La guida italiana è un servizio distinto, su richiesta e disponibilità."
      ],
      [
        "Meglio scegliere il nord o il sud di Phu Quoc?",
        "Dipende dal tuo hotel. Grand World è a nord, Sunset Town e An Thoi sono a sud; organizzare le soste per zona riduce trasferimenti inutili."
      ],
      [
        "Si può fare un itinerario privato di 4–6 ore?",
        "Può essere possibile per un percorso limitato a una zona. Indica le tappe e l'hotel per verificare durata e costo."
      ],
      [
        "Biglietti e funivia di Hon Thom sono inclusi?",
        "Non automaticamente. Funivia, ingressi, pasti e guida sono inclusi soltanto se riportati esplicitamente nel preventivo confermato."
      ],
      [
        "È disponibile un seggiolino per bambini?",
        "Chiedilo in anticipo indicando l'età del bambino: disponibilità, tipologia e possibile costo saranno verificati prima della conferma."
      ]
    ],
    "updated": "2026-10-12",
    "sections": [
      {
        "heading": "Nord o sud di Phu Quoc: come costruire la giornata in auto privata",
        "paragraphs": [
          "Se soggiorni vicino a Grand World, visita prima le attrazioni del nord: spostarsi più volte fino a Sunset Town o An Thoi sottrae tempo alla giornata. Dal sud è spesso più comodo dedicarsi a Sunset Town e alle attrazioni vicine, verificando gli orari di ciascun luogo.",
          "Bai Truong e Duong Dong possono essere basi comode, ma la distanza reale dipende dall'indirizzo preciso dell'hotel. Invia la posizione e 2–3 tappe prioritarie: costruiremo un percorso sensato senza promettere di vedere tutta l'isola in poche ore."
        ],
        "bullets": [
          "Nord: Grand World e spiagge vicine, se adatte al tuo gruppo.",
          "Sud: Sunset Town, An Thoi e attrazioni secondo orari e disponibilità.",
          "Famiglia: meno tappe, pause e rientro concordato."
        ]
      },
      {
        "heading": "Auto con autista o tour privato con guida italiana: qual è la differenza?",
        "paragraphs": [
          "Con la sola auto prenoti il mezzo e il conducente per l'itinerario concordato; non è automaticamente incluso un accompagnatore turistico. Il servizio con guida aggiunge spiegazioni e assistenza nelle visite, ma lingua e disponibilità vanno verificate per la data.",
          "Se vuoi soprattutto fare foto, raggiungere spiagge o muoverti tra quartieri, chiedi prima il preventivo solo auto. Se invece vuoi una visita culturale guidata, specifica la lingua desiderata: la guida italiana non è garantita senza conferma."
        ]
      },
      {
        "heading": "Prezzo: cosa comprende la quotazione e quali spese restano fuori?",
        "paragraphs": [
          "La tariffa dipende dalla zona dell'hotel, dalle ore richieste, dalle distanze, dal tipo di veicolo e dal numero di passeggeri. Ti inviamo un preventivo per il percorso reale anziché un prezzo unico che non considera la logistica.",
          "Chiedi la conferma scritta di orari, punti di ritiro, durata, eventuali soste extra, tempi di attesa e possibili supplementi. Ingresso alle attrazioni, funivia di Hon Thom, pasti, barca e guida non sono automaticamente compresi."
        ]
      },
      {
        "heading": "Un esempio realistico: mezza giornata o giornata intera?",
        "paragraphs": [
          "Per 4–6 ore conviene restare in una stessa zona: partenza dall'hotel, 2–3 tappe e rientro. Una giornata intera può permettere più soste, ma andare dal nord al sud e tornare resta impegnativo soprattutto con bambini o persone anziane.",
          "Se vuoi la funivia di Hon Thom, controlla che gli orari siano compatibili e verifica i biglietti separatamente. In caso di pioggia o cambi di programma, ogni variazione va concordata con il fornitore."
        ]
      },
      {
        "heading": "Come richiedere un preventivo utile al primo messaggio",
        "paragraphs": [
          "Scrivi data desiderata, nome e zona dell'hotel, adulti e bambini con età, eventuale seggiolino, 2–3 località, ore previste e budget orientativo. Aggiungi se ti basta l'auto con autista o desideri anche una guida in italiano.",
          "GoVietStay verifica disponibilità e dettagli dell'auto, propone un percorso ragionevole e chiarisce inclusioni e condizioni prima del pagamento. Non sei obbligato a comprare un pacchetto completo."
        ]
      }
    ],
    "links": [
      {
        "href": "/it/phu-quoc-fai-da-te",
        "label": "Phu Quoc fai da te",
        "description": "Scegli zona e giornate prima di spostarti."
      },
      {
        "href": "/it/tour-3-isole-phu-quoc",
        "label": "Tour 3 isole",
        "description": "Quando vale la pena scegliere una giornata in mare invece dell'auto."
      },
      {
        "href": "/it/phu-quoc-con-bambini",
        "label": "Phu Quoc con bambini",
        "description": "Come evitare trasferimenti troppo lunghi per la famiglia."
      }
    ],
    "whatsappText": "Buongiorno GoVietStay! Vorrei un preventivo per auto privata a Phu Quoc.\nData: ____\nHotel e zona: ____\nAdulti: ____; bambini (età): ____\nSeggiolino: sì / no\nTappe preferite: ____\nDurata: 4–6 ore / giornata intera\nServizio: solo auto / anche guida in italiano\nBudget indicativo: ____\nPotete indicare prezzo totale, inclusioni ed eventuali extra?"
  },
  {
    "slug": "phu-quoc-con-bambini",
    "type": "guide",
    "destination": "Phu Quoc",
    "priceKey": null,
    "title": "Phu Quoc con bambini 2026–2027 | Famiglie italiane | GoVietStay",
    "h1": "Phu Quoc con bambini: anche il resort è parte dell'itinerario",
    "desc": "Safari, VinWonders, Hon Thom e una giornata alle isole sono già abbastanza per un viaggio di famiglia ben fatto.",
    "wiifm": "Più vacanza per tutti e meno bambini stanchi ogni sera.",
    "bullets": [
      "Nord comodo per Safari e VinWonders.",
      "Sud comodo per Hon Thom e Sunset Town.",
      "Motoscafo da valutare in base a età e mare."
    ],
    "faqs": [
      [
        "Quale zona per una famiglia?",
        "Dipende dalle attrazioni preferite."
      ],
      [
        "Il tour 3 isole va bene per bambini?",
        "Serve valutare età e condizioni del mare."
      ],
      [
        "Serve auto privata?",
        "Spesso molto utile con famiglia."
      ],
      [
        "Potete creare un itinerario family?",
        "Sì."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Nord o sud: come evitare ore inutili in auto",
        "paragraphs": [
          "Se la priorità è Safari e VinWonders, valuta una base al nord. Se preferisci Hon Thom e Sunset Town, il sud può essere più comodo. Se vuoi alternare entrambe le zone, distribuisci le attività in giorni diversi.",
          "Lascia una giornata senza attrazioni per goderti la piscina, la spiaggia e i ritmi dei bambini."
        ]
      },
      {
        "heading": "Programma family e prenotazioni",
        "paragraphs": [
          "Chiedi età e altezza richieste per attrazioni e tariffe, disponibilità di seggiolini e condizioni della barca. Non combinare molte attività lontane solo perché sono sulla stessa isola.",
          "Un preventivo familiare dovrebbe distinguere costi adulti, bambini, auto, ingressi e attività facoltative."
        ]
      }
    ]
  },
  {
    "slug": "da-nang-o-phu-quoc",
    "type": "guide",
    "destination": "Da Nang vs Phu Quoc",
    "priceKey": null,
    "title": "Da Nang o Phu Quoc? Quale scegliere nel 2026–2027 | GoVietStay",
    "h1": "Da Nang o Phu Quoc? Due vacanze completamente diverse",
    "desc": "Da Nang è migliore per varietà, cultura, Hoi An e gite. Phu Quoc è più forte per resort, mare e attrazioni family.",
    "wiifm": "Scegli il viaggio adatto al tuo stile invece di inseguire la destinazione più fotografata.",
    "bullets": [
      "Da Nang: più varietà di escursioni.",
      "Phu Quoc: più esperienza resort/isola.",
      "Voli, meteo e hotel possono cambiare la scelta."
    ],
    "faqs": [
      [
        "Per una coppia?",
        "Entrambe: Hoi An dà romanticismo culturale, Phu Quoc dà resort e mare."
      ],
      [
        "Per famiglia?",
        "Phu Quoc è molto forte per resort/Safari/VinWonders; Da Nang offre più varietà."
      ],
      [
        "Quale costa meno?",
        "Dipende soprattutto da volo e hotel."
      ],
      [
        "Posso fare entrambe?",
        "Sì, se hai abbastanza giorni per un volo interno."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Quale destinazione risponde ai tuoi interessi?",
        "paragraphs": [
          "Scegli Da Nang se vuoi alternare cultura, città, spiaggia e gite a Hoi An o Hue. Scegli Phu Quoc se il resort, il mare e le attrazioni dell'isola sono centrali nel tuo viaggio.",
          "Per entrambe controlla il meteo nelle date reali e la posizione dell'hotel: non scegliere soltanto in base alle foto."
        ]
      },
      {
        "heading": "Come confrontare il costo totale",
        "paragraphs": [
          "Considera voli, notti, trasferimenti, biglietti e attività desiderate, non soltanto la tariffa dell'hotel. Se combini entrambe le destinazioni considera il tempo perso durante il cambio di base.",
          "Con pochi giorni, una sola base può offrire più tempo di vacanza rispetto a un itinerario con molti spostamenti."
        ]
      }
    ]
  },
  {
    "slug": "tour-su-misura-vietnam-centrale",
    "type": "private",
    "destination": "Vietnam centrale",
    "priceKey": null,
    "title": "Tour su misura Vietnam centrale 2026–2027 | Privato | GoVietStay",
    "h1": "Vietnam centrale su misura: non comprare un itinerario che devi poi adattare a te",
    "desc": "Partiamo da persone, date, interessi, ritmo e hotel. Poi scegliamo auto, guida nella lingua richiesta e biglietti davvero necessari.",
    "wiifm": "Paghi per un viaggio costruito sul tuo gruppo, non per servizi che non userai.",
    "bullets": [
      "Perfetto per coppie, famiglie e piccoli gruppi.",
      "Guida in italiano o altra lingua su richiesta e disponibilità.",
      "Puoi combinare giorni fai-da-te e giorni privati."
    ],
    "faqs": [
      [
        "Devo fare tutto privato?",
        "No. Puoi usare tour standard dove convengono e privato solo nei giorni importanti."
      ],
      [
        "Potete fornire guida italiana?",
        "Sì, soggetta a disponibilità sulla data."
      ],
      [
        "Come mandate il preventivo?",
        "Con un riepilogo chiaro di auto, guida, biglietti e inclusioni."
      ],
      [
        "Posso cambiare itinerario dopo l'arrivo?",
        "Quando disponibilità e condizioni lo permettono, sì."
      ]
    ],
    "updated": "2026-12-07",
    "sections": [
      {
        "heading": "Come nasce un itinerario su misura",
        "paragraphs": [
          "Indica date, voli, hotel, partecipanti, interessi e ritmo desiderato. Possiamo partire dai luoghi prioritari e costruire un ordine logico tra Da Nang, Hoi An e Hue.",
          "Specifica quali giorni vuoi tenere liberi e quali attività preferisci fare autonomamente."
        ]
      },
      {
        "heading": "Cosa deve essere chiaro nel preventivo",
        "paragraphs": [
          "Prima di confermare confronta giorno per giorno auto, guida e lingua, ingressi, pasti, durata e servizi esclusi. Se viaggi con bambini indica età e altezza quando rilevanti.",
          "Il prezzo e le condizioni devono essere confermati prima del pagamento; eventuali modifiche successive dipendono da disponibilità e condizioni concordate."
        ]
      }
    ]
  },
  {
    "slug": "guida-in-italiano-vietnam-centrale",
    "type": "guide",
    "destination": "Vietnam centrale",
    "priceKey": null,
    "title": "Guida italiana in Vietnam: Hoi An, Hue e Da Nang | GoVietStay",
    "h1": "Guida italiana in Vietnam: disponibilità, itinerari e prezzi",
    "desc": "Cerchi una guida italiana in Vietnam? Verifichiamo guide per Hoi An, Hue, My Son e tour privati da Da Nang. Scopri disponibilità, differenza fra guida e autista e cosa includere nel preventivo.",
    "wiifm": "Richiedi una guida in italiano solo nei giorni in cui il contesto culturale conta, con lingua e costo confermati prima di pagare.",
    "bullets": [
      "Italiano su richiesta e soggetto a conferma per la tua data.",
      "Autista, guida turistica e supporto WhatsApp sono tre servizi distinti.",
      "Invia data, hotel, numero di ospiti e tappe desiderate."
    ],
    "faqs": [
      [
        "Posso prenotare una guida italiana in Vietnam?",
        "Sì, possiamo verificarne la disponibilità per Hoi An, Hue, My Son e tour privati nel Vietnam centrale. La presenza di una guida italiana va confermata sulla data."
      ],
      [
        "Quanto costa una guida italiana in Vietnam?",
        "Il costo varia secondo data, ore, destinazione, numero di partecipanti e spostamenti. Serve un preventivo prima della prenotazione."
      ],
      [
        "La guida italiana è inclusa nei tour standard?",
        "Non automaticamente. I tour standard possono prevedere una guida in inglese; la lingua italiana è un'opzione da richiedere e confermare."
      ],
      [
        "Posso richiedere una guida italiana solo per Hue?",
        "Sì, è possibile richiedere una giornata a Hue e confermare separatamente il transfer da Da Nang o Hoi An."
      ],
      [
        "L'autista parla italiano ed è anche guida?",
        "Non necessariamente. Il servizio dell'autista e quello della guida sono distinti, così come l'assistenza WhatsApp."
      ],
      [
        "Che cosa devo inviare per un preventivo?",
        "Data, hotel, numero di persone, bambini, durata, destinazioni e lingua richiesta. Confermiamo la proposta prima del pagamento."
      ]
    ],
    "updated": "2026-09-28",
    "sections": [
      {
        "heading": "Dove richiedere una guida italiana in Vietnam centrale",
        "paragraphs": [
          "Possiamo verificare una guida in italiano per Hoi An, Hue, My Son e itinerari privati da Da Nang. La disponibilità dipende dalla data, dalla destinazione e dalla durata richiesta; un tour standard con guida inglese non si trasforma automaticamente in tour italiano.",
          "Per visite culturali a Hue e My Son una guida può fornire il contesto storico. Per brevi spostamenti e giornate di mare può bastare un autista con supporto locale."
        ]
      },
      {
        "heading": "Guida italiana, autista e assistenza: cosa cambia",
        "paragraphs": [
          "Un autista si occupa del veicolo e dei trasferimenti; non è automaticamente guida turistica né parla necessariamente italiano. Una guida confermata accompagna le visite previste e spiega i luoghi nella lingua concordata. L'assistenza GoVietStay organizza il viaggio ma non equivale a una guida presente tutto il giorno.",
          "Prima della prenotazione riceverai indicazione scritta di lingua, durata, programma, transfer, biglietti, pasti e prezzo totale."
        ]
      },
      {
        "heading": "Quali visite si prestano a una guida in italiano?",
        "paragraphs": [
          "A Hue, Cittadella e tombe imperiali meritano un'intera giornata se parti da Da Nang. A My Son una guida aiuta a comprendere i templi Cham; a Hoi An puoi abbinare una visita culturale e il tempo libero per le lanterne.",
          "Non garantiamo una guida italiana unica per tutte le destinazioni: verifichiamo la soluzione in base all'itinerario e alla disponibilità."
        ]
      },
      {
        "heading": "Quanto costa una guida italiana in Vietnam?",
        "paragraphs": [
          "Non esiste un prezzo unico: dipende da data, numero di ore, spostamenti, tipo di tour e disponibilità. I prezzi standard dei tour visibili sul sito non includono automaticamente una guida italiana.",
          "Per ricevere una proposta invia data, hotel, persone, età dei bambini e luoghi desiderati: verificheremo disponibilità e costi prima del pagamento."
        ]
      }
    ],
    "links": [
      {
        "href": "/it/hue-da-da-nang",
        "label": "Hue da Da Nang",
        "description": "Cittadella, tombe imperiali e trasporto."
      },
      {
        "href": "/it/my-son-da-hoi-an",
        "label": "My Son da Hoi An",
        "description": "Templi Cham e visita culturale."
      },
      {
        "href": "/it/tour-privato-hoi-an",
        "label": "Hoi An privata",
        "description": "Visita della città antica con tempi concordati."
      }
    ]
  }
];

export const getItalyPage=(slug:string)=>italySeoPages.find(p=>p.slug===slug);

export const getItalyRelated=(page:ItalySeoPage)=>[
  ...italySeoPages.filter(p=>p.slug!==page.slug && p.destination.split(" · ")[0]===page.destination.split(" · ")[0]),
  ...italySeoPages.filter(p=>p.slug!==page.slug && p.type===page.type),
].filter((p,i,a)=>a.findIndex(x=>x.slug===p.slug)===i).slice(0,4);
