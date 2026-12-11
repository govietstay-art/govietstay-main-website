/**
 * Translations of the customer policies. lib/policies.ts (English) stays the
 * canonical source: when its wording changes, update these versions in the
 * same commit and keep the same section ids, order and version number.
 *
 * Owner asked (2026-12-11) for all four policies in Russian, Italian and
 * Traditional Chinese. Booking is below; the other three are in
 * lib/policyTranslations/. A policy missing for a locale links to English.
 */

import type { Policy, PolicyBlock, PolicySlug } from "./policies";
import { CANCELLATION_RU, PAYMENT_RU, PRIVACY_RU } from "./policyTranslations/ru";
import { CANCELLATION_IT, PAYMENT_IT, PRIVACY_IT } from "./policyTranslations/it";
import { CANCELLATION_ZH_TW, PAYMENT_ZH_TW, PRIVACY_ZH_TW } from "./policyTranslations/zhTW";
import { BOOKING_KO, CANCELLATION_KO, PAYMENT_KO, PRIVACY_KO } from "./policyTranslations/ko";

export type PolicyLocale = "en" | "ru" | "it" | "zh-TW" | "ko";

/** URL prefix per locale; also drives <html lang> through lib/seo/locales.ts. */
export const POLICY_LOCALE_PREFIX: Record<PolicyLocale, string> = { en: "", ru: "/ru", it: "/it", "zh-TW": "/tw", ko: "/ko" };

export const POLICY_LOCALE_NAME: Record<PolicyLocale, string> = { en: "English", ru: "Русский", it: "Italiano", "zh-TW": "繁體中文", ko: "한국어" };

export type PolicyUi = {
  dateLocale: string;
  ogLocale: string;
  draftBanner: string;
  eyebrow: string;
  version: string;
  effective: string;
  onApproval: string;
  updated: string;
  onThisPage: string;
  questions: string;
  responsibleHeading: string;
  responsibleText: (business: string, city: string, founded: string) => string;
  responsibleOr: string;
  responsibleNote: string;
  contactLabel: string;
  contactShort: string;
  contactUrl?: string;
  /** Official channels shown side by side (Korea standard: KakaoTalk + WhatsApp + Telegram always together). */
  channels?: { label: string; href: string }[];
  navLabels: Record<PolicySlug, string>;
  englishOnly: string;
  languages: string;
};

