import { BANA_DEPARTURE } from "./russia/banaDeparture";

export type Locale = "en" | "ru";

export type TourLanding = {
  slug: string;
  image: string;
  title: string;
  eyebrow: string;
  promise: string;
  duration: string;
  location: string;
  adultPrice: number;
  childPrice: number;
  priceNote: string;
  highlights: string[];
  itinerary: string[];
  included: string[];
  excluded: string[];
  policies: string[];
  whyBook?: string[];
  faqs?: { question: string; answer: string }[];
  packing?: string[];
  reviews?: { name: string; quote: string; context?: string; image: string }[];
  addOns?: { id: string; title: string; price: number; description: string; notes: string[] }[];
};

const en: Record<string, TourLanding> = {
  "ba-na-hills": {
    slug: "ba-na-hills",
    image: "/tour/bana.jpg",
    title: "Ba Na Hills & Golden Bridge Tour",
    eyebrow: "Da Nang's iconic mountain experience",
    promise: "Golden Bridge, cable car, French Village and buffet—with clear local support from booking to hotel drop-off.",
    duration: "08:00–17:00 or 11:30–19:00",
    location: "Pickup in Da Nang",
    adultPrice: 1550000,
    childPrice: 1450000,
    priceNote: "From price. Final price depends on morning/afternoon option, meal package, travel date and current Sun World policy. We confirm the exact total before payment.",
    highlights: ["Golden Bridge photo time", "Round-trip cable car", "French Village", "Le Jardin D’Amour & Linh Ung Pagoda", "Fantasy Park free time", "Buffet meal according to package"],
    itinerary: ["Hotel pickup in Da Nang", "Cable car and panoramic mountain views", "Golden Bridge, gardens and pagoda", "Buffet meal according to selected option", "French Village and Fantasy Park", "Cable car down and hotel drop-off"],
    included: ["Hotel transfer", "English-speaking guide", "Round-trip cable car", "Golden Bridge admission", "Meal according to package", "Bottled water"],
    excluded: ["Wax Museum and Wine Cellar", "Prize games and selected paid activities", "Personal expenses"],
    policies: ["Children under 1m are normally free; current operator rules apply.", "Share every child's height before booking.", "Mountain weather can change quickly; bring a light jacket.", "Cancellation and refund terms are confirmed in writing before payment."],
  },
  "cham-island": {
    slug: "cham-island",
    image: "/tour/cham.jpg",
    title: "Cham Island Speedboat & Snorkeling Tour",
    eyebrow: "Sea, coral and island life near Hoi An",
    promise: "A smooth island day with speedboat, sightseeing, snorkeling, seafood lunch and local WhatsApp support.",
    duration: "07:30–15:30",
    location: "Pickup in Da Nang or Hoi An",
    adultPrice: 950000,
    childPrice: 800000,
    priceNote: "Joined-tour reference price. Exact pickup area, child policy, availability and sea conditions are confirmed before payment.",
    highlights: ["Round-trip speedboat", "Bai Lang Village & Marine Museum", "Hai Tang Pagoda", "Snorkeling equipment", "Seafood lunch at Bai Ong", "Beach time to swim or relax"],
    itinerary: ["Hotel pickup and transfer to Cua Dai Pier", "Speedboat to Cham Island", "Bai Lang sightseeing and Hai Tang Pagoda", "Snorkeling at the coral area", "Seafood lunch and beach time", "Return to the mainland and hotel drop-off"],
    included: ["Hotel pickup and drop-off", "English-speaking guide", "Round-trip speedboat", "Entrance tickets", "Snorkeling equipment", "Seafood lunch and water"],
    excluded: ["Personal expenses", "Additional beverages", "Optional sea activities not listed"],
    policies: ["Tour operation depends on official weather and sea-safety approval.", "Share every child's age and height before booking.", "Pickup surcharge may apply outside the standard area.", "If weather prevents operation, rescheduling or refund handling follows the written booking confirmation."],
    whyBook: [
      "English-language support before and during your trip",
      "Weather and sea conditions checked before departure",
      "Clear confirmation of your pickup time and location",
      "Exact total confirmed before payment",
      "Live GoVietStay WhatsApp support if plans change",
      "Help with individual requests, children and dietary needs",
    ],
    packing: [
      "Swimsuit, towel and a change of clothes",
      "Sunscreen and a hat",
      "A small waterproof bag",
      "Personal medication and motion-sickness medicine if needed",
    ],
    faqs: [
      { question: "Can I join if I cannot swim?", answer: "Yes. Tell us in advance and follow the guide’s instructions. Snorkeling is optional, so you may relax on the beach instead." },
      { question: "Is the tour suitable for children?", answer: "Yes, but you must provide each child’s age and height before booking. Participation also depends on the weather and sea conditions." },
      { question: "What happens if the sea is rough?", answer: "Safety is more important than the schedule. If the official operator cancels the departure, GoVietStay will offer rescheduling or handle a refund according to your written booking confirmation." },
      { question: "Where are guests picked up?", answer: "Standard pickup is available from selected areas of Da Nang and Hoi An. Send us your hotel name and we will confirm the exact time and any surcharge before payment." },
      { question: "Which language does the guide speak?", answer: "The standard joined tour normally has an English-speaking guide. Other language support may be arranged on request and is confirmed separately." },
      { question: "Is vegetarian food available?", answer: "Tell us about dietary requirements and allergies before confirmation. We will check the available menu with the operator." },
      { question: "Can I add Sea Walk or scuba diving on the day?", answer: "Do not rely on last-minute availability. Sea Walk and scuba diving have limited places and require advance confirmation. Share the chosen activity, travel date, participant ages and important health information before payment." },
    ],
    reviews: [
      {
        name: "Natalia",
        quote: "Good evening, everything was wonderful 💯 Special thanks to Anna 🌸",
        image: "/tour/cham-island/reviews/natalia-whatsapp.jpg",
      },
      {
        name: "Ekaterina",
        quote: "Yes, everything went well.",
        context: "After the trip, the guest needed help finding a nearby pharmacy, and GoVietStay continued supporting her on WhatsApp.",
        image: "/tour/cham-island/reviews/ekaterina-whatsapp.jpg",
      },
      {
        name: "GoVietStay guest",
        quote: "Everything was excellent. Thank you very much for such a good tour.",
        image: "/tour/cham-island/reviews/guest-whatsapp.jpg",
      },
    ],
    addOns: [
      {
        id: "sea-walk",
        title: "Sea Walk — underwater helmet walk",
        price: 900000,
        description: "Walk on the seabed wearing a special helmet with support from the operator’s team. Diving experience is normally not required.",
        notes: ["Added to the standard tour price", "Advance booking required", "Very limited availability", "Participants complete a health questionnaire"],
      },
      {
        id: "scuba",
        title: "Scuba diving with an instructor",
        price: 900000,
        description: "A tank dive with an instructor after a mandatory briefing and participation check.",
        notes: ["Added to the standard tour price", "Advance booking required", "Very limited availability", "Participation depends on health, weather and the instructor’s decision"],
      },
    ],
  },
};

