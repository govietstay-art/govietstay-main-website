import test from "node:test";
import assert from "node:assert/strict";
import { BANA_DEPARTURE, banaWhatsappMessage, banaWhatsappUrl } from "../../lib/russia/banaDeparture";

const draft = { date: "2027-03-01", adults: "2", children: "1", childInfo: "7 лет, 125 см", hotel: "Тест Отель" };

test("morning WhatsApp text states the 07:30 departure in Russian", () => {
  const text = banaWhatsappMessage("morning", draft);
  assert.match(text, /Утренняя классическая экскурсия/);
  assert.match(text, /Время выезда: утро, 07:30/);
  assert.doesNotMatch(text, /Время выезда: 13:00/);
  assert.match(text, /Тест Отель/);
  const url = banaWhatsappUrl("morning", draft);
  assert.equal(decodeURIComponent(url.split("text=")[1]), text);
  assert.match(url, /^https:\/\/wa\.me\/84937762607\?text=/);
});

test("13:00 WhatsApp text states the afternoon departure in Russian", () => {
  const text = banaWhatsappMessage("evening", draft);
  assert.equal(BANA_DEPARTURE.evening.note, "Время выезда: 13:00");
  assert.match(text, /Дневная и вечерняя экскурсия/);
  assert.match(text, /Время выезда: 13:00/);
  assert.doesNotMatch(text, /Время выезда: утро, 07:30/);
  const url = banaWhatsappUrl("evening", draft);
  assert.equal(decodeURIComponent(url.split("text=")[1]), text);
});
