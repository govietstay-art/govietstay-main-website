/**
 * GoVietStay Connect (/social): page copy in five languages.
 * Channel URLs never live here: they come from lib/ecosystemRegistry.ts.
 * English is the source; keep the other languages in step when it changes.
 */

export type ConnectLocale = "en" | "ru" | "it" | "de" | "zh-TW";

export const CONNECT_LOCALES: ConnectLocale[] = ["en", "ru", "it", "de", "zh-TW"];

export const CONNECT_PATH: Record<ConnectLocale, string> = {
  en: "/social",
  ru: "/ru/social",
  it: "/it/social",
  de: "/de/social",
  "zh-TW": "/tw/social",
};

export const CONNECT_LANG_NAME: Record<ConnectLocale, string> = {
  en: "English",
  ru: "Русский",
  it: "Italiano",
  de: "Deutsch",
  "zh-TW": "繁體中文",
};

export type PhotoId =
  | "group-sea-view"
  | "golden-bridge-group"
  | "airport-welcome"
  | "group-old-town"
  | "boat-trip"
  | "local-food"
  | "snorkelling"
  | "beach-family"
  | "cultural-visit"
  | "private-transfer"
  | "van-ride-2"
  | "local-help";

export type EcoId =
  | "private-tours"
  | "travel-kit"
  | "free-esim"
  | "visa"
  | "local-food"
  | "local-experiences"
  | "cruise"
  | "stories";

export type ConnectCopy = {
  brand: string;
  ogLocale: string;
  dateLocale: string;
  metaTitle: string;
  metaDescription: string;
  skip: string;
  nav: { contact: string; travellers: string; founder: string; verify: string; more: string };
  hero: { eyebrow: string; title: string; lead: string; verify: string; story: string; photoAlt: string };
  stats: { value: string; label: string }[];
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    whatsapp: string;
    telegram: string;
    line: string;
    email: string;
    bot: string;
    botBadge: string;
    humanBadge: string;
    open: string;
  };
  travellers: { eyebrow: string; title: string; lead: string; note: string; captions: Record<PhotoId, string> };
  founder: {
    eyebrow: string;
    title: string;
    role: string;
    paragraphs: string[];
    employersLabel: string;
    photoAlt: string;
  };
  follow: { eyebrow: string; title: string; lead: string; community: string };
  verify: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: { title: string; text: string }[];
    officialTitle: string;
    website: string;
    payExample: string;
    warning: string;
    policiesTitle: string;
    policies: { booking: string; payment: string; cancellation: string; privacy: string };
    policiesNote?: string;
    /** Pointer to the full official list on /social (Kakao and WeChat live there). */
    fullList?: string;
  };
  ecosystem: {
    eyebrow: string;
    title: string;
    lead: string;
    items: Record<EcoId, { name: string; text: string }>;
    websitesTitle: string;
    websites: { hotram: string; muine: string; saigon: string; phumy: string; longthanh: string };
  };
  save: { title: string; lead: string; vcard: string; qrAlt: string; scan: string };
  faq: { title: string; items: { q: string; a: string }[] };
  final: { title: string; text: string };
};

