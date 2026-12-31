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
    title: "Vacanță în Vietnam pe cont propriu",
    intro:
      "Ai deja zborul și cazarea? Alege ce îți mai lipsește, de la transferul de la aeroport la o zi pe mare. Vezi ce plătești de persoană și ce poți împărți cu familia sau prietenii.",
    slides: [23, 24, 10, 7, 22, 21],
    target: "tours",
    cards: [
      [
        "O săptămână la plajă",
        "Dacă hotelul oferă transfer, păstrează-l. Pentru o zi liberă pe Phu Quoc alege între insulele din sud și o ieșire în nord. Verifică preluarea după numele hotelului.",
        "phu-quoc",
      ],
      [
        "Două săptămâni de explorat",
        "Pune pe hartă aeroportul de sosire și pe cel de întoarcere. Alege două regiuni dacă vrei să ai și dimineți fără bagaje de făcut.",
        "circuit-vietnam",
      ],
      [
        "Cât costă pentru toți?",
        "Adună mașina o singură dată, apoi biletele și mesele fiecăruia. Pentru copii, unele atracții folosesc înălțimea în locul vârstei.",
        "buget-vietnam",
      ],
    ],
    faq: [
      [
        "Cum adaptez o excursie pentru bunici și copii?",
        "Spune-ne cât puteți merge pe jos, dacă preferați să evitați treptele și la ce oră vreți să ajungeți înapoi. Puteți cere o singură oprire principală și o pauză de prânz. Verifică dacă programul este flexibil sau plecarea se face cu un grup la oră fixă.",
      ],
      [
        "Ce înseamnă o excursie privată?",
        "Cere în scris ca programul să fie doar pentru grupul tău. O mașină privată nu îți rezervă automat o barcă separată sau un ghid. La excursiile de grup pot veni și alți turiști.",
      ],
      [
        "Pot cere doar o excursie, fără hotel sau avion?",
        "Da. Trimite data și numele hotelului. Pentru o escală sau o plecare în aceeași zi, adaugă ora la care trebuie să fii înapoi.",
      ],
      [
        "Voi avea ghid în limba română?",
        "Pagina este în română. Limba ghidului depinde de serviciu și de dată. Cere confirmarea limbii și a eventualului supliment înainte de avans.",
      ],
    ],
  },
  {
    slug: "circuit-vietnam",
    name: "Circuit",
    title: "Circuit în Vietnam de 10, 14 sau 21 de zile",
    intro:
      "În zece zile poți combina Hanoi și coasta centrală fără o mutare zilnică. În două săptămâni adaugă sudul doar dacă zborul de întoarcere se potrivește cu traseul.",
    slides: [27, 3, 9, 19, 8, 5],
    target: "north",
    cards: [
      [
        "Zilele 1–4 · Hanoi",
        "Păstrează prima seară pentru cazare și o plimbare în cartierul vechi. A doua zi vizitează orașul. Alege apoi Ninh Binh sau o croazieră în Ha Long. Lasă o zi liberă înainte de mutare.",
        "nordul-vietnamului",
      ],
      [
        "Zilele 5–10 · Da Nang și Hoi An",
        "În ziua a cincea mergi spre Da Nang. Din aceeași bază poți vizita Hoi An într-o seară și Ba Na Hills în altă zi. Folosește ziua a noua pentru revenirea la aeroportul de plecare, dacă e în alt oraș.",
        "vietnam-central",
      ],
      [
        "Varianta de 14 zile",
        "Dacă pleci acasă din Ho Chi Minh, mergi în sud în ziua a zecea. Păstrează o zi pentru oraș și una pentru deltă. Cu zbor dus-întors din Hanoi, lasă timp să revii în nord înainte de ultima noapte.",
        "sudul-vietnamului",
      ],
    ],
    faq: [
      [
        "Ce adaug dacă am trei săptămâni?",
        "La cele 13 nopți ale traseului de două săptămâni adaugă 4 pe Phu Quoc la început, după sosirea în sud, 2 la Sa Pa înainte de ultima oprire în Hanoi și o noapte de rezervă în orașul de plecare. Verifică legăturile interne înainte să plătești hotelurile.",
      ],
      [
        "Cum împart nopțile dacă sosesc în Ho Chi Minh și plec din Hanoi?",
        "Pentru 10 zile la destinație, ai de obicei 9 nopți. Încearcă 3 în Ho Chi Minh, 3 în Hoi An și 3 în Hanoi. Aș lăsa Phu Quoc și Sa Pa pentru altă dată. La 14 zile adaugă două nopți în Hue și două la Ninh Binh, înainte de Hanoi. Scade separat nopțile petrecute în avion.",
      ],
      [
        "Există zbor direct din București spre Hanoi?",
        "Ruta anunțată de LOT pentru 31 martie 2027 este Varșovia–Hanoi. Din România presupune legătură la Varșovia. Verifică operarea pe data aleasă, timpul de escală și dacă bagajul ajunge direct la destinație.",
      ],
      [
        "Sunt incluse zborurile în acest circuit?",
        "Acesta este un exemplu de traseu. Poți cere separat serviciile locale. Nu considera zborurile, trenurile sau hotelurile incluse dacă nu apar în ofertă.",
      ],
      [
        "Merită trenul de noapte?",
        "Compară timpul de odihnă cu ora de sosire și accesul în cameră. Între Da Nang și Hue alege trenul de zi dacă vrei să vezi coasta.",
      ],
    ],
  },
  {
    slug: "nordul-vietnamului",
    name: "Nordul Vietnamului",
    title: "Din Hanoi spre Ha Long, Ninh Binh sau Sa Pa",
    intro:
      "Dacă ai o singură zi liberă, alege între croazieră în golf și o plimbare cu barca printre stâncile din Ninh Binh. Pentru Sa Pa, rezervă cel puțin două zile.",
    slides: [24, 0, 4, 22, 2, 3],
    target: "north",
    cards: [
      [
        "Ninh Binh · cât mergi pe jos?",
        "La Tam Coc stai în barcă aproximativ o oră și jumătate. La Trang An treci prin peșteri. Pentru priveliștea de la Mua sunt circa 500 de trepte. Întreabă unde poți face o pauză dacă nu urci.",
        "circuit-vietnam",
      ],
      [
        "Ha Long · timp pe apă",
        "Verifică portul, durata efectivă a navigării și dacă prânzul, caiacul sau barca de bambus sunt incluse. Nu lega îmbarcarea de un zbor internațional care ajunge în aceeași dimineață.",
        "transfer-si-bilete",
      ],
      [
        "Sa Pa · două zile la munte",
        "Traseul până la Cat Cat și înapoi însumează circa șase kilometri. La Fansipan rămân trepte după telecabină. Înainte de plecare verifică vizibilitatea și ia încălțăminte cu aderență.",
        "cand-sa-mergi",
      ],
    ],
    faq: [
      [
        "Pot pleca direct de la aeroportul Noi Bai?",
        "Cere preluare cu numărul zborului și adresa exactă. Transferul până la hotel și plecarea în excursie sunt servicii diferite. O întârziere la aterizare poate face imposibilă îmbarcarea.",
      ],
      [
        "Ce verific înainte să aleg o excursie din Hanoi?",
        "Cere numărul maxim de participanți, zona de preluare, tipul mașinii și ora estimată a revenirii. Pentru Sa Pa confirmă și camera. Prețul final se cere pentru data ta.",
      ],
    ],
  },
  {
    slug: "vietnam-central",
    name: "Vietnamul central",
    title: "Da Nang, Hoi An și Hue în patru zile",
    intro:
      "Alege Da Nang pentru plajă și acces la aeroport sau Hoi An pentru serile în centrul vechi. Păstrează o zi întreagă pentru Hue și alta pentru Podul de Aur.",
    slides: [10, 8, 6, 7, 9, 11],
    target: "central",
    cards: [
      [
        "Ziua 1 · sosire la Da Nang",
        "Trimite adresa hotelului, nu doar numele orașului. Lasă după-amiaza pentru plajă. Dacă alegi Munții de Marmură, întreabă câte trepte rămân pe traseu.",
        "transfer-si-bilete",
      ],
      [
        "Zilele 2 și 3 · Ba Na și Hoi An",
        "Într-o zi mergi la Podul de Aur. Compară biletul simplu cu varianta cu bufet și transport. A doua zi încearcă un atelier de gătit la Cam Thanh și o plimbare între lampioanele din Hoi An.",
        "buget-vietnam",
      ],
      [
        "Ziua 4 · Hue",
        "Pentru priveliști alege trenul de coastă. Pentru opriri la Lang Co sau o mutare cu bagaje cere o mașină pe sens. Pe ploaie discută alternativa prin tunel în locul pasului Hai Van.",
        "cand-sa-mergi",
      ],
    ],
    faq: [
      [
        "Cum schimb planul dacă se anunță furtună în Hoi An?",
        "Verifică întâi cu hotelul dacă drumul este deschis. Dacă sunt avertizări sau străzi inundate, amână deplasarea și evită barca. Cere separat șoferului, organizatorului și emitentului biletelor opțiunile de reprogramare și costurile. Confirmarea uneia dintre schimbări nu le acoperă automat pe celelalte.",
      ],
      [
        "Merită să merg la Ba Na Hills când este ceață?",
        "Podul poate fi acoperit de nori. Verifică vremea de pe munte și condițiile de schimbare a datei înainte să cumperi un bilet fix.",
      ],
      [
        "Pot vedea Hoi An Memories după plimbarea cu barca?",
        "Verifică ora spectacolului, timpul până la intrare și locul de întâlnire cu șoferul după spectacol. Plimbarea, biletul și întoarcerea nu sunt automat incluse împreună.",
      ],
    ],
  },
  {
    slug: "phu-quoc",
    name: "Phu Quoc",
    title: "Phu Quoc după ce ai rezervat zborul și hotelul",
    intro:
      "Înainte să cumperi o excursie verifică ce include voucherul. Dacă ai deja transfer și câteva zile la resort, organizează separat doar ieșirile pe care le dorești.",
    slides: [25, 23, 26, 13, 14, 16],
    target: "phu-quoc",
    cards: [
      [
        "Prima zi · de la PQC la hotel",
        "Caută pe voucher numele partenerului local și locul întâlnirii. Dacă lipsește transferul, cere o ofertă cu terminalul, hotelul și numărul bagajelor. Salvează confirmarea și harta offline.",
        "transfer-si-bilete",
      ],
      [
        "Nord · o zi cu familia",
        "Alege safari sau VinWonders ca activitate principală. Dacă rămâi în Grand World seara, stabilește dinainte cum te întorci. Verifică separat atracțiile cu plată.",
        "buget-vietnam",
      ],
      [
        "Sud · insule sau telecabină",
        "Pentru cine evită șalupa, compară traseul pe uscat până la An Thoi cu turul de snorkeling. Telecabina spre Hon Thom face circa 15 minute pe sens, fără coadă. Verifică programul Aquatopia.",
        "cand-sa-mergi",
      ],
    ],
    faq: [
      [
        "Pot rezerva dacă am venit cu un charter din România?",
        "Da, pentru zilele fără program. Verifică pe documentele tale dacă zborul are escală, ora locală de sosire și transferul inclus. Nu presupune că toate plecările din București sau Cluj au același traseu.",
      ],
      [
        "Ce fac dacă marea e agitată?",
        "Întreabă ce opriri se pot schimba și în ce condiții poți reprograma. Păstrează o zi pe uscat ca alternativă. Nu programa barca înaintea zborului de întoarcere.",
      ],
      [
        "Preluarea este inclusă la orice resort?",
        "Depinde de zona confirmată de organizator. Cere în scris punctul de întâlnire și eventualul supliment pentru hotelul tău.",
      ],
    ],
  },
  {
    slug: "sudul-vietnamului",
    name: "Sudul Vietnamului",
    title: "Ho Chi Minh, Delta Mekongului, Mui Ne și Ho Tram",
    intro:
      "Cu două zile întregi în Ho Chi Minh, rezervă una pentru oraș și una pentru deltă. Pentru litoral, merită să păstrezi câteva nopți în loc să faci drumul dus-întors într-o zi.",
    slides: [5, 21],
    target: "services",
    cards: [
      [
        "Sosire în oraș",
        "Copiază codul de aeroport de pe bilet. SGN înseamnă Tan Son Nhat. Folosește Long Thanh în plan doar dacă operatorul aerian confirmă acel aeroport pentru zborul tău. Evită să programezi o plecare fixă imediat după aterizare.",
        "transfer-si-bilete",
      ],
      [
        "Spre Mekong",
        "Pentru o zi din oraș compară distanța până la debarcader și timpul pe canale. Dacă vrei o piață plutitoare devreme la Can Tho, ia în calcul o noapte acolo. Cere confirmarea traseului disponibil.",
        "circuit-vietnam",
      ],
      [
        "Ho Tram sau Mui Ne?",
        "Ho Tram se potrivește unei pauze la resort. Pentru dunele din Mui Ne lasă loc unei dimineți libere. Cere separat prețul transferului din oraș și al întoarcerii la aeroport.",
        "buget-vietnam",
      ],
    ],
    faq: [
      [
        "Pot combina orașul cu Da Lat în două zile?",
        "Drumul până în zona montană ar ocupa o parte mare din timpul disponibil. Pentru două zile aș păstra orașul și o ieșire mai aproape. Dacă alegi Da Lat, tratează-l ca pe o etapă separată și verifică transportul înainte de rezervare.",
      ],
      [
        "Pot face o excursie din portul Phu My sau Phuoc An?",
        "Trimite numele navei, terminalul, ora debarcării și ora limită de revenire. Verifică accesul mașinii în port și păstrează o marjă pentru trafic. Confirmăm traseul după aceste detalii.",
      ],
      [
        "Pot folosi prețurile mașinilor din Da Nang?",
        "Nu. Pentru sud cere un calcul separat cu adresele, opririle, taxele de drum și așteptarea. Tarifele pentru portul Chan May nu se aplică în sud.",
      ],
    ],
  },
  {
    slug: "transfer-si-bilete",
    name: "Transferuri și bilete",
    title: "Transfer privat, bilete și eSIM în Vietnam",
    intro:
      "Pentru prima zi ai nevoie de adresa hotelului, un loc de întâlnire și o cale de contact. Rezervă o mașină numai după ce verifici dacă transferul apare pe voucher.",
    slides: [20, 11, 19, 3],
    target: "services",
    cards: [
      [
        "Înainte de zbor",
        "Trimite aeroportul, numărul zborului, data locală, adresa, numărul de pasageri și de valize. Menționează căruciorul separat. Pentru un scaun de copil cere confirmarea modelului potrivit.",
        "phu-quoc",
      ],
      [
        "La aterizare",
        "Activează datele conform instrucțiunilor eSIM. Înainte de cumpărare verifică dacă telefonul acceptă eSIM, când începe valabilitatea și dacă primești doar date sau și un număr. Păstrează adresa hotelului și în telefon, fără internet.",
        "circuit-vietnam",
      ],
      [
        "Înainte de prima excursie",
        "Compară transferul pe sens cu o cursă dus-întors. Pentru o zi cu mai multe opriri precizează ordinea și ora revenirii. Verifică dacă biletul de intrare acoperă și prânzul.",
        "vietnam-central",
      ],
    ],
    faq: [
      [
        "Bilet simplu sau excursie la Ba Na Hills?",
        "În lista de bilete, alege tariful pentru vizitatori internaționali dacă nu ești rezident local. Verifică dacă varianta include doar telecabina, un bufet sau un voucher de masă. Adaugă drumul dus-întors și compară cu excursia ghidată. Unele atracții din parc se plătesc separat.",
      ],
      [
        "Aterizez dimineața după un zbor de noapte. Unde îl găsesc pe șofer?",
        "Cere înainte de îmbarcare terminalul, ieșirea, numele de pe pancartă și telefonul de contact. Verifică limba în care poți vorbi cu șoferul. Dacă eSIM-ul nu s-a activat, folosește informațiile salvate offline. Întreabă hotelul dacă poți lăsa bagajele până la check-in și evită biletele cu oră fixă în prima dimineață.",
      ],
      [
        "Grab, autobuz sau mașină privată?",
        "Pentru o cursă scurtă verifică prețul în aplicație. Cu bagaje puține poți compara și autobuzul. Pentru mai multe opriri sau preluare la o oră fixă cere prețul întregii mașini, inclusiv așteptarea.",
      ],
      [
        "Ce fac dacă se schimbă ora zborului?",
        "Anunță echipa cu numărul zborului și ora nouă. Cere reconfirmarea întâlnirii și a eventualelor costuri. Nu presupune că timpul de așteptare este nelimitat.",
      ],
    ],
  },
  {
    slug: "cand-sa-mergi",
    name: "Când să mergi",
    title: "Când să mergi în Vietnam cu copiii în 2027",
    intro:
      "Pentru plajă în februarie ia în calcul Phu Quoc. În iulie sau august uită-te întâi la Da Nang. Sezoanele diferă între regiuni, așa că alege coasta după perioada în care aveți liber.",
    slides: [22, 9, 14, 0],
    target: "tours",
    cards: [
      [
        "Vacanța de schi",
        "În anul școlar 2026–2027, inspectoratele aleg o săptămână între 15 februarie și 7 martie 2027. Verifică datele județului sau ale Bucureștiului. Scade zilele de drum înainte să alegi câte excursii încap într-o săptămână.",
        "phu-quoc",
      ],
      [
        "Primăvară · orașe și mare",
        "În aprilie poți combina Hue cu Hoi An. La final de aprilie și început de mai verifică din timp disponibilitatea și suplimentele de sărbători din Vietnam. Păstrează prânzul pentru o pauză la umbră.",
        "vietnam-central",
      ],
      [
        "Vara și toamna",
        "Vara poate ploua mult în nord și pe Phu Quoc. În centru, toamna pot apărea furtuni și inundații. Păstrează o zi flexibilă și verifică avertizările înainte de drum.",
        "nordul-vietnamului",
      ],
    ],
    faq: [
      [
        "Ce fac dacă se anulează o ieșire pe mare?",
        "Cere organizatorului variantele pentru altă zi sau pentru un traseu pe uscat. Verifică separat condițiile fiecărei rezervări, inclusiv transportul și biletele.",
      ],
      [
        "O săptămână ajunge pentru trei regiuni?",
        "Cu copii, o singură bază și două excursii separate de zile de odihnă lasă mai mult timp la destinație. Trei regiuni înseamnă încă două mutări și risc de conexiuni ratate.",
      ],
    ],
  },
  {
    slug: "buget-vietnam",
    name: "Buget",
    title: "Cât costă excursiile în Vietnam în lei sau euro?",
    intro:
      "Începe cu suma în dong vietnamezi. Introdu mai jos cursul băncii și numărul de călători pentru o estimare în lei sau euro. Oferta în VND rămâne reperul pentru rezervare.",
    slides: [6, 17, 3, 1],
    target: "tours",
    cards: [
      [
        "Exemplu pentru o familie",
        "Pentru doi adulți și doi copii adună un transfer, două bilete de adult și numai biletele cerute pentru înălțimea fiecărui copil. Dacă alegi o excursie cu transfer inclus, scoate mașina din calcul.",
        "transfer-si-bilete",
      ],
      [
        "Card sau numerar?",
        "Păstrează numerar pentru piețe și cheltuieli mici. Verifică în aplicația băncii limitele de retragere și comisionul local al bancomatului. Dacă terminalul propune conversia în lei, compară suma cu plata în VND la cursul emitentului.",
        "circuit-vietnam",
      ],
      [
        "Înainte de avans",
        "Cere în scris prețul final, moneda de plată, suplimentele și condițiile de anulare. Dacă primești o solicitare neașteptată, verifică expeditorul pe canalele oficiale. Nu transmite coduri bancare prin chat.",
        "phu-quoc",
      ],
    ],
    faq: [
      [
        "Pot folosi Revolut în Vietnam?",
        "Acceptarea depinde de card, emitent și comerciant. Verifică limitele și comisioanele planului tău. Calculatorul nu confirmă acceptarea unui card sau a plății în RON ori EUR de către GoVietStay.",
      ],
      [
        "De ce nu apare prețul pentru data mea?",
        "Un tarif expirat sau un serviciu cu preț variabil necesită o ofertă. Trimite data și componența grupului. Suma medie pe persoană nu înlocuiește tariful pentru copii.",
      ],
    ],
  },
];