const ru: Record<string, TourLanding> = {
  "ba-na-hills": {
    ...en["ba-na-hills"],
    title: "Экскурсия в Бана Хиллс и на Золотой мост",
    eyebrow: "Главная горная достопримечательность Дананга",
    promise: "Золотой мост, канатная дорога, Французская деревня и шведский стол — с местной поддержкой от бронирования до возвращения в отель.",
    duration: `${BANA_DEPARTURE.morning.hours} или ${BANA_DEPARTURE.evening.hours}`,
    location: "Трансфер из Дананга",
    priceNote: "Цена указана от. Итог зависит от времени экскурсии, питания, даты поездки и действующих правил Sun World. Точную сумму подтверждаем до оплаты.",
    highlights: ["Время для фото на Золотом мосту", "Канатная дорога туда и обратно", "Французская деревня", "Сады Le Jardin D’Amour и пагода Linh Ung", "Свободное время в Fantasy Park", "Шведский стол по выбранному пакету"],
    itinerary: ["Выезд из отеля в Дананге", "Подъём по канатной дороге", "Золотой мост, сады и пагода", "Питание по выбранному пакету", "Французская деревня и Fantasy Park", "Спуск и возвращение в отель"],
    included: ["Трансфер из отеля", "Англоязычный гид", "Канатная дорога", "Вход на Золотой мост", "Питание по пакету", "Питьевая вода"],
    excluded: ["Музей восковых фигур и винный погреб", "Платные игры и отдельные развлечения", "Личные расходы"],
    policies: ["Дети ростом до 1 м обычно бесплатно; применяются текущие правила оператора.", "До бронирования сообщите рост каждого ребёнка.", "В горах погода быстро меняется — возьмите лёгкую куртку.", "Условия отмены и возврата подтверждаются письменно до оплаты."],
  },
  "cham-island": {
    ...en["cham-island"],
    title: "Чамские острова из Дананга и Хойана: катер, снорклинг и цены",
    eyebrow: "Чамские острова · экскурсия с катером из Дананга и Хойана",
    promise: "Как добраться на Чамские острова из Дананга или Хойана: трансфер к причалу Cua Dai, скоростной катер, снорклинг и обед. Сравните групповой и частный формат, сезон и язык гида до бронирования.",
    duration: "07:30–15:30",
    location: "Трансфер из Дананга или Хойана",
    priceNote: "Отображены ориентировочные тарифы группового тура. Частный катер, индивидуальный транспорт, доплата за удалённый отель и язык гида рассчитываются отдельно. Итог и отмена по погоде подтверждаются письменно до оплаты.",
    highlights: ["Трансфер из Дананга или Хойана до причала Cua Dai", "Скоростной катер при безопасном состоянии моря", "Деревня Bai Lang и пагода Hai Tang по программе", "Снорклинг с выданным снаряжением", "Обед на острове по подтверждённому меню", "Англоязычный гид в стандартной группе; русский по запросу", "Частный формат по отдельному расчёту"],
    itinerary: ["Утром — трансфер из отеля в Дананге или Хойане к причалу Cua Dai; время зависит от адреса", "Посадка на скоростной катер после подтверждения безопасного выхода", "Деревня Bai Lang и пагода Hai Tang в рамках согласованной программы", "Снорклинг на подходящей остановке, если позволяет состояние моря; можно не участвовать", "Обед по согласованному меню и время на пляже", "Возвращение на материк и трансфер в отель, точное время зависит от оператора"],
    included: ["Трансфер из отеля и обратно", "Англоязычный гид", "Скоростной катер", "Входные билеты", "Снаряжение для снорклинга", "Обед и вода"],
    excluded: ["Личные расходы", "Дополнительные напитки", "Дополнительные морские развлечения"],
    policies: ["Проведение тура зависит от официального разрешения по погоде и безопасности на море.", "До бронирования сообщите возраст и рост каждого ребёнка.", "За трансфер вне стандартной зоны возможна доплата.", "При отмене из-за погоды перенос или возврат оформляется по письменному подтверждению бронирования."],
    whyBook: [
      "Поддержка на русском языке до и во время поездки",
      "Проверка погоды и состояния моря перед выездом",
      "Понятное подтверждение времени и места трансфера",
      "Точная стоимость подтверждается до оплаты",
      "Живая поддержка GoVietStay в WhatsApp, если планы изменятся",
      "Помощь с индивидуальными запросами, детьми и питанием",
    ],
    packing: [
      "Купальник, полотенце и сменная одежда",
      "Солнцезащитный крем и головной убор",
      "Небольшая водонепроницаемая сумка",
      "Личные лекарства и средство от укачивания при необходимости",
    ],
    faqs: [
      { question: "Можно участвовать, если я не умею плавать?", answer: "Да. Сообщите об этом заранее и следуйте инструкциям гида. Снорклинг не является обязательным — можно отдыхать на пляже." },
      { question: "Подходит ли экскурсия детям?", answer: "Да, но перед бронированием необходимо сообщить возраст и рост ребёнка. Возможность поездки также зависит от погоды и состояния моря." },
      { question: "Что будет, если море неспокойное?", answer: "Безопасность важнее расписания. Если официальный оператор отменит выход, GoVietStay предложит перенос или оформит решение по возврату согласно письменному подтверждению бронирования." },
      { question: "Где забирают гостей?", answer: "Стандартный трансфер доступен из определённых районов Дананга и Хойана. Отправьте название отеля — мы подтвердим точное время и возможную доплату до оплаты." },
      { question: "Есть ли русскоязычный гид?", answer: "На стандартной групповой экскурсии обычно работает англоязычный гид. Русскоязычное сопровождение предоставляется по запросу и подтверждается отдельно." },
      { question: "Можно заказать вегетарианское питание?", answer: "Сообщите о питании и аллергиях до подтверждения. Мы проверим доступный вариант меню у оператора." },
      { question: "Можно добавить Sea Walk или дайвинг в день поездки?", answer: "Не рассчитывайте на бронирование в последний момент. Sea Walk и дайвинг имеют ограниченное количество мест и требуют предварительного подтверждения. Сообщите выбранную активность, дату, возраст участников и важную медицинскую информацию до оплаты." },
      { question: "Как добраться на Чамские острова из Дананга?", answer: "Для стандартной экскурсии подтвердите трансфер из вашего отеля в Дананге к причалу Cua Dai рядом с Хойаном. Дальше — скоростной катер при разрешённом выходе. Напишите название отеля: время выезда и возможную доплату уточняют до оплаты." },
      { question: "Как добраться на Чамские острова из Хойана?", answer: "Обычно нужно приехать к причалу Cua Dai и сесть на катер по подтверждённому расписанию. При организованном туре возможен трансфер из согласованной зоны Хойана. Бронирование катера и трансфера проверьте заранее." },
      { question: "Когда сезон поездок на Чамские острова?", answer: "Морские туры зависят от сезона, ветра и ежедневных ограничений. Не рассчитывайте на рейс только по календарному месяцу: перед поездкой GoVietStay проверит условия моря и решение оператора. Во время штормовых предупреждений выход может быть запрещён." },
      { question: "Что включено в цену тура на Чамские острова?", answer: "В стандартный групповой пакет на этой странице входят согласованный трансфер, скоростной катер, англоязычный гид, снорклинг-снаряжение, посещения по маршруту и обед. Уточните район отеля, детский тариф, дополнительные активности и итоговую сумму до оплаты." },
      { question: "Можно заказать частный тур на Чамские острова с русскоговорящим гидом?", answer: "Можно запросить частный катер и индивидуальный маршрут, но они не входят в отображённый групповой тариф. Наличие русскоговорящего гида, список остановок, стоимость и возможность выхода в море подтверждаются отдельно на вашу дату." },
    ],
    reviews: [
      {
        name: "Наталья",
        quote: "Добрый вечер, всё прошло замечательно 💯 Отдельное спасибо Анне 🌸",
        image: "/tour/cham-island/reviews/natalia-whatsapp.jpg",
      },
      {
        name: "Екатерина",
        quote: "Да, всё прошло хорошо.",
        context: "После поездки гостье понадобилась помощь с поиском ближайшей аптеки — GoVietStay продолжил поддержку в WhatsApp.",
        image: "/tour/cham-island/reviews/ekaterina-whatsapp.jpg",
      },
      {
        name: "Гость GoVietStay",
        quote: "Всё было отлично. Спасибо вам большое за такую хорошую экскурсию.",
        image: "/tour/cham-island/reviews/guest-whatsapp.jpg",
      },
    ],
    addOns: [
      {
        id: "sea-walk",
        title: "Sea Walk — прогулка под водой в шлеме",
        price: 900000,
        description: "Прогулка по морскому дну в специальном шлеме с сопровождением команды оператора. Навыки дайвинга обычно не требуются.",
        notes: ["Добавляется к стоимости стандартной экскурсии", "Требуется предварительное бронирование", "Количество мест очень ограничено", "Участник заполняет анкету о состоянии здоровья"],
      },
      {
        id: "scuba",
        title: "Дайвинг с аквалангом и инструктором",
        price: 900000,
        description: "Погружение с баллоном в сопровождении инструктора после обязательного инструктажа и проверки возможности участия.",
        notes: ["Добавляется к стоимости стандартной экскурсии", "Требуется предварительное бронирование", "Количество мест очень ограничено", "Допуск зависит от здоровья, погоды и решения инструктора"],
      },
    ],
  },
};

export const tourSlugs = Object.keys(en);
export const getTour = (slug: string, locale: Locale) => (locale === "ru" ? ru : en)[slug];
