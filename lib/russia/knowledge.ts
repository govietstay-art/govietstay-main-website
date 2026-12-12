// Russian Knowledge Center "Вьетнам без забот" (Phase D) — structure and index only.
//
// This file does NOT hold a second copy of the articles. It is a map of what already exists
// (guides, Aktualno articles, Travel Kit, policies, south-subdomain guides) arranged by customer
// need, plus a small ledger of time-sensitive facts. Every volatile fact carries a public source,
// the date the team verified it and a review interval. ChatGPT owns research/verification;
// engineering owns this structure. Process: docs/ru-cis-2027/knowledge-center.md.
//
// Rules: never add a fact without `source` + `verifiedAt`; never invent a price, schedule or rule.
// Aktualno entries are derived from lib/aktualnoArticles.ts (title, excerpt, verifiedAt, sources).

import { aktualnoArticles } from "../aktualnoArticles";

export type CategoryId =
  | "visa" | "flights" | "money" | "esim" | "weather" | "areas" | "family" | "independent"
  | "longstay" | "transport" | "food" | "scams" | "health" | "cruise" | "budget";

export type NeedId = "before" | "arrived" | "family" | "solo" | "long" | "cruise";

export type Category = {
  id: CategoryId;
  title: string;
  /** The guest's question in their own words. */
  ask: string;
  short: string;
  needs: NeedId[];
  /** "ready" = enough verified pages; "growing" = thin, answer personally in Telegram. */
  state: "ready" | "growing";
};

export const NEEDS: { id: NeedId; title: string; hint: string }[] = [
  { id: "before", title: "Готовлюсь к поездке", hint: "Виза, деньги, связь, куда лететь" },
  { id: "arrived", title: "Уже во Вьетнаме", hint: "Первые часы, транспорт, помощь" },
  { id: "family", title: "Еду с детьми", hint: "Маршруты и районы для семьи" },
  { id: "solo", title: "Еду самостоятельно", hint: "Без тура: как всё устроить самому" },
  { id: "long", title: "Хочу пожить подольше", hint: "Зимовка, жильё, быт" },
  { id: "cruise", title: "Приплываю на лайнере", hint: "Порт, время, возврат на борт" },
];

export const CATEGORIES: Category[] = [
  { id: "visa", title: "Виза и въезд", ask: "Нужна ли виза и что можно заполнить заранее?", short: "Безвиз и e-visa по гражданству, добровольная декларация для Фукуока.", needs: ["before"], state: "ready" },
  { id: "flights", title: "Перелёты из России и СНГ", ask: "Как долететь из Москвы, Алматы, Минска, Ташкента?", short: "Рейсы на Фукуок и аэропорты юга. Проверяйте расписание перед покупкой.", needs: ["before", "long"], state: "growing" },
  { id: "money", title: "Деньги, ATM и оплата", ask: "Чем платить и где менять деньги?", short: "Обмен, наличные, курс для ориентира и способы оплаты наших услуг.", needs: ["before", "arrived", "solo", "long", "cruise"], state: "ready" },
  { id: "esim", title: "eSIM и интернет", ask: "Как получить связь с первой минуты?", short: "Бесплатная eSIM для групп в первой поездке и советы по связи.", needs: ["before", "arrived", "solo", "long"], state: "ready" },
  { id: "weather", title: "Погода и сезон", ask: "Когда и куда ехать, что делать в дождь?", short: "Сезоны по регионам, прогноз по городам, план на дождь.", needs: ["before", "arrived", "family", "long", "cruise"], state: "ready" },
  { id: "areas", title: "Пляжи и где жить", ask: "Какой район выбрать для отдыха?", short: "Районы Фукуока, пляжи, виллы и море.", needs: ["before", "family", "long"], state: "ready" },
  { id: "family", title: "Путешествие с детьми", ask: "Что подойдёт семье и как не устать?", short: "Спокойный темп, семейные маршруты и места.", needs: ["family"], state: "ready" },
  { id: "independent", title: "Самостоятельно", ask: "Как всё сделать самому, без тура?", short: "Что смотреть самому, как добраться, когда нужен гид.", needs: ["solo", "family"], state: "ready" },
  { id: "longstay", title: "Долгий отдых", ask: "Как провести неделями и месяцами?", short: "Зимовка у моря, жильё, быт, связь.", needs: ["long"], state: "growing" },
  { id: "transport", title: "Трансферы и транспорт", ask: "Как добраться из аэропорта и между городами?", short: "Встреча, частная машина, такси и Grab, межгород.", needs: ["before", "arrived", "family", "solo", "cruise"], state: "ready" },
  { id: "food", title: "Еда и культура", ask: "Что попробовать и как себя вести?", short: "Гастрогид, фразы, местные впечатления.", needs: ["arrived", "solo", "family"], state: "growing" },
  { id: "scams", title: "Как не попасть на обман", ask: "На что обратить внимание, чтобы не потерять деньги?", short: "Такси, обмен, предоплаты и безопасные способы оплаты.", needs: ["before", "arrived", "solo"], state: "ready" },
  { id: "health", title: "Помощь и экстренные номера", ask: "Что делать, если что-то случилось?", short: "Экстренные номера и куда писать. Врачей и клиники подбираем лично.", needs: ["arrived", "family", "long", "cruise"], state: "growing" },
  { id: "cruise", title: "Круизные туристы", ask: "Как успеть вернуться на лайнер?", short: "Порты Чан Мэй, Тьен Са, Фу Ми, Фуок Ан, Халонг.", needs: ["cruise"], state: "ready" },
  { id: "budget", title: "Бюджет и стоимость", ask: "Сколько это стоит и что входит?", short: "Что влияет на цену, предоплата и отмена. Цены — только по подтверждению.", needs: ["before"], state: "growing" },
];

