export type Guide = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  slides: number[];
  target: string;
  cards: [string, string, string][];
  faq: [string, string][];
};
export const guides: Guide[] = [
  {
    slug: "",
    name: "Vietnam",
    title: "Vietnam op eigen tempo",
    intro:
      "Al een vlucht en hotel geboekt? Kies hier losse excursies, tickets en ritten. Vergelijk de prijs per persoon met die van een eigen auto voor je gezin of vrienden.",
    slides: [18, 19, 9, 4, 14, 5],
    target: "tours",
    cards: [
      [
        "Twee of drie weken",
        "Begin met je terugvlucht. Houd de laatste nacht vrij in de stad van vertrek en kies dan pas je strand en tussenstops.",
        "rondreis-vietnam",
      ],
      [
        "Wanneer heb je vrij?",
        "In juli kan het aan de kust bij Da Nang zonnig zijn terwijl op Phu Quoc de zee te ruw is voor de boot. Kijk per regio.",
        "beste-reistijd",
      ],
      [
        "Wat moet je nog regelen?",
        "Controleer je hotelvoucher op vervoer. Vraag alleen voor de ontbrekende ritten een prijs met bagage en eventuele kinderzitjes.",
        "privevervoer-en-tickets",
      ],
    ],
    faq: [
      [
        "Hoe herken ik een echte betaalvraag?",
        "Vergelijk de afzender met onze officiële kanalen. Controleer het bedrag, de naam van de ontvanger en het boekingsnummer. Deel nooit een pincode of eenmalige bankcode via chat. Kijk bij je bank of je pas buiten Europa werkt.",
      ],
      [
        "Is een privéauto ook een privétour?",
        "Nee. Bij privévervoer deel je de auto alleen met je eigen gezelschap. Een gids, eigen boot of exclusieve excursie is pas inbegrepen als dat op je offerte staat.",
      ],
      [
        "Kan ik in euro’s betalen?",
        "De bedragen op deze pagina zijn in Vietnamese dong. Reken ze om met je eigen koers en vraag vóór betaling welke munt, betaalmethode en kosten voor jouw boeking gelden. Ga niet uit van iDEAL of Bancontact.",
      ],
      [
        "Kan ik een Nederlandstalige gids boeken?",
        "Geef je taalvoorkeur en reisdatum door. Wacht op bevestiging van de taal en de kosten voor je boekt. Voor de aanvraag kun je Engels gebruiken.",
      ],
    ],
  },
  {
    slug: "rondreis-vietnam",
    name: "Rondreis",
    title: "Rondreis Vietnam in 14 of 21 dagen",
    intro:
      "Met twee weken zou ik het noorden en de centrale kust combineren. Met drie weken past het zuiden erbij zonder dat je om de dag je koffers pakt.",
    slides: [4, 3, 18, 7, 19, 5],
    target: "north",
    cards: [
      [
        "Dag 1–5 · Hanoi en omgeving",
        "Slaap eerst twee nachten in Hanoi. Kies daarna twee nachten bij Ninh Binh en keer op dag vijf terug. Liever een cruise? Ruil Ninh Binh in voor de baai in plaats van beide in één dag te plannen.",
        "noord-vietnam",
      ],
      [
        "Dag 6–14 · trein, stad en strand",
        "Reis naar Hue voor twee nachten. Ga op dag acht langs de kust naar Da Nang of Hoi An. Neem vier nachten op één plek en reis op dag dertien naar je vertrekstad. Vertrek op dag veertien.",
        "hue",
      ],
      [
        "Dag 13–21 · de langere variant",
        "Reis op dag dertien naar Ho Chi Minhstad. Na drie nachten heb je vier nachten voor Ho Tram of Mui Ne. Keer op dag twintig terug naar je vertrekstad. Dit voorbeeld gaat uit van vertrek uit het zuiden.",
        "zuid-vietnam",
      ],
    ],
    faq: [
      [
        "Welke bestemming laat ik met kinderen als eerste weg?",
        "Schrap de stop die een extra reisdag kost. Voor twee weken met strand zou ik vanuit Hanoi voor Ninh Binh kiezen en Sa Pa bewaren voor een langere reis. Houd na een nachtvlucht de eerste middag vrij.",
      ],
      [
        "Vliegt er een rechtstreekse vlucht van Amsterdam naar Hanoi?",
        "Vietnam Airlines heeft een rechtstreekse verbinding geopend. Controleer op je reisdatum of je vlucht zonder tussenstop gaat. Reken een doorreis naar Da Nang apart mee.",
      ],
      [
        "Is een nachttrein handig met kinderen?",
        "Vergelijk het tijdstip waarop je moet instappen met de inchecktijd van je volgende hotel. Vraag of jullie bedden in één coupé liggen en regel de rit vanaf het station apart. Voor de uitzichten op de Hai Vanpas kies je een dagtrein.",
      ],
      [
        "Kan ik alleen vervoer en excursies aanvragen?",
        "Ja. Stuur de vaste overnachtingen en vluchten mee, zonder boekingscodes. Vraag per traject de prijs en de ophaaltijd. Dit routeschema is geen pakketreis.",
      ],
    ],
  },
  {
    slug: "da-nang",
    name: "Da Nang",
    title: "Da Nang met strand en Ba Na Hills",
    intro:
      "Reserveer voor de Gouden Brug een aparte dag. Kies voor een korte dag de Marmerbergen of de kust van Son Tra, afhankelijk van de trappen en de warmte.",
    slides: [11, 8, 9],
    target: "central",
    cards: [
      [
        "Bij aankomst op DAD",
        "Geef de terminal, het vluchtnummer en het volledige hoteladres door. Ook als er Da Nang in het adres staat, kan je hotel bij Hoi An liggen. Laat het juiste tarief bevestigen.",
        "privevervoer-en-tickets",
      ],
      [
        "Naar de Gouden Brug",
        "Vergelijk een losse kabelbaankaart met een excursie inclusief vervoer. Kijk of de lunch al in je gekozen variant zit. Mist kan het uitzicht boven beperken.",
        "beste-reistijd",
      ],
      [
        "Een vrije avond",
        "Wandel langs de Han of reserveer een afzonderlijke avond voor Hoi An. Leg de terugrit vast voordat je de drukte bij de rivier in loopt.",
        "hoi-an",
      ],
    ],
    faq: [
      [
        "Overnachten in Da Nang of Hoi An?",
        "Kies Da Nang als je vooral naar het strand, de luchthaven en Ba Na Hills wilt. Kies Hoi An als je graag na het avondeten terugloopt naar je hotel in de buurt van de oude stad.",
      ],
      [
        "Kan de kinderprijs afwijken van de leeftijd?",
        "Ja. Voor attracties als Ba Na Hills telt vaak de lengte. Meet thuis in centimeters en laat voor de gekozen datum het juiste ticket controleren.",
      ],
    ],
  },
  {
    slug: "hoi-an",
    name: "Hoi An",
    title: "Hoi An van de ochtendmarkt tot de lampionnen",
    intro:
      "Plan de oude stad aan het eind van de middag. Zo houd je tijd voor een kookles of een rustige ochtend aan zee en kun je na zonsondergang aan de Hoai blijven.",
    slides: [19, 6, 10],
    target: "central",
    cards: [
      [
        "Ochtend in Cam Thanh",
        "Kies een kookles met marktbezoek en een tocht in een mandboot. Vraag of de transfer vanaf jouw hotel inbegrepen is en meld allergieën vooraf.",
        "da-nang",
      ],
      [
        "Middag in de oude stad",
        "Begin bij de Japanse brug en kies een paar historische huizen. Spreek met de chauffeur een herkenbaar punt buiten de voetgangerszone af. Stuur elkaar een kaartspeld.",
        "privevervoer-en-tickets",
      ],
      [
        "Avond aan de Hoai",
        "Een boottocht tussen de lampionnen en de voorstelling Hoi An Memories zijn verschillende activiteiten. Kijk bij een combinatie naar de aanvangstijd, zitplaats en terugrit.",
        "rondreis-vietnam",
      ],
    ],
    faq: [
      [
        "Hoe combineer ik kleding laten maken en eten in Hoi An?",
        "Plan de eerste afspraak vroeg in je verblijf en leg de pasbeurt en ophaaltijd vast. Spreek bij een kookles vooraf af welke ingrediënten je vermijdt. Vraag bij een allergie expliciet naar vissaus, pinda’s en gedeelde pannen.",
      ],
      [
        "Is één avond in Hoi An genoeg?",
        "Voor een wandeling en diner wel. Wil je ook koken of naar de Chameilanden, reserveer dan een extra dag. Een zeetocht kan bij onrustig weer veranderen.",
      ],
      [
        "Hoe kom ik na de show terug naar Da Nang?",
        "Geef bij de aanvraag de eindtijd en exacte uitgang door. Vraag hoeveel wachttijd is inbegrepen en wat een later vertrek kost.",
      ],
    ],
  },
  {
    slug: "hue",
    name: "Hue",
    title: "Naar Hue per trein of via de Hai Vanpas",
    intro:
      "Kies de dagtrein voor het uitzicht over de kust. Wil je onderweg uitstappen bij Lang Co of reis je met veel bagage, vergelijk dan een privéauto met afgesproken stops.",
    slides: [7, 9],
    target: "central",
    cards: [
      [
        "Met de trein uit Da Nang",
        "Kijk waar je plaatsbewijs begint en eindigt. Een rit naar het station, het treinbiljet en vervoer vanaf station Hue zijn drie aparte onderdelen. Controleer wat de excursie dekt.",
        "da-nang",
      ],
      [
        "Met de auto over de pas",
        "Vraag of de offerte de bergweg of de tunnel betreft. Bij slecht zicht kan de tunnel verstandiger zijn. Spreek af hoeveel stops, tol en bagage zijn inbegrepen.",
        "privevervoer-en-tickets",
      ],
      [
        "Een nacht in Hue",
        "Bezoek de citadel vroeg. Combineer later de Thien Mu-pagode met één keizerlijk graf. Met een overnachting hoef je na de treinrit niet alle monumenten vóór de terugrit te zien.",
        "rondreis-vietnam",
      ],
    ],
    faq: [
      [
        "Kan ik mijn koffers meenemen op een excursie naar Hue?",
        "Een retourtocht vanuit Da Nang is geen verhuistransfer. Geef het aantal koffers en je volgende hotel door en laat een enkele rit schriftelijk bevestigen.",
      ],
      [
        "Hoe beperk ik het lopen in de citadel?",
        "Kies vooraf de belangrijkste gebouwen en vraag waar je kunt rusten. Meld trap- of rolstoelbeperkingen voordat je een gids of voertuig vastlegt.",
      ],
    ],
  },
  {
    slug: "phu-quoc",
    name: "Phu Quoc",
    title: "Phu Quoc met kinderen of met z’n tweeën",
    intro:
      "Kies je hotel aan de hand van de uitstap die je het liefst maakt. Het noorden met de safari en het zuiden met de kabelbaan liggen ver uit elkaar.",
    slides: [14, 12, 16, 13, 17, 15],
    target: "phu-quoc",
    cards: [
      [
        "Noord · safari of Grand World",
        "Houd een halve dag vrij voor het park. Spreek de terugrit apart af als je na afloop bij Grand World blijft. Controleer welke attracties een eigen kaartje vragen.",
        "privevervoer-en-tickets",
      ],
      [
        "Zuid · Hon Thom",
        "Kies tussen een route over land en een combinatie met een speedboot. De kabelbaanrit duurt circa een kwartier, exclusief wachten. Vraag naar onderhoud en de opening van Aquatopia.",
        "beste-reistijd",
      ],
      [
        "Vrije dag bij je hotel",
        "Heb je al een strandpakket met transfer? Boek dan alleen de ontbrekende excursie. Vraag met je hotelnaam of het ophaalpunt binnen het standaardgebied ligt.",
        "rondreis-vietnam",
      ],
    ],
    faq: [
      [
        "Hoe kies ik een uitstap met dieren?",
        "Vraag naar afstand tot de dieren, verblijfsruimte en de mogelijkheid om zonder aanraken of voeren te kijken. Laat zeesterren in het water liggen. Kies bij twijfel een strandwandeling.",
      ],
      [
        "Phu Quoc of Da Nang in juli?",
        "Da Nang geeft doorgaans meer kans op strandweer. Op Phu Quoc valt juli in de regentijd. Kies daar een hotel waar je ook op een natte dag prettig zit.",
      ],
      [
        "Wat gebeurt er als de boot niet vaart?",
        "De kapitein kan de route aanpassen. Vraag vooraf welke alternatieven, omboekingskosten en annuleringsvoorwaarden gelden. Plan geen eilandtocht vlak voor je vlucht.",
      ],
    ],
  },
  {
    slug: "noord-vietnam",
    name: "Noord-Vietnam",
    title: "Van Hanoi naar Ninh Binh, Ha Long of Sa Pa",
    intro:
      "Voor één vrije dag vanuit Hanoi kies je tussen de roeiboten van Ninh Binh en een cruise op de Ha Longbaai. Trek voor Sa Pa minstens twee dagen uit.",
    slides: [0, 18, 2, 3, 4, 1],
    target: "north",
    cards: [
      [
        "Ninh Binh · varen of klimmen",
        "Combineer Hoa Lu met Tam Coc voor een tocht langs rijstvelden. Kies Bai Dinh en Trang An voor tempels en grotten. De klim bij Mua telt zo’n 500 treden. Bespreek een alternatief als je die overslaat.",
        "rondreis-vietnam",
      ],
      [
        "Ha Long · tijd op het water",
        "Vergelijk vaartijd in plaats van totale dagduur. De rit vanuit Hanoi telt mee in je dag. Vraag of kajak, bamboeboot en lunch bij de gekozen boot horen.",
        "privevervoer-en-tickets",
      ],
      [
        "Sa Pa · wandelen in de bergen",
        "In Cat Cat loop je heen en terug circa zes kilometer. Na de kabelbaan naar Fansipan kunnen nog veel treden volgen. In mistig weer is het uitzicht onzeker.",
        "beste-reistijd",
      ],
    ],
    faq: [
      [
        "Met de nachttrein of over de weg naar Sa Pa?",
        "De trein brengt je naar Lao Cai. Reken de rit van het station naar Sa Pa apart mee. Controleer het aantal bedden per coupé en de aankomsttijd. Met een auto kun je een hoteladres afspreken en rustpauzes inplannen.",
      ],
      [
        "Kan ik vanaf Noi Bai meteen door naar de cruise?",
        "De boot heeft een vaste inscheeptijd. Houd rekening met paspoortcontrole, bagage en de rit naar de haven. Een overnachting vooraf geeft meer ruimte.",
      ],
      [
        "Zijn de prijzen voor het noorden definitief?",
        "Nee. Geef de hotelwijk, gewenste groepsgrootte en datum door. Vraag bij Sa Pa ook naar het kamertype en bij Ha Long naar het schip.",
      ],
    ],
  },
  {
    slug: "zuid-vietnam",
    name: "Zuid-Vietnam",
    title: "Van Ho Chi Minhstad naar de Mekongdelta of de kust",
    intro:
      "Heb je twee volle dagen in Ho Chi Minhstad? Houd er één vrij voor de stad en kies voor de andere een uitstap naar de Mekongdelta. Voor strand zijn een paar extra nachten prettiger.",
    slides: [5, 21],
    target: "services",
    cards: [
      [
        "Aankomst in Ho Chi Minhstad",
        "Neem de luchthavencode van je ticket over. SGN is Tan Son Nhat. Gebruik Long Thanh alleen als je luchtvaartmaatschappij dat voor jouw vlucht bevestigt. Vraag een prijs voor jouw adres.",
        "privevervoer-en-tickets",
      ],
      [
        "Ho Tram of Mui Ne",
        "In Ho Tram kun je vooral bij het resort blijven. Voor Mui Ne loont het om extra tijd voor de weg en een vroege duintocht te reserveren. Combineer beide niet op één transferdag.",
        "rondreis-vietnam",
      ],
      [
        "Phuoc An (zuiden)",
        "Stuur de naam van het schip, de terminal, de tijd waarop je van boord mag en de uiterste terugkeertijd. Laat bevestigen of de chauffeur bij de kade of buiten de haven wacht.",
        "beste-reistijd",
      ],
    ],
    faq: [
      [
        "Hoe kies ik een dag in de Mekongdelta?",
        "Kijk naar de vertrekplaats van de boot en hoeveel tijd je op het water doorbrengt. Voor een dag vanuit de stad kun je naar Ben Tre kijken. Voor een vroege drijvende markt bij Can Tho is een overnachting ter plaatse praktischer. Vraag apart naar de haalbaarheid en een prijs.",
      ],
      [
        "Gelden de prijzen uit Da Nang ook in het zuiden?",
        "Nee. Vraag een aparte offerte met route, bagage, tol, eventuele haventoegang en wachttijd. Het overzicht voor Chan May geldt niet voor Phuoc An.",
      ],
      [
        "Kan ik vanaf het schip naar Ho Chi Minhstad?",
        "Dat hangt af van de ligplaats, het verkeer en de vertrektijd. Bespreek een korter alternatief en een ruime terugkeermarge voordat je boekt.",
      ],
    ],
  },
  {
    slug: "privevervoer-en-tickets",
    name: "Vervoer en tickets",
    title: "Privévervoer en tickets in Vietnam",
    intro:
      "Een prijs per auto geldt voor de rit. Een ticket geldt per bezoeker. Controleer eerst wat je hotel of excursie al dekt en tel alleen de ontbrekende onderdelen mee.",
    slides: [20, 11, 8, 10, 3],
    target: "services",
    cards: [
      [
        "Luchthaventransfer",
        "Stuur datum, vluchtnummer, terminal, hotel, aantal reizigers en koffers. Tel een buggy apart mee. Vraag om een kinderzitje met de juiste maat en wacht op bevestiging.",
        "noord-vietnam",
      ],
      [
        "Auto met chauffeur",
        "Noteer alle stops in volgorde en kies enkele rit of retour. Controleer wat er gebeurt bij vluchtvertraging, extra kilometers en langer wachten. Een chauffeur is geen gids.",
        "zuid-vietnam",
      ],
      [
        "Tickets en bereikbaarheid",
        "Controleer datum, leeftijd, lengte en of een buffet inbegrepen is. Bewaar tickets offline. Kijk vóór aankoop van een eSIM of je telefoon geschikt en simlockvrij is en of je een nummer nodig hebt.",
        "da-nang",
      ],
    ],
    faq: [
      [
        "Grab, bus, trein of privéauto?",
        "Vergelijk voor een korte stadsrit de actuele appprijs van Grab. Voor een vaste route met weinig bagage kan de bus voordelig zijn. Tel bij de trein vervoer van en naar het station mee. Vraag bij meerdere stops, veel koffers of een kinderzitje een totaalprijs voor een auto met chauffeur.",
      ],
      [
        "Hoe vergelijk ik de kosten met een excursie?",
        "Tel één retourrit, alle entrees en eventuele maaltijden op. Deel pas daarna door het aantal reizigers. Vergelijk met een excursie met dezelfde stops en controleer de gidstaal.",
      ],
      [
        "Waarom staat er prijs op aanvraag?",
        "De geldigheid van een tarief kan verstreken zijn of de aanbieder moet de prijs bevestigen. Vraag met de reisdatum een nieuw totaal in VND aan voordat je betaalt.",
      ],
    ],
  },
  {
    slug: "beste-reistijd",
    name: "Beste reistijd",
    title: "Beste reistijd voor Vietnam per regio",
    intro:
      "Kies eerst je vakantieperiode en dan de kust. In februari is Phu Quoc vaak een goede strandkeuze. In juli en augustus ligt Da Nang meer voor de hand.",
    slides: [9, 2, 14, 8, 1],
    target: "tours",
    cards: [
      [
        "Voorjaar 2027 · Nederland",
        "Adviesdata voor de voorjaarsvakantie zijn 13–21 februari in Zuid en 20–28 februari in Noord en Midden. Kijk voor het strand naar Phu Quoc. Rond Tet kunnen openingstijden en toeslagen afwijken.",
        "phu-quoc",
      ],
      [
        "Zomer 2027 · Nederland",
        "Noord heeft vakantie van 10 juli t/m 22 augustus, Midden van 17 juli t/m 29 augustus en Zuid van 24 juli t/m 5 september. Ga in Da Nang vroeg op pad en bewaar het heetste deel van de dag voor een pauze.",
        "da-nang",
      ],
      [
        "Zomer 2027 · Vlaanderen",
        "Gebruik voor Vlaanderen de Vlaamse schoolkalender, niet de Nederlandse regio-indeling. Plan buitenactiviteiten in het noorden met een uitwijkdag voor zware buien. Check de eigen schoolkalender voor je vluchten vastlegt.",
        "noord-vietnam",
      ],
    ],
    faq: [
      [
        "Wat als een storm of overstroming mijn route verandert?",
        "Volg de lokale waarschuwingen en ga niet door overstroomde straten. Neem eerst contact op met de vervoerder en daarna met je hotel en excursieaanbieder. Vraag per losse boeking om schriftelijke bevestiging van een alternatief, eventuele kosten en de terugbetalingsvoorwaarden.",
      ],
      [
        "Kun je in het najaar naar Hoi An?",
        "Ja, maar zware regen en hoogwater kunnen de oude stad en de wegen treffen. Volg lokale waarschuwingen en houd de planning flexibel. Boek geen boottocht zonder de weersvoorwaarden te kennen.",
      ],
      [
        "Is de meivakantie lang genoeg voor heel Vietnam?",
        "De Nederlandse meivakantie loopt van 24 april t/m 2 mei 2027. Sommige scholen plannen extra vrije dagen. Met één week ter plaatse zou ik één regio kiezen en geen drie binnenlandse vluchten plannen.",
      ],
    ],
  },
];
