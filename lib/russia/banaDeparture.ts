// Selected Ba Na Hills departure, shared by the Russian page, the inquiry notes
// and the WhatsApp prefill. The public inquiry API has no departure field, so
// the note is written into the existing details text.

export const BANA_WHATSAPP_PHONE = "84937762607";

export const BANA_DEPARTURE = {
  morning: {
    hours: "07:30–17:00",
    name: "Утренняя классическая экскурсия",
    note: "Время выезда: утро, 07:30",
  },
  evening: {
    hours: "13:00–20:30/21:15",
    name: "Дневная и вечерняя экскурсия",
    note: "Время выезда: 13:00",
  },
} as const;

export type BanaDepartureId = keyof typeof BANA_DEPARTURE;

export type BanaBookingDraft = {
  date: string;
  adults: string;
  children: string;
  childInfo: string;
  hotel: string;
};

export function banaWhatsappMessage(id: BanaDepartureId, booking: BanaBookingDraft): string {
  const { name, note } = BANA_DEPARTURE[id];
  return `Здравствуйте, GoVietStay! Я хочу проверить наличие мест на экскурсию Бана Хиллс: ${name}.
${note}

Дата: ${booking.date || "не указана"}
Взрослые: ${booking.adults || "не указано"}
Дети: ${booking.children || "0"}
Возраст/рост детей: ${booking.childInfo || "нет"}
Отель: ${booking.hotel || "не указан"}
Язык гида: английский

Я понимаю, что в Бана Хиллс может быть очень многолюдно и невозможно гарантировать количество посетителей, очереди, погоду, видимость и фактическую ситуацию. Пожалуйста, подтвердите наличие мест, трансфер, питание и точную стоимость до оплаты.`;
}

export function banaWhatsappUrl(id: BanaDepartureId, booking: BanaBookingDraft): string {
  return `https://wa.me/${BANA_WHATSAPP_PHONE}?text=${encodeURIComponent(banaWhatsappMessage(id, booking))}`;
}