export const POLICY_UI: Record<PolicyLocale, PolicyUi> = {
  en: {
    dateLocale: "en-GB",
    ogLocale: "en_US",
    draftBanner: "Draft for owner review. Not yet in effect.",
    eyebrow: "Customer policies",
    version: "Version",
    effective: "Effective",
    onApproval: "on approval",
    updated: "Updated",
    onThisPage: "On this page",
    questions: "Questions",
    responsibleHeading: "Who is responsible",
    responsibleText: (b, c, f) => `${b}, local travel support based in ${c}, founded in ${f}. Questions about these terms:`,
    responsibleOr: "or WhatsApp",
    responsibleNote: "The terms in force when your booking was confirmed keep applying to that booking. Changes to this policy do not apply to bookings already confirmed.",
    contactLabel: "Ask on WhatsApp",
    contactShort: "WhatsApp",
    navLabels: { "booking-policy": "Booking", "payment-policy": "Payment", "cancellation-policy": "Cancellation", "privacy-policy": "Privacy" },
    englishOnly: "",
    languages: "Language",
  },
  ru: {
    dateLocale: "ru-RU",
    ogLocale: "ru_RU",
    draftBanner: "Черновик для проверки. Пока не действует.",
    eyebrow: "Правила для клиентов",
    version: "Версия",
    effective: "Действует с",
    onApproval: "после утверждения",
    updated: "Обновлено",
    onThisPage: "На этой странице",
    questions: "Вопросы",
    responsibleHeading: "Кто отвечает",
    responsibleText: (b, _c, f) => `${b} — местная поддержка путешественников из Дананга (Вьетнам), с ${f} года. Вопросы по этим условиям:`,
    responsibleOr: "или WhatsApp",
    responsibleNote: "К Вашему бронированию применяются условия, действовавшие на момент его подтверждения. Изменения этих правил не распространяются на уже подтверждённые бронирования.",
    contactLabel: "Написать в WhatsApp",
    contactShort: "WhatsApp",
    navLabels: { "booking-policy": "Бронирование", "payment-policy": "Оплата", "cancellation-policy": "Отмена и возврат", "privacy-policy": "Конфиденциальность" },
    englishOnly: "",
    languages: "Язык",
  },
  it: {
    dateLocale: "it-IT",
    ogLocale: "it_IT",
    draftBanner: "Bozza in revisione. Non ancora in vigore.",
    eyebrow: "Condizioni per i clienti",
    version: "Versione",
    effective: "In vigore dal",
    onApproval: "dopo l'approvazione",
    updated: "Aggiornato",
    onThisPage: "In questa pagina",
    questions: "Domande",
    responsibleHeading: "Chi è responsabile",
    responsibleText: (b, _c, f) => `${b}, assistenza di viaggio locale con base a Da Nang (Vietnam), attiva dal ${f}. Domande su queste condizioni:`,
    responsibleOr: "oppure WhatsApp",
    responsibleNote: "Alla tua prenotazione si applicano le condizioni in vigore al momento della conferma. Le modifiche a questa policy non valgono per le prenotazioni già confermate.",
    contactLabel: "Scrivici su WhatsApp",
    contactShort: "WhatsApp",
    navLabels: { "booking-policy": "Prenotazione", "payment-policy": "Pagamento", "cancellation-policy": "Cancellazione", "privacy-policy": "Privacy" },
    englishOnly: "",
    languages: "Lingua",
  },
  "zh-TW": {
    dateLocale: "zh-TW",
    ogLocale: "zh_TW",
    draftBanner: "審閱中的草稿，尚未生效。",
    eyebrow: "顧客須知",
    version: "版本",
    effective: "生效日期",
    onApproval: "核准後生效",
    updated: "更新日期",
    onThisPage: "本頁內容",
    questions: "常見問題",
    responsibleHeading: "服務負責單位",
    responsibleText: (_b, _c, f) => `GoVietStay 越安心，位於越南峴港的在地旅遊支援團隊，成立於 ${f} 年。對本條款有任何疑問，請來信`,
    responsibleOr: "或透過 WhatsApp",
    responsibleNote: "您的訂單適用確認當時有效的條款。本政策日後的修改，不適用於已確認的訂單。",
    contactLabel: "LINE 聯絡我們",
    contactShort: "LINE",
    contactUrl: "https://line.me/ti/p/VWxCn8-3Tz",
    navLabels: { "booking-policy": "預訂須知", "payment-policy": "付款須知", "cancellation-policy": "取消與退款", "privacy-policy": "隱私權" },
    englishOnly: "",
    languages: "語言",
  },
  ko: {
    dateLocale: "ko-KR",
    ogLocale: "ko_KR",
    draftBanner: "검토 중인 초안입니다. 아직 시행되지 않았습니다.",
    eyebrow: "고객 안내 규정",
    version: "버전",
    effective: "시행일",
    onApproval: "승인 후 시행",
    updated: "업데이트",
    onThisPage: "이 페이지 내용",
    questions: "자주 묻는 질문",
    responsibleHeading: "운영 주체",
    responsibleText: (b, _c, f) => `${b}, 베트남 다낭 기반 현지 여행 지원 팀, ${f}년 설립. 이 규정에 관한 문의:`,
    responsibleOr: "또는 WhatsApp",
    responsibleNote: "고객님의 예약에는 예약 확정 당시 유효한 조건이 적용됩니다. 이후 규정이 바뀌어도 이미 확정된 예약에는 적용되지 않습니다.",
    contactLabel: "카카오톡으로 문의",
    contactShort: "카카오톡",
    contactUrl: "https://invite.kakao.com/tc/dr58xzejiG",
    channels: [
      { label: "카카오톡", href: "https://invite.kakao.com/tc/dr58xzejiG" },
      { label: "WhatsApp", href: "https://wa.me/84937762607" },
      { label: "Telegram", href: "https://t.me/govietstay_travel_bot" },
    ],
    navLabels: { "booking-policy": "예약 규정", "payment-policy": "결제 규정", "cancellation-policy": "취소·환불", "privacy-policy": "개인정보" },
    englishOnly: "",
    languages: "언어",
  },
};