const en: ConnectCopy = {
  brand: "GoVietStay",
  ogLocale: "en_US",
  dateLocale: "en-GB",
  metaTitle: "GoVietStay Connect: official channels, real travellers, verified contacts",
  metaDescription:
    "Talk to the real GoVietStay team in Vietnam. Official WhatsApp, Telegram and LINE contacts, photos from real guests, the founder's story and how to check a payment link is genuine.",
  skip: "Skip to content",
  nav: { contact: "Contact", travellers: "Happy travellers", founder: "Founder", verify: "Verify us", more: "Ecosystem" },
  hero: {
    eyebrow: "GoVietStay Connect",
    title: "Travel with confidence. Talk to real people.",
    lead: "One place for every official GoVietStay channel. Message our local team in Vietnam, see real guests on real trips, and check that a contact or payment link is really ours.",
    verify: "Verify GoVietStay",
    story: "Meet the founder",
    photoAlt: "A group of GoVietStay guests on a day trip by the sea",
  },
  stats: [
    { value: "15+", label: "years in hospitality" },
    { value: "2024", label: "GoVietStay founded" },
    { value: "24/7", label: "support while you travel" },
    { value: "Da Nang", label: "local base in Vietnam" },
  ],
  contact: {
    eyebrow: "Talk to us",
    title: "Message a real person on our team",
    lead: "Choose the app you already use. A local team member replies, and we confirm itinerary, availability and total price in writing before you book or pay.",
    whatsapp: "Fastest for most travellers. Send your dates and plans.",
    telegram: "Our official Telegram account for direct messages.",
    line: "For travellers from Taiwan, in Traditional Chinese.",
    email: "For documents, invoices and longer requests.",
    bot: "Instant answers and trip tools in Telegram, any time.",
    botBadge: "AI assistant",
    humanBadge: "Real team",
    open: "Open",
  },
  travellers: {
    eyebrow: "Happy travellers",
    title: "Real guests. Real trips.",
    lead: "Every photo here comes from a GoVietStay trip: airport welcomes, island days, family outings and long lunches. No stock photos.",
    note: "Photos from GoVietStay trips and our own channels.",
    captions: {
      "group-sea-view": "A group day by the sea",
      "golden-bridge-group": "Golden Bridge, Ba Na Hills",
      "airport-welcome": "Airport welcome with flowers",
      "group-old-town": "Family group on a guided day",
      "boat-trip": "Island boat trip",
      "local-food": "Local food at a shared table",
      snorkelling: "Snorkelling day",
      "beach-family": "Family beach day",
      "cultural-visit": "Meeting local communities",
      "private-transfer": "Private transfer, door to door",
      "van-ride-2": "On the road together",
      "local-help": "Help on the ground",
    },
  },
  founder: {
    eyebrow: "The person behind GoVietStay",
    title: "Meet David Tran, our founder",
    role: "Founder, GoVietStay · Da Nang",
    paragraphs: [
      "David (Trần Trọng Thắng) has worked in hospitality for more than 15 years, in hotels and resorts that look after international guests every day.",
      "He started GoVietStay in 2024 with one idea: travellers in Vietnam should always have a trusted local person to ask, before the trip and while they are here.",
    ],
    employersLabel: "Hospitality experience includes",
    photoAlt: "David Tran, founder of GoVietStay",
  },
  follow: {
    eyebrow: "Follow us",
    title: "Our official social channels",
    lead: "Trip videos, travel tips and news from Vietnam. These are the only official GoVietStay profiles.",
    community: "Community group",
  },
  verify: {
    eyebrow: "Verify GoVietStay",
    title: "How to check it is really us",
    lead: "Scammers sometimes copy travel brands. Three quick checks keep you safe.",
    steps: [
      { title: "Check the channel", text: "We only use the channels on this page. If an account is not listed here, it is not GoVietStay." },
      { title: "Check the payment link", text: "Online payment links always open on govietstay.com/pay/ and show your booking and amount before you pay." },
      { title: "Get it in writing", text: "We confirm itinerary, availability and total price in writing before you pay. No mandatory shopping stops." },
    ],
    officialTitle: "Official contacts",
    website: "Website",
    payExample: "Payment pages",
    warning: "Someone asks you to pay elsewhere, or writes from an account not listed here? Message us on WhatsApp before you pay.",
    policiesTitle: "Our policies",
    policies: { booking: "Booking policy", payment: "Payment policy", cancellation: "Cancellation policy", privacy: "Privacy policy" },
  },
  ecosystem: {
    eyebrow: "GoVietStay ecosystem",
    title: "Everything we offer, in one place",
    lead: "Tours, travel tools and destination guides, all run by the same local team.",
    items: {
      "private-tours": { name: "Private tours & transfers", text: "Day tours, airport transfers and tickets with a local team." },
      "travel-kit": { name: "Vietnam Travel Kit", text: "Free checklists and tips before you fly." },
      "free-esim": { name: "Free eSIM", text: "Stay connected from the moment you land." },
      visa: { name: "Vietnam visa", text: "Help with your e-visa application." },
      "local-food": { name: "Local food guide", text: "Where and what locals really eat." },
      "local-experiences": { name: "Local experiences", text: "Cooking, crafts and countryside days." },
      cruise: { name: "Cruise shore excursions", text: "Private trips that fit your time in port." },
      stories: { name: "GoVietStay Stories", text: "Travel stories from our guests and team." },
    },
    websitesTitle: "Destination websites",
    websites: { hotram: "Ho Tram", muine: "Mui Ne", saigon: "Saigon", phumy: "Phuoc An cruise port", longthanh: "Long Thanh airport" },
  },
  save: {
    title: "Save GoVietStay to your phone",
    lead: "Add our contact card, or scan the code to open this page on your phone.",
    vcard: "Save contact card",
    qrAlt: "QR code for GoVietStay Connect",
    scan: "Scan to open on your phone",
  },
  faq: {
    title: "Questions travellers ask",
    items: [
      {
        q: "Is GoVietStay a real local company?",
        a: "Yes. GoVietStay is a travel support company based in Da Nang, Vietnam, founded in 2024 by David Tran, who has more than 15 years in hospitality.",
      },
      {
        q: "Who answers my messages?",
        a: "A real person on our local team answers WhatsApp, Telegram, LINE and email. Our Telegram bot is an AI assistant and is always labelled as one.",
      },
      {
        q: "How do I pay safely?",
        a: "Only pay after we confirm your trip in writing. Online payment links always open on govietstay.com/pay/ and show your booking before you pay.",
      },
      {
        q: "Which channel should I use?",
        a: "WhatsApp or Telegram work for most travellers. Travellers from Taiwan can use LINE. Use email for documents.",
      },
    ],
  },
  final: { title: "Ready to plan your trip?", text: "Send us your dates and ideas. A local team member will reply." },
};

