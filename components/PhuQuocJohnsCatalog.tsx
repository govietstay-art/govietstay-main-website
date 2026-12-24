"use client";

import Image from "next/image";
import Link from "next/link";
import { RuHeader, RuIco, ruExt, ruStyles as rs, ruTg } from "./ru/RuShell";
import { FormEvent, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { attemptDone, attemptIdFor, sendTimeout } from "../lib/bookingRequestId";
import { browserToday, isBookableDate, noServerDate, noSubscription } from "../lib/tourDate";
import { PHU_QUOC_PUBLISHED_RATES } from "../lib/phuQuocPublishedRates";
import { PHU_QUOC_TOUR_DETAILS } from "../lib/phuQuocTourDetails";

type Language = "en" | "ru";
type Tour = {
  code: string;
  slug: string;
  ru: string;
  en: string;
  categoryRu: string;
  categoryEn: string;
  adult: number;
  child: number;
  image: string;
  fallback: string;
  featureRu: string;
  featureEn: string;
  cableCar?: boolean;
};
type PrivateTour = {
  code: string;
  ru: string;
  en: string;
  time: string;
  image: string;
  fallback: string;
  bulletsRu: string[];
  bulletsEn: string[];
};
type BookingForm = {
  fullName: string;
  whatsapp: string;
  email: string;
  tourDate: string;
  adults: number;
  children: number;
  infants: number;
  childDetails: string;
  hotel: string;
  pickup: string;
  language: string;
  request: string;
  website: string;
};

const WHATSAPP_NUMBER = "84937762607";
const BANK_TRANSFER = {
  name: "TRAN TRONG THANG",
  bank: "MB Bank",
  account: "0937762607",
  swift: "MSCBVNVX",
  address: "01 Le Thanh Nghi Street, Da Nang, Vietnam 50000"
};

function paymentReceiptLink(language:Language, bookingCode:string, amount:number){
  const amountText = new Intl.NumberFormat("en-US").format(amount)+" VND";
  const message = language === "ru"
    ? "Здравствуйте! Я отправил(а) депозит 30% ("+amountText+") за заявку "+bookingCode+". Прикрепляю квитанцию для проверки."
    : "Hello GoVietStay! I have transferred the 30% deposit ("+amountText+") for booking request "+bookingCode+". I will attach my payment receipt for verification.";
  return "https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message);
}
function paypalPaymentRequestLink(language:Language, bookingCode:string, amount:number){
  const amountText = new Intl.NumberFormat("en-US").format(amount)+" VND";
  const message = language === "ru"
    ? "Здравствуйте, GoVietStay! Я оформил(а) заявку "+bookingCode+". Хочу оплатить депозит 30% ("+amountText+") через PayPal / Visa / Mastercard. Пришлите, пожалуйста, безопасную персональную ссылку после проверки наличия мест."
    : "Hello GoVietStay! My booking request is "+bookingCode+". I would like to pay the 30% deposit ("+amountText+") via PayPal / Visa / Mastercard. Please send my secure payment link after checking availability.";
  return "https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message);
}
function bankTransferCopy(bookingCode:string, amount:number){
  return ["Beneficiary: "+BANK_TRANSFER.name, "Bank: "+BANK_TRANSFER.bank, "Account: "+BANK_TRANSFER.account,
    "SWIFT/BIC: "+BANK_TRANSFER.swift, "Address: "+BANK_TRANSFER.address,
    "Amount: "+new Intl.NumberFormat("en-US").format(amount)+" VND", "Reference: "+bookingCode].join("\n");
}
const JOHNS_ISLAND = "/tour/phuquoc/johns/trip3-may-rut-trong.jpg";
const JOHNS_SNORKEL = "/tour/phuquoc/johns/trip3-snorkeling.jpg";
const JOHNS_LUXURY = "/tour/phuquoc/johns/luxury-speedboat.jpg";
const JOHNS_CABLE = "/tour/phuquoc/johns/cable-car-trip.jpg";
const rates = PHU_QUOC_PUBLISHED_RATES;

const tours: Tour[] = [
  { code:"TRIP 2", slug:"trip-2-fishing-snorkeling", ru:"Рыбалка и снорклинг на юге Фукуока", en:"South Island Fishing & Snorkeling", categoryRu:"Лодка · рыбалка · снорклинг", categoryEn:"Boat · fishing · snorkeling", adult:rates["TRIP 2"].adult, child:rates["TRIP 2"].child, image:JOHNS_SNORKEL, fallback:"/tour/phuquoc/tour-01-1.jpg", featureRu:"Спокойный морской день с рыбалкой и снорклингом.", featureEn:"A relaxed sea day combining fishing and snorkeling." },
  { code:"TRIP 3", slug:"trip-3-three-islands", ru:"3 острова на лодке", en:"3 Islands by Boat", categoryRu:"3 острова · снорклинг", categoryEn:"3 islands · snorkeling", adult:rates["TRIP 3"].adult, child:rates["TRIP 3"].child, image:JOHNS_ISLAND, fallback:"/tour/phuquoc/tour-02-1.jpg", featureRu:"Классический маршрут по южному архипелагу Фукуока.", featureEn:"A classic route through Phu Quoc's southern archipelago." },
  { code:"TRIP 4", slug:"trip-4-cable-car-three-islands", ru:"3 острова + канатная дорога Хон Тхом", en:"3 Islands + Hon Thom Cable Car", categoryRu:"Острова · канатная дорога", categoryEn:"Islands · cable car", adult:rates["TRIP 4"].adult, child:rates["TRIP 4"].child, image:JOHNS_CABLE, fallback:"/tour/phuquoc/tour-03-1.jpg", featureRu:"Морской маршрут и Хон Тхом в одном полном дне.", featureEn:"Island hopping and Hon Thom in one full day.", cableCar:true },
  { code:"OPTION 2", slug:"option-2-sunset-squid", ru:"Закат и ночная ловля кальмара", en:"Sunset & Night Squid Fishing", categoryRu:"Закат · кальмар", categoryEn:"Sunset · squid fishing", adult:rates["OPTION 2"].adult, child:rates["OPTION 2"].child, image:"/tour/phuquoc/tour-04-1.jpg", fallback:"/tour/phuquoc/tour-04-1.jpg", featureRu:"Вечерняя программа без раннего старта.", featureEn:"An easy evening experience with no early start." },
  { code:"CANO TRIP", slug:"cano-trip-speedboat", ru:"Южные острова на скоростном катере", en:"South Islands by Speedboat", categoryRu:"Катер · острова · снорклинг", categoryEn:"Speedboat · islands · snorkeling", adult:rates["CANO TRIP"].adult, child:rates["CANO TRIP"].child, image:JOHNS_LUXURY, fallback:"/tour/phuquoc/tour-01-2.jpg", featureRu:"Более динамичный формат островной программы на катере.", featureEn:"A faster-paced island-hopping day by speedboat." },
  { code:"CABLE CAR TRIP", slug:"cable-car-four-islands", ru:"4 острова + канатная дорога Хон Тхом", en:"4 Islands + Hon Thom Cable Car", categoryRu:"4 острова · катер · канатная дорога", categoryEn:"4 islands · speedboat · cable car", adult:rates["CABLE CAR TRIP"].adult, child:rates["CABLE CAR TRIP"].child, image:JOHNS_CABLE, fallback:"/tour/phuquoc/tour-02-2.jpg", featureRu:"Одна из самых насыщенных программ для первого визита.", featureEn:"One of the most complete first-visit experiences.", cableCar:true },
  { code:"BBQ TRIP", slug:"bbq-trip-sunset", ru:"2 острова + снорклинг + BBQ на закате", en:"2 Islands + Snorkeling + Sunset BBQ", categoryRu:"Острова · BBQ · закат", categoryEn:"Islands · BBQ · sunset", adult:rates["BBQ TRIP"].adult, child:rates["BBQ TRIP"].child, image:JOHNS_ISLAND, fallback:"/tour/phuquoc/tour-03-2.jpg", featureRu:"Морской день с атмосферным вечерним финалом.", featureEn:"An island day with an atmospheric sunset finish." },
  { code:"LUXURY TRIP", slug:"luxury-trip-speedboat", ru:"Люкс: 3 острова на скоростном катере", en:"Luxury 3 Islands by Speedboat", categoryRu:"Люкс · катер · снорклинг", categoryEn:"Luxury · speedboat · snorkeling", adult:rates["LUXURY TRIP"].adult, child:rates["LUXURY TRIP"].child, image:JOHNS_LUXURY, fallback:"/tour/phuquoc/tour-04-2.jpg", featureRu:"Улучшенный формат популярной программы по островам.", featureEn:"An upgraded version of the popular island-hopping route." },
  { code:"ISLAND LIFE", slug:"island-life", ru:"День островной жизни", en:"Discover Island Life", categoryRu:"Островная жизнь · море", categoryEn:"Island life · sea", adult:rates["ISLAND LIFE"].adult, child:rates["ISLAND LIFE"].child, image:JOHNS_ISLAND, fallback:"/tour/phuquoc/tour-01-3.jpg", featureRu:"Для гостей, которым важнее атмосфера острова, чем количество точек.", featureEn:"For guests who value island atmosphere over ticking off stops." },
  { code:"CAMPING", slug:"camping-2d1n", ru:"Кемпинг 2 дня / 1 ночь на Май Рут Чонг", en:"May Rut Trong Camping 2D1N", categoryRu:"2 дня 1 ночь · остров", categoryEn:"2 days 1 night · island", adult:rates["CAMPING"].adult, child:rates["CAMPING"].child, image:JOHNS_ISLAND, fallback:"/tour/phuquoc/tour-02-3.jpg", featureRu:"Ночная островная программа вместо стандартной однодневной поездки.", featureEn:"An overnight island experience beyond a standard day trip." },
  { code:"LAND TOUR 1", slug:"land-tour-1-south", ru:"Юг Фукуока — 8 главных достопримечательностей", en:"South Phu Quoc — Top 8 Sightseeing", categoryRu:"Юг острова · обед", categoryEn:"South island · lunch", adult:rates["LAND TOUR 1"].adult, child:rates["LAND TOUR 1"].child, image:"/tour/phuquoc/tour-03-3.jpg", fallback:"/tour/phuquoc/tour-03-3.jpg", featureRu:"Наземный день для тех, кто не хочет проводить день на море.", featureEn:"A land-based day for guests who do not want a sea tour." },
  { code:"LAND TOUR 2", slug:"land-tour-2-north", ru:"Север Фукуока + каяк + обед", en:"North Phu Quoc + Kayaking + Lunch", categoryRu:"Север · каяк · обед", categoryEn:"North · kayaking · lunch", adult:rates["LAND TOUR 2"].adult, child:rates["LAND TOUR 2"].child, image:"/tour/phuquoc/tour-04-3.jpg", fallback:"/tour/phuquoc/tour-04-3.jpg", featureRu:"Север острова с активной частью и природными локациями.", featureEn:"A northern island route with an active outdoor element." },
  { code:"LAND TOUR 4", slug:"land-tour-4-cable-car-south", ru:"Канатная дорога + юг Фукуока", en:"Cable Car + South Phu Quoc", categoryRu:"Юг · канатная дорога · обед", categoryEn:"South · cable car · lunch", adult:rates["LAND TOUR 4"].adult, child:rates["LAND TOUR 4"].child, image:JOHNS_CABLE, fallback:"/tour/phuquoc/tour-01-1.jpg", featureRu:"Южные достопримечательности и Хон Тхом без отдельного морского дня.", featureEn:"South-island sightseeing and Hon Thom without a separate sea day.", cableCar:true },
];

const privateTours: PrivateTour[] = [
  { code:"PRIVATE TRIP 2", ru:"Частная лодка: рыбалка + 2 острова", en:"Private Boat: Fishing + 2 Islands", time:"09:30–16:30", image:JOHNS_SNORKEL, fallback:"/tour/phuquoc/tour-02-1.jpg", bulletsRu:["Частный автомобиль и частная лодка","Рыбалка, снорклинг и отдых на острове","Обед на борту","Локальный гид по программе","Цена — только по индивидуальному расчёту"], bulletsEn:["Private vehicle and private boat","Fishing, snorkeling and island relaxation","Lunch on board","Local guide under the program","Price by tailored quote only"] },
  { code:"PRIVATE TRIP 3", ru:"Частная лодка: 3 острова", en:"Private Boat: 3 Islands", time:"08:30–16:30", image:JOHNS_LUXURY, fallback:"/tour/phuquoc/tour-03-1.jpg", bulletsRu:["Частный трансфер и лодка","Две остановки для снорклинга","Отдых на острове","Обед по программе","Цена — только по индивидуальному расчёту"], bulletsEn:["Private transfer and boat","Two snorkeling stops","Island relaxation","Lunch under the program","Price by tailored quote only"] },
  { code:"PRIVATE TRIP 4", ru:"Частные 3 острова + Хон Тхом", en:"Private 3 Islands + Hon Thom", time:"08:30–18:00", image:JOHNS_CABLE, fallback:"/tour/phuquoc/tour-04-1.jpg", bulletsRu:["Частный автомобиль и лодка","Снорклинг + островной отдых","Хон Тхом и канатная дорога","Маршрут подтверждается перед оплатой","Цена рассчитывается по составу группы"], bulletsEn:["Private vehicle and boat","Snorkeling + island relaxation","Hon Thom and cable car","Itinerary reconfirmed before payment","Quote calculated for your group"] },
  { code:"PRIVATE CUSTOM", ru:"Индивидуальная программа 2D1N / 3D2N", en:"Custom 2D1N / 3D2N Program", time:"По запросу / On request", image:JOHNS_ISLAND, fallback:"/tour/phuquoc/tour-01-2.jpg", bulletsRu:["Маршрут под даты, отель и состав гостей","Трансфер, острова и наземные программы","Группы и специальные запросы","Поддержка GoVietStay на русском","Финальная программа подтверждается до оплаты"], bulletsEn:["Itinerary built around your dates, hotel and group","Transfers, island and land programs","Groups and special requests","GoVietStay multilingual support","Final program confirmed before payment"] },
];

const i18n = {
  ru: {
    eyebrow:"GoVietStay · Фукуок 2026–2027", title:"Экскурсии на Фукуоке: цены, острова и частные туры", lead:"Выберите экскурсию и отправьте заявку. Сразу после отправки вы увидите депозит 30% и банковские реквизиты; наличие мест и платёж проверяет GoVietStay.", jointTitle:"Групповые экскурсии", jointText:"Выберите подходящую программу и отправьте заявку через GoVietStay. Мы заранее показываем актуальную цену тура; детские тарифы, трансфер, праздничные доплаты и наличие мест подтверждаются до оплаты.", published:"Цена тура", adult:"Взрослый", child:"Ребёнок", book:"Заполнить заявку", privateTitle:"Частные экскурсии", privateText:"Цена не публикуется. Мы рассчитываем частный тур по дате, количеству гостей, отелю, языку и программе.", quote:"Получить частный расчёт", formEyebrow:"Бронирование GoVietStay", formTitle:"Заполните заявку один раз", formText:"Отправьте заявку, чтобы сразу получить код бронирования и реквизиты для депозита 30%. Заявка остаётся в статусе «ожидает подтверждения» до проверки мест и поступления средств.", fullName:"Имя и фамилия", whatsapp:"WhatsApp / телефон", email:"Email", date:"Дата тура", adults:"Взрослые", children:"Дети", infants:"Дети до 4 лет", childDetails:"Возраст и рост детей", hotel:"Отель", pickup:"Место посадки / адрес", language:"Язык поддержки", request:"Пожелания", submit:"Отправить заявку", sending:"Отправляем...", success:"Заявка получена", bookingCode:"Код заявки", next:"Заявка ожидает подтверждения. Ниже указаны реквизиты для депозита 30%. Мы подтвердим экскурсию только после проверки наличия мест и получения оплаты.", depositTitle:"Депозит 30% — автоматически", depositText:"Мы рассчитываем депозит 30% от предварительной стоимости. Реквизиты доступны сразу; уникальный код платежа появится после отправки заявки. Оплата проверяется вручную; отправка формы не означает подтверждения тура.", methods:"MB Bank · Wise / Revolut / международный перевод", askDeposit:"Я оплатил(а) — отправить чек в WhatsApp", passportNote:"Паспортные данные не отправляются через эту публичную форму. Если оператору они нужны для окончательной резервации, мы запросим их после подтверждения наличия мест.", estimate:"Предварительная сумма", estimateNote:"Расчёт по выбранной программе. Детские правила, трансфер, праздничные даты и наличие мест подтверждаются перед оплатой.", operator:"GoVietStay отвечает за бронирование, коммуникацию и поддержку клиента. Отдельные услуги на Фукуоке фактически предоставляются лицензированными местными операторами, включая John’s Tours Phú Quốc, в соответствии с подтверждённым бронированием.",  policies:"Важные условия", pickupPolicy:"Стандартный трансфер групповых туров включён из Duong Dong, Cua Lap, Suoi May, Bai Truong, Sonasea и Marina; другие районы могут иметь доплату.", childPolicy:"Для туров без канатной дороги детский тариф обычно применяется 4–9 лет. Для туров с канатной дорогой учитываются возраст и рост; поэтому укажите возраст + рост каждого ребёнка.", cancelPolicy:"Отмена и погодные условия применяются по подтверждённому бронированию и действующей политике оператора. При запрете выхода морского тура портовыми властями применяется возврат по политике оператора.", holidayPolicy:"Праздники/Tết могут иметь дополнительную надбавку и отдельную доступность.", error:"Не удалось отправить заявку. Попробуйте ещё раз или отправьте данные через WhatsApp.", whatsappFallback:"Отправить через WhatsApp"
  },
  en: {
    eyebrow:"GoVietStay · Phu Quoc 2026–2027", title:"Phu Quoc tours — one booking form, clear next steps", lead:"Choose your tour and submit one booking request. GoVietStay confirms seats and the final price first, then sends you a secure link for the 30% deposit.", jointTitle:"Join-in tours", jointText:"Choose the program that fits you and book through GoVietStay. We show the current tour price upfront; child rates, pickup, holiday surcharges and availability are confirmed before payment.", published:"Tour price", adult:"Adult", child:"Child", book:"Fill booking form", privateTitle:"Private tours", privateText:"No fixed public price. We quote private tours based on date, group size, hotel, language and program.", quote:"Get a private quote", formEyebrow:"GoVietStay booking", formTitle:"Enter your details once", formText:"Submit your request to get a booking reference straight away. GoVietStay checks availability and the final price, then sends you a secure payment link for the 30% deposit.", fullName:"Full name", whatsapp:"WhatsApp / phone", email:"Email", date:"Tour date", adults:"Adults", children:"Children", infants:"Children under 4", childDetails:"Children ages & heights", hotel:"Hotel", pickup:"Pickup point / address", language:"Support language", request:"Special request", submit:"Send booking request", sending:"Sending...", success:"Request received", bookingCode:"Request code", next:"Your request is pending, not yet a confirmed tour. Nothing is due yet. GoVietStay checks availability and the final price, then sends you a secure payment link for the 30% deposit. Please do not transfer money before you receive that link.", depositTitle:"30% deposit — after we confirm", depositText:"This is an estimate from the published price. Once GoVietStay confirms seats and the final price, you receive a secure payment link. Submitting the form does not confirm the tour, and no payment is due before then.", methods:"MB Bank · Wise / Revolut / international bank transfer", askDeposit:"I have paid — send receipt on WhatsApp", passportNote:"Passport details are not sent through this public form. If the operator requires them for final reservation, we request them after availability is confirmed.", estimate:"Estimated total", estimateNote:"Calculated for the selected program. Child rules, pickup, holiday dates and availability are confirmed before payment.", operator:"GoVietStay is responsible for booking communication, coordination and customer support. Selected Phu Quoc services are fulfilled by licensed local operators, including John’s Tours Phú Quốc, according to the confirmed booking.",  policies:"Important conditions", pickupPolicy:"Standard join-in pickup covers Duong Dong, Cua Lap, Suoi May, Bai Truong, Sonasea and Marina; other areas may have a surcharge.", childPolicy:"For non-cable-car tours, child rates generally apply to ages 4–9. Cable-car tours also use height rules, so enter each child’s age and height.", cancelPolicy:"Cancellation and weather rules follow the confirmed booking and current operator policy. If port authorities prohibit a sea departure, refund handling follows the operator policy.", holidayPolicy:"Public holidays/Tet may have a surcharge and separate availability.", error:"We could not send the request. Please try again or send the prepared details via WhatsApp.", whatsappFallback:"Send via WhatsApp"
  }
} as const;

function money(value:number, lang:Language){ return `${new Intl.NumberFormat(lang === "ru" ? "ru-RU" : "en-US").format(value)} VND`; }
function tourName(tour:Tour, lang:Language){ return lang === "ru" ? tour.ru : tour.en; }
function safeCount(value:number){ return Math.max(0, Math.min(40, Number.isFinite(value) ? value : 0)); }

function SupplierImage({src, fallback, alt, className}:{src:string; fallback:string; alt:string; className?:string}){
  const [current,setCurrent]=useState(src);
  return <img src={current} alt={alt} className={className} loading="lazy" onError={()=>{ if(current !== fallback) setCurrent(fallback); }} />;
}

function buildWhatsApp(language:Language, selected:Tour|null, form:BookingForm, code?:string){
  const label = selected ? tourName(selected,language) : "Phu Quoc private tour";
  const text = language === "ru"
    ? `Здравствуйте, GoVietStay! ${code ? `Код заявки: ${code}\n` : ""}Фукуок — ${label}\nДата: ${form.tourDate || "__"}\nИмя: ${form.fullName || "__"}\nWhatsApp: ${form.whatsapp || "__"}\nВзрослые: ${form.adults}\nДети: ${form.children}\nДо 4 лет: ${form.infants}\nВозраст/рост детей: ${form.childDetails || "__"}\nОтель: ${form.hotel || "__"}\nМесто посадки: ${form.pickup || "__"}\nЯзык: ${form.language}\nПожелания: ${form.request || "нет"}${code ? "\nПожалуйста, подтвердите бронирование и отправьте защищённую ссылку на депозит." : ""}`
    : `Hello GoVietStay! ${code ? `Request code: ${code}\n` : ""}Phu Quoc — ${label}\nDate: ${form.tourDate || "__"}\nName: ${form.fullName || "__"}\nWhatsApp: ${form.whatsapp || "__"}\nAdults: ${form.adults}\nChildren: ${form.children}\nUnder 4: ${form.infants}\nChild ages/heights: ${form.childDetails || "__"}\nHotel: ${form.hotel || "__"}\nPickup: ${form.pickup || "__"}\nLanguage: ${form.language}\nRequest: ${form.request || "none"}${code ? "\nPlease confirm the booking and send the secure deposit link." : ""}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function PhuQuocJohnsCatalog({language, ru2027 = false}:{language:Language; ru2027?: boolean}){
  const t=i18n[language];
  // David 24 Dec 2026: English guests pay only after GoVietStay confirms. Russian page unchanged.
  const payAfterConfirm=language==="en";
  const sending=useRef(false);
  const minDate=useSyncExternalStore(noSubscription,browserToday,noServerDate);
  const [selected,setSelected]=useState<Tour|null>(tours[0]);
  const [bookingOpen,setBookingOpen]=useState(false);
  const [form,setForm]=useState<BookingForm>({ fullName:"", whatsapp:"", email:"", tourDate:"", adults:1, children:0, infants:0, childDetails:"", hotel:"", pickup:"", language:language === "ru" ? "Русский" : "English", request:"", website:"" });
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState("");
  const [success,setSuccess]=useState<{booking_code:string;status:string;deposit_due_vnd:number;total_vnd:number}|null>(null);

  const estimate=useMemo(()=> selected ? selected.adult*safeCount(form.adults)+selected.child*safeCount(form.children) : 0,[selected,form.adults,form.children]);
  const depositEstimate=Math.round(estimate*0.30);

  function update<K extends keyof BookingForm>(key:K,value:BookingForm[K]){ setForm(prev=>({...prev,[key]:value})); }
  useEffect(()=>{
    // /tours/phu-quoc?tour=TRIP%203 opens the form with that tour selected.
    const code=new URLSearchParams(window.location.search).get("tour");
    const tour=code && tours.find(x=>x.code===code.trim().toUpperCase());
    if(!tour) return;
    const timer=setTimeout(()=>openBooking(tour),0);
    return ()=>clearTimeout(timer);
  },[]);

  function openBooking(tour:Tour){ setSelected(tour); setSuccess(null); setError(""); setBookingOpen(true); setTimeout(()=>document.getElementById("phuquoc-booking-form")?.scrollIntoView({behavior:"smooth",block:"start"}),40); }
  function privateQuote(code:string){
    const text=language === "ru" ? `Здравствуйте, GoVietStay! Хочу частный расчёт на Фукуоке — ${code}. Дата: __. Отель: __. Взрослые: __. Дети/возраст: __.` : `Hello GoVietStay! I would like a private Phu Quoc quote — ${code}. Date: __. Hotel: __. Adults: __. Children/ages: __.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,"_blank","noopener,noreferrer");
  }

  async function submit(e:FormEvent){
    e.preventDefault(); if(sending.current) return; setError(""); setSuccess(null);
    if(!selected || !form.fullName.trim() || !form.whatsapp.trim() || !form.tourDate || safeCount(form.adults)+safeCount(form.children)+safeCount(form.infants)<1 || !isBookableDate(form.tourDate)){ setError(t.error); return; }
    sending.current=true; setSaving(true);
    try{
      const response=await fetch("/api/phu-quoc-booking-request",{ method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ ...form, requestId:attemptIdFor([form,selected.code]), tourCode:selected.code, tourSlug:selected.slug, languageKey:language }), signal:sendTimeout() });
      const data=await response.json();
      if(!response.ok) throw new Error(data?.error || "booking request failed");
      attemptDone([form,selected.code]);
      setSuccess({booking_code:data.booking_code,status:data.status || "pending",deposit_due_vnd:Number(data.deposit_due_vnd),total_vnd:Number(data.total_vnd)});
    }catch(err){ console.error(err); setError(t.error); }
    finally{ sending.current=false; setSaving(false); }
  }

  return <main className={ru2027 ? `${rs.page} ${rs.pqSkin}` : "min-h-screen bg-[#f7f1e5] pb-24 text-[#082f2b] md:pb-0"} lang={ru2027 ? "ru" : undefined}>
    {ru2027 ? <>
      <RuHeader source="tours_pq" />
      <section className={rs.hero} aria-labelledby="pq-tours-title">
        <div className={rs.heroInner}>
          <div>
            <nav aria-label="Хлебные крошки" className={rs.crumbs}><Link href="/ru">Главная</Link><span aria-hidden="true">/</span><Link href="/ru/phu-quoc">Фукуок</Link><span aria-hidden="true">/</span><span aria-current="page">Экскурсии</span></nav>
            <p className={rs.pill}>{t.eyebrow}</p>
            <h1 id="pq-tours-title">{t.title}</h1>
            <p className={rs.lead}>{t.lead}</p>
            <div className={rs.actions}>
              <a className={rs.btnGhost} href="#joint-tours">{t.jointTitle}</a>
              <a className={rs.btnTg} href={ruTg("tours_pq", "hero")} {...ruExt}><RuIco name="telegram" size={22} />Спросить в Telegram</a>
            </div>
            <ul className={rs.assure}><li>Цены опубликованы заранее</li><li>Наличие мест и итоговая сумма — до оплаты, предоплата 30%</li></ul>
          </div>
          <div className={rs.heroVisual}>
            <Image className={rs.heroImg} src={JOHNS_ISLAND} alt="Острова Фукуока и бирюзовое море" width={3000} height={2240} priority sizes="(max-width: 1000px) 100vw, 540px" quality={75} />
          </div>
        </div>
      </section>
    </> : <section className="relative overflow-hidden bg-[#052f2d] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-5 sm:py-14 md:px-8 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:gap-10 lg:py-20">
        <div><div className="mb-5 inline-flex max-w-[155px] overflow-hidden rounded-2xl bg-white p-2 shadow-lg sm:max-w-[175px]"><img src="/brand/govietstay-phu-quoc-logo.png" alt="GoVietStay Phu Quoc" className="h-auto w-full object-contain" /></div><p className="text-[11px] font-black uppercase tracking-[.2em] text-amber-300 sm:text-xs sm:tracking-[.22em]">{t.eyebrow}</p><h1 className="mt-4 max-w-4xl text-[2.45rem] font-black leading-[1.02] tracking-tight sm:mt-5 sm:text-5xl md:text-6xl lg:text-7xl">{t.title}</h1><p className="mt-5 max-w-3xl text-base leading-7 text-white/80 sm:mt-6 sm:text-lg sm:leading-8">{t.lead}</p><div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap"><a href="#joint-tours" className="w-full rounded-full bg-amber-300 px-6 py-3.5 text-center font-black text-[#07322f] sm:w-auto">{t.jointTitle}</a><a href="#phuquoc-booking-form" className="w-full rounded-full border border-white/35 px-6 py-3.5 text-center font-black text-white sm:w-auto">{t.book}</a></div></div>
        <div className="relative min-h-[300px] overflow-hidden rounded-[1.6rem] border border-white/15 shadow-2xl sm:min-h-[360px] sm:rounded-[2rem] md:min-h-[480px]"><SupplierImage src={JOHNS_ISLAND} fallback="/tour/phuquoc/tour-01-1.jpg" alt={language === "ru" ? "Острова Фукуока и бирюзовое море" : "Phu Quoc islands and turquoise sea"} className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#052f2d]/85 via-transparent to-transparent"/><div className="absolute bottom-0 left-0 right-0 p-6 md:p-8"><p className="text-[10px] font-black uppercase tracking-[.15em] text-amber-300 sm:text-xs">{language === "ru" ? "Фукуок · местная поддержка" : "Phu Quoc · local support"}</p></div></div>
      </div>
    </section>}


    <section id="joint-tours" className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20"><div className="max-w-4xl"><p className="text-xs font-black uppercase tracking-[.2em] text-emerald-800">{language === "ru" ? "13 программ" : "13 programs"}</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">{t.jointTitle}</h2><p className="mt-4 text-lg leading-8 text-[#315b56]">{t.jointText}</p>
        <div data-russian-guide-note="true" className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 shadow-sm sm:p-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-300 text-lg">🇷🇺</div>
            <div className="min-w-0">
              <p className="font-black text-[#6c4d05]">{language === "ru" ? "Нужен русскоговорящий гид?" : "Need a Russian-speaking guide?"}</p>
              <p className="mt-1 text-sm leading-6 text-[#6c5830]">
                {language === "ru"
                  ? "Все групповые туры, указанные на этой странице, проводятся с англоязычным гидом. Если вам нужен русскоговорящий гид или индивидуальное сопровождение на русском языке, свяжитесь с GoVietStay напрямую — мы предложим подходящий формат и лучшую доступную цену."
                  : "All join-in tours listed on this page operate with an English-speaking guide. If you need a Russian-speaking guide or private Russian-language assistance, contact GoVietStay directly for the most suitable option and best available quote."}
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(language === "ru" ? "Здравствуйте! Мне нужен русскоговорящий гид для тура на Фукуоке. Пожалуйста, сообщите цену." : "Hello! I need a Russian-speaking guide for a Phu Quoc tour. Please send me the best available quote.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-[#25D366] px-4 py-3 text-sm font-black text-white sm:w-auto"
              >
                {language === "ru" ? "Узнать цену с русским гидом" : "Ask for Russian guide price"}
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{tours.map(tour=><article key={tour.code} className="overflow-hidden rounded-[1.6rem] border border-[#0b4b43]/10 bg-white shadow-[0_14px_45px_rgba(10,70,63,.08)]"><div className="relative h-52 overflow-hidden bg-[#0b5c55]"><SupplierImage src={tour.image} fallback={tour.fallback} alt={tourName(tour,language)} className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"/><div className="absolute left-4 top-4 rounded-full bg-[#052f2d]/90 px-3 py-1.5 text-xs font-black text-white">{language === "ru" ? tour.categoryRu : tour.code}</div></div><div className="p-6"><p className="text-xs font-black uppercase tracking-[.13em] text-emerald-700">{language === "ru" ? tour.categoryRu : tour.categoryEn}</p><h3 className="mt-2 text-2xl font-black leading-tight">{tourName(tour,language)}</h3><p className="mt-3 min-h-12 text-sm leading-6 text-[#496b67]">{language === "ru" ? tour.featureRu : tour.featureEn}</p><p className="mt-5 text-[10px] font-black uppercase tracking-[.12em] text-emerald-700">{t.published}</p><div className="mt-2 grid grid-cols-2 gap-2"><div className="rounded-2xl bg-[#eff8f4] p-3"><span className="block text-[10px] font-black uppercase tracking-wider text-[#4f6b66]">{t.adult}</span><strong className="mt-1 block text-sm text-emerald-800">{money(tour.adult,language)}</strong></div><div className="rounded-2xl bg-[#eff8f4] p-3"><span className="block text-[10px] font-black uppercase tracking-wider text-[#4f6b66]">{t.child}</span><strong className="mt-1 block text-sm text-emerald-800">{money(tour.child,language)}</strong></div></div>{PHU_QUOC_TOUR_DETAILS[tour.code] && <details className="mt-4 overflow-hidden rounded-2xl border border-[#dce9e3] bg-[#f8fbf9]">
  <summary className="cursor-pointer list-none px-4 py-3 text-sm font-black text-[#0b5c55]">
    <span className="flex items-center justify-between gap-3">
      <span>{language === "ru" ? "Подробнее о туре" : "View tour details"}</span>
      <span aria-hidden="true">＋</span>
    </span>
  </summary>
  <div className="border-t border-[#dce9e3] px-4 py-4">
    <div className="grid grid-cols-2 gap-2 text-xs">
      <div className="rounded-xl bg-white p-3"><span className="block font-black uppercase tracking-wide text-[#4f6b66]">{language === "ru" ? "Время" : "Time"}</span><strong className="mt-1 block text-[#0b5c55]">{(language === "ru" && PHU_QUOC_TOUR_DETAILS[tour.code].timeRu) || PHU_QUOC_TOUR_DETAILS[tour.code].time}</strong></div>
      <div className="rounded-xl bg-white p-3"><span className="block font-black uppercase tracking-wide text-[#4f6b66]">{language === "ru" ? "Транспорт" : "Transport"}</span><strong className="mt-1 block text-[#0b5c55]">{language === "ru" ? PHU_QUOC_TOUR_DETAILS[tour.code].transportRu : PHU_QUOC_TOUR_DETAILS[tour.code].transportEn}</strong></div>
    </div>
    <h4 className="mt-4 text-sm font-black text-[#082f2b]">{language === "ru" ? "Программа" : "Itinerary"}</h4>
    <ol className="mt-2 space-y-2 text-sm leading-6 text-[#496b67]">
      {(language === "ru" ? PHU_QUOC_TOUR_DETAILS[tour.code].itineraryRu : PHU_QUOC_TOUR_DETAILS[tour.code].itineraryEn).map((step,index)=><li key={index} className="flex gap-2"><span className="mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e3f4ec] text-[10px] font-black text-emerald-800">{index+1}</span><span>{step}</span></li>)}
    </ol>
    <h4 className="mt-4 text-sm font-black text-[#082f2b]">{language === "ru" ? "Включено" : "Included"}</h4>
    <ul className="mt-2 space-y-1.5 text-sm leading-6 text-[#496b67]">
      {(language === "ru" ? PHU_QUOC_TOUR_DETAILS[tour.code].includesRu : PHU_QUOC_TOUR_DETAILS[tour.code].includesEn).map(item=><li key={item}>✓ {item}</li>)}
    </ul>
    {(language === "ru" ? PHU_QUOC_TOUR_DETAILS[tour.code].noteRu : PHU_QUOC_TOUR_DETAILS[tour.code].noteEn) && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs font-semibold leading-5 text-[#6c5830]"><strong>{language === "ru" ? "Важно: " : "Important: "}</strong>{language === "ru" ? PHU_QUOC_TOUR_DETAILS[tour.code].noteRu : PHU_QUOC_TOUR_DETAILS[tour.code].noteEn}</p>}
  </div>
</details>}<button type="button" onClick={()=>openBooking(tour)} className="mt-5 w-full rounded-2xl bg-[#1fa85b] px-5 py-3.5 text-center font-black text-white">{t.book}</button></div></article>)}</div>

    </section>

    <section id="phuquoc-booking-form" className="scroll-mt-5 bg-[#062f2c] text-white"><div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20"><div className="grid gap-8 lg:grid-cols-[1.08fr_.92fr]">
      <div><p className="text-xs font-black uppercase tracking-[.2em] text-amber-300">{t.formEyebrow}</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">{t.formTitle}</h2><p className="mt-4 max-w-3xl text-lg leading-8 text-white/72">{t.formText}</p>
        {bookingOpen && <form data-gvs-booking-form="1" onSubmit={submit} className="mt-8 grid gap-4 rounded-[1.8rem] bg-white p-5 text-[#082f2b] md:p-7">
          <div className="rounded-2xl bg-[#eef7f3] p-4"><p className="text-xs font-black uppercase tracking-[.12em] text-emerald-700">{selected?.code}</p><p className="mt-1 text-xl font-black">{selected ? tourName(selected,language) : "Phu Quoc"}</p></div>
          {error && <div className="rounded-xl bg-red-50 p-3 text-sm font-bold text-red-700">{error}</div>}
          {success && <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <b className="text-emerald-800">✓ {t.success}</b>
            <div className="mt-2 text-2xl font-black">{success.booking_code}</div>
            <p className="mt-2 text-sm leading-6 text-[#45665e]">{t.next}</p>
            <div className="mt-4 grid gap-2 rounded-xl bg-white p-4 text-sm">
              <div className="flex justify-between gap-3"><span>{language==="ru"?"Стоимость тура":"Tour estimate"}</span><strong>{money(success.total_vnd,language)}</strong></div>
              <div className="flex justify-between gap-3 text-emerald-800"><span>{language==="ru"?"Депозит 30%":"Deposit 30%"}</span><strong>{money(success.deposit_due_vnd,language)}</strong></div>
              <div className="flex justify-between gap-3"><span>{language==="ru"?"Остаток 70% после депозита":"Balance 70% after deposit"}</span><strong>{money(Math.max(0,success.total_vnd-success.deposit_due_vnd),language)}</strong></div>
            </div>
            {payAfterConfirm ? <a href={buildWhatsApp(language,selected,form,success.booking_code)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-full bg-[#1fa85b] px-5 py-3 font-black text-white">Ask about my request on WhatsApp</a> : <><div className="mt-4 rounded-xl border border-emerald-200 bg-white p-4 text-sm leading-6">
              <h3 className="text-base font-black text-[#085d43]">{language==="ru"?"Банковский перевод · Wise / Revolut":"Bank transfer · Wise / Revolut"}</h3>
              {language==="ru" && <p className="mt-2 text-xs leading-5 text-[#526e63]">Для гостей, у которых уже есть аккаунт Wise или Revolut; способ оплаты подтверждаем индивидуально.</p>}
              <p className="mt-2"><strong>{BANK_TRANSFER.bank}</strong> · {BANK_TRANSFER.name}</p>
              <p>{language==="ru"?"Номер счёта":"Account number"}: <strong>{BANK_TRANSFER.account}</strong></p>
              <p>SWIFT/BIC: <strong>{BANK_TRANSFER.swift}</strong></p>
              <p>{language==="ru"?"Адрес получателя":"Beneficiary address"}: {BANK_TRANSFER.address}</p>
              <p>{language==="ru"?"Валюта":"Currency"}: <strong>VND</strong></p>
              <div className="mt-3 rounded-lg bg-amber-50 p-3">
                <p className="text-xs font-semibold uppercase text-amber-800">{language==="ru"?"Назначение платежа":"Transfer reference"}</p>
                <strong className="block break-all text-base text-[#855300]">{success.booking_code}</strong>
              </div>
              <button type="button" onClick={()=>{void navigator.clipboard?.writeText(bankTransferCopy(success.booking_code,success.deposit_due_vnd));}} className="mt-3 rounded-lg border border-emerald-300 px-4 py-2 font-bold text-emerald-800">{language==="ru"?"Копировать реквизиты":"Copy payment details"}</button>
            </div>
            <p className="mt-3 text-xs leading-5 text-[#6a786f]">{language==="ru"?"После перевода пришлите чек в WhatsApp. Мы отмечаем депозит как полученный только после проверки счёта. Уточнённая цена/наличие мест подтверждаются отдельно.":"After transferring, send your receipt on WhatsApp. We mark the deposit received only after checking our account. Final price and availability are confirmed separately."}</p>
            <a href={paymentReceiptLink(language,success.booking_code,success.deposit_due_vnd)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-full bg-[#1fa85b] px-5 py-3 font-black text-white">{t.askDeposit}</a>
            <div className="mt-4 rounded-xl border border-blue-200 bg-[#f2f7ff] p-4 text-sm">
              <strong className="text-[#104586]">PayPal · Visa / Mastercard</strong>
              <p className="mt-1 leading-5 text-[#385772]">{language==="ru"?"Для оплаты картой или через PayPal запросите персональную ссылку. GoVietStay отправит её после проверки наличия мест.":"For PayPal or card payment, request your personal secure link. GoVietStay sends it after checking availability."}</p>
              <a href={paypalPaymentRequestLink(language,success.booking_code,success.deposit_due_vnd)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-lg bg-[#104586] px-4 py-2.5 font-bold text-white">{language==="ru"?"Запросить ссылку PayPal":"Request secure PayPal link"}</a>
            </div></>}
          </div>}
          {!success && <>
          <input tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>update("website",e.target.value)} className="hidden" aria-hidden="true" />
          <div className="grid gap-4 md:grid-cols-2"><label className="grid gap-1.5 text-sm font-bold">{t.fullName}<input required value={form.fullName} onChange={e=>update("fullName",e.target.value)} className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal"/></label><label className="grid gap-1.5 text-sm font-bold">{t.whatsapp}<input required value={form.whatsapp} onChange={e=>update("whatsapp",e.target.value)} className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal" inputMode="tel"/></label><label className="grid gap-1.5 text-sm font-bold">{t.email}<input value={form.email} onChange={e=>update("email",e.target.value)} type="email" className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal"/></label><label className="grid gap-1.5 text-sm font-bold">{t.date}<input required value={form.tourDate} onChange={e=>update("tourDate",e.target.value)} type="date" min={minDate || undefined} className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal"/></label></div>
          <div className="grid gap-3 sm:grid-cols-3">{[["adults",t.adults],["children",t.children],["infants",t.infants]].map(([key,label])=><label key={key} className="grid gap-1.5 text-sm font-bold">{label}<input type="number" min="0" max="40" value={form[key as "adults"|"children"|"infants"]} onChange={e=>update(key as "adults"|"children"|"infants",safeCount(Number(e.target.value)))} className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal"/></label>)}</div>
          <label className="grid gap-1.5 text-sm font-bold">{t.childDetails}<input value={form.childDetails} onChange={e=>update("childDetails",e.target.value)} placeholder={language === "ru" ? "Напр.: 6 лет — 118 см; 9 лет — 138 см" : "Example: age 6 — 118 cm; age 9 — 138 cm"} className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal"/></label>
          <div className="grid gap-4 md:grid-cols-2"><label className="grid gap-1.5 text-sm font-bold">{t.hotel}<input value={form.hotel} onChange={e=>update("hotel",e.target.value)} className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal"/></label><label className="grid gap-1.5 text-sm font-bold">{t.pickup}<input value={form.pickup} onChange={e=>update("pickup",e.target.value)} className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal"/></label></div>
          <label className="grid gap-1.5 text-sm font-bold">{t.language}<select value={form.language} onChange={e=>update("language",e.target.value)} className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal"><option>Русский</option><option>English</option><option>Vietnamese</option></select></label>
          <label className="grid gap-1.5 text-sm font-bold">{t.request}<textarea rows={4} value={form.request} onChange={e=>update("request",e.target.value)} className="rounded-xl border border-[#cbdad3] px-4 py-3 font-normal"/></label>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm">
            <div className="flex justify-between gap-2"><span>{t.estimate}</span><strong>{money(estimate,language)}</strong></div>
            <div className="mt-2 flex justify-between gap-2 text-emerald-800"><span>{language==="ru"?"Депозит 30% (к переводу)":"Estimated 30% deposit (paid after confirmation)"}</span><strong>{money(depositEstimate,language)}</strong></div>
            <p className="mt-2 text-xs leading-5 text-[#526e63]">{language==="ru"?"Реквизиты банка указаны справа. Сначала отправьте заявку и получите уникальный код для перевода; оплата PayPal доступна по персональной ссылке после подтверждения.":"Nothing is due now. After we confirm, your payment link offers bank transfer or PayPal."}</p>
          </div>
          <p className="rounded-xl bg-amber-50 p-3 text-xs font-semibold leading-5 text-[#6c5830]">{t.passportNote}</p>
          <div className="flex flex-col gap-3 sm:flex-row"><button disabled={saving} className="rounded-xl bg-[#1fa85b] px-6 py-3.5 font-black text-white disabled:opacity-60">{saving ? t.sending : t.submit}</button><a href={buildWhatsApp(language,selected,form)} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#cbdad3] px-6 py-3.5 text-center font-black text-[#126442]">{t.whatsappFallback}</a></div>
          </>}
        </form>}
        {!bookingOpen && <button type="button" onClick={()=>openBooking(tours[0])} className="mt-8 rounded-full bg-amber-300 px-6 py-3.5 font-black text-[#07322f]">{t.book}</button>}
      </div>
      <aside className="lg:pt-8"><div className="sticky top-4 rounded-[1.8rem] bg-white p-6 text-[#082f2b] shadow-2xl"><p className="text-xs font-black uppercase tracking-[.14em] text-emerald-700">{t.estimate}</p><div className="mt-2 text-3xl font-black">{selected ? money(estimate,language) : "—"}</div><p className="mt-2 text-xs leading-5 text-[#647a75]">{t.estimateNote}</p><div className="my-5 h-px bg-[#dfe9e4]"/><h3 className="text-xl font-black">{t.depositTitle}</h3><div className="mt-2 text-2xl font-black text-emerald-800">{money(depositEstimate,language)}</div><p className="mt-3 text-sm leading-6 text-[#496b67]">{t.depositText}</p><p className="mt-3 rounded-xl bg-[#edf7f2] p-3 text-sm font-black text-emerald-800">{t.methods}</p>
      {!payAfterConfirm && <div className="mt-4 rounded-2xl border border-emerald-200 bg-[#f7fbf8] p-4 text-sm leading-6">
        <h4 className="font-black text-[#075f44]">{language==="ru"?"Банковские реквизиты · Wise / Revolut":"Bank details · Wise / Revolut"}</h4>
        {language==="ru" && <p className="mt-2 text-xs leading-5 text-[#526e63]">Для гостей, у которых уже есть аккаунт Wise или Revolut; способ оплаты подтверждаем индивидуально.</p>}
        <p className="mt-2"><strong>{BANK_TRANSFER.bank}</strong></p>
        <p>{language==="ru"?"Получатель":"Beneficiary"}: <strong>{BANK_TRANSFER.name}</strong></p>
        <p>{language==="ru"?"Номер счёта":"Account number"}: <strong>{BANK_TRANSFER.account}</strong></p>
        <p>SWIFT/BIC: <strong>{BANK_TRANSFER.swift}</strong></p>
        <p>{language==="ru"?"Адрес":"Address"}: {BANK_TRANSFER.address}</p>
        <p>{language==="ru"?"Валюта":"Currency"}: <strong>VND</strong></p>
        <button type="button" onClick={()=>{void navigator.clipboard?.writeText(BANK_TRANSFER.account);}} className="mt-3 rounded-lg border border-emerald-300 bg-white px-4 py-2 font-bold text-emerald-800">{language==="ru"?"Копировать номер счёта":"Copy account number"}</button>
        <p className="mt-2 text-xs leading-5 text-[#526e63]">{language==="ru"?"Перед переводом отправьте заявку и укажите полученный код бронирования в назначении платежа.":"Submit the booking form first and use the generated booking reference when transferring."}</p>
      </div>}
      <div className="mt-4 rounded-2xl border border-blue-200 bg-[#f2f7ff] p-4 text-sm leading-6">
        <h4 className="font-black text-[#104586]">PayPal · Visa / Mastercard</h4>
        <p className="mt-2 text-[#385772]">{language==="ru"?"Предпочитаете PayPal или карту? После проверки заявки мы отправим индивидуальную безопасную ссылку /pay/…; до этого оплата через PayPal не списывается.":"Prefer PayPal or a card? After checking your request, GoVietStay sends a personal secure /pay/… link. This form does not charge your PayPal account."}</p>
      </div></div></aside>
    </div></div></section>

    <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20"><div className="max-w-4xl"><p className="text-xs font-black uppercase tracking-[.2em] text-emerald-800">{language === "ru" ? "Индивидуально на Фукуоке" : "Private Phu Quoc"}</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">{t.privateTitle}</h2><p className="mt-4 text-lg leading-8 text-[#315b56]">{t.privateText}</p></div><div className="mt-9 grid gap-5 lg:grid-cols-2">{privateTours.map(tour=><article key={tour.code} className="grid overflow-hidden rounded-[1.6rem] bg-[#062f2c] text-white sm:grid-cols-[.42fr_.58fr]"><div className="min-h-64"><SupplierImage src={tour.image} fallback={tour.fallback} alt={language === "ru" ? tour.ru : tour.en} className="h-full w-full object-cover"/></div><div className="p-6"><p className="text-xs font-black uppercase tracking-[.13em] text-amber-300">{language === "ru" ? `Частный тур · ${tour.time.replace(/ \/ On request$/i, "")}` : `${tour.code} · ${tour.time}`}</p><h3 className="mt-2 text-2xl font-black">{language === "ru" ? tour.ru : tour.en}</h3><ul className="mt-4 space-y-2 text-sm leading-6 text-white/75">{(language === "ru" ? tour.bulletsRu : tour.bulletsEn).map(x=><li key={x}>✓ {x}</li>)}</ul><button type="button" onClick={()=>privateQuote(tour.code)} className="mt-5 rounded-full bg-amber-300 px-5 py-3 font-black text-[#07322f]">{t.quote}</button></div></article>)}</div></section>

    <section className="bg-[#efe3c8]"><div className="mx-auto max-w-7xl px-5 py-12 md:px-8"><h2 className="text-3xl font-black">{t.policies}</h2><div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{[t.pickupPolicy,t.childPolicy,t.cancelPolicy,t.holidayPolicy].map((x,i)=><div key={i} className="rounded-2xl bg-white/80 p-5 text-sm leading-6 text-[#496b67]">{x}</div>)}</div></div></section>
    <section className="border-t border-[#0b4b43]/10 bg-[#f7f1e5]">
      <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
        <details className="text-xs leading-5 text-[#647a75]">
          <summary className="cursor-pointer select-none font-semibold text-[#496b67]">
            {language === "ru" ? "Юридическая информация и исполнение услуг" : "Legal & service information"}
          </summary>
          <div className="mt-3 max-w-4xl space-y-2">
            <p>{t.operator}</p>
            <p>{language === "ru"
              ? "Фотографии и материалы используются GoVietStay в рамках согласованных партнёрских прав. Конкретный исполнитель и применимые условия указываются в подтверждении бронирования."
              : "Photos and media are used by GoVietStay under agreed partner-use rights. The applicable service provider and terms are identified in the confirmed booking."}</p>
          </div>
        </details>
      </div>
    </section>

    {!ru2027 && <a
      data-phuquoc-whatsapp-floating="true"
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(language === "ru" ? "Здравствуйте! Мне нужна помощь с туром на Фукуоке." : "Hello! I need help choosing a Phu Quoc tour.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={language === "ru" ? "Написать GoVietStay в WhatsApp" : "Chat with GoVietStay on WhatsApp"}
      className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-3 right-3 z-[70] flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-5 py-3.5 text-center text-sm font-black text-white shadow-[0_12px_35px_rgba(0,0,0,.28)] transition hover:translate-y-[-1px] hover:shadow-[0_16px_40px_rgba(0,0,0,.34)] focus:outline-none focus:ring-4 focus:ring-white/50 sm:left-auto sm:right-5 sm:w-auto sm:min-w-[220px] sm:rounded-full"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6 shrink-0 fill-current">
        <path d="M19.11 17.21c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.69.16-.2.31-.79 1-.97 1.2-.18.21-.36.23-.67.08-.31-.16-1.31-.48-2.5-1.54-.92-.82-1.54-1.84-1.72-2.15-.18-.31-.02-.48.14-.63.14-.14.31-.36.46-.54.15-.18.2-.31.31-.52.1-.21.05-.39-.03-.54-.08-.16-.69-1.67-.95-2.29-.25-.6-.51-.52-.69-.53h-.59c-.21 0-.54.08-.82.39-.28.31-1.08 1.05-1.08 2.56s1.1 2.97 1.25 3.18c.15.21 2.16 3.3 5.24 4.63.73.31 1.3.5 1.75.64.74.23 1.4.2 1.93.12.59-.09 1.83-.75 2.09-1.47.26-.72.26-1.33.18-1.46-.08-.13-.28-.21-.59-.36z"/>
        <path d="M16.02 3C8.84 3 3 8.72 3 15.75c0 2.25.6 4.45 1.74 6.39L3 29l7.02-1.79a13.2 13.2 0 0 0 6 1.45h.01C23.2 28.66 29 22.95 29 15.91 29 8.88 23.2 3 16.02 3zm0 23.51h-.01a11 11 0 0 1-5.59-1.52l-.4-.24-4.16 1.06 1.11-4.02-.26-.41a10.5 10.5 0 0 1-1.64-5.63c0-5.86 4.91-10.62 10.96-10.62 2.92 0 5.67 1.11 7.73 3.13a10.36 10.36 0 0 1 3.2 7.55c0 5.86-4.91 10.7-10.94 10.7z"/>
      </svg>
      <span>{language === "ru" ? "WhatsApp · Написать GoVietStay" : "WhatsApp · Chat with GoVietStay"}</span>
    </a>}

  </main>;
}