const p = (text: string): PolicyBlock => ({ type: "p", text });
const ul = (...items: string[]): PolicyBlock => ({ type: "ul", items });
const ol = (...items: string[]): PolicyBlock => ({ type: "ol", items });
const note = (text: string): PolicyBlock => ({ type: "note", text });

const BOOKING_RU: Policy = {
  slug: "booking-policy",
  navLabel: "Бронирование",
  title: "Правила бронирования",
  metaTitle: "Правила бронирования | GoVietStay",
  metaDescription:
    "Как проходит бронирование в GoVietStay: бесплатная консультация, что входит в каждое предложение, когда бронирование подтверждено и как меняется программа.",
  summary:
    "Консультация бесплатна, и для неё не нужно покупать тур. В каждом предложении указаны итоговая цена, что входит и не входит, а также условия оплаты и отмены — до того, как Вы подтвердите бронирование.",
  sections: [
    {
      id: "principles",
      heading: "Наши принципы",
      blocks: [
        p("GoVietStay работает по четырём принципам: прозрачность, гибкость, доверие и ответственность. Мы уважаем Ваш выбор, не добавляем ненужных Вам расходов и даём полную информацию до подтверждения любой услуги."),
      ],
    },
    {
      id: "free-advice",
      heading: "Что бесплатно",
      blocks: [
        p("Вы не платите за:"),
        ul(
          "информацию и советы о путешествии по Вьетнаму;",
          "индивидуальный маршрут, составленный вместе с Вами;",
          "участие в сообществах путешественников GoVietStay;",
          "наши бесплатные инструменты для путешественников;",
          "бесплатную eSIM для тех, кто впервые едет во Вьетнам, при соблюдении опубликованных условий.",
        ),
        p("Чтобы получить бесплатную консультацию, не нужно бронировать тур или покупать услугу. Вы можете путешествовать самостоятельно и заказывать только то, что Вам действительно нужно."),
      ],
    },
    {
      id: "quotes",
      heading: "Что указано в каждом предложении",
      blocks: [
        ul(
          "Итоговая стоимость услуги.",
          "Количество гостей.",
          "Программа.",
          "Что входит в стоимость.",
          "Что не входит в стоимость.",
          "Возможные доплаты.",
          "Условия оплаты.",
          "Условия изменения и отмены.",
        ),
        p("До подтверждения бронирования цена может меняться в зависимости от сезона и наличия номеров, транспорта, билетов и партнёров. После подтверждения мы сохраняем согласованную цену и условия, если только обе стороны не договорились об изменении или такое изменение не было заранее прописано в условиях бронирования."),
        p("Мы никогда не добавляем расходы, не предупредив Вас заранее."),
      ],
    },
    {
      id: "steps",
      heading: "Как проходит бронирование",
      blocks: [
        ol(
          "Вы отправляете нам запрос.",
          "Мы подтверждаем программу, цену и наличие мест.",
          "Мы вместе согласовываем условия бронирования.",
          "Мы отправляем Вам персональную ссылку на оплату из нашей системы. Официальные ссылки на оплату всегда выглядят так: https://www.govietstay.com/pay/… .",
          "Вы выбираете способ оплаты.",
          "Мы проверяем поступление оплаты.",
          "Мы отправляем Вам официальное подтверждение бронирования.",
          "Вы оплачиваете остаток в согласованный срок.",
        ),
        note("Отправка запроса, открытие страницы оплаты или фото чека сами по себе не означают, что оплата получена. Бронирование закреплено за Вами, когда мы его подтвердили."),
      ],
    },
    {
      id: "confirmation",
      heading: "Когда бронирование подтверждено",
      blocks: [
        p("Бронирование подтверждено, когда:"),
        ul(
          "детали услуги согласованы;",
          "партнёр или наша команда подтвердили наличие мест;",
          "предоплата проверена или GoVietStay письменно подтвердил, что предоплата не нужна;",
          "Вы приняли условия бронирования.",
        ),
        p("Подтверждение приходит в согласованный канал связи (например, WhatsApp, Telegram, LINE или email). В нём указаны код бронирования, Ваше имя, даты, программа, количество гостей, итоговая стоимость, полученная сумма, остаток, условия оплаты и контакты для связи с нами."),
      ],
    },
    {
      id: "changes",
      heading: "Изменение программы",
      blocks: [
        p("Мы помогаем скорректировать планы, когда это возможно: например, при смене погоды, изменении расписания рейса или круизного лайнера, другом количестве гостей, новом времени встречи или если Вы захотели увидеть что-то другое."),
        p("Возможность изменения зависит от наличия мест, партнёра и реальных расходов. Мы сообщаем о любых дополнительных расходах или альтернативах до того, как Вы примете решение."),
      ],
    },
    {
      id: "weather",
      heading: "Погода и обстоятельства вне нашего контроля",
      blocks: [
        p("Ваша безопасность важнее всего. Если услуга не может состояться из-за опасной погоды, решения властей или другого события, которое никто не может контролировать, мы сообщим Вам и поможем выбрать:"),
        ul(
          "изменение программы;",
          "перенос услуги на другую дату;",
          "замену на подходящую активность;",
          "полный или частичный возврат, если он положен по условиям Вашего бронирования.",
        ),
      ],
    },
    {
      id: "third-party",
      heading: "Услуги партнёров",
      blocks: [
        p("Некоторые услуги оказывают отели, круизные компании, авиакомпании, туроператоры или местные партнёры. Мы сообщаем, кто оказывает каждую услугу и какова наша роль. В рамках этой роли мы помогаем связаться с исполнителем, проверить информацию и решить проблему. Мы не прикрываемся общими оговорками, чтобы уйти от собственных обязательств перед Вами."),
      ],
    },
  ],
  faq: [
    { q: "Нужно ли бронировать тур, чтобы получить совет или маршрут?", a: "Нет. Консультация и индивидуальный маршрут бесплатны и ни к чему Вас не обязывают." },
    { q: "Когда моё бронирование подтверждено?", a: "Когда детали согласованы, наличие мест подтверждено, предоплата проверена (или письменно отменена) и Вы приняли условия. После этого Вы получаете письменное подтверждение с кодом бронирования." },
    { q: "Может ли цена измениться после бронирования?", a: "Только с Вашего согласия. До подтверждения цена может меняться; после подтверждения мы сохраняем согласованную цену и условия." },
  ],
};