export type EntryKind = "guide" | "aktualno" | "travel-kit" | "tour" | "policy" | "south";

export type Entry = {
  id: string;
  title: string;
  summary: string;
  href: string;
  external?: boolean;
  kind: EntryKind;
  cats: CategoryId[];
  /** Extra words people type (Russian + common transliteration). */
  keywords?: string;
  /** Date the team verified the practical facts on the page (YYYY-MM-DD), when known. */
  verifiedAt?: string;
};

const M = "https://muine.govietstay.com/ru";
const P = "https://phumy.govietstay.com/ru";
const L = "https://longthanh.govietstay.com/ru";

const manual: Entry[] = [
  // Visa and entry
  { id: "visa", title: "Виза во Вьетнам для России и Казахстана", summary: "Безвизовые сроки 2026–2027, e-visa и что проверить перед вылетом.", href: "/ru/visa-vietnam", kind: "guide", cats: ["visa"], keywords: "виза безвиз e-visa evisa паспорт въезд 45 дней 30 дней казахстан россия беларусь узбекистан", verifiedAt: "2026-12-12" },
  { id: "pq-prearrival", title: "Анкета перед прилётом во Вьетнам (PAI)", summary: "Что это такое и где заполнить на государственном сайте. Проверяйте статус перед вылетом.", href: "/ru/visa-vietnam", kind: "guide", cats: ["visa"], keywords: "декларация анкета PAI prearrival фукуок прилёт иммиграция", verifiedAt: "2026-12-12" },
  // Flights
  { id: "from-moscow", title: "Москва — Фукуок: рейсы и трансфер", summary: "Объявленные прямые рейсы, как проверить расписание, как добраться до отеля.", href: "/ru/phu-quoc/from-moscow", kind: "guide", cats: ["flights"], keywords: "москва аэрофлот прямой рейс шереметьево" },
  { id: "from-almaty", title: "Алматы — Фукуок", summary: "Рейсы зимнего сезона, аэропорт PQC, трансфер и районы.", href: "/ru/phu-quoc/from-almaty", kind: "guide", cats: ["flights"], keywords: "алматы казахстан air astana" },
  { id: "from-minsk", title: "Минск — Фукуок", summary: "Рейсы, виза и сезон для гостей из Беларуси.", href: "/ru/phu-quoc/from-minsk", kind: "guide", cats: ["flights", "visa"], keywords: "минск беларусь" },
  { id: "from-tashkent", title: "Ташкент — Фукуок", summary: "Прямые рейсы в расписании сезона, аэропорт PQC и трансфер.", href: "/ru/phu-quoc/from-tashkent", kind: "guide", cats: ["flights"], keywords: "ташкент узбекистан" },
  { id: "lth-airlines", title: "Авиакомпании и рейсы аэропорта Лонгтхань", summary: "Проверьте, из какого аэропорта юга вы вылетаете или прилетаете.", href: `${L}/airlines-and-flights`, external: true, kind: "south", cats: ["flights"], keywords: "лонгтхань long thanh LTH сайгон аэропорт" },
  { id: "lth-vs-sgn", title: "Лонгтхань или Таншоннят: LTH или SGN?", summary: "Чем отличаются два аэропорта Хошимина и как не ошибиться.", href: `${L}/long-thanh-vs-tan-son-nhat`, external: true, kind: "south", cats: ["flights", "transport"], keywords: "таншоннят sgn lth сайгон" },
  // Money
  { id: "tk-money", title: "Деньги во Вьетнаме", summary: "Справочный курс с источником и временем, правила обмена.", href: "/ru/travel-kit/money", kind: "travel-kit", cats: ["money", "scams"], keywords: "обмен доллары рубли донги курс банкомат atm снять наличные карта" },
  { id: "payment-policy", title: "Как оплатить услуги GoVietStay", summary: "Перевод VietQR, Wise или Revolut; PayPal и карта с комиссией до 4,4%.", href: "/ru/payment-policy", kind: "policy", cats: ["money", "budget", "scams"], keywords: "оплата предоплата paypal wise revolut vietqr карта российские карты", verifiedAt: "2026-12-11" },
  // eSIM
  { id: "free-esim", title: "Бесплатная eSIM для первой поездки", summary: "Одна eSIM на группу, 5 ГБ в день на 7 дней. Запрос до прилёта.", href: "/ru/free-vietnam-esim", kind: "guide", cats: ["esim"], keywords: "сим esim интернет связь подарок", verifiedAt: "2026-12-11" },
  { id: "tk-esim", title: "Запрос бесплатной eSIM в Travel Kit", summary: "Как отправить запрос в WhatsApp со своего телефона.", href: "/ru/travel-kit/esim", kind: "travel-kit", cats: ["esim"], keywords: "whatsapp запрос" },
  // Weather
  { id: "tk-weather", title: "Погода и план на дождь", summary: "Текущие условия для Дананга, Хойана, Хюэ и Фукуока и что делать, если мокро.", href: "/ru/travel-kit/weather", kind: "travel-kit", cats: ["weather"], keywords: "погода дождь прогноз температура" },
  { id: "pq-weather", title: "Погода на Фукуоке по сезонам", summary: "Когда ехать, море, ветер и пляжи по месяцам.", href: "/ru/phu-quoc/pogoda", kind: "guide", cats: ["weather", "areas"], keywords: "сезон фукуок ноябрь декабрь январь море ветер" },
  { id: "mn-weather", title: "Когда ехать в Муйне: погода, ветер и сезоны", summary: "Сезоны и ветер для отдыха и кайтсёрфинга.", href: `${M}/best-time-weather`, external: true, kind: "south", cats: ["weather", "longstay"], keywords: "муйне муине mui ne" },
  { id: "dn-rain", title: "Экскурсии в Дананге на русском: маршруты и дождь", summary: "Бана Хиллс, Хойан и Хюэ; что менять в плохую погоду.", href: "/ru/danang", kind: "guide", cats: ["weather", "independent"], keywords: "дананг дождь перенос" },
  // Areas and beaches
  { id: "pq-hub", title: "Фукуок: гид на русском", summary: "Районы острова, погода, дети, транспорт.", href: "/ru/phu-quoc", kind: "guide", cats: ["areas", "family", "independent"], keywords: "фукуок phu quoc остров" },
  { id: "pq-where", title: "Где остановиться на Фукуоке", summary: "Дыонг Донг, Лонг Бич, Онг Ланг, Sunset Town, Бай Тхом.", href: "/ru/phu-quoc/gde-ostanovitsya", kind: "guide", cats: ["areas"], keywords: "район отель жильё пляж long beach" },
  { id: "pq-first", title: "Фукуок впервые: что знать до поездки", summary: "Какой район выбрать, как спланировать трансфер и активности.", href: "/ru/phu-quoc/pervyy-raz", kind: "guide", cats: ["areas", "independent"], keywords: "первый раз новичок" },
  { id: "pq-where-go", title: "Куда поехать на Фукуоке по районам", summary: "Как объединять места, не тратя день на дорогу.", href: "/ru/phu-quoc/kuda-poehat", kind: "guide", cats: ["areas", "independent"], keywords: "маршрут районы grand world" },
  { id: "pq-villas", title: "Виллы с частным бассейном на Фукуоке", summary: "Как выбрать виллу для пар, семей и компаний.", href: "/ru/phu-quoc/villy-s-chastnym-basseynom", kind: "guide", cats: ["areas", "family", "longstay"], keywords: "вилла бассейн" },
  { id: "pq-sunset", title: "Sunset Town: шоу, мост Поцелуев, Хон Тхом", summary: "Пеший маршрут вечером и что уточнить заранее.", href: "/ru/phu-quoc/sunset-town", kind: "guide", cats: ["areas", "independent"], keywords: "закат мост поцелуев kiss bridge" },
  { id: "pq-honthom", title: "Хон Тхом: канатная дорога и Aquatopia", summary: "Где станция, что входит и последняя кабинка.", href: "/ru/phu-quoc/hon-thom", kind: "guide", cats: ["areas", "family", "independent"], keywords: "канатная дорога билеты" },
  { id: "pq-snorkel", title: "Снорклинг на Фукуоке", summary: "Южные острова и север, 3 или 4 острова, группа или частный катер.", href: "/ru/phu-quoc/snorkling", kind: "guide", cats: ["areas", "independent"], keywords: "снорклинг острова море" },
  { id: "pq-islands", title: "3 острова или 4 острова на Фукуоке", summary: "Чем отличаются программы и что спросить про катер.", href: "/ru/phu-quoc/3-ili-4-ostrova", kind: "guide", cats: ["areas", "independent"], keywords: "острова катер" },
  { id: "hoian", title: "Хойан за один день", summary: "Маршрут из Дананга, старый город и вечер.", href: "/ru/hoi-an", kind: "guide", cats: ["independent", "areas"], keywords: "хойан hoi an фонарики" },
  { id: "hue", title: "Хюэ из Дананга за один день", summary: "Перевал Хайван, лагуна, гробницы. Что реально успеть.", href: "/ru/hue", kind: "guide", cats: ["independent"], keywords: "хюэ hue цитадель" },
  { id: "honeymoon", title: "Медовый месяц во Вьетнаме", summary: "Спокойный ритм, особые места и вечера вдвоём.", href: "/ru/medovyy-mesyats-vo-vetname", kind: "guide", cats: ["areas"], keywords: "медовый месяц пары свадебное путешествие" },
  // Family
  { id: "pq-kids", title: "Фукуок с детьми: семейный гид", summary: "Safari, VinWonders, пляжи, морские прогулки и транспорт.", href: "/ru/phu-quoc/s-detmi", kind: "guide", cats: ["family"], keywords: "дети ребёнок семья safari vinwonders" },
  { id: "tk-family", title: "Планировщик семейной поездки", summary: "Гибкий маршрут по Дананге, Хойану и Хюэ; хранится в вашем браузере.", href: "/ru/travel-kit/family-planner", kind: "travel-kit", cats: ["family", "independent"], keywords: "семья планировщик" },
  { id: "lth-senior", title: "Спокойные поездки для пожилых и маломобильных", summary: "Меньше ходьбы и лестниц, короткие переезды.", href: `${L}/senior-friendly-travel`, external: true, kind: "south", cats: ["family"], keywords: "пожилые родители бабушка мобильность" },
  // Independent / tours
  { id: "pq-self", title: "Фукуок: что посмотреть самостоятельно за 3–7 дней", summary: "Северные парки, центр, Sunset Town, Хон Тхом.", href: "/ru/phu-quoc/chto-posmotret", kind: "guide", cats: ["independent"], keywords: "самостоятельно сам" },
  { id: "pq-7", title: "Фукуок на 7 дней", summary: "Маршрут по северу, югу, морю и пляжу.", href: "/ru/phu-quoc/7-dney", kind: "guide", cats: ["independent", "budget"], keywords: "неделя 7 дней маршрут" },
  { id: "pq-10", title: "Фукуок на 10 дней", summary: "Как распределить север, юг, море и отдых без спешки.", href: "/ru/phu-quoc/10-dney", kind: "guide", cats: ["independent", "longstay"], keywords: "10 дней маршрут" },
  { id: "pq-private", title: "Индивидуальные экскурсии на Фукуоке", summary: "Ваш отель, ваш темп, ваш маршрут.", href: "/ru/phu-quoc/individualnye-ekskursii", kind: "guide", cats: ["independent", "budget"], keywords: "частные экскурсии" },
  { id: "pq-ru-guide", title: "Русский гид на Фукуоке: как выбрать", summary: "Когда нужен русскоговорящий гид и что уточнить до брони.", href: "/ru/phu-quoc/russkiy-gid", kind: "guide", cats: ["independent", "budget"], keywords: "гид русскоязычный" },
  { id: "tours-pq", title: "Экскурсии Фукуока: программы и бронирование", summary: "Готовые программы с условиями; цена подтверждается до оплаты.", href: "/ru/tours/phu-quoc", kind: "tour", cats: ["budget", "independent"], keywords: "цена тур стоимость фукуок" },
  { id: "tours-bana", title: "Ba Na Hills: экскурсия из Дананга", summary: "Золотой мост, канатная дорога, что входит.", href: "/ru/tours/ba-na-hills", kind: "tour", cats: ["budget", "independent", "family"], keywords: "бана хиллс золотой мост" },
  { id: "tours-cham", title: "Остров Чам: экскурсия", summary: "Море и снорклинг; статус катеров проверяется в день выезда.", href: "/ru/tours/cham-island", kind: "tour", cats: ["budget", "independent"], keywords: "чам cham остров" },
  { id: "tours-coconut", title: "Кокосовый лес в Хойане", summary: "Корзинные лодки и вечерний Хойан.", href: "/ru/tours/hoi-an-coconut-forest", kind: "tour", cats: ["budget", "independent", "family"], keywords: "кокосовый лес" },
  { id: "tours-train", title: "Поезд Дананг — Хюэ", summary: "Живописная дорога вдоль побережья.", href: "/ru/tours/heritage-train-da-nang-hue", kind: "tour", cats: ["independent"], keywords: "поезд железная дорога" },
  { id: "group-deals", title: "Групповые предложения недели", summary: "Выгодные места в группе по актуальному расписанию.", href: "/ru/group-deals", kind: "tour", cats: ["budget"], keywords: "группа скидка дёшево" },
  { id: "fishing", title: "Морская рыбалка в Дананге и на Фукуоке", summary: "Выходы для опытных рыболовов и семей.", href: "/ru/morskaya-rybalka-danang-phu-quoc", kind: "guide", cats: ["independent"], keywords: "рыбалка" },
  { id: "local-exp", title: "Дананг: вечерние места и еда", summary: "Night Bites, городские впечатления и местная кухня.", href: "/ru/local-experiences/da-nang-night-bites-city-lights", kind: "tour", cats: ["food", "independent"], keywords: "ночная еда ужин кухня" },
  // Long stay
  { id: "mn-long", title: "Долгий отдых в Муйне", summary: "Жизнь у моря неделями и месяцами.", href: `${M}/long-stay`, external: true, kind: "south", cats: ["longstay"], keywords: "зимовка надолго месяц муйне" },
  { id: "mn-kite", title: "Кайтсёрфинг и пляжи Муйне", summary: "Сезон, школы и безопасность.", href: `${M}/kitesurfing-beaches`, external: true, kind: "south", cats: ["longstay", "areas"], keywords: "кайт кайтсёрфинг ветер" },
  { id: "mn-dunes", title: "Дюны Муйне", summary: "Белые или красные, рассвет или закат, джип или пешком.", href: `${M}/sand-dunes`, external: true, kind: "south", cats: ["independent", "areas"], keywords: "дюны песок" },
  { id: "mn-fairy", title: "Ручей Фей и рыбацкая деревня", summary: "Спокойное утро в Муйне.", href: `${M}/fairy-stream-fishing-village`, external: true, kind: "south", cats: ["independent", "food"], keywords: "ручей фей деревня" },
  // Transport
  { id: "dn-transfer", title: "Трансфер из аэропорта Дананга", summary: "Частная машина в отель, Хойан или Хюэ; встреча по данным рейса.", href: "/ru/transfer-danang", kind: "guide", cats: ["transport"], keywords: "такси аэропорт встреча машина" },
  { id: "pq-airport", title: "Трансфер из аэропорта Фукуока (PQC)", summary: "Что выбрать для Grand World, Bai Truong, Sunset Town.", href: "/ru/phu-quoc/aeroport-transfer", kind: "guide", cats: ["transport"], keywords: "аэропорт pqc" },
  { id: "pq-transport", title: "Транспорт на Фукуоке", summary: "Трансфер, такси или частный автомобиль; север и юг.", href: "/ru/phu-quoc/transport", kind: "guide", cats: ["transport", "independent"], keywords: "grab такси байк скутер" },
  { id: "tk-arrival", title: "Из аэропорта в отель", summary: "Что сделать до выхода из терминала. Список хранится на телефоне.", href: "/ru/travel-kit/arrival", kind: "travel-kit", cats: ["transport", "scams"], keywords: "прилёт аэропорт такси" },
  { id: "mn-from-saigon", title: "Из Сайгона в Муйне: машина, поезд или автобус", summary: "Сравнение способов добраться.", href: `${M}/saigon-to-mui-ne`, external: true, kind: "south", cats: ["transport"], keywords: "сайгон хошимин муйне" },
  { id: "lth-taxi", title: "Такси, Grab или трансфер из Лонгтханя", summary: "Что выбрать, чтобы не переплатить.", href: `${L}/taxi-grab-private-car`, external: true, kind: "south", cats: ["transport", "scams"], keywords: "grab такси лонгтхань" },
  { id: "lth-transfers", title: "Трансферы из Лонгтханя", summary: "Выбор автомобиля и ориентир по стоимости.", href: `${L}/airport-transfers`, external: true, kind: "south", cats: ["transport", "budget"], keywords: "трансфер лонгтхань" },
  { id: "lth-arrival", title: "Прилёт в Лонгтхань: памятка", summary: "Что сделать после посадки.", href: `${L}/arrival-guide`, external: true, kind: "south", cats: ["transport"], keywords: "прилёт" },
  { id: "lth-night", title: "Ночной прилёт и трансфер из Лонгтханя", summary: "Как спокойно добраться ночью.", href: `${L}/late-night-transfer`, external: true, kind: "south", cats: ["transport"], keywords: "ночью поздний рейс" },
  // Food and culture
  { id: "tk-food", title: "Гастрогид Вьетнама", summary: "Рестораны Дананга и Хойана, блюда Хюэ и Фукуока.", href: "/ru/travel-kit/food", kind: "travel-kit", cats: ["food"], keywords: "ресторан кухня блюда еда" },
  { id: "tk-phrases", title: "Вьетнамские фразы", summary: "Короткий разговорник крупным шрифтом.", href: "/ru/travel-kit/phrases", kind: "travel-kit", cats: ["food"], keywords: "разговорник язык" },
  { id: "lth-cooking", title: "Готовим и обедаем с вьетнамской семьёй", summary: "Домашний обед и мастер-класс на юге.", href: `${L}/vietnamese-family-cooking-experience`, external: true, kind: "south", cats: ["food"], keywords: "мастер-класс кухня" },
  // Scams
  { id: "tk-safety", title: "Безопасность и экстренные номера", summary: "113, 114, 115, 112 и практические предупреждения.", href: "/ru/travel-kit/safety", kind: "travel-kit", cats: ["scams", "health"], keywords: "обман мошенники безопасность скутер воровство полиция", verifiedAt: "2026-10-16" },
  { id: "booking-policy", title: "Условия бронирования", summary: "Что подтверждаем до оплаты и как проходит бронь.", href: "/ru/booking-policy", kind: "policy", cats: ["scams", "budget"], keywords: "условия бронь договор" },
  // Health / help
  { id: "pq-help", title: "Фукуок: бесплатная местная помощь", summary: "Русскоязычный гид по району, погоде и транспорту прямо на острове.", href: "/ru/phu-quoc-help", kind: "guide", cats: ["health"], keywords: "помощь на месте" },
  { id: "local-point", title: "Local Point: помощь на месте", summary: "Курсы валют, ИИ-маршруты и поддержка GoVietStay.", href: "/ru/local-point", kind: "guide", cats: ["health", "money"], keywords: "поддержка 24/7 аптека врач" },
  // Cruise
  { id: "cruise-hub", title: "Экскурсии из портов Чан Мэй и Тьен Са", summary: "Календарь лайнеров, встреча у порта, возврат на борт.", href: "/ru/cruise-port-shore-excursions", kind: "guide", cats: ["cruise"], keywords: "круиз лайнер порт чан мэй тьен са дананг" },
  { id: "cruise-all", title: "Береговые экскурсии во Вьетнаме: все порты", summary: "Халонг, Тьенша, Чанмэй, Фуми, Фыокан.", href: `${P}/vietnam-cruise-shore-excursions`, external: true, kind: "south", cats: ["cruise"], keywords: "халонг порты" },
  { id: "cruise-phumy", title: "Экскурсии из Фуми и Фыокан", summary: "Хошимин или Вунгтау — как выбрать.", href: `${P}/shore-excursions`, external: true, kind: "south", cats: ["cruise"], keywords: "фу ми фуми хошимин вунгтау" },
  { id: "cruise-back", title: "Фуми и Фыокан: возвращение на лайнер", summary: "Как закладывать время, чтобы успеть на борт.", href: `${P}/back-to-ship-planning`, external: true, kind: "south", cats: ["cruise"], keywords: "вернуться на борт опоздать корабль" },
  { id: "cruise-pickup", title: "Встреча круизных пассажиров в порту", summary: "Где вас встретят в Фуми и Фыокан.", href: `${P}/port-pickup`, external: true, kind: "south", cats: ["cruise", "transport"], keywords: "встреча порт" },
  { id: "cruise-tiensa", title: "Экскурсии из порта Тьенша: Дананг и Хойан", summary: "Программы на время стоянки.", href: `${P}/tien-sa-port-shore-excursions`, external: true, kind: "south", cats: ["cruise"], keywords: "тьенша тьен са" },
  { id: "cruise-halong", title: "Международный круизный порт Халонг", summary: "Экскурсии из порта Халонг.", href: `${P}/halong-international-cruise-port`, external: true, kind: "south", cats: ["cruise"], keywords: "халонг" },
  { id: "cruise-phuocan", title: "Порт Фыокан: экскурсии и частный трансфер", summary: "Новый порт у Вунгтау.", href: `${P}/phuoc-an-cruise-port`, external: true, kind: "south", cats: ["cruise"], keywords: "фыокан фуок ан" },
  // Rain / layover on the south
  { id: "lth-rain", title: "Что делать на юге в дождь перед вылетом", summary: "Закрытые и спокойные программы на день.", href: `${L}/rainy-day-experiences`, external: true, kind: "south", cats: ["weather"], keywords: "дождь юг" },
  { id: "lth-last-day", title: "Последний день во Вьетнаме перед вылетом", summary: "Как использовать день до рейса и не опоздать.", href: `${L}/one-last-day-in-vietnam`, external: true, kind: "south", cats: ["independent", "transport"], keywords: "последний день вылет" },
];

