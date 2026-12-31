import { tr } from "./terms";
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
      title: tr(route),
      english: route,
      options: [4, 7, 16, 29].map((n) => {
        const value = row.split('data-l="' + n + ' seats">')[1]?.split("<")[0];
        return {
          label: n + (n === 4 ? " plazas" : " plazas"),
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
  title: tr(t.title),
  english: t.title,
  note: tr(t.notes[0]),
  options: t.packages.map((p) => ({
    label: tr(p.name),
    english: p.name,
    amount: p.quoteOnly ? null : (p.officialPrice ?? null),
    until: p.validUntil,
  })),
}));
export default function Services() {
  return (
    <section className="w sec" id="services">
      <p className="ey">Por tu cuenta</p>
      <h2>Entradas y vehículo privado con conductor</h2>
      <p>
        Las entradas se cuentan por persona y los trayectos por vehículo. Un
        traslado solo vehículo no incluye guía, entradas, comidas ni barca.
        Compara el alcance con el de una excursión para no pagar dos veces. El
        mensaje de WhatsApp se prepara en inglés.
      </p>
      <div className={s.shortcuts}>
        <a href="#tickets">Entradas</a>
        <a href="#cars">Traslados</a>
        <a href="/esim">eSIM para Vietnam</a>
        <a href="/social">Perfiles oficiales</a>
      </div>
      <div className={s.grid}>
        <ServicePicker kind="tickets" choices={tickets} />
        <ServicePicker kind="cars" choices={cars} />
      </div>
    </section>
  );
}