const BOOKING_IT: Policy = {
  slug: "booking-policy",
  navLabel: "Prenotazione",
  title: "Condizioni di prenotazione",
  metaTitle: "Condizioni di prenotazione | GoVietStay",
  metaDescription:
    "Come funziona la prenotazione con GoVietStay: consulenza gratuita, cosa trovi in ogni preventivo, quando la prenotazione è confermata e come gestiamo i cambi di itinerario.",
  summary:
    "La consulenza è gratuita e non devi prenotare un tour per riceverla. Ogni preventivo indica il prezzo totale, cosa è incluso e cosa no, e le condizioni di pagamento e cancellazione prima che tu confermi.",
  sections: [
    {
      id: "principles",
      heading: "I nostri principi",
      blocks: [
        p("GoVietStay lavora secondo quattro principi: trasparenza, flessibilità, fiducia e responsabilità. Rispettiamo le tue scelte, non aggiungiamo costi di cui non hai bisogno e ti diamo tutte le informazioni prima che tu confermi un servizio."),
      ],
    },
    {
      id: "free-advice",
      heading: "Cosa è gratuito",
      blocks: [
        p("Non paghi per:"),
        ul(
          "informazioni e consigli per viaggiare in Vietnam;",
          "un itinerario personalizzato costruito insieme a te;",
          "far parte delle community di viaggiatori GoVietStay;",
          "usare i nostri strumenti di viaggio gratuiti;",
          "una eSIM gratuita per chi visita il Vietnam per la prima volta, alle condizioni pubblicate.",
        ),
        p("Non devi prenotare un tour né acquistare un servizio per ricevere consigli gratuiti. Puoi viaggiare in autonomia e prenotare solo i servizi che ti servono davvero."),
      ],
    },
    {
      id: "quotes",
      heading: "Cosa trovi in ogni preventivo",
      blocks: [
        ul(
          "Prezzo totale del servizio.",
          "Numero di ospiti.",
          "Itinerario.",
          "Servizi inclusi.",
          "Servizi non inclusi.",
          "Eventuali supplementi.",
          "Condizioni di pagamento.",
          "Condizioni di modifica e cancellazione.",
        ),
        p("Prima della conferma, i prezzi possono cambiare in base alla stagione e alla disponibilità di camere, veicoli, biglietti e fornitori. Dopo la conferma rispettiamo il prezzo e le condizioni concordate, salvo diverso accordo tra le parti o modifiche già previste nelle condizioni di prenotazione."),
        p("Non aggiungiamo mai un costo senza avvisarti prima."),
      ],
    },
    {
      id: "steps",
      heading: "Come funziona la prenotazione",
      blocks: [
        ol(
          "Ci invii la tua richiesta.",
          "Confermiamo itinerario, prezzo e disponibilità.",
          "Concordiamo insieme le condizioni di prenotazione.",
          "Ti inviamo un link di pagamento personale dal nostro sistema. I link ufficiali hanno sempre questa forma: https://www.govietstay.com/pay/… .",
          "Scegli il metodo di pagamento.",
          "Verifichiamo il pagamento.",
          "Ti inviamo la conferma ufficiale della prenotazione.",
          "Paghi il saldo come concordato.",
        ),
        note("Inviare una richiesta, aprire la pagina di pagamento o mandare la foto di una ricevuta non significa di per sé che il pagamento sia arrivato. La prenotazione è garantita quando te la confermiamo."),
      ],
    },
    {
      id: "confirmation",
      heading: "Quando la prenotazione è confermata",
      blocks: [
        p("La prenotazione è confermata quando:"),
        ul(
          "i dettagli del servizio sono concordati;",
          "il fornitore o il nostro team operativo ha confermato la disponibilità;",
          "l'acconto è stato verificato, oppure GoVietStay ha confermato per iscritto che non serve;",
          "hai accettato le condizioni di prenotazione.",
        ),
        p("Ricevi la conferma sul canale concordato (per esempio WhatsApp, Telegram, LINE o email). Contiene il codice di prenotazione, il tuo nome, le date, l'itinerario, il numero di ospiti, il prezzo totale, l'importo ricevuto, il saldo, le condizioni di pagamento e come contattarci."),
      ],
    },
    {
      id: "changes",
      heading: "Modificare l'itinerario",
      blocks: [
        p("Ti aiutiamo a cambiare i tuoi piani quando possibile: per esempio per il meteo, per un cambio d'orario del volo o della nave da crociera, per un numero diverso di ospiti, un nuovo orario di partenza o se vuoi vedere altro."),
        p("La possibilità di modificare dipende dalla disponibilità, dal fornitore e dai costi reali. Ti comunichiamo ogni costo aggiuntivo o alternativa prima che tu decida."),
      ],
    },
    {
      id: "weather",
      heading: "Meteo ed eventi fuori dal nostro controllo",
      blocks: [
        p("La tua sicurezza viene prima di tutto. Se un servizio non può svolgersi per maltempo pericoloso, una decisione delle autorità o un altro evento che nessuno può controllare, ti avvisiamo e ti aiutiamo a scegliere tra:"),
        ul(
          "modificare l'itinerario;",
          "spostare il servizio a un'altra data;",
          "sostituirlo con un'attività adatta;",
          "un rimborso totale o parziale, se previsto dalle condizioni della tua prenotazione.",
        ),
      ],
    },
    {
      id: "third-party",
      heading: "Servizi forniti da partner",
      blocks: [
        p("Alcuni servizi sono forniti da hotel, compagnie di crociera, compagnie aeree, tour operator o partner locali. Ti diciamo chi fornisce ogni servizio e qual è il nostro ruolo. In quel ruolo ti aiutiamo a contattare il fornitore, verificare le informazioni e risolvere i problemi. Non usiamo clausole generiche per evitare le nostre responsabilità verso di te."),
      ],
    },
  ],
  faq: [
    { q: "Devo prenotare un tour per avere consigli o un itinerario?", a: "No. Consigli di viaggio e itinerario personalizzato sono gratuiti e senza obbligo di prenotazione." },
    { q: "Quando è confermata la mia prenotazione?", a: "Quando i dettagli sono concordati, la disponibilità è confermata, l'acconto è verificato (o non richiesto per iscritto) e hai accettato le condizioni. A quel punto ricevi una conferma scritta con il codice di prenotazione." },
    { q: "Il prezzo può cambiare dopo la prenotazione?", a: "Non senza il tuo accordo. Prima della conferma il prezzo può cambiare; dopo la conferma rispettiamo prezzo e condizioni concordate." },
  ],
};