const ru: ConnectCopy = {
  brand: "GoVietStay",
  ogLocale: "ru_RU",
  dateLocale: "ru-RU",
  metaTitle: "GoVietStay Connect: официальные каналы, реальные гости, проверенные контакты",
  metaDescription:
    "Напишите настоящей команде GoVietStay во Вьетнаме. Официальные WhatsApp и Telegram, фото реальных гостей, история основателя и как проверить, что ссылка на оплату настоящая.",
  skip: "Перейти к содержанию",
  nav: { contact: "Контакты", travellers: "Наши гости", founder: "Основатель", verify: "Проверка", more: "Экосистема" },
  hero: {
    eyebrow: "GoVietStay Connect",
    title: "Путешествуйте спокойно. Общайтесь с живыми людьми.",
    lead: "Все официальные каналы GoVietStay в одном месте. Напишите нашей местной команде во Вьетнаме, посмотрите на реальных гостей и проверьте, что контакт или ссылка на оплату действительно наши.",
    verify: "Проверить GoVietStay",
    story: "Об основателе",
    photoAlt: "Группа гостей GoVietStay на экскурсии у моря",
  },
  stats: [
    { value: "15+", label: "лет в гостеприимстве" },
    { value: "2024", label: "год основания GoVietStay" },
    { value: "24/7", label: "поддержка в поездке" },
    { value: "Дананг", label: "наша база во Вьетнаме" },
  ],
  contact: {
    eyebrow: "Связаться с нами",
    title: "Напишите живому человеку из команды",
    lead: "Выберите привычный мессенджер. Вам ответит сотрудник местной команды, а маршрут, наличие мест и итоговую цену мы подтверждаем письменно до бронирования и оплаты.",
    whatsapp: "Самый быстрый способ. Напишите даты и планы.",
    telegram: "Наш официальный аккаунт в Telegram для личных сообщений.",
    line: "Для путешественников из Тайваня, на китайском.",
    email: "Для документов, счетов и подробных запросов.",
    bot: "Мгновенные ответы и полезные инструменты в Telegram, круглосуточно.",
    botBadge: "ИИ-ассистент",
    humanBadge: "Живая команда",
    open: "Открыть",
  },
  travellers: {
    eyebrow: "Наши гости",
    title: "Реальные гости. Реальные поездки.",
    lead: "Все фото сделаны в поездках с GoVietStay: встречи в аэропорту, дни на островах, семейные прогулки и долгие обеды. Никаких стоковых фото.",
    note: "Фото из поездок GoVietStay и наших каналов.",
    captions: {
      "group-sea-view": "Групповая поездка к морю",
      "golden-bridge-group": "Золотой мост, Бана Хиллс",
      "airport-welcome": "Встреча в аэропорту с цветами",
      "group-old-town": "Семейная группа на экскурсии",
      "boat-trip": "Морская прогулка к островам",
      "local-food": "Местная кухня за общим столом",
      snorkelling: "День снорклинга",
      "beach-family": "Семейный день на пляже",
      "cultural-visit": "Знакомство с местными общинами",
      "private-transfer": "Индивидуальный трансфер от двери до двери",
      "van-ride-2": "Вместе в дороге",
      "local-help": "Помощь на месте",
    },
  },
  founder: {
    eyebrow: "Человек за GoVietStay",
    title: "Знакомьтесь: Дэвид Тран, основатель",
    role: "Основатель GoVietStay · Дананг",
    paragraphs: [
      "Дэвид Тран (Trần Trọng Thắng) работает в гостеприимстве более 15 лет, в отелях и курортах, которые каждый день принимают иностранных гостей.",
      "Он основал GoVietStay в 2024 году с одной идеей: у путешественника во Вьетнаме всегда должен быть надёжный местный человек, к которому можно обратиться до поездки и во время неё.",
    ],
    employersLabel: "Опыт работы в гостеприимстве",
    photoAlt: "Дэвид Тран, основатель GoVietStay",
  },
  follow: {
    eyebrow: "Подписывайтесь",
    title: "Официальные соцсети",
    lead: "Видео из поездок, советы и новости из Вьетнама. Это единственные официальные профили GoVietStay.",
    community: "Группа сообщества",
  },
  verify: {
    eyebrow: "Проверка GoVietStay",
    title: "Как убедиться, что это действительно мы",
    lead: "Мошенники иногда копируют туристические бренды. Три простые проверки защитят Вас.",
    steps: [
      { title: "Проверьте канал", text: "Мы используем только каналы с этой страницы. Если аккаунта здесь нет, мы не можем подтвердить, что это мы: перед оплатой напишите нам через канал с этой страницы." },
      { title: "Проверьте ссылку на оплату", text: "Ссылки на онлайн-оплату всегда открываются на govietstay.com/pay/ и показывают бронирование и сумму до оплаты." },
      { title: "Всё письменно", text: "Маршрут, наличие мест и итоговую цену мы подтверждаем письменно до оплаты. Без обязательных магазинов." },
    ],
    officialTitle: "Официальные контакты",
    website: "Сайт",
    payExample: "Страницы оплаты",
    warning: "Вас просят оплатить в другом месте или пишут с аккаунта, которого нет в списке? Напишите нам в WhatsApp до оплаты.",
    policiesTitle: "Наши правила",
    policies: { booking: "Правила бронирования", payment: "Правила оплаты", cancellation: "Правила отмены", privacy: "Политика конфиденциальности" },
    fullList: "Для гостей из Кореи и Китая у нас также есть KakaoTalk и WeChat. Полный список официальных контактов и проверка ссылок (на английском):",
  },
  ecosystem: {
    eyebrow: "Экосистема GoVietStay",
    title: "Всё, что мы предлагаем, в одном месте",
    lead: "Экскурсии, полезные инструменты и гиды по направлениям от одной местной команды.",
    items: {
      "private-tours": { name: "Индивидуальные экскурсии и трансферы", text: "Экскурсии, трансферы из аэропорта и билеты с местной командой." },
      "travel-kit": { name: "Дорожный набор", text: "Бесплатные чек-листы и советы перед вылетом." },
      "free-esim": { name: "Бесплатная eSIM", text: "Связь с первой минуты после посадки." },
      visa: { name: "Виза во Вьетнам", text: "Помощь с электронной визой." },
      "local-food": { name: "Гид по местной еде", text: "Где и что на самом деле едят местные." },
      "local-experiences": { name: "Местные впечатления", text: "Кулинария, ремёсла и дни в деревне." },
      cruise: { name: "Экскурсии для круизных туристов", text: "Индивидуальные поездки под время стоянки." },
      stories: { name: "GoVietStay Stories", text: "Истории наших гостей и команды." },
    },
    websitesTitle: "Сайты направлений",
    websites: { hotram: "Хо Трам", muine: "Муйне", saigon: "Сайгон", phumy: "Круизный порт Фыокан", longthanh: "Аэропорт Лонг Тхань" },
  },
  save: {
    title: "Сохраните GoVietStay в телефоне",
    lead: "Добавьте нашу визитку или отсканируйте код, чтобы открыть эту страницу на телефоне.",
    vcard: "Сохранить контакт",
    qrAlt: "QR-код страницы GoVietStay Connect",
    scan: "Отсканируйте, чтобы открыть на телефоне",
  },
  faq: {
    title: "Частые вопросы",
    items: [
      {
        q: "GoVietStay — настоящая местная компания?",
        a: "Да. GoVietStay — компания туристической поддержки из Дананга (Вьетнам), основанная в 2024 году Дэвидом Траном, у которого более 15 лет опыта в гостеприимстве.",
      },
      {
        q: "Кто отвечает на сообщения?",
        a: "В WhatsApp, Telegram, LINE и по почте отвечает живой сотрудник местной команды. Наш Telegram-бот — ИИ-ассистент, и он всегда так и обозначен.",
      },
      {
        q: "Как безопасно оплатить?",
        a: "Оплачивайте только после письменного подтверждения поездки. Ссылки на онлайн-оплату всегда открываются на govietstay.com/pay/ и показывают бронирование до оплаты.",
      },
      {
        q: "Какой канал выбрать?",
        a: "Большинству гостей удобны WhatsApp или Telegram. Гости из Тайваня могут писать в LINE. Документы лучше отправлять по почте.",
      },
    ],
  },
  final: { title: "Готовы спланировать поездку?", text: "Напишите нам даты и идеи. Вам ответит сотрудник местной команды." },
};