// Aktualno articles → categories. Titles, summaries, dates and sources come from the article data.
const AKTUALNO_CATS: Record<string, CategoryId[]> = {
  "first-day-in-danang-after-flight": ["independent", "transport"],
  "cham-island-status": ["weather", "independent"],
  "bana-hills-in-rain": ["weather", "family"],
  "russian-or-english-guide": ["independent", "budget"],
  "tour-or-combo": ["budget", "independent"],
  "hoi-an-two-experiences": ["independent", "food"],
  "support-for-kazakhstan-guests": ["independent", "scams"],
  "danang-in-rain": ["weather", "family"],
  "sunset-town-phu-quoc": ["areas", "independent"],
};

const aktualnoEntries: Entry[] = aktualnoArticles.map((a) => ({
  id: `aktualno-${a.slug}`,
  title: a.title,
  summary: a.excerpt,
  href: `/ru/aktualno/${a.slug}`,
  kind: "aktualno" as const,
  cats: AKTUALNO_CATS[a.slug] ?? ["independent"],
  keywords: `${a.location} ${a.categoryLabel}`,
  verifiedAt: a.verifiedAt,
}));

export const ENTRIES: Entry[] = [...manual, ...aktualnoEntries];

// -------- Time-sensitive facts: each one has a source, a verification date and a review interval.