const BOOKING_ZH_TW: Policy = {
  slug: "booking-policy",
  navLabel: "預訂須知",
  title: "預訂須知",
  metaTitle: "預訂須知 | GoVietStay 越安心",
  metaDescription:
    "GoVietStay 越安心的預訂方式：免費諮詢、每份報價包含的內容、訂單何時算確認，以及行程變更如何處理。",
  summary:
    "諮詢完全免費，不必先訂行程。每份報價都會在您確認前寫明總價、包含與不包含的項目，以及付款與取消條件。",
  sections: [
    {
      id: "principles",
      heading: "我們的原則",
      blocks: [
        p("GoVietStay 越安心秉持四個原則：透明、彈性、信任與負責。我們尊重您的選擇，不加您不需要的費用，並在您確認任何服務之前提供完整資訊。"),
      ],
    },
    {
      id: "free-advice",
      heading: "免費提供的服務",
      blocks: [
        p("以下項目不收費："),
        ul(
          "越南旅遊資訊與建議。",
          "與您一起規劃的客製行程。",
          "加入 GoVietStay 旅客社群。",
          "使用我們的免費旅遊工具。",
          "首次到越南的旅客，符合公告條件即可獲得免費 eSIM。",
        ),
        p("不必訂行程或購買服務，也能獲得免費諮詢。您可以自由行，只預訂真正需要的服務。"),
      ],
    },
    {
      id: "quotes",
      heading: "每份報價都會寫明",
      blocks: [
        ul(
          "服務總價。",
          "旅客人數。",
          "行程內容。",
          "包含的服務。",
          "不包含的服務。",
          "可能的附加費用。",
          "付款條件。",
          "變更與取消條件。",
        ),
        p("訂單確認前，價格可能因季節以及房間、車輛、門票與合作夥伴的供應情況而變動。訂單確認後，我們遵守雙方約定的價格與條件，除非雙方同意調整，或該調整已事先寫在預訂條件中。"),
        p("我們絕不會在未事先告知的情況下加收任何費用。"),
      ],
    },
    {
      id: "steps",
      heading: "預訂流程",
      blocks: [
        ol(
          "您傳送需求給我們。",
          "我們確認行程、價格與名額。",
          "雙方確認預訂條件。",
          "我們從系統寄出您專屬的付款連結。官方付款連結一律是 https://www.govietstay.com/pay/… 的格式。",
          "您選擇付款方式。",
          "我們核對款項。",
          "我們寄出正式的訂單確認。",
          "您依約定支付尾款。",
        ),
        note("送出預訂需求、打開付款頁面或傳送收據照片，都不代表款項已經收到。以我們正式確認訂單為準。"),
      ],
    },
    {
      id: "confirmation",
      heading: "訂單何時算確認",
      blocks: [
        p("符合以下條件，訂單即確認："),
        ul(
          "服務細節已經談妥；",
          "合作夥伴或我們的營運團隊已確認名額；",
          "訂金已核對入帳，或 GoVietStay 已以書面同意免收訂金；",
          "您已接受預訂條件。",
        ),
        p("確認通知會透過約定的管道寄給您（例如 LINE、WhatsApp、Telegram 或電子郵件），內容包括訂單編號、您的姓名、服務日期、行程、人數、總價、已收金額、尾款、付款條件與聯絡方式。"),
      ],
    },
    {
      id: "changes",
      heading: "變更行程",
      blocks: [
        p("只要做得到，我們都會協助您調整計畫，例如天氣變化、航班或郵輪時間變動、人數改變、更改接送時間，或想換個景點。"),
        p("能否變更取決於名額、合作夥伴與實際成本。若有額外費用或替代方案，我們會在您決定前先說明。"),
      ],
    },
    {
      id: "weather",
      heading: "天氣與不可抗力",
      blocks: [
        p("您的安全最重要。若因危險天候、政府決定或其他任何人都無法控制的事件導致服務無法進行，我們會通知您，並協助您選擇："),
        ul(
          "調整行程；",
          "改期；",
          "改成合適的替代活動；",
          "依您的預訂條件，可獲全額或部分退款。",
        ),
      ],
    },
    {
      id: "third-party",
      heading: "由合作夥伴提供的服務",
      blocks: [
        p("部分服務由飯店、郵輪公司、航空公司、旅行社或在地夥伴提供。我們會告訴您每項服務由誰提供，以及我們扮演的角色。在這個角色範圍內，我們協助您聯絡業者、核對資訊並解決問題。我們不會用籠統的免責聲明逃避對您應負的責任。"),
      ],
    },
  ],
  faq: [
    { q: "一定要訂行程才能獲得建議或行程規劃嗎？", a: "不用。旅遊建議與客製行程都免費，沒有預訂義務。" },
    { q: "我的訂單什麼時候算確認？", a: "細節談妥、名額確認、訂金核對入帳（或書面同意免收），且您接受條件後即確認。您會收到附有訂單編號的書面確認。" },
    { q: "預訂後價格會變嗎？", a: "未經您同意不會。確認前價格可能變動；確認後我們遵守約定的價格與條件。" },
  ],
};