const it: ConnectCopy = {
  brand: "GoVietStay",
  ogLocale: "it_IT",
  dateLocale: "it-IT",
  metaTitle: "GoVietStay Connect: canali ufficiali, viaggiatori veri, contatti verificati",
  metaDescription:
    "Parla con il vero team di GoVietStay in Vietnam. Contatti ufficiali WhatsApp, Telegram e LINE, foto di ospiti reali, la storia del fondatore e come verificare un link di pagamento.",
  skip: "Vai al contenuto",
  nav: { contact: "Contatti", travellers: "Viaggiatori felici", founder: "Fondatore", verify: "Verificaci", more: "Ecosistema" },
  hero: {
    eyebrow: "GoVietStay Connect",
    title: "Viaggia tranquillo. Parla con persone vere.",
    lead: "Tutti i canali ufficiali di GoVietStay in un unico posto. Scrivi al nostro team locale in Vietnam, guarda ospiti veri in viaggi veri e verifica che un contatto o un link di pagamento sia davvero nostro.",
    verify: "Verifica GoVietStay",
    story: "Conosci il fondatore",
    photoAlt: "Un gruppo di ospiti GoVietStay in gita al mare",
  },
  stats: [
    { value: "15+", label: "anni nell'ospitalità" },
    { value: "2024", label: "nasce GoVietStay" },
    { value: "24/7", label: "assistenza durante il viaggio" },
    { value: "Da Nang", label: "la nostra base in Vietnam" },
  ],
  contact: {
    eyebrow: "Scrivici",
    title: "Scrivi a una persona vera del nostro team",
    lead: "Scegli l'app che usi già. Ti risponde una persona del team locale, e confermiamo per iscritto itinerario, disponibilità e prezzo totale prima che tu prenoti o paghi.",
    whatsapp: "Il modo più rapido. Mandaci date e programmi.",
    telegram: "Il nostro account Telegram ufficiale per i messaggi diretti.",
    line: "Per chi viaggia da Taiwan, in cinese tradizionale.",
    email: "Per documenti, fatture e richieste più lunghe.",
    bot: "Risposte immediate e strumenti di viaggio su Telegram, sempre.",
    botBadge: "Assistente IA",
    humanBadge: "Team vero",
    open: "Apri",
  },
  travellers: {
    eyebrow: "Viaggiatori felici",
    title: "Ospiti veri. Viaggi veri.",
    lead: "Ogni foto viene da un viaggio con GoVietStay: accoglienze in aeroporto, giornate in barca, gite in famiglia e lunghi pranzi. Niente foto di repertorio.",
    note: "Foto dai viaggi GoVietStay e dai nostri canali.",
    captions: {
      "group-sea-view": "Una giornata di gruppo al mare",
      "golden-bridge-group": "Golden Bridge, Ba Na Hills",
      "airport-welcome": "Accoglienza in aeroporto con i fiori",
      "group-old-town": "Gruppo di famiglie in gita guidata",
      "boat-trip": "Gita in barca tra le isole",
      "local-food": "Cucina locale a tavola insieme",
      snorkelling: "Giornata di snorkeling",
      "beach-family": "Giornata in spiaggia in famiglia",
      "cultural-visit": "Incontro con le comunità locali",
      "private-transfer": "Transfer privato porta a porta",
      "van-ride-2": "In viaggio insieme",
      "local-help": "Aiuto sul posto",
    },
  },
  founder: {
    eyebrow: "La persona dietro GoVietStay",
    title: "Ti presentiamo David Tran, il fondatore",
    role: "Fondatore, GoVietStay · Da Nang",
    paragraphs: [
      "David (Trần Trọng Thắng) lavora nell'ospitalità da più di 15 anni, in hotel e resort che accolgono ogni giorno ospiti internazionali.",
      "Ha fondato GoVietStay nel 2024 con un'idea semplice: chi viaggia in Vietnam deve avere sempre una persona del posto di cui fidarsi, prima del viaggio e durante la permanenza.",
    ],
    employersLabel: "Esperienza nell'ospitalità",
    photoAlt: "David Tran, fondatore di GoVietStay",
  },
  follow: {
    eyebrow: "Seguici",
    title: "I nostri canali social ufficiali",
    lead: "Video dei viaggi, consigli e novità dal Vietnam. Questi sono gli unici profili ufficiali di GoVietStay.",
    community: "Gruppo della community",
  },
  verify: {
    eyebrow: "Verifica GoVietStay",
    title: "Come capire che siamo davvero noi",
    lead: "A volte i truffatori copiano i marchi di viaggio. Tre controlli veloci ti proteggono.",
    steps: [
      { title: "Controlla il canale", text: "Usiamo solo i canali di questa pagina. Se un account non è qui, non possiamo confermare che siamo noi: prima di pagare scrivici tramite un canale di questa pagina." },
      { title: "Controlla il link di pagamento", text: "I link di pagamento online si aprono sempre su govietstay.com/pay/ e mostrano prenotazione e importo prima di pagare." },
      { title: "Tutto per iscritto", text: "Confermiamo per iscritto itinerario, disponibilità e prezzo totale prima del pagamento. Nessuna sosta obbligatoria nei negozi." },
    ],
    officialTitle: "Contatti ufficiali",
    website: "Sito web",
    payExample: "Pagine di pagamento",
    warning: "Qualcuno ti chiede di pagare altrove o ti scrive da un account che non è qui? Scrivici su WhatsApp prima di pagare.",
    policiesTitle: "Le nostre condizioni",
    policies: { booking: "Condizioni di prenotazione", payment: "Condizioni di pagamento", cancellation: "Condizioni di cancellazione", privacy: "Informativa sulla privacy" },
    fullList: "Per i viaggiatori da Corea e Cina abbiamo anche KakaoTalk e WeChat. Elenco completo dei contatti ufficiali e verifica dei link (in inglese):",
  },
  ecosystem: {
    eyebrow: "Ecosistema GoVietStay",
    title: "Tutto quello che offriamo, in un unico posto",
    lead: "Tour, strumenti di viaggio e guide alle destinazioni, gestiti dallo stesso team locale.",
    items: {
      "private-tours": { name: "Tour privati e transfer", text: "Escursioni, transfer dall'aeroporto e biglietti con un team locale." },
      "travel-kit": { name: "Vietnam Travel Kit", text: "Checklist e consigli gratuiti prima di partire." },
      "free-esim": { name: "eSIM gratuita", text: "Connesso dal momento in cui atterri." },
      visa: { name: "Visto per il Vietnam", text: "Aiuto con la domanda di e-visa." },
      "local-food": { name: "Guida al cibo locale", text: "Dove e cosa mangiano davvero i vietnamiti." },
      "local-experiences": { name: "Esperienze locali", text: "Cucina, artigianato e giornate in campagna." },
      cruise: { name: "Escursioni per crocieristi", text: "Gite private adatte al tempo in porto." },
      stories: { name: "GoVietStay Stories", text: "Racconti di viaggio dei nostri ospiti e del team." },
    },
    websitesTitle: "Siti delle destinazioni",
    websites: { hotram: "Ho Tram", muine: "Mui Ne", saigon: "Saigon", phumy: "Porto crociere di Phuoc An", longthanh: "Aeroporto di Long Thanh" },
  },
  save: {
    title: "Salva GoVietStay sul telefono",
    lead: "Aggiungi il nostro biglietto da visita o inquadra il codice per aprire questa pagina sul telefono.",
    vcard: "Salva il contatto",
    qrAlt: "Codice QR di GoVietStay Connect",
    scan: "Inquadra per aprire sul telefono",
  },
  faq: {
    title: "Domande dei viaggiatori",
    items: [
      {
        q: "GoVietStay è davvero un'azienda locale?",
        a: "Sì. GoVietStay è un'azienda di assistenza turistica con sede a Da Nang, in Vietnam, fondata nel 2024 da David Tran, che ha più di 15 anni di esperienza nell'ospitalità.",
      },
      {
        q: "Chi risponde ai miei messaggi?",
        a: "Su WhatsApp, Telegram, LINE ed email risponde una persona vera del nostro team locale. Il bot Telegram è un assistente IA ed è sempre indicato come tale.",
      },
      {
        q: "Come pago in sicurezza?",
        a: "Paga solo dopo che abbiamo confermato il viaggio per iscritto. I link di pagamento online si aprono sempre su govietstay.com/pay/ e mostrano la prenotazione prima di pagare.",
      },
      {
        q: "Quale canale conviene usare?",
        a: "WhatsApp o Telegram vanno bene per quasi tutti. Chi viaggia da Taiwan può usare LINE. Per i documenti usa l'email.",
      },
    ],
  },
  final: { title: "Pronto a organizzare il viaggio?", text: "Mandaci date e idee. Ti risponde una persona del team locale." },
};

