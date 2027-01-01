import { Header, paper, Entry } from "./HeadES";
import m from "./Market.module.css";
import s from "../in/Hub.module.css";
import { NORTH_TOURS, holidayNote, holidayDates } from "../../lib/northTours";
import Postcard from "./Postcard";
import Contact from "./Contact";
import Budget from "./Budget";
import Tours, { quote } from "./Tours";
import North from "./North";
import Services from "./Services";
import RequestDialog from "./RequestDialog";
const url = "https://www.govietstay.com/es";
export const metadata = {
  title: "Vietnam por cuenta propia: rutas, traslados y excursiones | GoVietStay",
  description:
    "Viaje independiente con apoyo local para parejas, familias y grupos pequeños. Rutas de 10 a 21 días, vehículo o auto privado, entradas y excursiones. Precios en VND.",
  alternates: { canonical: url, languages: { es: url } },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
};
const faq = [
  [
    "¿Cuántos días necesito para recorrer Vietnam?",
    "Como orientación, 10 días suelen bastar para dos regiones a un ritmo razonable. Con 15 a 21 días se puede combinar el norte, el centro y un final de playa. Conviene elegir pocas bases y dejar más ligero el primer día después de la llegada. Cada fecha se confirma al pedir presupuesto.",
  ],
  [
    "¿Qué ruta conviene para 10, 15 o 21 días?",
    "Con 10 días, dos regiones: norte y centro, o centro y una playa de estación seca. Con 15 días, norte, centro y una playa según la época. Con 21 días se puede sumar el sur con más calma. Son ejemplos, no paquetes cerrados. El norte se pide por presupuesto.",
  ],
  [
    "¿Cuántos días dedico a Hoi An y cuántos a Ninh Binh?",
    "Hội An y Ninh Bình se complementan. Hội An encaja con el casco antiguo, la comida local, un descanso de playa, Mỹ Sơn y las islas Cham. Ninh Bình pide paisaje de caliza, barca, bicicleta y tiempo rural. Las opiniones cambian sobre cuántos días necesita cada sitio: mejor un ritmo más ligero que declarar uno mejor que el otro.",
  ],
  [
    "Ya tengo los vuelos y los hoteles. ¿Puedo reservar solo traslados o excursiones?",
    "Sí. Se puede pedir solo el traslado o transporte privado, solo las entradas o boletos de visita, una excursión con guía o un programa más amplio. En cada ficha se indica si es solo vehículo, solo entrada, excursión con guía o paquete, y solo con lo confirmado. Si el hotel ya incluye el traslado, no hace falta pagarlo dos veces.",
  ],
  [
    "¿Puedo ir en auto o coche privado de Hoi An a Hue y parar por el camino con el equipaje?",
    "Sí, en ambos sentidos. Se puede pedir un vehículo privado con conductor y paradas, por ejemplo en el puerto de Hải Vân, la laguna de Lập An o Lăng Cô, las Montañas de Mármol o las tumbas de Huế. No conviene juntar demasiadas paradas; Bà Nà Hills va mejor en un día aparte. El precio es por vehículo. El equipaje viaja en el vehículo. La capacidad, las entradas, la comida y el idioma se confirman para ese servicio.",
  ],
  [
    "¿Es mejor alojarse en Da Nang o en Hoi An?",
    "Depende del ritmo. Đà Nẵng suele servir de base para el aeropuerto, Bà Nà y las salidas a Huế. Hội An encaja si se quiere el casco antiguo a pie y cenas cerca. Muchas familias combinan ambas. No hace falta cambiar de hotel cada día.",
  ],
  [
    "¿Qué playa elegir en julio y agosto, y qué pasa en otras épocas?",
    "En julio y agosto suele hacer calor. Algunos viajeros eligen Đà Nẵng o Hội An para playa, sabiendo que el calor es fuerte. Phú Quốc tiene más riesgo de lluvia o temporal entre julio y septiembre. En el centro, de septiembre a noviembre puede haber lluvia fuerte. En estación seca del sur, Phú Quốc, Mũi Né o Hồ Tràm suelen encajar mejor. Son patrones climáticos, no un pronóstico: hay que mirar las condiciones locales. No se garantiza el tiempo ni el estado del mar.",
  ],
  [
    "¿Qué pasa si llueve o hay mal tiempo durante el viaje?",
    "Si un servicio no puede hacerse por tiempo peligroso, una decisión de las autoridades u otro hecho fuera de control, se comunica y se ve si se puede ajustar el itinerario, cambiar la fecha, sustituirlo por otra actividad o, cuando corresponda según las condiciones de la reserva, un reembolso total o parcial. Las excursiones de un día se pueden cancelar sin cargo hasta 24 horas antes de la salida. Si la confirmación indica otras condiciones, prevalecen esas. Se puede escribir por WhatsApp o Telegram.",
  ],
  [
    "¿Hay vuelos directos a Vietnam?",
    "Desde España, Madrid o Barcelona, los vuelos a Hanói o Ciudad Ho Chi Minh son con escala, por ejemplo con Qatar Airways vía Doha. Desde otros orígenes también hay que comprobar las conexiones; esta página no describe rutas de cada país. Si el viaje sigue al centro, se puede enlazar con un vuelo nacional a Đà Nẵng o Huế. Conviene dejar margen entre conexiones y un primer día más tranquilo. Hay que consultar los horarios con la aerolínea antes de reservar. No se publican tarifas aéreas.",
  ],
  [
    "¿Necesito visado para viajar a Vietnam?",
    "Depende del pasaporte, no del idioma. Los ciudadanos españoles pueden entrar en Vietnam sin visado durante un máximo de 45 días desde la fecha de entrada, según la política vigente del 15 de marzo de 2025 al 14 de marzo de 2028. El pasaporte debe tener una validez mínima de seis meses. Para estancias más largas es necesario un visado. Los pasaportes ordinarios de Chile y de Panamá, con una validez mínima de seis meses, pueden entrar sin visado durante un máximo de 90 días si la estancia no es remunerada. Esa regla no cubre a toda América Latina. Si tienes otra nacionalidad, consulta los requisitos de tu pasaporte en fuentes oficiales, incluido https://evisa.gov.vn y el listado del Ministerio de Asuntos Exteriores de Vietnam. Comprueba las condiciones antes de viajar.",
  ],
  [
    "¿El traslado incluye guía? ¿En qué idioma es el servicio?",
    "Un traslado solo vehículo no incluye guía, entradas, comidas ni barca. En una excursión con guía, el idioma se confirma para ese servicio. El español no está garantizado. El formulario y el mensaje de WhatsApp se preparan en inglés.",
  ],
  [
    "¿Las entradas están incluidas en las excursiones?",
    "Depende del programa. En cada ficha se ve qué incluye y qué no. Las entradas sueltas se venden aparte, por persona, y no incluyen traslado. Conviene comparar el alcance para no pagar dos veces.",
  ],
  [
    "¿Cómo puedo pagar y cómo confirmo mi reserva?",
    "Se envía la solicitud, GoVietStay confirma itinerario, precio y disponibilidad, y después se recibe un enlace de pago personal. En servicios estándar el depósito es el 30 % y el saldo el 70 %. Algunos servicios pueden tener otras condiciones, que se explican antes de confirmar. Se puede pagar por transferencia internacional con Wise, Revolut o el banco, o con PayPal o tarjeta Visa/Mastercard cuando esa opción esté activa en la reserva. No hay que transferir dinero antes de recibir el enlace oficial.",
  ],
  [
    "¿Qué moneda usar y cómo se muestra el precio?",
    "El precio exacto está en dongs (VND). Para viajeros desde España, la calculadora de esta página puede mostrar una referencia en euros si se introduce el tipo de cambio del banco. No se muestran otras monedas. En destino conviene llevar también efectivo en VND: no todos los comercios aceptan tarjeta.",
  ],
  [
    "¿Me recogen en el hotel para el crucero? ¿Puedo continuar después hacia Ninh Binh?",
    "En el crucero de un día por Hạ Long, la recogida publicada es en el hotel del Barrio Antiguo de Hanói; si el alojamiento está fuera, el punto de encuentro se confirma. El día en la bahía dura unas seis horas y depende del tiempo y de la autoridad del puerto. Seguir después hacia Ninh Bình se puede plantear en la ruta, pero no es un traslado incluido en el crucero: hay que pedirlo aparte.",
  ],
  [
    "¿Puedo comprar una eSIM o una tarjeta SIM para usar en Vietnam?",
    "La itinerancia depende del operador y del país de origen. Conviene comparar ese paquete con una SIM local o una eSIM, y comprobar que el celular o teléfono es compatible. En govietstay.com hay una página de eSIM con las condiciones publicadas. No hay que dar por hecho que va incluida en una excursión o un traslado.",
  ],
  [
    "¿Qué puedo hacer en Hoi An durante unos días de descanso?",
    "Se pueden dejar días libres para el casco antiguo, cao lầu, white rose y un ritmo más lento. Mỹ Sơn o las islas Cham caben si el tiempo y el mar lo permiten. No se promete un programa especial para una fecha concreta: hay que confirmar horarios y disponibilidad.",
  ],
  [
    "¿Cómo funcionan las excursiones desde los puertos de crucero?",
    "Chân Mây y Phước An son puertos distintos; en el sur recogemos en Phước An. Huế, Hội An, Đà Nẵng y Ciudad Ho Chi Minh no caben todos en el mismo día. Hay que indicar barco, terminal, hora de bajada y hora de regreso, y confirmar el punto de recogida y el margen de tiempo.",
  ],
];
const routes = [
  [
    "10 días",
    "Dos regiones a un ritmo razonable. Por ejemplo, centro (Huế, Đà Nẵng y Hội An) y un final de playa, o norte y centro. El norte se pide por presupuesto.",
  ],
  [
    "15 días",
    "Norte (Hanói, Ninh Bình, Hạ Long o Lan Ha), centro y unos días de playa según la estación. Llegada habitual por Hanói o Ciudad Ho Chi Minh, con el primer día ligero.",
  ],
  [
    "21 días",
    "Norte, centro, sur (Ciudad Ho Chi Minh y el Mekong) y playa. Un boleto o billete abierto, llegada a Hanói y salida desde Ciudad Ho Chi Minh, o al revés, es una opción frecuente.",
  ],
];
export default function Page() {
  return (
    <main lang="es" className={paper} id="start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          }),
        }}
      />
      <Header />
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            Parejas, familias y grupos pequeños
          </p>
          <h1>
            Vietnam <i>por cuenta propia</i>
          </h1>
          <p className={s.note}>
            Viaje independiente con apoyo local, pensado primero para España y
            útil también para otros viajeros de habla hispana. Se pueden
            reservar servicios sueltos o pedir una ruta a medida: vehículo o
            auto privado, traslado, excursión o entradas.
          </p>
          <div className="hcta2">
            <a className="go" href="#rutas">
              Ver rutas de 10 a 21 días
            </a>
            <a className={s.jump} href="#sueltos">
              Ya tengo vuelos y hotel ↓
            </a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="rutas">
        <h2>Rutas de 10 a 21 días</h2>
        <p className={s.note}>
          Un patrón habitual es norte (Hanói, Ninh Bình, Hạ Long o Lan Ha),
          centro (Huế, Đà Nẵng, Hội An), sur (Ciudad Ho Chi Minh y el Mekong) y
          un final de playa. Son ejemplos flexibles, no paquetes cerrados. El
          norte se confirma por presupuesto. Al pedir precio, indica fecha,
          aeropuerto de llegada, hotel, personas, equipaje, idioma preferido y
          servicios deseados. El idioma o el país de residencia no bastan para
          saber qué pasaporte viaja.
        </p>
        <div className={m.days}>
          {routes.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="w sec" id="sueltos">
        <h2>¿Ya tienes vuelos y hotel?</h2>
        <p className={s.note}>
          Entonces se puede pedir solo lo que falta. Cada servicio se etiqueta
          según lo confirmado: solo vehículo, solo entrada, excursión con guía
          o paquete.
        </p>
        <div className={m.days}>
          <article>
            <h3>Solo vehículo</h3>
            <p>
              Traslado de aeropuerto o auto/coche privado, por ejemplo de Đà
              Nẵng a Hội An, con parada opcional en las Montañas de Mármol
              cuando esté disponible. No incluye guía, entradas, comidas ni
              barca.
            </p>
            <a className={s.jump} href="#cars">
              Ver traslados →
            </a>
          </article>
          <article>
            <h3>Solo entradas</h3>
            <p>
              Entradas o boletos de visita por persona, sin traslado. Compara
              el alcance con el de una excursión para no pagar dos veces.
            </p>
            <a className={s.jump} href="#tickets">
              Ver entradas →
            </a>
          </article>
          <article>
            <h3>Excursión con guía</h3>
            <p>
              Programa de un día con el alcance publicado: traslados, guía e
              inclusiones según cada ficha. El idioma se confirma antes de
              pagar.
            </p>
            <a className={s.jump} href="#tours">
              Ver excursiones →
            </a>
          </article>
          <article>
            <h3>Barcas y cruceros</h3>
            <p>
              Pregunta el punto de recogida, la bajada, la duración y si el
              plan depende del tiempo. Esos datos solo se dan cuando están
              confirmados para ese servicio.
            </p>
            <a className={s.jump} href="#barcas">
              Ver barcas →
            </a>
          </article>
        </div>
      </section>
      <section className="w sec" id="hoian-ninhbinh">
        <h2>Hội An y Ninh Bình</h2>
        <p className={s.note}>
          No hace falta elegir uno y descartar el otro. Hội An aporta casco
          antiguo, comida local, descanso de playa, Mỹ Sơn e islas Cham. Ninh
          Bình aporta caliza, barca, bicicleta y tiempo rural. Si el viaje es
          corto, reparte los días con calma en lugar de llenar cada jornada.
        </p>
      </section>
      <section className="w sec" id="hue-coche">
        <h2>Vehículo privado de Hội An a Huế</h2>
        <p className={s.note}>
          Se puede pedir en ambos sentidos, con el equipaje en el vehículo.
          Paradas posibles: puerto de Hải Vân, laguna de Lập An o Lăng Cô,
          Montañas de Mármol y tumbas de Huế. No combines demasiadas; Bà Nà
          Hills merece un día aparte. El precio es por vehículo, no por
          persona. Capacidad, espera e idioma se confirman para el grupo.
        </p>
        <a className={s.jump} href="#cars">
          Ver precios por vehículo →
        </a>
      </section>
      <section className="w sec" id="hue-dia">
        <h2>Huế en un día</h2>
        <p className={s.note}>
          Un conductor puede cubrir la Ciudad Imperial y algunas tumbas. Las
          entradas van aparte: consulta la ficha de la excursión o pide el
          precio de las entradas antes de pagar. No metas Bà Nà, Hội An y Huế
          en la misma jornada.
        </p>
        <a className={s.jump} href="#central">
          Ver la excursión a Huế →
        </a>
      </section>
      <section className="w sec" id="temporada">
        <h2>Playa y tiempo según la estación</h2>
        <div className={m.days}>
          <article>
            <h3>Julio y agosto</h3>
            <p>
              Hace calor. Algunos viajeros eligen Hội An y las islas Cham.
              Phú Quốc tiene más riesgo de lluvia o temporal entre julio y
              septiembre. No se garantiza el tiempo.
            </p>
          </article>
          <article>
            <h3>Semana Santa y otras vacaciones</h3>
            <p>
              Desde España, Semana Santa puede encajar en una ruta compacta de
              10 días. En otros países las vacaciones caen en otras fechas,
              también en el verano del hemisferio sur. Confirma el calendario
              real del viaje.
            </p>
          </article>
          <article>
            <h3>Septiembre a noviembre</h3>
            <p>
              En el centro puede haber lluvia fuerte o inundación. El plan
              puede tener que cambiar. Las condiciones de cancelación son las
              de la reserva.
            </p>
          </article>
          <article>
            <h3>Final de año y estación seca del sur</h3>
            <p>
              Hội An y Mỹ Sơn aparecen en planes culturales. Phú Quốc, Mũi Né
              o Hồ Tràm suelen encajar mejor en estación seca del sur.
              Confirma horarios para las fechas concretas.
            </p>
          </article>
        </div>
      </section>
      <Tours />
      <North />
      <section className="w sec" id="otros">
        <h2>Otras zonas</h2>
        <p className={s.note}>
          Phú Quốc, Ciudad Ho Chi Minh, Mũi Né, Hồ Tràm y los puertos de
          crucero se pueden incluir con menos peso que el centro. Pide el
          traslado o la excursión con las fechas reales. Si el boleto o
          billete indica Tân Sơn Nhất (SGN), la llegada es a Ciudad Ho Chi
          Minh y se sigue por carretera.
        </p>
        <div className={m.days}>
          <article>
            <h3>Phú Quốc</h3>
            <p>Islas, playa y traslados. El catálogo está más arriba.</p>
            <a className={s.jump} href="#phu-quoc">
              Ver Phú Quốc →
            </a>
          </article>
          <article>
            <h3>Ciudad Ho Chi Minh, Mũi Né y Hồ Tràm</h3>
            <p>
              Traslado por carretera desde SGN si el vuelo llega allí.
              Pregunta si el hotel ya lo incluye.
            </p>
            <a
              className={s.jump}
              href={quote(
                "a private road transfer from Tan Son Nhat (SGN) to Mui Ne or Ho Tram",
              )}
            >
              Pedir precio del traslado →
            </a>
          </article>
          <article>
            <h3>Un día en puerto</h3>
            <p>
              Phước An o Chân Mây: indica barco, terminal, hora de
              bajada y de regreso.
            </p>
            <a className={s.jump} href="/en/cruise-port-shore-excursions">
              Excursiones desde el puerto (EN) →
            </a>
          </article>
        </div>
      </section>
      <section className="w sec" id="barcas">
        <h2>Barcas y cruceros</h2>
        <p className={s.note}>
          En el crucero de un día por Hạ Long, la recogida publicada es en el
          Barrio Antiguo, el tiempo en la bahía es de unas seis horas y la
          salida depende del tiempo y del puerto. Seguir hacia Ninh Bình, Huế
          o Hội An es otro servicio. No se garantiza que el barco salga.
        </p>
      </section>
      <section className="w sec" id="mesa">
        <h2>Comida y un ritmo más lento</h2>
        <p className={s.note}>
          En Hội An, deja hueco para cao lầu, white rose y un paseo sin prisas
          por el patrimonio. Los días libres también forman parte del viaje
          por cuenta propia.
        </p>
      </section>
      <Services />
      <div className="w">
        <Budget />
      </div>
      <section className="w sec" id="confianza">
        <h2>GoVietStay, pago y contacto</h2>
        <p className={s.note}>
          GoVietStay organiza traslados, entradas y excursiones con base en Đà
          Nẵng. Cada presupuesto indica el total, lo incluido, lo no incluido
          y las condiciones de pago y cancelación antes de confirmar. El
          depósito estándar es el 30 %. Se puede escribir por WhatsApp o
          Telegram. Al consultar, indica fecha, aeropuerto, hotel, personas,
          equipaje, idioma preferido y servicios.
        </p>
        <div className="hcta2">
          {[
            ["/booking-policy", "Cómo se reserva"],
            ["/payment-policy", "Pago"],
            ["/cancellation-policy", "Cancelación"],
            ["/social", "Canales de GoVietStay"],
          ].map(([href, label]) => (
            <a key={href} className={s.jump} href={href}>
              {label} ↗
            </a>
          ))}
        </div>
      </section>
      <section className="w sec" id="faq">
        <h2>Antes de viajar a Vietnam</h2>
        <Entry />
        <p className={s.note}>
          Desde España, Madrid o Barcelona, los vuelos a Hanói o Ciudad Ho Chi
          Minh son con escala, por ejemplo con Qatar Airways vía Doha. Desde
          otros orígenes hay que comprobar las conexiones. Si el viaje sigue
          al centro, se puede enlazar con un vuelo nacional a Đà Nẵng o Huế.
          Deja margen entre conexiones y un primer día más tranquilo. Consulta
          los horarios con la aerolínea antes de reservar.
        </p>
        {faq.map(([q, a]) => (
          <details className="border-b py-4" key={q}>
            <summary className="cursor-pointer font-bold">{q}</summary>
            <p className={s.note}>{a}</p>
          </details>
        ))}
        <div className="hcta2">
          {[
            [
              "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=vietnam",
              "Recomendaciones de viaje para pasaporte español",
            ],
            ["https://evisa.gov.vn/", "Visado electrónico"],
            [
              "https://prearrival.immigration.gov.vn/",
              "Portal de llegada (consulta si aplica)",
            ],
            ["/esim", "eSIM"],
            ["/social", "Canales de GoVietStay"],
          ].map(([href, label]) => (
            <a key={href} className={s.jump} href={href}>
              {label} ↗
            </a>
          ))}
        </div>
      </section>
      <Contact wa={quote("a day trip in Vietnam")} />
      <RequestDialog
        preview={process.env.VERCEL_ENV === "preview"}
        north={Object.fromEntries(
          NORTH_TOURS.map((t) => [
            t.code,
            {
              kind: t.kind,
              note: holidayNote(t),
              holidayMonthDays: holidayDates(t),
              childRule: t.noChildRule ? undefined : ("height" as const),
            },
          ]),
        )}
      />
    </main>
  );
}