/** Translated policies. A slug missing here is English-only for that locale. */
export const POLICY_TRANSLATIONS: Partial<Record<PolicySlug, Partial<Record<Exclude<PolicyLocale, "en">, Policy>>>> = {
  "booking-policy": { ru: BOOKING_RU, it: BOOKING_IT, "zh-TW": BOOKING_ZH_TW, ko: BOOKING_KO },
  "payment-policy": { ru: PAYMENT_RU, it: PAYMENT_IT, "zh-TW": PAYMENT_ZH_TW, ko: PAYMENT_KO },
  "cancellation-policy": { ru: CANCELLATION_RU, it: CANCELLATION_IT, "zh-TW": CANCELLATION_ZH_TW, ko: CANCELLATION_KO },
  "privacy-policy": { ru: PRIVACY_RU, it: PRIVACY_IT, "zh-TW": PRIVACY_ZH_TW, ko: PRIVACY_KO },
};

export function policyLocales(slug: PolicySlug): PolicyLocale[] {
  return ["en", ...(Object.keys(POLICY_TRANSLATIONS[slug] ?? {}) as PolicyLocale[])];
}

export function policyPath(slug: PolicySlug, locale: PolicyLocale): string {
  return `${POLICY_LOCALE_PREFIX[locale]}/${slug}`;
}
