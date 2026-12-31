import { tr } from "./terms";
import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import { quote } from "./Tours";
const info: Record<string, string[]> = {
  "HN-CITY": [
    "Un día en Hanói",
    "Del Barrio Antiguo a la pagoda Tran Quoc, el entorno del mausoleo de Hồ Chí Minh y la pagoda del Pilar Único. Pregunta el plan de los días en que cierran los museos.",
  ],
  "NB-HOALU": [
    "Ninh Bình, Hoa Lư y Tam Cốc",
    "Antigua capital y unas 1,5 horas en barca. Al mirador de Múa se sube por unos 500 escalones.",
  ],
  "NB-BAIDINH": [
    "Pagoda Bai Dinh y Trang An",
    "Coche eléctrico hasta el templo, almuerzo buffet y unas dos horas de barca por las cuevas. Cuenta con los escalones de Múa.",
  ],
  "HL-DAY": [
    "Crucero por la bahía de Hạ Long",
    "Salida por la mañana desde Hanói y embarque en Tuần Châu. Unas seis horas en el agua. Pregunta por el kayak o la barca de bambú.",
  ],
  "SAPA-2D": [
    "Sa Pa en dos días con noche",
    "El paseo a la aldea de Cát Cát y la vuelta suman unos 6 km. El segundo día, tras el teleférico a Fansipan, quedan unos 600 escalones hacia la cumbre.",
  ],
  "HN-NOIBAI": [
    "Traslado desde el aeropuerto de Nội Bài",
    "Indica el número de vuelo, la hora de llegada, la dirección y el número de maletas para elegir el vehículo.",
  ],
};
const stepsEs: Record<string, string[]> = {
  "HN-CITY": [
    "08:00–08:30: Recogida en el hotel del Barrio Antiguo. Si te alojas fuera, quedamos en la Ópera.",
    "Pagoda Tran Quoc junto al lago del Oeste.",
    "Complejo del mausoleo de Hồ Chí Minh y pagoda del Pilar Único. Los lunes y viernes el mausoleo cierra y se ve el recinto desde fuera.",
    "Museo de Etnología de Vietnam. Los lunes, el Museo de la Mujer Vietnamita.",
    "Almuerzo.",
    "Templo de la Literatura, primera universidad de Vietnam.",
    "Prisión de Hỏa Lò.",
    "16:15–16:30: Regreso al hotel del Barrio Antiguo.",
  ],
  "NB-HOALU": [
    "07:25–08:00: Recogida en el hotel del Barrio Antiguo. Si te alojas fuera, quedamos en la Ópera.",
    "Antigua capital de Hoa Lư y sus templos.",
    "12:00: Almuerzo buffet.",
    "Tam Cốc en barca de remos, unas 1,5 horas.",
    "Paseo en bicicleta por el campo.",
    "Mirador de la cueva Múa: casi 500 escalones hasta arriba.",
    "19:00: De vuelta en Hanói.",
  ],
  "NB-BAIDINH": [
    "07:25–08:00: Recogida en el hotel del Barrio Antiguo. Si te alojas fuera, quedamos en la Ópera.",
    "Pagoda Bai Dinh, con coche eléctrico de ida y vuelta.",
    "12:30: Almuerzo buffet.",
    "Trang An en barca de remos, unas 2 horas.",
    "Mirador de la cueva Múa: casi 500 escalones hasta arriba.",
    "19:30: De vuelta en Hanói.",
  ],
  "HL-DAY": [
    "07:45–08:45: Recogida en el hotel del Barrio Antiguo. Si te alojas fuera, quedamos en la Ópera.",
    "Parada de unos 30 minutos en ruta, con comida y tiendas (por cuenta propia).",
    "12:00: Embarque en el puerto de Tuần Châu. Almuerzo a bordo.",
    "Cueva Sung Sot: unos 200 escalones de subida y 40 a 45 minutos dentro.",
    "Cueva Luon en kayak (incluido) o barca de bambú.",
    "Isla Ti Top: baño en la playa o subida al mirador.",
    "Fiesta del atardecer a bordo.",
    "18:00: De vuelta en el puerto.",
    "20:30–21:00: De vuelta en Hanói.",
  ],
  "SAPA-2D": [
    "06:00–07:00: Día 1, recogida en el Barrio Antiguo de Hanói y autobús a Sa Pa.",
    "Día 1: almuerzo en Sa Pa y entrada al hotel.",
    "Día 1: paseo por la aldea de Cát Cát, unos 3 km de bajada y 3 km de vuelta.",
    "Día 1: cena y noche en un hotel de Sa Pa.",
    "Día 2: desayuno en el hotel, teleférico a Fansipan y unos 600 escalones hacia la zona de la cumbre.",
    "Día 2: almuerzo en Sa Pa.",
    "15:30: Día 2, salida de Sa Pa.",
    "21:15: Día 2, llegada al centro de Hanói.",
  ],
  "HN-NOIBAI": [
    "Envía el número de vuelo y el hotel.",
    "El conductor te contacta y espera en llegadas, Terminal 1 o Terminal 2, con un cartel con tu nombre, sin cargo hasta que salgas, el mismo día.",
    "Trayecto privado al hotel, unos 40 minutos.",
  ],
};
export default function North() {
  return (
    <section id="north" className="w sec">
      <p className="ey">Norte de Vietnam</p>
      <h2>¿Adónde ir desde Hanói?</h2>
      <p className={s.note}>
        Tras el vuelo con escala desde España, deja el primer día para la
        recogida en Nội Bài, el descanso y un paseo corto. El segundo día
        conoce Hanói y, al tercero, elige barca en Ninh Bình o crucero por Hạ
        Long. No pongas un vuelo esa misma noche. En el norte los precios de
        estas salidas se confirman por presupuesto, igual que en la versión en
        inglés.
      </p>
      <p>
        Precios orientativos. Antes de pagar, confirma el coste del grupo, las
        tarifas infantiles y cualquier suplemento festivo.
      </p>
      <div className={s.lists}>
        {[NORTH_TOURS.slice(0, 3), NORTH_TOURS.slice(3)].map((group) => (
          <div key={group[0].code}>
            {group.map((t) => {
              const [title, desc] = info[t.code],
                img = t.cardPhoto || t.heroPhoto || t.photo;
              return (
                <details data-code={t.code} key={t.code}>
                  <summary>
                    {!img.credit && (
                      <img
                        alt=""
                        loading="lazy"
                        className={s.thumb}
                        src={img.src + "-640w.webp"}
                      />
                    )}
                    {title}
                    <strong>Pedir presupuesto</strong>
                  </summary>
                  <div className={s.program}>
                    <p>{desc}</p>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {tr(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult"
                          ? "adulto"
                          : "coche, solo ida"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        A partir de 120 cm se aplica el precio de adulto. Por
                        cada dos adultos, un niño puede usar la tarifa según
                        la altura. El segundo niño paga el{" "}
                        {t.secondChildFull ? "100%" : "50%"} del precio de
                        adulto.
                      </p>
                    )}
                    <ol>
                      {(stepsEs[t.code] ?? t.steps.map((step) => step.text)).map(
                        (step, i) => (
                          <li key={i}>{step}</li>
                        ),
                      )}
                    </ol>
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      Detalle en inglés →
                    </a>
                    <a href={"#tour-" + t.code}>
                      Pedir presupuesto (formulario en inglés) →
                    </a>
                    <a href={quote(t.code + " " + t.name)}>WhatsApp →</a>
                  </div>
                </details>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
