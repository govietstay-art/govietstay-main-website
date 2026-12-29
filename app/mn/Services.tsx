import { mn } from "./terms";
import { ticketAttractions } from "../../lib/homeTickets";
import carSource from "../../tools/design-b/home_cars_2026.json";
import ServicePicker, { type Choice } from "./ServicePicker";
import s from "../in/Services.module.css";

const rows =
  carSource.new
    .split('class="cars cars-all"')[1]
    ?.split("</tbody>")[0]
    .split("<tr>") ?? [];
const cars: Choice[] = rows
  .filter((row) => row.startsWith("<th>") && row.includes('data-l="4 seats">'))
  .map((row) => {
    const name = row.slice(4).split("</th>")[0];
    const route = /return|one way/.test(name) ? name : name + ", return";
    return {
      title: mn(route),
      english: route,
      options: [4, 7, 16, 29].map((n) => {
        const value = row.split('data-l="' + n + ' seats">')[1]?.split("<")[0];
        return {
          label: n + " суудалтай",
          english: n + " seats",
          amount:
            value && /^\d{1,3}(,\d{3})+$/.test(value)
              ? Number(value.replaceAll(",", ""))
              : null,
          until: "2026-12-31",
        };
      }),
    };
  });

const tickets: Choice[] = ticketAttractions.map((t) => ({
  title: mn(t.title),
  english: t.title,
  note: mn(t.notes[0]),
  options: t.packages.map((p) => ({
    label: mn(p.name),
    english: p.name,
    amount: p.quoteOnly ? null : (p.officialPrice ?? null),
    until: p.validUntil,
  })),
}));
export default function Services() {
  return (
    <section className="w sec" id="services">
      <p className="ey">Чөлөөт өдөр</p>
      <h2>Зөвхөн хэрэгтэй үйлчилгээгээ сонгоорой</h2>
      <p>
        Тасалбар хүн тус бүрээр, машин нэг тээврийн хэрэгслээр бодогдоно. Давхар
        захиалахгүйн тулд багцдаа юу багтсаныг шалгаарай. WhatsApp-аар илгээх
        хүсэлт англи хэлээр бэлэн болно.
      </p>
      <div className={s.shortcuts}>
        <a href="#tickets">Тасалбар</a>
        <a href="#cars">Машин</a>
        <a href="/esim">Вьетнамын eSIM</a>
        <a href="/social">Албан ёсны сувгууд</a>
      </div>
      <div className={s.grid}>
        <ServicePicker kind="tickets" choices={tickets} />
        <ServicePicker kind="cars" choices={cars} />
      </div>
    </section>
  );
}
