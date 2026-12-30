type Plan = {
  name: string;
  topic: string;
  lead: string;
  action: string;
  target?: string;
  heading: string;
  cards: [string, string, string, string][];
};
export const plans: Record<string, Plan> = {
  "stredni-vietnam": {
    name: "Střední Vietnam",
    topic: "Da Nang, Hoi An and Hue",
    lead: "Ráno na Zlatém mostě, večer mezi lampiony? Z Da Nangu můžete poznat celé okolí bez každodenního balení. Vyberte si výlet, nebo jen auto a vstupenky.",
    target: "#central",
    action: "Porovnat výlety",
    heading: "Co se vejde do jednoho dne?",
    cards: [
      [
        "Ba Na Hills bez skupiny",
        "Chcete zůstat déle ve Francouzské vesnici? Porovnejte cenu zpátečního auta pro celou rodinu a lístků na lanovku pro každého s cenou výletu včetně dopravy.",
        "#tickets",
        "Vybrat vstupenky",
      ],
      [
        "Hoi An až po setmění",
        "Nechte si dopoledne na pláž. Odpoledne spojte Cam Thanh s procházkou starým městem. S řidičem si domluvte místo setkání mimo pěší zónu i čas návratu.",
        "#cars",
        "Porovnat trasy",
      ],
      [
        "Na Hue celý den",
        "Vlak nabízí výhledy na pobřeží, auto větší volnost při zastávkách. Při cestě s rodiči zvažte počet schodů a přestávky ve stínu.",
        "",
        "Domluvit vlastní tempo",
      ],
    ],
  },
  "phu-quoc": {
    name: "Phu Quoc",
    topic: "Phu Quoc excursion from our resort",
    lead: "Máte už zájezd a pár volných dnů u moře? Na jihu vás čekají ostrůvky a lanovka, na severu rybářské vesnice. Vyberte si jen to, co v zájezdu nemáte.",
    target: "#phu-quoc",
    action: "Výlet mimo resort",
    heading: "Na který konec ostrova vyrazit?",
    cards: [
      [
        "Jih po vodě",
        "Vyberte si klidnější plavbu nebo rychlý člun. Před rezervací porovnejte čas ve vodě, oběd a to, zda je v ceně i lanovka na Hon Thom.",
        "#phu-quoc",
        "Porovnat plavby",
      ],
      [
        "Sever s dětmi",
        "Na jeden den si zvolte jednu hlavní zastávku, třeba safari nebo Rach Vem. Na pláži nechte hvězdice ve vodě. Výlet přizpůsobte počasí.",
        "",
        "Naplánovat den na severu",
      ],
      [
        "Od dveří hotelu",
        "Nejdřív si u cestovní kanceláře ověřte transfer z letiště. Pro výlet nám napište název resortu. Ověříme svoz i případný příplatek mimo běžnou trasu.",
        "",
        "Ověřit vyzvednutí",
      ],
    ],
  },
  "ho-tram": {
    name: "Ho Tram",
    topic:
      "a private transfer from Ho Chi Minh City to Ho Tram and local day trips",
    lead: "Po ruchu Saigonu zpomalte na pobřeží. Naplánujte si cestu do resortu, jedno dopoledne v přírodě a odpoledne bez programu. Auto i zastávky domluvíme podle konkrétní trasy.",
    action: "Poptat odvoz do Ho Tramu",
    heading: "Z letiště k moři bez spěchu",
    cards: [
      [
        "Kdo vás vyzvedne?",
        "Po příletu na Tan Son Nhat (SGN) si nechte rezervu na odbavení. Pokud nemáte odvoz v zájezdu, pošlete číslo letu, název resortu, počet osob a kufrů.",
        "",
        "Ověřit cenu za celé auto",
      ],
      [
        "Binh Chau nebo Phuoc Buu",
        "Zvolte si termální prameny nebo kratší pobyt v lese. Než vyrazíte, ověřte přístup na trasu, provoz lázní a podmínky pro děti.",
        "",
        "Ověřit možnosti na místě",
      ],
      [
        "Návrat do Saigonu",
        "Před odletem počítejte s provozem u města. Čas odjezdu si nechte potvrdit podle konkrétního letu. Ceník aut z Da Nangu se na tuto trasu nevztahuje.",
        "#budget",
        "Přepočítat nabídku na Kč",
      ],
    ],
  },
};
export const extraFaq: Record<string, { q: string; a: string }[]> = {
  "stredni-vietnam": [
    {
      q: "Co když v Hoi Anu prší?",
      a: "Při silném dešti ověřte průjezdnost silnic a provoz lodí. Místo výletu na moře zvažte kurz vaření nebo muzeum v Da Nangu. Změny a případné doplatky domluvte předem.",
    },
    {
      q: "Je výhodnější auto, nebo organizovaný výlet?",
      a: "U auta přičtěte vstupné, jídlo a případného průvodce za každého. Výsledek porovnejte s cenou stejného programu pro celou skupinu. Samotný řidič nenahrazuje průvodce.",
    },
  ],
  "phu-quoc": [
    {
      q: "Můžu si koupit jen výlet, když už mám pobyt od cestovní kanceláře?",
      a: "Ano. Pošlete název hotelu, volný den a počet cestujících. Ověříme dostupnost výletu a místo odjezdu. Transfer z letiště neobjednávejte znovu, pokud ho už máte v ceně.",
    },
    {
      q: "Co když je na moři vítr?",
      a: "Kapitán může změnit trasu podle stavu moře. Zeptejte se na náhradní termín a storno podmínky ještě před platbou. Jako náhradní plán zvažte projížďku po ostrově.",
    },
  ],
  "ho-tram": [
    {
      q: "Je cena dopravy do Ho Tramu za osobu?",
      a: "Vyžádejte si nabídku na celé auto pro konkrétní trasu. Uveďte také kočárek, větší kufry a požadované dětské sedačky. Před platbou si potvrďte kapacitu, čekání a případné příplatky.",
    },
    {
      q: "Dá se Ho Tram spojit s Mui Ne?",
      a: "Přejezd mezi letovisky si nechte nacenit podle adres obou hotelů. Při krátkém pobytu ušetříte čas, když zůstanete na jednom místě.",
    },
  ],
};
