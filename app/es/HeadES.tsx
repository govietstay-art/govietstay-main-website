import "../../components/b/home/BHome.css";
import s from "../in/Hub.module.css";
import m from "./Market.module.css";
import { quote } from "./Tours";
export const paper = `gvsb ${s.hub} ${m.market}`;
export function Header() {
  return (
    <header className="w top">
      <a className="brand" href="/es">
        <img
          src="/b/img/logo.webp"
          width="44"
          height="44"
          loading="lazy"
          alt=""
        />
        <span>
          GoVietStay<small>Vietnam en español</small>
        </span>
      </a>
      <nav>
        <a href="/es#rutas">Rutas</a>
        <a href="/es#sueltos">Servicios sueltos</a>
        <a href="/es#tours">Excursiones</a>
        <a href="/es#services">Entradas y traslados</a>
        <a href="/es#budget">Presupuesto</a>
      </nav>
      <div className="rt">
        <a className="hdr-wa" href={quote("Vietnam")}>
          WhatsApp
        </a>
      </div>
    </header>
  );
}
export function Entry() {
  return (
    <aside className="mx-auto max-w-6xl p-5 text-base leading-7">
      <strong>Visado según el pasaporte.</strong> Los ciudadanos españoles
      pueden entrar en Vietnam sin visado durante un máximo de 45 días desde la
      fecha de entrada, según la política vigente del 15 de marzo de 2025 al 14
      de marzo de 2028. El pasaporte debe tener una validez mínima de seis
      meses. Para estancias más largas es necesario un visado. Esa exención
      corresponde al pasaporte español, no a todos los viajeros de habla
      hispana. Los pasaportes ordinarios de Chile y de Panamá, con una validez
      mínima de seis meses, pueden entrar sin visado durante un máximo de 90
      días si la estancia no es remunerada. Esa regla no cubre a toda América
      Latina. Si tienes otra nacionalidad, consulta los requisitos de tu
      pasaporte en fuentes
      oficiales, incluido{" "}
      <a className="underline" href="https://evisa.gov.vn/">
        https://evisa.gov.vn
      </a>
      . Comprueba las condiciones antes de viajar. Fuentes para Chile y
      Panamá:{" "}
      <a
        className="underline"
        href="https://mofa.gov.vn/tin-chi-tiet/chi-tiet/danh-muc-mien-thi-thuc-cua-viet-nam-voi-cac-nuoc-cap-nhat-den-thang-112026--63578-596.html"
      >
        Ministerio de Asuntos Exteriores de Vietnam
      </a>{" "}
      y, para el pasaporte chileno,{" "}
      <a
        className="underline"
        href="https://www.chile.gob.cl/vietnam/noticias/datos-utiles-para-los-chilenos-que-quieran-viajar-a-vietnam"
      >
        Embajada de Chile en Vietnam
      </a>
      . Fuentes para el pasaporte español:{" "}
      <a
        className="underline"
        href="https://www.vietnam.travel/vi/things-to-do/viet-nam-waives-visas-citizens-12-countries/"
      >
        Vietnam Tourism
      </a>{" "}
      y{" "}
      <a
        className="underline"
        href="https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=vietnam"
      >
        Ministerio de Asuntos Exteriores
      </a>
      . Si tu pasaporte requiere visado, el visado electrónico permite
      estancias de hasta 90 días y puede ser de una o varias entradas.
      Solicítalo únicamente en el portal oficial{" "}
      <a className="underline" href="https://evisa.gov.vn/">
        https://evisa.gov.vn
      </a>
      .
    </aside>
  );
}