export type Fact = {
  id: string;
  cat: CategoryId;
  /** One short sentence, exactly as published on the site. */
  text: string;
  source: { label: string; url: string };
  /** YYYY-MM-DD, the day the team (or ChatGPT's research) last checked the source. */
  verifiedAt: string;
  /** Re-verify within this many days. Rules and schedules change; shorter = riskier fact. */
  reviewDays: number;
  /** Where on the site the fact is shown, so an update touches every place. */
  usedOn: string[];
};

// Keep the original record ID so the review queue can replay this update.
export const PRE_ARRIVAL: Fact = {
  id: "pq-declaration", cat: "visa",
  text: "По сообщению от 30 сентября 2026 года, предварительная подача данных (PAI) добровольная и бесплатная. Если вы летите на Фукуок или в другой аэропорт Вьетнама, проверьте на официальном сайте, есть ли ваш аэропорт в списке и не изменились ли правила. Анкета не заменяет визу.",
  source: { label: "prearrival.immigration.gov.vn", url: "https://prearrival.immigration.gov.vn/" },
  verifiedAt: "2026-12-12", reviewDays: 30, usedOn: ["/ru", "/ru/visa-vietnam"],
};

export const FACTS: Fact[] = [
  { id: "visa-ru-45", cat: "visa", text: "Граждане России с обычным паспортом: до 45 дней без визы (с 15 марта 2025 по 14 марта 2028 года).", source: { label: "МИД Вьетнама, список безвизового въезда", url: "https://mofa.gov.vn/tin-chi-tiet/chi-tiet/viet-nam-39-s-visa-exemption-list-57163-596.html" }, verifiedAt: "2026-12-12", reviewDays: 30, usedOn: ["/ru", "/ru/visa-vietnam"] },
  { id: "visa-kz-30", cat: "visa", text: "Граждане Казахстана: до 30 дней за поездку, не более 90 дней за 180 дней.", source: { label: "МИД Вьетнама, список безвизового въезда", url: "https://mofa.gov.vn/tin-chi-tiet/chi-tiet/viet-nam-39-s-visa-exemption-list-57163-596.html" }, verifiedAt: "2026-12-12", reviewDays: 30, usedOn: ["/ru", "/ru/visa-vietnam"] },
  { id: "evisa-90", cat: "visa", text: "Для других паспортов и долгих поездок: e-visa до 90 дней оформляется на государственном сайте.", source: { label: "evisa.gov.vn", url: "https://evisa.gov.vn/" }, verifiedAt: "2026-12-12", reviewDays: 30, usedOn: ["/ru", "/ru/visa-vietnam"] },
  PRE_ARRIVAL,
  { id: "emergency", cat: "health", text: "Полиция 113, пожарные 114, скорая 115, поиск и спасение 112. Операторы отвечают по-вьетнамски.", source: { label: "GOV.UK: Vietnam travel advice, Getting help", url: "https://www.gov.uk/foreign-travel-advice/vietnam/getting-help" }, verifiedAt: "2026-12-12", reviewDays: 90, usedOn: ["/ru", "/ru/travel-kit/safety"] },
  { id: "rainy-season", cat: "weather", text: "В центральном Вьетнаме сезон дождей с сентября по декабрь, самые сильные дожди в октябре–декабре.", source: { label: "Официальный туристический портал Дананга", url: "https://danangfantasticity.com/en/weather-da-nang" }, verifiedAt: "2026-12-12", reviewDays: 180, usedOn: ["/ru/aktualno/danang-in-rain"] },
  { id: "dn-museums", cat: "weather", text: "Музеи Дананга на дождливый день: Музей скульптуры Тям, Музей Дананга, Музей изящных искусств; часы и билеты сверяются перед визитом.", source: { label: "Официальный туристический портал Дананга, билеты 2026", url: "https://danangfantasticity.com/en/news/plan-your-da-nang-journey-2026-updated-admission-prices-for-attractions-and-tourist-sites" }, verifiedAt: "2026-12-12", reviewDays: 60, usedOn: ["/ru/aktualno/danang-in-rain"] },
  { id: "sunworld", cat: "areas", text: "Цены на мост Поцелуев, шоу и комбо-билеты задаёт Sun World и они меняются; мы не называем сумму без подтверждения.", source: { label: "Sun World Hon Thom", url: "https://sunworld.vn/vi/hon-thom" }, verifiedAt: "2026-12-12", reviewDays: 30, usedOn: ["/ru/aktualno/sunset-town-phu-quoc"] },
  { id: "deposit-30", cat: "budget", text: "Для обычных экскурсий предоплата 30%, остальное позже. Исключения возможны только письменно после подтверждения.", source: { label: "GoVietStay: условия оплаты (подтверждено владельцем)", url: "/ru/payment-policy" }, verifiedAt: "2026-12-11", reviewDays: 90, usedOn: ["/ru", "/ru/payment-policy", "/ru/booking-policy"] },
  { id: "cancel-day-tour", cat: "budget", text: "Однодневные экскурсии: бесплатно за 24 часа и раньше, 50% за 12–24 часа, 100% менее чем за 12 часов или при неявке.", source: { label: "GoVietStay: условия отмены (подтверждено владельцем)", url: "/ru/cancellation-policy" }, verifiedAt: "2026-12-11", reviewDays: 90, usedOn: ["/ru", "/ru/cancellation-policy"] },
  { id: "paypal-fee", cat: "money", text: "PayPal или карта (если доступны): комиссия до 4,4%, показывается до оплаты. Перевод VietQR, Wise или Revolut — без комиссии GoVietStay.", source: { label: "GoVietStay: условия оплаты (подтверждено владельцем)", url: "/ru/payment-policy" }, verifiedAt: "2026-12-11", reviewDays: 90, usedOn: ["/ru", "/ru/payment-policy"] },
  { id: "esim-gift", cat: "esim", text: "Подарок группам в первой поездке: одна eSIM на группу, 5 ГБ в день на 7 дней. Запрос — до прилёта.", source: { label: "GoVietStay: условия подарка (подтверждено владельцем)", url: "/ru/free-vietnam-esim" }, verifiedAt: "2026-12-11", reviewDays: 90, usedOn: ["/ru", "/ru/free-vietnam-esim", "/ru/travel-kit/esim"] },
];