const de: ConnectCopy = {
  brand: "GoVietStay",
  ogLocale: "de_DE",
  dateLocale: "de-DE",
  metaTitle: "GoVietStay Connect: offizielle Kanäle, echte Reisende, geprüfte Kontakte",
  metaDescription:
    "Schreiben Sie dem echten GoVietStay-Team in Vietnam. Offizielle WhatsApp-, Telegram- und LINE-Kontakte, Fotos echter Gäste, die Geschichte des Gründers und wie Sie einen Zahlungslink prüfen.",
  skip: "Zum Inhalt springen",
  nav: { contact: "Kontakt", travellers: "Zufriedene Gäste", founder: "Gründer", verify: "Echtheit prüfen", more: "Angebote" },
  hero: {
    eyebrow: "GoVietStay Connect",
    title: "Entspannt reisen. Mit echten Menschen sprechen.",
    lead: "Alle offiziellen Kanäle von GoVietStay an einem Ort. Schreiben Sie unserem Team vor Ort in Vietnam, sehen Sie echte Gäste auf echten Reisen und prüfen Sie, ob ein Kontakt oder Zahlungslink wirklich von uns stammt.",
    verify: "GoVietStay prüfen",
    story: "Den Gründer kennenlernen",
    photoAlt: "Eine Gruppe von GoVietStay-Gästen bei einem Ausflug am Meer",
  },
  stats: [
    { value: "15+", label: "Jahre in der Hotellerie" },
    { value: "2024", label: "Gründung von GoVietStay" },
    { value: "24/7", label: "Unterstützung während der Reise" },
    { value: "Da Nang", label: "unser Standort in Vietnam" },
  ],
  contact: {
    eyebrow: "Kontakt",
    title: "Schreiben Sie einem echten Menschen aus unserem Team",
    lead: "Wählen Sie die App, die Sie schon nutzen. Ein Mitarbeiter vor Ort antwortet, und wir bestätigen Reiseverlauf, Verfügbarkeit und Gesamtpreis schriftlich, bevor Sie buchen oder bezahlen.",
    whatsapp: "Am schnellsten. Schicken Sie uns Reisedaten und Pläne.",
    telegram: "Unser offizielles Telegram-Konto für Direktnachrichten.",
    line: "Für Reisende aus Taiwan, auf traditionellem Chinesisch.",
    email: "Für Dokumente, Rechnungen und ausführliche Anfragen.",
    bot: "Sofortige Antworten und Reise-Tools in Telegram, rund um die Uhr.",
    botBadge: "KI-Assistent",
    humanBadge: "Echtes Team",
    open: "Öffnen",
  },
  travellers: {
    eyebrow: "Zufriedene Gäste",
    title: "Echte Gäste. Echte Reisen.",
    lead: "Jedes Foto stammt von einer GoVietStay-Reise: Empfang am Flughafen, Bootstouren, Familienausflüge und lange Mittagessen. Keine Stockfotos.",
    note: "Fotos von GoVietStay-Reisen und aus unseren Kanälen.",
    captions: {
      "group-sea-view": "Gruppenausflug ans Meer",
      "golden-bridge-group": "Goldene Brücke, Ba Na Hills",
      "airport-welcome": "Empfang am Flughafen mit Blumen",
      "group-old-town": "Familiengruppe auf geführtem Ausflug",
      "boat-trip": "Bootstour zu den Inseln",
      "local-food": "Lokale Küche am gemeinsamen Tisch",
      snorkelling: "Schnorcheltag",
      "beach-family": "Familientag am Strand",
      "cultural-visit": "Begegnung mit lokalen Gemeinschaften",
      "private-transfer": "Privater Transfer von Tür zu Tür",
      "van-ride-2": "Gemeinsam unterwegs",
      "local-help": "Hilfe vor Ort",
    },
  },
  founder: {
    eyebrow: "Der Mensch hinter GoVietStay",
    title: "David Tran, unser Gründer",
    role: "Gründer, GoVietStay · Da Nang",
    paragraphs: [
      "David (Trần Trọng Thắng) arbeitet seit mehr als 15 Jahren in der Hotellerie, in Hotels und Resorts, die täglich internationale Gäste betreuen.",
      "2024 gründete er GoVietStay mit einer Idee: Wer in Vietnam reist, soll immer eine vertrauenswürdige Person vor Ort fragen können, vor der Reise und währenddessen.",
    ],
    employersLabel: "Erfahrung in der Hotellerie, unter anderem",
    photoAlt: "David Tran, Gründer von GoVietStay",
  },
  follow: {
    eyebrow: "Folgen Sie uns",
    title: "Unsere offiziellen Social-Media-Kanäle",
    lead: "Reisevideos, Tipps und Neuigkeiten aus Vietnam. Das sind die einzigen offiziellen Profile von GoVietStay.",
    community: "Community-Gruppe",
  },
  verify: {
    eyebrow: "GoVietStay prüfen",
    title: "So erkennen Sie, dass wir es wirklich sind",
    lead: "Betrüger kopieren manchmal Reisemarken. Drei kurze Prüfungen schützen Sie.",
    steps: [
      { title: "Kanal prüfen", text: "Wir nutzen nur die Kanäle auf dieser Seite. Steht ein Konto nicht hier, können wir nicht bestätigen, dass wir es sind: Schreiben Sie uns vor dem Bezahlen über einen Kanal auf dieser Seite." },
      { title: "Zahlungslink prüfen", text: "Online-Zahlungslinks öffnen sich immer auf govietstay.com/pay/ und zeigen Buchung und Betrag, bevor Sie bezahlen." },
      { title: "Alles schriftlich", text: "Reiseverlauf, Verfügbarkeit und Gesamtpreis bestätigen wir schriftlich vor der Zahlung. Keine Pflicht-Einkaufsstopps." },
    ],
    officialTitle: "Offizielle Kontakte",
    website: "Website",
    payExample: "Zahlungsseiten",
    warning: "Jemand bittet Sie, woanders zu zahlen, oder schreibt von einem Konto, das hier nicht steht? Schreiben Sie uns vor der Zahlung auf WhatsApp.",
    policiesTitle: "Unsere Richtlinien",
    policies: { booking: "Buchungsrichtlinie", payment: "Zahlungsrichtlinie", cancellation: "Stornierungsrichtlinie", privacy: "Datenschutzerklärung" },
    fullList: "Für Reisende aus Korea und China gibt es außerdem KakaoTalk und WeChat. Vollständige Liste der offiziellen Kontakte und Link-Prüfung (auf Englisch):",
    policiesNote: "Die Richtlinien sind auf Englisch verfügbar.",
  },
  ecosystem: {
    eyebrow: "GoVietStay-Angebote",
    title: "Alles, was wir anbieten, an einem Ort",
    lead: "Touren, Reise-Tools und Reiseziel-Guides, alles vom selben Team vor Ort.",
    items: {
      "private-tours": { name: "Private Touren und Transfers", text: "Tagestouren, Flughafentransfers und Tickets mit einem Team vor Ort." },
      "travel-kit": { name: "Vietnam Travel Kit", text: "Kostenlose Checklisten und Tipps vor dem Abflug." },
      "free-esim": { name: "Kostenlose eSIM", text: "Verbunden ab der Landung." },
      visa: { name: "Visum für Vietnam", text: "Hilfe beim E-Visum-Antrag." },
      "local-food": { name: "Guide zur lokalen Küche", text: "Wo und was Einheimische wirklich essen." },
      "local-experiences": { name: "Lokale Erlebnisse", text: "Kochen, Handwerk und Tage auf dem Land." },
      cruise: { name: "Landausflüge für Kreuzfahrtgäste", text: "Private Ausflüge passend zur Liegezeit." },
      stories: { name: "GoVietStay Stories", text: "Reisegeschichten unserer Gäste und unseres Teams." },
    },
    websitesTitle: "Reiseziel-Websites",
    websites: { hotram: "Ho Tram", muine: "Mui Ne", saigon: "Saigon", phumy: "Kreuzfahrthafen Phuoc An", longthanh: "Flughafen Long Thanh" },
  },
  save: {
    title: "GoVietStay im Handy speichern",
    lead: "Speichern Sie unsere Kontaktkarte oder scannen Sie den Code, um diese Seite auf dem Handy zu öffnen.",
    vcard: "Kontaktkarte speichern",
    qrAlt: "QR-Code für GoVietStay Connect",
    scan: "Scannen, um auf dem Handy zu öffnen",
  },
  faq: {
    title: "Häufige Fragen von Reisenden",
    items: [
      {
        q: "Ist GoVietStay ein echtes Unternehmen vor Ort?",
        a: "Ja. GoVietStay ist ein Reiseservice mit Sitz in Da Nang, Vietnam, 2024 gegründet von David Tran, der mehr als 15 Jahre Erfahrung in der Hotellerie hat.",
      },
      {
        q: "Wer beantwortet meine Nachrichten?",
        a: "Auf WhatsApp, Telegram, LINE und per E-Mail antwortet ein echter Mensch aus unserem Team vor Ort. Unser Telegram-Bot ist ein KI-Assistent und immer als solcher gekennzeichnet.",
      },
      {
        q: "Wie bezahle ich sicher?",
        a: "Zahlen Sie erst, wenn wir die Reise schriftlich bestätigt haben. Online-Zahlungslinks öffnen sich immer auf govietstay.com/pay/ und zeigen die Buchung vor der Zahlung.",
      },
      {
        q: "Welchen Kanal soll ich nutzen?",
        a: "WhatsApp oder Telegram passen für die meisten Reisenden. Reisende aus Taiwan können LINE nutzen. Für Dokumente nutzen Sie E-Mail.",
      },
    ],
  },
  final: { title: "Bereit, Ihre Reise zu planen?", text: "Schicken Sie uns Ihre Reisedaten und Ideen. Ein Mitarbeiter vor Ort antwortet Ihnen." },
};

const zhTW: ConnectCopy = {
  brand: "GoVietStay 越安心",
  ogLocale: "zh_TW",
  dateLocale: "zh-TW",
  metaTitle: "GoVietStay 越安心 Connect｜官方聯絡管道・真實旅客・身分查證",
  metaDescription:
    "直接聯絡 GoVietStay 越安心在越南的在地團隊。官方 LINE、WhatsApp、Telegram，真實旅客照片、創辦人故事，以及如何確認付款連結是真的。",
  skip: "跳到主要內容",
  nav: { contact: "聯絡我們", travellers: "旅客笑容", founder: "創辦人", verify: "查證身分", more: "服務總覽" },
  hero: {
    eyebrow: "GoVietStay Connect",
    title: "安心出發，找得到真人。",
    lead: "GoVietStay 越安心所有官方管道都在這裡。直接傳訊息給越南在地團隊，看看真實旅客的旅程，也能確認聯絡帳號或付款連結是不是我們的。",
    verify: "查證 GoVietStay",
    story: "認識創辦人",
    photoAlt: "GoVietStay 旅客在海邊一日遊的團體合照",
  },
  stats: [
    { value: "15+", label: "年飯店服務經驗" },
    { value: "2024", label: "GoVietStay 成立" },
    { value: "24/7", label: "旅途中隨時協助" },
    { value: "峴港", label: "越南在地據點" },
  ],
  contact: {
    eyebrow: "聯絡我們",
    title: "傳訊息給團隊裡的真人",
    lead: "用你平常用的 App 就好。由在地團隊成員回覆，行程、名額和總價都會先以文字確認，再請你預訂或付款。",
    whatsapp: "國際旅客最常用，傳日期和想法給我們。",
    telegram: "官方 Telegram 帳號，可直接私訊。",
    line: "台灣旅客首選，繁體中文溝通。",
    email: "適合寄送文件、收據和較長的需求。",
    bot: "Telegram 上的即時解答與旅遊工具，全天候可用。",
    botBadge: "AI 助理",
    humanBadge: "真人團隊",
    open: "開啟",
  },
  travellers: {
    eyebrow: "旅客笑容",
    title: "真實旅客，真實旅程。",
    lead: "每張照片都來自 GoVietStay 的旅程：機場接機、出海跳島、親子出遊和在地美食。沒有圖庫照片。",
    note: "照片來自 GoVietStay 旅程與官方社群。",
    captions: {
      "group-sea-view": "海邊團體一日遊",
      "golden-bridge-group": "巴拿山黃金佛手橋",
      "airport-welcome": "機場獻花接機",
      "group-old-town": "家族團導覽一日遊",
      "boat-trip": "出海跳島",
      "local-food": "在地美食一起吃",
      snorkelling: "浮潛日",
      "beach-family": "親子海灘日",
      "cultural-visit": "認識在地社區",
      "private-transfer": "私人包車門到門接送",
      "van-ride-2": "一路同行",
      "local-help": "在地即時協助",
    },
  },
  founder: {
    eyebrow: "GoVietStay 背後的人",
    title: "認識創辦人 David Tran",
    role: "GoVietStay 創辦人・峴港",
    paragraphs: [
      "David（陳仲勝，Trần Trọng Thắng）在飯店服務業超過 15 年，任職的飯店與度假村每天接待來自世界各地的旅客。",
      "他在 2024 年創立 GoVietStay，想法很簡單：在越南旅行的人，出發前和旅途中，都應該有一位信得過的在地人可以問。",
    ],
    employersLabel: "飯店服務經歷包括",
    photoAlt: "GoVietStay 創辦人 David Tran",
  },
  follow: {
    eyebrow: "追蹤我們",
    title: "官方社群帳號",
    lead: "旅程影片、旅遊建議和越南最新消息。以下是 GoVietStay 僅有的官方帳號。",
    community: "LINE 社群",
  },
  verify: {
    eyebrow: "查證 GoVietStay",
    title: "怎麼確認真的是我們",
    lead: "詐騙有時會冒用旅遊品牌。做好三個檢查，就能安心。",
    steps: [
      { title: "確認聯絡管道", text: "我們只使用本頁列出的管道。不在這裡的帳號，我們無法確認是 GoVietStay；付款前請先透過本頁的管道聯絡我們。" },
      { title: "確認付款連結", text: "線上付款連結一定開在 govietstay.com/pay/，付款前會顯示你的預訂內容和金額。" },
      { title: "一切以文字確認", text: "付款前，行程、名額和總價都會以文字確認。不安排強迫購物。" },
    ],
    officialTitle: "官方聯絡方式",
    website: "官方網站",
    payExample: "付款頁面",
    warning: "有人要你付款到其他地方，或用不在本頁的帳號聯絡你？付款前請先用 LINE 或 WhatsApp 跟我們確認。",
    policiesTitle: "服務條款",
    policies: { booking: "預訂政策", payment: "付款政策", cancellation: "取消政策", privacy: "隱私權政策" },
    fullList: "我們也為韓國與中國大陸旅客提供 KakaoTalk 和微信。完整的官方聯絡清單與連結查證（英文頁面）：",
  },
  ecosystem: {
    eyebrow: "GoVietStay 服務總覽",
    title: "我們提供的服務，一次看完",
    lead: "行程、旅遊工具和目的地攻略，全部由同一個在地團隊負責。",
    items: {
      "private-tours": { name: "私人行程與接送", text: "一日遊、機場接送和門票，由在地團隊安排。" },
      "travel-kit": { name: "越南旅遊工具包", text: "出發前的免費清單與建議。" },
      "free-esim": { name: "免費 eSIM", text: "一落地就能上網。" },
      visa: { name: "越南簽證", text: "協助申請電子簽證。" },
      "local-food": { name: "在地美食指南", text: "在地人真正吃什麼、去哪吃。" },
      "local-experiences": { name: "在地體驗", text: "料理、手作和鄉村一日遊。" },
      cruise: { name: "郵輪岸上觀光", text: "配合靠港時間的私人行程。" },
      stories: { name: "GoVietStay Stories", text: "旅客與團隊的旅行故事。" },
    },
    websitesTitle: "目的地網站",
    websites: { hotram: "何甘 Ho Tram", muine: "美奈", saigon: "西貢", phumy: "福安郵輪港", longthanh: "隆城機場" },
  },
  save: {
    title: "把 GoVietStay 存進手機",
    lead: "儲存我們的聯絡人名片，或掃描 QR Code 在手機上開啟本頁。",
    vcard: "儲存聯絡人",
    qrAlt: "GoVietStay Connect 的 QR Code",
    scan: "掃描後在手機開啟",
  },
  faq: {
    title: "旅客常見問題",
    items: [
      {
        q: "GoVietStay 是真正的在地公司嗎？",
        a: "是的。GoVietStay 是位於越南峴港的旅遊服務公司，2024 年由擁有 15 年以上飯店服務經驗的 David Tran 創立。",
      },
      {
        q: "誰會回覆我的訊息？",
        a: "LINE、WhatsApp、Telegram 和電子郵件都由在地團隊的真人回覆。Telegram 機器人是 AI 助理，並且一定會標示清楚。",
      },
      {
        q: "怎麼付款才安全？",
        a: "請在我們以文字確認行程後再付款。線上付款連結一定開在 govietstay.com/pay/，付款前會顯示你的預訂內容。",
      },
      {
        q: "該用哪個管道聯絡？",
        a: "台灣旅客建議用 LINE，也可以用 WhatsApp 或 Telegram。寄送文件請用電子郵件。",
      },
    ],
  },
  final: { title: "準備好規劃行程了嗎？", text: "傳給我們日期和想法，在地團隊成員會回覆你。" },
};

export const CONNECT_COPY: Record<ConnectLocale, ConnectCopy> = { en, ru, it, de, "zh-TW": zhTW };