// -------- helpers (pure, used by the page, the search island, the JSON feed and tests)

export function factDueDate(f: Fact): string {
  const d = new Date(`${f.verifiedAt}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + f.reviewDays);
  return d.toISOString().slice(0, 10);
}

export function overdueFacts(today: string): Fact[] {
  return FACTS.filter((f) => factDueDate(f) < today);
}

/** Lowercase, ё→е, strip punctuation. */
import { norm } from "./norm";
export { norm };

/** Crude Russian stem: "виза/визы/визу" → "виз", "экскурсии/экскурсия" → "экску". */
function stem(w: string): string {
  if (w.length > 5) return w.slice(0, 5);
  return w.length >= 4 ? w.slice(0, w.length - 1) : w;
}
const STOP = new Set(["для", "как", "что", "или", "где", "при", "про", "нужно", "можно", "это", "мне", "надо", "без", "из", "на", "по"]);

export type Searchable = { id: string; type: "entry" | "fact"; title: string; text: string; href: string; cat: CategoryId };

export function buildIndex(): { entry: Entry | null; fact: Fact | null; hay: string }[] {
  const out: { entry: Entry | null; fact: Fact | null; hay: string }[] = [];
  for (const e of ENTRIES) out.push({ entry: e, fact: null, hay: norm(`${e.title} ${e.summary} ${e.keywords ?? ""}`).split(" ").map(stem).join(" ") });
  for (const f of FACTS) out.push({ entry: null, fact: f, hay: norm(`${f.text}`).split(" ").map(stem).join(" ") });
  return out;
}

export function searchKnowledge(query: string, index = buildIndex()) {
  const terms = norm(query).split(" ").filter((t) => t.length > 1 && !STOP.has(t)).map(stem);
  if (!terms.length) return [];
  const scored: { entry: Entry | null; fact: Fact | null; score: number }[] = [];
  for (const row of index) {
    let score = 0;
    for (const t of terms) {
      if (row.hay.includes(t)) score += row.entry && norm(row.entry.title).includes(t.slice(0, 4)) ? 3 : 1;
      else { score = 0; break; }
    }
    if (score > 0) scored.push({ entry: row.entry, fact: row.fact, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, 12);
}

export const entriesByCategory = (id: CategoryId) => ENTRIES.filter((e) => e.cats.includes(id));
export const factsByCategory = (id: CategoryId) => FACTS.filter((f) => f.cat === id);
